import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Download } from '@kbiz-ui/icons';
import { MasterDetail, PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import { Button, Dialog, FormField, Input, MonthPicker, Select, Tag, type TagColor, Textarea, useToast } from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  changeStatus,
  getSettlementLines,
  latestMonth,
  type SettleStatus,
  type Settlement,
  type SettlementLine,
  type SettlementQuery,
  searchSettlements,
  statusLabel,
  statusOptions,
} from '../mock/settlements';
import type { PageProps } from '../routes';
import './settlement.css';

const initialQuery: SettlementQuery = { month: latestMonth, partner: '', status: null };
const statusColor: Record<SettleStatus, TagColor> = { pending: 'warning', confirmed: 'primary', paid: 'success', hold: 'danger' };
const won = (n: number) => `${n.toLocaleString()}원`;

const masterColumns: GridColumn<Settlement>[] = [
  { key: 'id', title: '정산번호', width: 130, fixed: 'left' },
  { key: 'partner', title: '거래처', width: 130, fixed: 'left' },
  { key: 'bizNo', title: '사업자등록번호', width: 130, align: 'center' },
  { key: 'orders', title: '건수', width: 64, type: 'number', summary: 'sum' },
  { key: 'sales', title: '판매액', width: 120, type: 'number', summary: 'sum' },
  { key: 'refund', title: '반품', width: 100, type: 'number', summary: 'sum' },
  { key: 'fee', title: '수수료', width: 100, type: 'number', summary: 'sum' },
  { key: 'payout', title: '지급액', width: 120, type: 'number', summary: 'sum' },
  {
    key: 'status',
    title: '상태',
    width: 96,
    align: 'center',
    render: (v) => <Tag color={statusColor[v as SettleStatus]}>{statusLabel[v as SettleStatus]}</Tag>,
    exportValue: (v) => statusLabel[v as SettleStatus],
  },
  { key: 'payDate', title: '지급일', width: 104, align: 'center' },
  { key: 'memo', title: '메모', width: 160 },
];

const lineColumns: GridColumn<SettlementLine>[] = [
  { key: 'date', title: '판매일', width: 104, align: 'center' },
  { key: 'orderNo', title: '주문번호', width: 140 },
  {
    key: 'kind',
    title: '구분',
    width: 64,
    align: 'center',
    render: (v) => (v === 'refund' ? <Tag color="danger">반품</Tag> : <Tag>판매</Tag>),
    exportValue: (v) => (v === 'refund' ? '반품' : '판매'),
  },
  { key: 'product', title: '상품', width: 140 },
  { key: 'qty', title: '수량', width: 60, type: 'number', summary: 'sum' },
  { key: 'amount', title: '금액', width: 110, type: 'number', summary: 'sum' },
  { key: 'feeRate', title: '수수료율(%)', width: 96, type: 'number' },
  { key: 'fee', title: '수수료', width: 96, type: 'number', summary: 'sum' },
];

type Action = { status: SettleStatus; title: string; from: SettleStatus[]; okText: string; danger?: boolean; needMemo?: boolean };
const actions: Action[] = [
  { status: 'confirmed', title: '정산 확정', from: ['pending', 'hold'], okText: '확정' },
  { status: 'hold', title: '지급 보류', from: ['pending', 'confirmed'], okText: '보류', danger: true, needMemo: true },
  { status: 'paid', title: '지급 완료 처리', from: ['confirmed'], okText: '지급 완료' },
];

