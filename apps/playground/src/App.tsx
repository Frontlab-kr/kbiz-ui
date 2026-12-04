import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { ListDetail, PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  Button,
  Combobox,
  DatePicker,
  DateRangePicker,
  Descriptions,
  Dialog,
  DropdownButton,
  FormField,
  Input,
  NumberInput,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Tag,
  Textarea,
  ToastProvider,
  Upload,
  type UploadFile,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { kindOptions, owners, saveCustomers, searchCustomers, type Customer, type CustomerQuery } from './api';

const emptyQuery: CustomerQuery = { name: '', kind: null, owner: null, since: [null, null], active: 'all', minLimit: null };
const ownerOptions = owners.map((o) => ({ value: o, label: o }));

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 100, fixed: 'left' },
  { key: 'name', title: '거래처명', width: 150, fixed: 'left', editable: true, required: true },
  {
    title: '거래 정보',
    children: [
      { key: 'kind', title: '구분', width: 70, type: 'select', options: kindOptions, editable: true, required: true },
      { key: 'owner', title: '담당자', width: 80, type: 'select', options: ownerOptions, editable: true },
      { key: 'phone', title: '전화번호', width: 120, editable: true },
    ],
  },
  {
    title: '금액(원)',
    children: [
      {
        key: 'limit',
        title: '여신한도',
        width: 120,
        type: 'number',
        editable: true,
        summary: 'sum',
        validator: (v) => (typeof v === 'number' && v < 0 ? '여신한도는 0 이상이어야 합니다.' : undefined),
      },
      { key: 'balance', title: '미수금', width: 110, type: 'number', summary: 'sum' },
    ],
  },
  { key: 'since', title: '등록일', width: 100, type: 'date', editable: true },
  { key: 'active', title: '사용', width: 56, type: 'checkbox', editable: true },
];

type Confirm = { title: string; description: string; okText: string; danger?: boolean; onOk: () => void | Promise<void> };

