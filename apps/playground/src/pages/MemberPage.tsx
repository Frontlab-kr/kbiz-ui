import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  Button,
  Card,
  CheckboxGroup,
  DateRangePicker,
  Descriptions,
  Dialog,
  Drawer,
  Dropdown,
  FormField,
  Input,
  RadioGroup,
  Select,
  Tabs,
  Tag,
  type TagColor,
  Textarea,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useRef, useState } from 'react';
import {
  changeMemberStatus,
  fetchMemberOrders,
  gradeLabel,
  gradeOptions,
  maskEmail,
  maskName,
  maskPhone,
  type Member,
  type MemberOrder,
  type MemberQuery,
  type MemberStatus,
  revealMember,
  saveMemberMemo,
  searchFieldOptions,
  searchMembers,
  statusLabel,
  statusOptions,
} from '../mock/members';
import type { PageProps } from '../routes';
import './member.css';
import { Download, Save } from '@kbiz-ui/icons';

/** 그리드에는 가린 값만 넣는다. 엑셀 내려받기도 이 값으로 나가므로 원본이 새지 않는다. */
type MemberRow = Member;

const emptyQuery: MemberQuery = { field: 'name', keyword: '', grade: null, statuses: [], joined: [null, null], marketing: 'all' };

const statusColor: Record<MemberStatus, TagColor> = { active: 'success', dormant: 'warning', suspended: 'danger', withdrawn: 'default' };
const gradeColor: Record<string, TagColor> = { VIP: 'primary', GOLD: 'warning', SILVER: 'info', BASIC: 'default' };
const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;
const dot = (d: string) => d.replaceAll('-', '.');

