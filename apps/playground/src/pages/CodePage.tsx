import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { MasterDetail, PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import { Button, Dialog, DropdownButton, FormField, Input, Select, useToast } from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchCodeItems, saveCodes, searchCodeGroups, type CodeGroup, type CodeItem, type CodeQuery } from '../mock/codes';
import type { PageProps } from '../routes';
import './code.css';
import { Delete, Save } from '@kbiz-ui/icons';

const emptyQuery: CodeQuery = { groupCode: '', groupName: '', useYn: null };
const useOptions = [
  { value: 'Y', label: '사용' },
  { value: 'N', label: '미사용' },
];
const CODE_PATTERN = /^[A-Z][A-Z0-9_]*$/;
/** 저장 전 신규 행은 등록일이 비어 있다. 키(PK)는 신규일 때만 고칠 수 있다. */
const isNew = (row: { regDate: string }) => !row.regDate;

type Confirm = { title: string; description: string; okText: string; danger?: boolean; onOk: () => void | Promise<void>; onCancel?: () => void };
type Active = { key: string; row: CodeGroup };

export function CodePage(_props: PageProps) {
  const toast = useToast();
  const master = useRef<DataGridRef<CodeGroup>>(null);
  const detail = useRef<DataGridRef<CodeItem>>(null);

  const [query, setQuery] = useState<CodeQuery>(emptyQuery);
  const [groups, setGroups] = useState<CodeGroup[]>([]);
  const [items, setItems] = useState<CodeItem[]>([]);
  const [active, setActive] = useState<Active | null>(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [masterDirty, setMasterDirty] = useState(false);
  const [detailDirty, setDetailDirty] = useState(false);
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  // 저장 뒤 다시 조회하면 이 그룹으로 돌아간다.
  const restoreTo = useRef<string | null>(null);

  const dirty = masterDirty || detailDirty;
  const activeIsNew = !!active && isNew(active.row);

  // 브라우저를 닫거나 새로 고칠 때 변경이 있으면 묻는다.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  // 그룹을 빨리 바꾸면 늦게 온 이전 응답이 덮어쓰지 않게 마지막 요청만 반영한다.
  const loadSeq = useRef(0);
  const loadItems = async (group: CodeGroup | null) => {
    const seq = ++loadSeq.current;
    setDetailDirty(false);
    if (!group || isNew(group)) {
      setItems([]);
      setDetailLoading(false);
      return;
    }
    setDetailLoading(true);
    const result = await fetchCodeItems(group.groupCode);
    if (seq !== loadSeq.current) return;
    setItems(result);
    setDetailLoading(false);
  };

  const runSearch = async () => {
    setLoading(true);
    try {
      const result = await searchCodeGroups(query);
      setGroups(result);
      setMasterDirty(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 조회가 끝나면 디테일을 새로 읽는다. 다시 조회해도 첫 행 키가 같으면 그리드가 현재 행 변경을 알리지 않으므로 여기서 직접 맞춘다.
  // 저장 뒤 다시 조회했다면 보던 그룹으로 돌아간다.
  useEffect(() => {
    const code = restoreTo.current;
    restoreTo.current = null;
    const group = groups.find((g) => g.groupCode === code) ?? groups[0] ?? null;
    setActive(group ? { key: group.groupCode, row: group } : null);
    void loadItems(group);
    if (group && code === group.groupCode) master.current?.focusCell(group.groupCode, 'groupName');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  const search = () => {
    if (!dirty) return void runSearch();
    setConfirm({
      title: '저장하지 않은 변경이 있습니다',
      description: '다시 조회하면 코드 그룹과 상세 코드의 변경이 사라집니다. 계속할까요?',
      okText: '조회',
      onOk: runSearch,
    });
  };

  // 마스터 행이 바뀌면 디테일을 다시 읽는다. 디테일에 변경이 있으면 먼저 묻는다.
  const changeGroup = (row: CodeGroup | null, key: string | null) => {
    if (key === active?.key) return;
    const next = row && key ? { key, row } : null;
    if (!detailDirty || !active) {
      setActive(next);
      void loadItems(row);
      return;
    }
    const prev = active;
    setConfirm({
      title: '상세 코드 변경을 버릴까요?',
      description: `"${prev.row.groupName}" 그룹의 상세 코드에 저장하지 않은 변경이 있습니다. 다른 그룹으로 옮기면 변경이 사라집니다.`,
      okText: '버리고 이동',
      danger: true,
      onOk: () => {
        setActive(next);
        void loadItems(row);
      },
      // 취소하면 원래 그룹 행으로 돌아간다. 대화상자가 포커스를 되돌린 뒤에 옮긴다.
      onCancel: () => setTimeout(() => master.current?.focusCell(prev.key, 'groupName')),
    });
  };

  const masterColumns = useMemo<GridColumn<CodeGroup>[]>(
    () => [
      {
        key: 'groupCode',
        title: '그룹코드',
        width: 170,
        editable: isNew,
        required: true,
        validator: (v) => {
          const s = String(v ?? '');
          if (s && !CODE_PATTERN.test(s)) return '그룹코드는 영문 대문자로 시작하고 영문 대문자·숫자·밑줄(_)만 쓸 수 있습니다.';
          if (s && (master.current?.getData().filter((g) => g.groupCode === s).length ?? 0) > 1) return '이미 있는 그룹코드입니다.';
          return undefined;
        },
      },
      { key: 'groupName', title: '그룹명', width: 150, editable: true, required: true },
      { key: 'description', title: '설명', width: 280, editable: true },
      { key: 'sortOrder', title: '정렬순서', width: 80, type: 'number', editable: true },
      { key: 'useYn', title: '사용', width: 56, type: 'checkbox', editable: true },
      { key: 'regDate', title: '등록일', width: 100, type: 'date' },
    ],
    [],
  );

  const detailColumns = useMemo<GridColumn<CodeItem>[]>(
    () => [
      {
        key: 'code',
        title: '코드',
        width: 120,
        editable: isNew,
        required: true,
        validator: (v) => {
          const s = String(v ?? '');
          if (s && (detail.current?.getData().filter((c) => c.code === s).length ?? 0) > 1) return '같은 그룹 안에 이미 있는 코드입니다.';
          return undefined;
        },
      },
      { key: 'codeName', title: '코드명', width: 150, editable: true, required: true },
      { key: 'sortOrder', title: '정렬순서', width: 80, type: 'number', editable: true },
      { key: 'useYn', title: '사용', width: 56, type: 'checkbox', editable: true },
      { key: 'remark', title: '비고', width: 200, editable: true },
      { key: 'attr1', title: '추가 속성1', width: 110, editable: true },
      { key: 'attr2', title: '추가 속성2', width: 110, editable: true },
      { key: 'regDate', title: '등록일', width: 100, type: 'date' },
    ],
    [],
  );

  const addDetail = () => {
    if (!active) return void toast.warning('먼저 코드 그룹을 고르세요.');
    if (activeIsNew) return void toast.warning('새 코드 그룹은 저장한 뒤에 상세 코드를 추가할 수 있습니다.');
    detail.current!.addRow();
  };

  const removeRows = (which: 'master' | 'detail') => {
    const g = which === 'master' ? master.current! : detail.current!;
    const count = g.getSelectedKeys().length;
    if (!count) return void toast.warning('삭제할 행을 체크하세요.');
    setConfirm({
      title: '행 삭제',
      description:
        which === 'master'
          ? `체크한 코드 그룹 ${count}건을 삭제 표시합니다. 저장하면 그 그룹의 상세 코드도 함께 삭제됩니다.`
          : `체크한 상세 코드 ${count}건을 삭제 표시합니다. 저장해야 반영됩니다.`,
      okText: '삭제',
      danger: true,
      onOk: () => g.deleteRows(),
    });
  };

  const save = () => {
    const m = master.current!;
    const d = detail.current!;
    if (!m.hasChanges() && !d.hasChanges()) return void toast.info('저장할 변경이 없습니다.');
    const errors = [...m.validate(), ...d.validate()];
    if (errors.length) return void toast.error(`입력 오류 ${errors.length}건`, { description: `${errors[0]!.title}: ${errors[0]!.message}` });
    const gc = m.getChanges();
    const ic = d.getChanges();
    const line = (c: { created: unknown[]; updated: unknown[]; deleted: unknown[] }) =>
      `신규 ${c.created.length}건, 수정 ${c.updated.length}건, 삭제 ${c.deleted.length}건`;
    setConfirm({
      title: '저장',
      description: `코드 그룹 ${line(gc)} / 상세 코드 ${line(ic)}을 저장할까요?`,
      okText: '저장',
      onOk: async () => {
        await saveCodes({ groups: gc, groupCode: active && !activeIsNew ? active.row.groupCode : null, items: ic });
        m.commit();
        d.commit();
        toast.success('저장했습니다.');
        // 등록일·키가 서버 값으로 바뀌므로 다시 조회하고 보던 그룹으로 돌아간다.
        restoreTo.current = active?.row.groupCode ?? null;
        await runSearch();
      },
    });
  };

  return (
    <div className="page">
      <PageHeader
        title="공통코드 관리"
        breadcrumb={['시스템', '공통코드 관리']}
        description="화면의 선택 상자·라벨에 쓰는 코드를 그룹별로 관리합니다. 위에서 그룹을 고르면 아래에 상세 코드가 나옵니다."
        extra={
          <>
            {dirty && <span className="dirty">저장하지 않은 변경 있음</span>}
            <DropdownButton
              onClick={() => master.current!.exportExcel({ fileName: '공통코드_그룹', sheetName: '코드 그룹' })}
              menu={{
                items: [{ key: 'items', label: '선택한 그룹의 상세 코드 다운로드', disabled: !active || activeIsNew }],
                onClick: () =>
                  void detail.current!.exportExcel({ fileName: `공통코드_${active?.row.groupCode ?? ''}`, sheetName: '상세 코드' }),
              }}
            >
              엑셀 다운로드
            </DropdownButton>
            <Button icon={<Save />} type="primary" onClick={save}>
              저장
            </Button>
          </>
        }
      />

      <SearchPanel aria-label="공통코드 조회조건" columns={3} onSearch={search} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <FormField label="그룹코드" layout="horizontal" labelWidth={72}>
          <Input value={query.groupCode} onChange={(e) => setQuery({ ...query, groupCode: e.target.value })} placeholder="예: ORDER" allowClear />
        </FormField>
        <FormField label="그룹명" layout="horizontal" labelWidth={72}>
          <Input value={query.groupName} onChange={(e) => setQuery({ ...query, groupName: e.target.value })} allowClear />
        </FormField>
        <FormField label="사용 여부" layout="horizontal" labelWidth={72}>
          <Select options={useOptions} value={query.useYn} onChange={(v) => setQuery({ ...query, useYn: v })} placeholder="전체" allowClear />
        </FormField>
      </SearchPanel>

      <MasterDetail
        masterTitle="코드 그룹"
        masterCount={groups.length}
        masterExtra={
          <div className="code-tools">
            <Button size="small" onClick={() => master.current!.addRow()}>
              행 추가
            </Button>
            <Button icon={<Delete />} size="small" danger onClick={() => removeRows('master')}>
              행 삭제
            </Button>
          </div>
        }
        master={
          <DataGrid
            ref={master}
            aria-label="코드 그룹 목록"
            columns={masterColumns}
            data={groups}
            rowKey="groupCode"
            rowSelection
            rowNumber
            loading={loading}
            height={280}
            newRow={() => ({ groupCode: '', groupName: '', description: '', useYn: true, sortOrder: (groups.length + 1) * 10, regDate: '' })}
            onRowsChange={(rows) => setMasterDirty(rows.some((r) => r.status))}
            onActiveRowChange={changeGroup}
          />
        }
        detailTitle={active ? `상세 코드 — ${active.row.groupName || '(새 그룹)'}` : '상세 코드'}
        detailCount={active && !activeIsNew ? items.length : undefined}
        detailExtra={
          <div className="code-tools">
            {activeIsNew && <span className="code-hint">새 그룹은 저장한 뒤 상세 코드를 추가할 수 있습니다.</span>}
            <Button size="small" onClick={addDetail} disabled={!active || activeIsNew}>
              행 추가
            </Button>
            <Button icon={<Delete />} size="small" danger onClick={() => removeRows('detail')} disabled={!active || activeIsNew}>
              행 삭제
            </Button>
          </div>
        }
        detail={
          <DataGrid
            ref={detail}
            aria-label="상세 코드 목록"
            columns={detailColumns}
            data={items}
            rowKey="code"
            rowSelection
            rowNumber
            loading={detailLoading}
            height={300}
            emptyText={!active ? '위에서 코드 그룹을 고르세요.' : activeIsNew ? '새 그룹을 저장하면 상세 코드를 등록할 수 있습니다.' : '상세 코드가 없습니다.'}
            newRow={() => ({ code: '', codeName: '', sortOrder: items.length + 1, useYn: true, remark: '', attr1: '', attr2: '', regDate: '' })}
            onRowsChange={(rows) => setDetailDirty(rows.some((r) => r.status))}
          />
        }
      />

      <Dialog
        open={!!confirm}
        title={confirm?.title ?? ''}
        description={confirm?.description}
        okText={confirm?.okText}
        okDanger={confirm?.danger}
        confirmLoading={confirmLoading}
        onClose={() => {
          confirm?.onCancel?.();
          setConfirm(null);
        }}
        onOk={async () => {
          if (!confirm) return;
          setConfirmLoading(true);
          try {
            await confirm.onOk();
          } finally {
            setConfirmLoading(false);
            setConfirm(null);
          }
        }}
        width={420}
      />
    </div>
  );
}