export function SettlementPage(_props: PageProps) {
  const toast = useToast();
  const master = useRef<DataGridRef<Settlement>>(null);
  const detail = useRef<DataGridRef<SettlementLine>>(null);
  const [query, setQuery] = useState<SettlementQuery>(initialQuery);
  const [rows, setRows] = useState<Settlement[]>([]);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<Settlement | null>(null);
  const [lines, setLines] = useState<SettlementLine[]>([]);
  const [linesLoading, setLinesLoading] = useState(false);
  const [checked, setChecked] = useState<Settlement[]>([]);
  const [action, setAction] = useState<Action | null>(null);
  const [memo, setMemo] = useState('');
  const [memoError, setMemoError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof SettlementQuery>(key: K, value: SettlementQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async (q = query) => {
    setLoading(true);
    try {
      const result = await searchSettlements(q);
      setRows(result);
      setChecked([]);
      setCurrent(null);
      setLines([]);
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 마스터 행을 옮기면 상세 내역을 불러온다. 빠르게 옮겨도 마지막 행 것만 보이게 한다.
  const loadSeq = useRef(0);
  const openRow = async (row: Settlement | null) => {
    setCurrent(row);
    if (!row) return setLines([]);
    const seq = ++loadSeq.current;
    setLinesLoading(true);
    const result = await getSettlementLines(row.id);
    if (seq !== loadSeq.current) return;
    setLines(result);
    setLinesLoading(false);
  };

  const total = useMemo(
    () =>
      rows.reduce(
        (t, r) => ({ sales: t.sales + r.sales, refund: t.refund + r.refund, fee: t.fee + r.fee, payout: t.payout + r.payout }),
        { sales: 0, refund: 0, fee: 0, payout: 0 },
      ),
    [rows],
  );

  const start = (a: Action) => {
    if (!checked.length) return toast.warning(`${a.title}할 정산을 체크하세요.`);
    const wrong = checked.filter((r) => !a.from.includes(r.status));
    if (wrong.length) {
      return toast.warning(`${a.title}할 수 없는 정산이 ${wrong.length}건 있습니다.`, {
        description: `${a.from.map((s) => statusLabel[s]).join('·')} 상태만 ${a.title}할 수 있습니다. (${wrong[0]!.id} ${statusLabel[wrong[0]!.status]})`,
      });
    }
    setMemo('');
    setMemoError(undefined);
    setAction(a);
  };

  const run = async () => {
    if (!action) return;
    if (action.needMemo && !memo.trim()) {
      setMemoError('보류 사유를 입력하세요.');
      return;
    }
    setBusy(true);
    try {
      const ids = checked.map((r) => r.id);
      await changeStatus(ids, action.status, memo.trim());
      toast.success(`${ids.length}건을 ${statusLabel[action.status]}(으)로 바꿨습니다.`);
      setAction(null);
      await search();
    } finally {
      setBusy(false);
    }
  };

  const checkedPayout = checked.reduce((s, r) => s + r.payout, 0);

  return (
    <div className="page">
      <PageHeader
        title="정산 관리"
        breadcrumb={['상품·정산', '정산 관리']}
        description="월별 거래처 판매 정산을 확정하고 지급을 처리합니다."
        extra={
          <Button icon={<Download />} onClick={() => master.current!.exportExcel({ fileName: `정산_${query.month ?? '전체'}`, sheetName: '정산' })}>
            엑셀 다운로드
          </Button>
        }
      />

      <SearchPanel aria-label="정산 조회조건" onSearch={() => void search()} onReset={() => setQuery(initialQuery)} loading={loading}>
        <FormField label="정산월" layout="horizontal" labelWidth={72}>
          <MonthPicker value={query.month} onChange={(v) => set('month', v)} max={latestMonth} />
        </FormField>
        <FormField label="거래처" layout="horizontal" labelWidth={72}>
          <Input value={query.partner} onChange={(e) => set('partner', e.target.value)} placeholder="거래처명 또는 사업자번호" allowClear />
        </FormField>
        <FormField label="상태" layout="horizontal" labelWidth={72}>
          <Select options={statusOptions} value={query.status} onChange={(v) => set('status', v)} placeholder="전체" allowClear />
        </FormField>
      </SearchPanel>

      <section className="settle-summary" aria-label="조회한 정산 합계">
        <dl>
          <div>
            <dt>판매액</dt>
            <dd>{won(total.sales)}</dd>
          </div>
          <div>
            <dt>반품</dt>
            <dd>{won(total.refund)}</dd>
          </div>
          <div>
            <dt>수수료</dt>
            <dd>{won(total.fee)}</dd>
          </div>
          <div className="is-strong">
            <dt>지급액</dt>
            <dd>{won(total.payout)}</dd>
          </div>
        </dl>
      </section>

      <MasterDetail
        masterTitle="거래처별 정산"
        masterCount={rows.length}
        masterExtra={
          <div className="settle-actions">
            {checked.length > 0 && (
              <span className="settle-checked">
                {checked.length}건 · {won(checkedPayout)}
              </span>
            )}
            {actions.map((a) => (
              <Button key={a.status} size="small" type={a.status === 'paid' ? 'primary' : undefined} danger={a.danger} onClick={() => start(a)}>
                {a.title}
              </Button>
            ))}
          </div>
        }
        master={
          <DataGrid
            ref={master}
            aria-label="거래처별 정산"
            columns={masterColumns}
            data={rows}
            rowKey="id"
            rowSelection
            summary
            loading={loading}
            height="100%"
            emptyText="조건에 맞는 정산이 없습니다."
            onSelectionChange={(_k, r) => setChecked(r)}
            onActiveRowChange={(row) => void openRow(row)}
          />
        }
        detailTitle={current ? `${current.partner} 판매 내역` : '판매 내역'}
        detailCount={current ? lines.length : undefined}
        detailExtra={
          current ? (
            <Button size="small" icon={<Download />} onClick={() => detail.current!.exportExcel({ fileName: `${current.id}_내역`, sheetName: '내역' })}>
              내역 엑셀
            </Button>
          ) : null
        }
        detail={
          <DataGrid
            ref={detail}
            aria-label="판매 내역"
            columns={lineColumns}
            data={lines}
            rowKey="id"
            rowNumber
            summary
            loading={linesLoading}
            height="100%"
            emptyText={current ? '판매 내역이 없습니다.' : '위 목록에서 정산을 고르면 판매 내역이 보입니다.'}
          />
        }
        height={720}
        ratio={[3, 2]}
      />

      <Dialog
        open={!!action}
        title={action?.title ?? ''}
        description={action ? `체크한 ${checked.length}건(지급액 ${won(checkedPayout)})을 ${statusLabel[action.status]}(으)로 바꿉니다.` : undefined}
        okText={action?.okText}
        okDanger={action?.danger}
        confirmLoading={busy}
        onClose={() => setAction(null)}
        onOk={run}
        width={440}
      >
        {action?.needMemo && (
          <FormField label="보류 사유" required error={memoError}>
            <Textarea
              rows={3}
              maxLength={200}
              showCount
              placeholder="예: 세금계산서 미수취"
              value={memo}
              onChange={(e) => {
                setMemo(e.target.value);
                setMemoError(undefined);
              }}
            />
          </FormField>
        )}
      </Dialog>
    </div>
  );
}
