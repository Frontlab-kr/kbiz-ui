import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button, ToastProvider, useToast } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Receipt {
  no: string;
  supplier: string;
  date: string;
}

interface ReceiptItem {
  seq: number;
  product: string;
  qty: number;
  location: string;
}

const receiptColumns: GridColumn<Receipt>[] = [
  { key: 'no', title: '입고번호', width: 130 },
  { key: 'supplier', title: '공급처', width: 160 },
  { key: 'date', title: '입고일', type: 'date', width: 110 },
];

const itemColumns: GridColumn<ReceiptItem>[] = [
  { key: 'seq', title: '순번', type: 'number', width: 60 },
  { key: 'product', title: '품목', width: 170, editable: true, required: true },
  { key: 'qty', title: '입고 수량', type: 'number', width: 100, editable: true, required: true, summary: 'sum' },
  { key: 'location', title: '적치 위치', width: 110, editable: true },
];

const receipts: Receipt[] = [
  { no: 'GR-2612-0101', supplier: '동아제지(주)', date: '2026-12-03' },
  { no: 'GR-2612-0102', supplier: '세진전자', date: '2026-12-04' },
];

/** 서버라고 생각한다. 저장하면 여기에 반영된다. */
const server: Record<string, ReceiptItem[]> = {
  'GR-2612-0101': [
    { seq: 1, product: 'A4 복사용지 80g', qty: 120, location: 'A-01-03' },
    { seq: 2, product: 'A3 복사용지 80g', qty: 40, location: 'A-01-04' },
  ],
  'GR-2612-0102': [{ seq: 1, product: '무선 마우스', qty: 30, location: 'C-02-01' }],
};

function Screen() {
  const toast = useToast();
  const detail = useRef<DataGridRef<ReceiptItem>>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [items, setItems] = useState<ReceiptItem[]>([]);
  const [dirty, setDirty] = useState(0);

  const changeMaster = (key: string | null) => {
    // 실제 화면에서는 Dialog로 "저장하지 않은 변경이 있습니다. 이동할까요?"를 묻는다.
    if (dirty > 0) toast.warning(`저장하지 않은 변경 ${dirty}건을 버렸습니다.`);
    setCurrent(key);
    setItems(key ? (server[key] ?? []) : []);
  };

  const addRow = () => {
    const max = Math.max(0, ...(detail.current?.getData() ?? []).map((r) => r.seq));
    detail.current?.addRow({ seq: max + 1, qty: 0, location: '' });
  };

  const save = () => {
    const grid = detail.current;
    if (!grid || !current) return;
    if (!grid.hasChanges()) {
      toast.info('변경한 내용이 없습니다.');
      return;
    }
    // 1) 검사: 오류가 있으면 첫 오류 칸으로 포커스가 간다.
    const errors = grid.validate();
    if (errors.length > 0) {
      toast.error(`${errors.length}개 칸을 확인하세요.`, { description: `${errors[0]!.title}: ${errors[0]!.message}` });
      return;
    }
    // 2) 변경분만 서버로 보낸다(신규·수정·삭제).
    const { created, updated, deleted } = grid.getChanges();
    server[current] = grid.getData();
    // 3) 저장이 끝나면 현재 값을 원본으로 삼는다.
    grid.commit();
    toast.success(`신규 ${created.length}건, 수정 ${updated.length}건, 삭제 ${deleted.length}건을 저장했습니다.`);
  };

  return (
    <MasterDetail
      masterTitle="입고 목록"
      masterCount={receipts.length}
      master={
        <DataGrid
          aria-label="입고 목록"
          columns={receiptColumns}
          data={receipts}
          rowKey="no"
          height={130}
          onActiveRowChange={(_, key) => changeMaster(key)}
        />
      }
      detailTitle={current ? `입고 품목 (${current})` : '입고 품목'}
      detailCount={items.length}
      detailExtra={
        <>
          <Button size="small" onClick={addRow}>
            행 추가
          </Button>
          <Button size="small" onClick={() => detail.current?.deleteRows()}>
            행 삭제
          </Button>
          <Button size="small" disabled={dirty === 0} onClick={() => detail.current?.revert()}>
            취소
          </Button>
          <Button size="small" type="primary" onClick={save}>
            저장{dirty > 0 ? ` (${dirty})` : ''}
          </Button>
        </>
      }
      detail={
        <DataGrid
          ref={detail}
          aria-label="입고 품목"
          columns={itemColumns}
          data={items}
          rowKey={(r) => String(r.seq)}
          rowSelection
          summary
          height={190}
          onRowsChange={(rows) => setDirty(rows.filter((r) => r.status).length)}
        />
      }
    />
  );
}

export default function SaveFlow() {
  return (
    <ToastProvider>
      <Screen />
    </ToastProvider>
  );
}