function CustomerPage() {
  const toast = useToast();
  const grid = useRef<DataGridRef<Customer>>(null);
  // 첨부 파일은 예제라 화면 안에만 둔다(실제로는 저장할 때 FormData로 서버에 보낸다).
  const [files, setFiles] = useState<Record<string, UploadFile[]>>({});
  const fileInput = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState<CustomerQuery>(emptyQuery);
  const [rows, setRows] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [current, setCurrent] = useState<{ key: string; row: Customer } | null>(null);
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [compact, setCompact] = useState(true);

  const set = <K extends keyof CustomerQuery>(key: K, value: CustomerQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const runSearch = async () => {
    setLoading(true);
    try {
      const result = await searchCustomers(query);
      setRows(result);
      setDirty(false);
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  const search = () => {
    if (dirty) {
      setConfirm({
        title: '저장하지 않은 변경이 있습니다',
        description: '다시 조회하면 변경한 내용이 사라집니다. 계속할까요?',
        okText: '조회',
        onOk: runSearch,
      });
    } else void runSearch();
  };

  // 처음 들어오면 한 번 조회한다.
  useEffect(() => {
    void runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = () => {
    const g = grid.current!;
    if (!g.hasChanges()) {
      toast.info('저장할 변경이 없습니다.');
      return;
    }
    const errors = g.validate();
    if (errors.length) {
      toast.error(`입력 오류 ${errors.length}건`, { description: errors[0]!.message });
      return;
    }
    const { created, updated, deleted } = g.getChanges();
    setConfirm({
      title: '저장',
      description: `신규 ${created.length}건, 수정 ${updated.length}건, 삭제 ${deleted.length}건을 저장할까요?`,
      okText: '저장',
      onOk: async () => {
        await saveCustomers({ created, updated, deleted });
        g.commit();
        setDirty(false);
        toast.success('저장했습니다.');
      },
    });
  };

  const remove = () => {
    const selected = grid.current!.getSelectedKeys();
    if (!selected.length) {
      toast.warning('삭제할 행을 체크하세요.');
      return;
    }
    setConfirm({
      title: '삭제',
      description: `체크한 ${selected.length}건을 삭제 표시합니다. 저장해야 반영됩니다.`,
      okText: '삭제',
      danger: true,
      onOk: () => grid.current!.deleteRows(),
    });
  };

  // 상세 폼 → 그리드
  const change = (patch: Partial<Customer>) => {
    if (!current) return;
    grid.current!.updateRow(current.key, patch);
    setCurrent({ ...current, row: { ...current.row, ...patch } });
  };

  const detail = useMemo(() => {
    if (!current) return <p className="empty">목록에서 거래처를 고르세요.</p>;
    const r = current.row;
    const field = { layout: 'horizontal' as const, labelWidth: 84 };
    return (
      <Tabs
        aria-label="거래처 상세 정보"
        size="small"
        items={[
          {
            key: 'basic',
            label: '기본 정보',
            children: (
              <div className="detail-form">
                <FormField label="거래처코드" {...field}>
                  <Input value={current.key.startsWith('new-') ? '(저장 시 자동)' : r.code} readOnly />
                </FormField>
                <FormField label="거래처명" required {...field} error={r.name ? undefined : '거래처명을 입력하세요.'}>
                  <Input value={r.name} onChange={(e) => change({ name: e.target.value })} allowClear />
                </FormField>
                <FormField label="구분" required {...field}>
                  <Select options={kindOptions} value={r.kind} onChange={(v) => change({ kind: (v ?? 'B') as Customer['kind'] })} />
                </FormField>
                <FormField label="담당자" {...field}>
                  <Combobox options={ownerOptions} value={r.owner} onChange={(v) => change({ owner: v ?? '' })} placeholder="이름 검색" allowClear />
                </FormField>
                <FormField label="전화번호" {...field}>
                  <Input value={r.phone} onChange={(e) => change({ phone: e.target.value })} inputMode="tel" />
                </FormField>
                <FormField label="여신한도" {...field}>
                  <NumberInput value={r.limit} min={0} suffix="원" onChange={(v) => change({ limit: v ?? 0 })} />
                </FormField>
                <FormField label="등록일" {...field}>
                  <DatePicker value={r.since || null} onChange={(v) => change({ since: v ?? '' })} />
                </FormField>
                <FormField label="사용" {...field}>
                  <Switch checked={r.active} onChange={(v) => change({ active: v })}>
                    {r.active ? '사용' : '미사용'}
                  </Switch>
                </FormField>
              </div>
            ),
          },
          {
            key: 'status',
            label: '거래 현황',
            children: (
              <div className="detail-status">
                <Descriptions
                  aria-label="거래 현황"
                  column={1}
                  size="small"
                  labelWidth={84}
                  items={[
                    {
                      label: '상태',
                      children: (
                        <Tag color={r.active ? 'success' : 'default'}>{r.active ? '거래 중' : '거래 중지'}</Tag>
                      ),
                    },
                    { label: '여신한도', children: `${r.limit.toLocaleString('ko-KR')}원` },
                    { label: '미수금', children: `${r.balance.toLocaleString('ko-KR')}원` },
                    {
                      label: '여신 사용률',
                      children: (
                        <Progress
                          aria-label="여신 사용률"
                          size="small"
                          percent={r.limit ? Math.round((r.balance / r.limit) * 100) : 0}
                          status={r.limit && r.balance / r.limit >= 0.9 ? 'exception' : 'normal'}
                        />
                      ),
                    },
                    { label: '등록일', children: r.since.replaceAll('-', '.') },
                  ]}
                />
              </div>
            ),
          },
          {
            key: 'files',
            label: `첨부 파일${files[current.key]?.length ? ` (${files[current.key]!.length})` : ''}`,
            children: (
              <FormField label="첨부 파일" help="사업자등록증·통장 사본 등. 파일당 10MB까지">
                <Upload
                  drag
                  multiple
                  maxCount={5}
                  maxSize={10 * 1024 * 1024}
                  accept=".pdf,.jpg,.png,.xlsx"
                  fileList={files[current.key] ?? []}
                  onChange={(list) => setFiles((prev) => ({ ...prev, [current.key]: list }))}
                />
              </FormField>
            ),
          },
          {
            key: 'memo',
            label: '비고',
            children: (
              <FormField label="비고" help="거래처에 전달되지 않는 내부 메모입니다.">
                <Textarea value={r.memo} onChange={(e) => change({ memo: e.target.value })} rows={6} showCount maxLength={500} />
              </FormField>
            ),
          },
        ]}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, files]);

  return (
    <div className="page" data-density={compact ? 'compact' : 'default'}>
      <PageHeader
        title="거래처 관리"
        breadcrumb={['영업관리', '기준정보', '거래처 관리']}
        extra={
          <>
            <Switch size="small" checked={compact} onChange={setCompact}>
              촘촘하게
            </Switch>
            <Button onClick={() => grid.current!.addRow()}>신규</Button>
            <Button danger onClick={remove}>
              삭제
            </Button>
            <DropdownButton
              onClick={() => grid.current!.exportExcel({ fileName: '거래처목록', sheetName: '거래처' })}
              menu={{
                items: [
                  { key: 'selected', label: '선택한 행만 다운로드' },
                  { key: 'upload', label: '엑셀 업로드' },
                ],
                onClick: ({ key }) => {
                  if (key === 'selected') void grid.current!.exportExcel({ fileName: '거래처목록', sheetName: '거래처', selectedOnly: true });
                  if (key === 'upload') fileInput.current!.click();
                },
              }}
            >
              엑셀 다운로드
            </DropdownButton>
            <Button type="primary" onClick={save}>
              저장
            </Button>
            <input
              ref={fileInput}
              type="file"
              accept=".xlsx"
              hidden
              aria-label="엑셀 파일 선택"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  const count = await grid.current!.importExcel(file);
                  toast.success(`${count}건을 신규 행으로 넣었습니다. 확인 후 저장하세요.`);
                } catch (err) {
                  toast.error('엑셀을 읽지 못했습니다.', { description: (err as Error).message });
                }
              }}
            />
          </>
        }
      />

      <SearchPanel aria-label="거래처 조회조건" columns={3} onSearch={search} onReset={() => setQuery(emptyQuery)} loading={loading} collapsible defaultCollapsed>
        <FormField label="거래처명" layout="horizontal" labelWidth={72}>
          <Input value={query.name} onChange={(e) => set('name', e.target.value)} placeholder="이름 또는 코드" allowClear />
        </FormField>
        <FormField label="구분" layout="horizontal" labelWidth={72}>
          <Select options={kindOptions} value={query.kind} onChange={(v) => set('kind', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="담당자" layout="horizontal" labelWidth={72}>
          <Combobox options={ownerOptions} value={query.owner} onChange={(v) => set('owner', v)} placeholder="전체" allowClear />
        </FormField>
        <SearchPanel.Item span={2}>
          <FormField label="등록일" layout="horizontal" labelWidth={72}>
            <DateRangePicker value={query.since} onChange={(v) => set('since', v)} />
          </FormField>
        </SearchPanel.Item>
        <FormField label="여신한도" layout="horizontal" labelWidth={72}>
          <NumberInput value={query.minLimit} onChange={(v) => set('minLimit', v)} min={0} suffix="원 이상" />
        </FormField>
        <FormField label="사용 여부" layout="horizontal" labelWidth={72}>
          <RadioGroup
            direction="horizontal"
            options={[
              { value: 'all', label: '전체' },
              { value: 'Y', label: '사용' },
              { value: 'N', label: '미사용' },
            ]}
            value={query.active}
            onChange={(v) => set('active', v as CustomerQuery['active'])}
          />
        </FormField>
      </SearchPanel>

      <ListDetail
        listTitle="거래처 목록"
        listCount={rows.length}
        listExtra={dirty ? <span className="dirty">저장하지 않은 변경 있음</span> : null}
        list={
          <DataGrid
            ref={grid}
            aria-label="거래처 목록"
            columns={columns}
            data={rows}
            rowKey="code"
            rowSelection
            rowNumber
            summary
            loading={loading}
            height={520}
            filterable
            columnSettings
            stateKey="playground-customers"
            pagination={{ pageSize: 50, showSizeChanger: true, pageSizeOptions: [20, 50, 100] }}
            newRow={() => ({ code: '', name: '', kind: 'B' as const, owner: '', phone: '', limit: 0, balance: 0, since: new Date().toISOString().slice(0, 10), active: true, memo: '' })}
            onRowsChange={(all) => setDirty(all.some((r) => r.status))}
            onActiveRowChange={(row, key) => setCurrent(row && key ? { key, row } : null)}
          />
        }
        detailTitle="거래처 상세"
        detail={detail}
        listWidth="62%"
      />

      <Dialog
        open={!!confirm}
        title={confirm?.title ?? ''}
        description={confirm?.description}
        okText={confirm?.okText}
        okDanger={confirm?.danger}
        confirmLoading={confirmLoading}
        onClose={() => setConfirm(null)}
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
        width={400}
      />
    </div>
  );
}

export function App() {
  return (
    <ToastProvider>
      <main>
        <CustomerPage />
      </main>
    </ToastProvider>
  );
}
