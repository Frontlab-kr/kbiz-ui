import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { useRef, useState } from 'react';
import { kindOptions, makeCustomers, type Customer } from './data';

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110 },
  { key: 'name', title: '거래처명', width: 160, editable: true, required: true },
  { key: 'kind', title: '구분', width: 90, type: 'select', options: kindOptions, editable: true },
  { key: 'limit', title: '여신한도', width: 130, type: 'number', editable: true, summary: 'sum' },
  { key: 'since', title: '등록일', width: 120, type: 'date', editable: true },
  { key: 'active', title: '사용', width: 64, type: 'checkbox', editable: true },
];

const initial = makeCustomers(6);

export default function Editing() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const [result, setResult] = useState('');

  const save = () => {
    const errors = grid.current!.validate();
    if (errors.length) {
      setResult(`입력 오류 ${errors.length}건: ${errors[0]!.message}`);
      return;
    }
    const changes = grid.current!.getChanges();
    setResult(JSON.stringify(changes, null, 2));
    grid.current!.commit(); // 서버 저장이 끝났다고 가정
  };

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <div style={{ display: 'flex', gap: 4 }}>
        <Button onClick={() => grid.current!.addRow()}>행 추가</Button>
        <Button danger onClick={() => grid.current!.deleteRows()}>
          행 삭제
        </Button>
        <Button onClick={() => grid.current!.revert()}>취소</Button>
        <Button type="primary" onClick={save}>
          저장
        </Button>
      </div>
      <DataGrid
        ref={grid}
        aria-label="거래처 편집"
        columns={columns}
        data={initial}
        rowKey="code"
        rowSelection
        summary
        height={300}
        newRow={() => ({ code: '(자동)', kind: 'B' as const, limit: 0, active: true })}
      />
      <pre role="status" style={{ margin: 0, maxHeight: 200, overflow: 'auto', fontSize: 12 }}>
        {result}
      </pre>
    </div>
  );
}
