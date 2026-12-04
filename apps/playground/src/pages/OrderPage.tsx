import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  Button,
  Card,
  DateRangePicker,
  Descriptions,
  Dialog,
  Drawer,
  FormField,
  Input,
  Segmented,
  Select,
  Steps,
  Tag,
  type TagColor,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  changeOrderStatus,
  type Order,
  type OrderQuery,
  type OrderStatus,
  payMethodOptions,
  searchFieldOptions,
  searchOrders,
  statusLabel,
  statusOptions,
} from '../mock/orders';
import type { PageProps } from '../routes';
import './order.css';
import { Download } from '@kbiz-ui/icons';

const emptyQuery: OrderQuery = { ordered: [null, null], field: 'orderNo', keyword: '', payMethod: null };
const tabs: Array<OrderStatus | 'all'> = ['all', 'paid', 'preparing', 'shipping', 'delivered', 'cancelRequested', 'returnRequested'];
const statusColor: Record<OrderStatus, TagColor> = {
  paid: 'info',
  preparing: 'primary',
  shipping: 'warning',
  delivered: 'success',
  cancelRequested: 'danger',
  returnRequested: 'danger',
  canceled: 'default',
};
const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 일괄 처리 동작: 바꿀 수 있는 원래 상태와 바뀔 상태 */
const actions = {
  prepare: { label: '상품준비로 변경', from: 'paid', to: 'preparing' },
  ship: { label: '배송중으로 변경', from: 'preparing', to: 'shipping' },
  cancel: { label: '취소 승인', from: 'cancelRequested', to: 'canceled' },
} as const satisfies Record<string, { label: string; from: OrderStatus; to: OrderStatus }>;
type ActionKey = keyof typeof actions;