export function MemberPage(_props: PageProps) {
  const toast = useToast();
  const grid = useRef<DataGridRef<MemberRow>>(null);
  const [query, setQuery] = useState<MemberQuery>(emptyQuery);
  const [rows, setRows] = useState<MemberRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<MemberRow[]>([]);

  // 일괄 상태 변경
  const [bulk, setBulk] = useState<MemberStatus | null>(null);
  const [bulkReason, setBulkReason] = useState('');
  const [bulkError, setBulkError] = useState<string>();
  const [bulkLoading, setBulkLoading] = useState(false);

  // 상세
  const [detail, setDetail] = useState<MemberRow | null>(null);
  const [orders, setOrders] = useState<MemberOrder[] | null>(null);
  const [memo, setMemo] = useState('');
  const [revealed, setRevealed] = useState<Pick<Member, 'name' | 'phone' | 'email'> | null>(null);
  const [revealOpen, setRevealOpen] = useState(false);
  const [revealReason, setRevealReason] = useState('');
  const [revealError, setRevealError] = useState<string>();

  const set = <K extends keyof MemberQuery>(key: K, value: MemberQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async () => {
    setLoading(true);
    try {
      const result = await searchMembers(query);
      setRows(result);
      setSelected([]);
      toast.info(`${result.length.toLocaleString()}명을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openDetail = (row: MemberRow) => {
    setDetail(row);
    setMemo(row.memo);
    setRevealed(null);
    setOrders(null);
    void fetchMemberOrders(row.id).then(setOrders);
  };

  const columns: GridColumn<MemberRow>[] = [
    { key: 'userId', title: '아이디', width: 110, fixed: 'left' },
    {
      key: 'name',
      title: '이름',
      width: 90,
      fixed: 'left',
      // 마우스로 누르면 상세를 연다. 키보드는 칸에서 Enter(그리드의 onRowDoubleClick)로 연다.
      render: (_, row) => (
        <button type="button" tabIndex={-1} className="member-name" onClick={() => openDetail(row)}>
          {row.name}
        </button>
      ),
    },
    { key: 'grade', title: '등급', width: 70, type: 'select', options: gradeOptions, render: (v) => <Tag color={gradeColor[String(v)]}>{gradeLabel[v as Member['grade']]}</Tag> },
    { key: 'status', title: '상태', width: 70, type: 'select', options: statusOptions, render: (v) => <Tag color={statusColor[v as MemberStatus]}>{statusLabel[v as MemberStatus]}</Tag> },
    // 화면과 엑셀 모두 가린 값으로 낸다(render만 주면 엑셀에는 원본이 나간다).
    { key: 'phone', title: '휴대전화', width: 120, render: (v) => maskPhone(String(v)), exportValue: (v) => maskPhone(String(v)) },
    { key: 'email', title: '이메일', width: 170, render: (v) => maskEmail(String(v)), exportValue: (v) => maskEmail(String(v)) },
    { key: 'joinedAt', title: '가입일', width: 100, type: 'date' },
    { key: 'lastLoginAt', title: '최근 접속', width: 100, type: 'date' },
    { key: 'totalOrder', title: '누적 주문금액(원)', width: 140, type: 'number', summary: 'sum' },
  ];

  const openBulk = (status: MemberStatus) => {
    if (!selected.length) {
      toast.warning('상태를 바꿀 회원을 체크하세요.');
      return;
    }
    setBulk(status);
    setBulkReason('');
    setBulkError(undefined);
  };

  const applyBulk = async () => {
    if (!bulk) return;
    if (!bulkReason.trim()) {
      setBulkError('변경 사유를 입력하세요.');
      return;
    }
    setBulkLoading(true);
    try {
      await changeMemberStatus(selected.map((m) => m.id), bulk, bulkReason);
      const ids = new Set(selected.map((m) => m.id));
      setRows((prev) => prev.map((m) => (ids.has(m.id) ? { ...m, status: bulk } : m)));
      toast.success(`${selected.length}명을 '${statusLabel[bulk]}' 상태로 바꿨습니다.`);
      setSelected([]);
      setBulk(null);
    } finally {
      setBulkLoading(false);
    }
  };

  const reveal = async () => {
    if (!detail) return;
    if (!revealReason.trim()) {
      setRevealError('조회 사유를 입력하세요.');
      return;
    }
    setRevealed(await revealMember(detail.id, revealReason));
    setRevealOpen(false);
    toast.info('개인정보 조회 기록을 남겼습니다.');
  };

  const saveMemo = async () => {
    if (!detail) return;
    await saveMemberMemo(detail.id, memo);
    setRows((prev) => prev.map((m) => (m.id === detail.id ? { ...m, memo } : m)));
    toast.success('메모를 저장했습니다.');
  };

  const d = detail;
  return (
    <div className="page">
      <PageHeader
        title="회원 관리"
        breadcrumb={['회원·주문', '회원 관리']}
        extra={
          <>
            <Dropdown
              menu={{
                items: statusOptions.filter((o) => o.value !== 'withdrawn').map((o) => ({ key: o.value, label: `${o.label}(으)로 변경` })),
                onClick: ({ key }) => openBulk(key as MemberStatus),
              }}
            >
              <Button>상태 변경{selected.length ? ` (${selected.length})` : ''}</Button>
            </Dropdown>
            <Button icon={<Download />} onClick={() => grid.current!.exportExcel({ fileName: '회원목록', sheetName: '회원' })}>엑셀 다운로드</Button>
          </>
        }
      />

      <SearchPanel aria-label="회원 조회조건" onSearch={search} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <FormField label="검색어" layout="horizontal" labelWidth={72}>
          <div className="member-keyword">
            <Select aria-label="검색 구분" options={searchFieldOptions} value={query.field} onChange={(v) => set('field', (v ?? 'name') as MemberQuery['field'])} />
            <Input aria-label="검색어" value={query.keyword} onChange={(e) => set('keyword', e.target.value)} placeholder="검색어 입력" allowClear />
          </div>
        </FormField>
        <FormField label="회원 등급" layout="horizontal" labelWidth={72}>
          <Select options={gradeOptions} value={query.grade} onChange={(v) => set('grade', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="마케팅 수신" layout="horizontal" labelWidth={84}>
          <RadioGroup
            options={[
              { value: 'all', label: '전체' },
              { value: 'Y', label: '동의' },
              { value: 'N', label: '거부' },
            ]}
            value={query.marketing}
            onChange={(v) => set('marketing', v as MemberQuery['marketing'])}
          />
        </FormField>
        <SearchPanel.Item span={2}>
          <FormField label="가입일" layout="horizontal" labelWidth={72}>
            <DateRangePicker value={query.joined} onChange={(v) => set('joined', v)} />
          </FormField>
        </SearchPanel.Item>
        <FormField label="상태" layout="horizontal" labelWidth={84}>
          <CheckboxGroup options={statusOptions} value={query.statuses} onChange={(v) => set('statuses', v)} />
        </FormField>
      </SearchPanel>

      <Card title={`회원 목록 (${rows.length.toLocaleString()}명)`} headingLevel={2} bodyPadding={false} className="member-card">
        <DataGrid
          ref={grid}
          aria-label="회원 목록"
          columns={columns}
          data={rows}
          rowKey={(r) => String(r.id)}
          rowSelection
          rowNumber
          summary
          loading={loading}
          height={520}
          pagination={{ defaultPageSize: 50 }}
          onSelectionChange={(_, sel) => setSelected(sel)}
          onRowDoubleClick={openDetail}
        />
      </Card>

      <Dialog
        open={!!bulk}
        title="회원 상태 변경"
        description={bulk ? `체크한 ${selected.length}명을 '${statusLabel[bulk]}' 상태로 바꿉니다.` : undefined}
        okText="변경"
        okDanger={bulk === 'suspended'}
        confirmLoading={bulkLoading}
        maskClosable={false}
        onClose={() => setBulk(null)}
        onOk={applyBulk}
        width={440}
      >
        <FormField label="변경 사유" required error={bulkError} help="회원 이력에 남습니다.">
          <Textarea
            rows={3}
            maxLength={200}
            showCount
            value={bulkReason}
            onChange={(e) => {
              setBulkReason(e.target.value);
              setBulkError(undefined);
            }}
          />
        </FormField>
      </Dialog>

      <Drawer
        open={!!d}
        onClose={() => setDetail(null)}
        title={d ? `${revealed?.name ?? maskName(d.name)} 회원 (${d.userId})` : ''}
        width={560}
        extra={
          !revealed && (
            <Button
              size="small"
              onClick={() => {
                setRevealReason('');
                setRevealError(undefined);
                setRevealOpen(true);
              }}
            >
              개인정보 보기
            </Button>
          )
        }
      >
        {d && (
          <Tabs
            aria-label="회원 상세 정보"
            size="small"
            items={[
              {
                key: 'basic',
                label: '기본 정보',
                children: (
                  <Descriptions
                    aria-label="회원 기본 정보"
                    className="member-desc"
                    column={1}
                    size="small"
                    labelWidth={110}
                    items={[
                      { label: '아이디', children: d.userId },
                      { label: '이름', children: revealed?.name ?? maskName(d.name) },
                      { label: '휴대전화', children: revealed?.phone ?? maskPhone(d.phone) },
                      { label: '이메일', children: revealed?.email ?? maskEmail(d.email) },
                      { label: '등급', children: <Tag color={gradeColor[d.grade]}>{gradeLabel[d.grade]}</Tag> },
                      { label: '상태', children: <Tag color={statusColor[d.status]}>{statusLabel[d.status]}</Tag> },
                      { label: '마케팅 수신', children: d.marketing ? '동의' : '거부' },
                      { label: '가입일', children: dot(d.joinedAt) },
                      { label: '최근 접속', children: dot(d.lastLoginAt) },
                      { label: '누적 주문금액', children: won(d.totalOrder) },
                    ]}
                  />
                ),
              },
              {
                key: 'orders',
                label: '주문 이력',
                children: !orders ? (
                  <p className="empty">불러오는 중…</p>
                ) : !orders.length ? (
                  <p className="empty">주문 이력이 없습니다.</p>
                ) : (
                  <table className="member-orders">
                    <caption className="sr-only">최근 주문 이력</caption>
                    <thead>
                      <tr>
                        <th scope="col">주문번호</th>
                        <th scope="col">주문일</th>
                        <th scope="col">상품</th>
                        <th scope="col">금액</th>
                        <th scope="col">상태</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.orderNo}>
                          <td>{o.orderNo}</td>
                          <td>{dot(o.orderedAt)}</td>
                          <td>{o.product}</td>
                          <td className="member-num">{won(o.amount)}</td>
                          <td>{o.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ),
              },
              {
                key: 'memo',
                label: '메모',
                children: (
                  <div className="member-memo">
                    <FormField label="관리자 메모" help="회원에게 보이지 않는 내부 메모입니다.">
                      <Textarea rows={6} maxLength={500} showCount value={memo} onChange={(e) => setMemo(e.target.value)} />
                    </FormField>
                    <Button icon={<Save />} type="primary" onClick={saveMemo} disabled={memo === d.memo}>
                      메모 저장
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        )}
      </Drawer>

      <Dialog
        open={revealOpen}
        title="개인정보 조회 사유"
        description="개인정보를 가리지 않고 보려면 조회 사유를 남겨야 합니다. 사유와 조회 기록은 접속 이력에 보관됩니다."
        okText="조회"
        maskClosable={false}
        onClose={() => setRevealOpen(false)}
        onOk={reveal}
        width={440}
      >
        <FormField label="조회 사유" required error={revealError}>
          <Input
            value={revealReason}
            placeholder="예: 배송 문의 응대"
            onChange={(e) => {
              setRevealReason(e.target.value);
              setRevealError(undefined);
            }}
          />
        </FormField>
      </Dialog>
    </div>
  );
}
