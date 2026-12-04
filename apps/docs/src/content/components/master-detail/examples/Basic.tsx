import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Order {
  no: string;
  customer: string;
  date: string;
  amount: number;
}

interface OrderItem {
  seq: number;
  product: string;
  qty: number;
  price: number;
}

const orderColumns: GridColumn<Order>[] = [
  { key: 'no', title: '주문번호', width: 120 },
  { key: 'customer', title: '거래처', width: 160 },
  { key: 'date', title: '주문일', type: 'date', width: 110 },
  { key: 'amount', title: '주문금액', type: 'number', width: 130 },
];

const itemColumns: GridColumn<OrderItem>[] = [
  { key: 'seq', title: '순번', type: 'number', width: 60 },
  { key: 'product', title: '품목', width: 180, editable: true, required: true },
  { key: 'qty', title: '수량', type: 'number', width: 80, editable: true, summary: 'sum' },
  { key: 'price', title: '단가', type: 'number', width: 110, editable: true },
];

const orders: Order[] = [
  { no: 'SO-2612-001', customer: '(주)한빛상사', date: '2026-12-01', amount: 1830000 },
  { no: 'SO-2612-002', customer: '대성물산(주)', date: '2026-12-02', amount: 420000 },
];

// 실제 화면에서는 마스터 행이 바뀔 때 서버에서 조회한다.
const itemsByOrder: Record<string, OrderItem[]> = {
  'SO-2612-001': [
    { seq: 1, product: 'A4 복사용지', qty: 30, price: 25000 },
    { seq: 2, product: '토너 카트리지', qty: 12, price: 90000 },
  ],
  'SO-2612-002': [{ seq: 1, product: '사무용 의자', qty: 2, price: 210000 }],
};
const empty: OrderItem[] = [];

export default function Basic() {
  const detail = useRef<DataGridRef<OrderItem>>(null);
  const [items, setItems] = useState<OrderItem[]>(empty);

  return (
    <MasterDetail
      masterTitle="주문 목록"
      masterCount={orders.length}
      master={
        <DataGrid
          aria-label="주문 목록"
          columns={orderColumns}
          data={orders}
          rowKey="no"
          height={150}
          onActiveRowChange={(_, key) => setItems((key && itemsByOrder[key]) || empty)}
        />
      }
      detailTitle="주문 품목"
      detailCount={items.length}
      detailExtra={
        <>
          <Button size="small" onClick={() => detail.current?.addRow({ seq: items.length + 1, qty: 1, price: 0 })}>
            행 추가
          </Button>
          <Button size="small" onClick={() => detail.current?.deleteRows()}>
            행 삭제
          </Button>
        </>
      }
      detail={
        <DataGrid
          ref={detail}
          aria-label="주문 품목"
          columns={itemColumns}
          data={items}
          rowKey={(r) => String(r.seq)}
          rowSelection
          summary
          height={180}
        />
      }
    />
  );
}