export function OrderPage(_props: PageProps) {
  const toast = useToast();
  const grid = useRef<DataGridRef<Order>>(null);
  const [query, setQuery] = useState<OrderQuery>(emptyQuery);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<OrderStatus | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<{ action: ActionKey; rows: Order[] } | null>(null);
  const [saving, setSaving] = useState(false);
  const [detail, setDetail] = useState<Order | null>(null);
  // 그리드에서 입력한 송장번호. 상태 탭을 옮겨 data가 바뀌어도 입력값을 잃지 않게 따로 둔다.
  const invoices = useRef(new Map<string, string>());

  const set = <K extends keyof OrderQuery>(key: K, value: OrderQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async () => {
    setLoading(true);
    try {
      const result = await searchOrders(query);
      invoices.current.clear();
      setOrders(result);
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length };
    for (const o of orders) c[o.status] = (c[o.status] ?? 0) + 1;
    return c;
  }, [orders]);

  const view = useMemo(
    () =>
      orders
        .filter((o) => tab === 'all' || o.status === tab)
        .map((o) => (invoices.current.has(o.orderNo) ? { ...o, invoiceNo: invoices.current.get(o.orderNo)! } : o)),
    [orders, tab],
  );

  const columns: GridColumn<Order>[] = [
    {
      key: 'orderNo',
      title: '주문번호',
      width: 130,
      fixed: 'left',
      render: (_, row) => (
        <button type="button" tabIndex={-1} className="order-link" onClick={() => setDetail(row)}>
          {row.orderNo}
        </button>
      ),
    },
    { key: 'orderedAt', title: '주문일시', width: 150, align: 'center' },
    { key: 'buyer', title: '주문자', width: 80 },
    { key: 'productSummary', title: '상품명', width: 200 },
    { key: 'amount', title: '결제금액(원)', width: 110, type: 'number', summary: 'sum' },
    { key: 'payMethod', title: '결제수단', width: 90, type: 'select', options: payMethodOptions },
    { key: 'status', title: '상태', width: 84, type: 'select', options: statusOptions, render: (v) => <Tag color={statusColor[v as OrderStatus]}>{statusLabel[v as OrderStatus]}</Tag> },
    {
      key: 'invoiceNo',
      title: '송장번호',
      width: 140,
      // 상품준비 단계에서 미리 입력하고, 배송중에는 고칠 수 있다.
      editable: (r) => r.status === 'preparing' || r.status === 'shipping',
      validator: (v) => (v && !/^\d{10,14}$/.test(String(v)) ? '송장번호는 숫자 10~14자리입니다.' : undefined),
    },
  ];

  const run = (key: ActionKey) => {
    const action = actions[key];
    const rows = grid.current!.getSelectedRows();
    if (!rows.length) {
      toast.warning('처리할 주문을 체크하세요.');
      return;
    }
    const wrong = rows.filter((r) => r.status !== action.from);
    if (wrong.length) {
      toast.warning(`'${statusLabel[action.from]}' 상태인 주문만 ${action.label}할 수 있습니다.`, { description: `해당하지 않는 주문 ${wrong.length}건을 체크 해제하세요.` });
      return;
    }
    if (key === 'ship') {
      if (grid.current!.validate().length) return toast.error('송장번호 형식을 확인하세요.');
      const missing = rows.find((r) => !r.invoiceNo);
      if (missing) {
        toast.error('송장번호를 입력해야 배송중으로 바꿀 수 있습니다.', { description: `주문번호 ${missing.orderNo}` });
        grid.current!.focusCell(missing.orderNo, 'invoiceNo');
        return;
      }
    }
    setPending({ action: key, rows });
  };

  const confirm = async () => {
    if (!pending) return;
    const { action, rows } = pending;
    setSaving(true);
    try {
      const changed = await changeOrderStatus(
        rows.map((r) => ({ orderNo: r.orderNo, invoiceNo: action === 'ship' ? r.invoiceNo : undefined })),
        actions[action].to,
      );
      const map = new Map(changed.map((o) => [o.orderNo, o]));
      for (const o of changed) invoices.current.delete(o.orderNo);
      setOrders((prev) => prev.map((o) => map.get(o.orderNo) ?? o));
      toast.success(`${changed.length}건을 '${statusLabel[actions[action].to]}' 상태로 바꿨습니다.`);
      setPending(null);
    } finally {
      setSaving(false);
    }
  };

  const d = detail;
  return (
    <div className="page">
      <PageHeader
        title="주문 관리"
        breadcrumb={['회원·주문', '주문 관리']}
        extra={<Button icon={<Download />} onClick={() => grid.current!.exportExcel({ fileName: '주문목록', sheetName: '주문' })}>엑셀 다운로드</Button>}
      />

      <SearchPanel aria-label="주문 조회조건" onSearch={search} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <SearchPanel.Item span={2}>
          <FormField label="주문일" layout="horizontal" labelWidth={72}>
            <DateRangePicker value={query.ordered} onChange={(v) => set('ordered', v)} />
          </FormField>
        </SearchPanel.Item>
        <FormField label="결제수단" layout="horizontal" labelWidth={72}>
          <Select options={payMethodOptions} value={query.payMethod} onChange={(v) => set('payMethod', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="검색어" layout="horizontal" labelWidth={72}>
          <div className="order-keyword">
            <Select aria-label="검색 구분" options={searchFieldOptions} value={query.field} onChange={(v) => set('field', (v ?? 'orderNo') as OrderQuery['field'])} />
            <Input aria-label="검색어" value={query.keyword} onChange={(e) => set('keyword', e.target.value)} placeholder="검색어 입력" allowClear />
          </div>
        </FormField>
      </SearchPanel>

      <Card
        title="주문 목록"
        headingLevel={2}
        bodyPadding={false}
        className="order-card"
        extra={
          <div className="order-actions">
            <Button size="small" onClick={() => run('prepare')}>
              상품준비로 변경
            </Button>
            <Button size="small" onClick={() => run('ship')}>
              배송중으로 변경
            </Button>
            <Button size="small" danger onClick={() => run('cancel')}>
              취소 승인
            </Button>
          </div>
        }
      >
        <div className="order-tabs">
          <Segmented
            aria-label="주문 상태"
            value={tab}
            onChange={(v) => setTab(v as OrderStatus | 'all')}
            options={tabs.map((t) => ({ value: t, label: `${t === 'all' ? '전체' : statusLabel[t]} ${(counts[t] ?? 0).toLocaleString()}` }))}
          />
        </div>
        <DataGrid
          ref={grid}
          aria-label="주문 목록"
          columns={columns}
          data={view}
          rowKey="orderNo"
          rowSelection
          summary
          loading={loading}
          height={520}
          pagination={{ defaultPageSize: 50 }}
          onCellChange={(c) => invoices.current.set(c.rowKey, String(c.value ?? ''))}
          onRowDoubleClick={setDetail}
        />
      </Card>

      <Dialog
        open={!!pending}
        title={pending ? actions[pending.action].label : ''}
        description={pending ? `체크한 주문 ${pending.rows.length}건을 '${statusLabel[actions[pending.action].to]}' 상태로 바꿀까요?` : undefined}
        okText="변경"
        okDanger={pending?.action === 'cancel'}
        confirmLoading={saving}
        onClose={() => setPending(null)}
        onOk={confirm}
        width={420}
      />

      <Drawer open={!!d} onClose={() => setDetail(null)} title={d ? `주문 상세 ${d.orderNo}` : ''} width={600}>
        {d && (
          <div className="order-detail">
            <section aria-labelledby="order-items-title">
              <h3 id="order-items-title">주문 상품</h3>
              <table className="order-items">
                <thead>
                  <tr>
                    <th scope="col">상품명</th>
                    <th scope="col">옵션</th>
                    <th scope="col">수량</th>
                    <th scope="col">금액</th>
                  </tr>
                </thead>
                <tbody>
                  {d.items.map((it, k) => (
                    <tr key={k}>
                      <td>{it.product}</td>
                      <td>{it.option}</td>
                      <td className="order-num">{it.qty}</td>
                      <td className="order-num">{won(it.qty * it.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <Descriptions
              title="결제 정보"
              column={2}
              size="small"
              items={[
                { label: '상품 금액', children: won(d.amount) },
                { label: '배송비', children: won(d.shippingFee) },
                { label: '결제 금액', children: <strong>{won(d.amount + d.shippingFee)}</strong> },
                { label: '결제수단', children: d.payMethod },
                { label: '주문일시', children: d.orderedAt, span: 2 },
              ]}
            />
            <Descriptions
              title="배송지"
              column={1}
              size="small"
              labelWidth={90}
              items={[
                { label: '주문자', children: d.buyer },
                { label: '수령인', children: d.receiver },
                { label: '연락처', children: d.phone.replace(/-\d{4}-/, '-****-') },
                { label: '주소', children: d.address },
                { label: '송장번호', children: d.invoiceNo },
              ]}
            />
            <section aria-labelledby="order-history-title">
              <h3 id="order-history-title">상태 변경 이력</h3>
              <Steps
                aria-label="주문 상태 변경 이력"
                direction="vertical"
                size="small"
                current={d.history.length - 1}
                status={d.status === 'delivered' || d.status === 'canceled' ? 'finish' : 'process'}
                items={d.history.map((h) => ({ title: statusLabel[h.status], description: `${h.at.replaceAll('-', '.')} · ${h.by}` }))}
              />
            </section>
          </div>
        )}
      </Drawer>
    </div>
  );
}
