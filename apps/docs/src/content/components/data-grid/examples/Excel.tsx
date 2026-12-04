import { DataGrid, type DataGridRef } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { useRef, useState } from 'react';
import { customerColumns, makeCustomers, type Customer } from './data';

const rows = makeCustomers(20);

export default function Excel() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <div style={{ display: 'flex', gap: 4 }}>
        <Button onClick={() => grid.current!.exportExcel({ fileName: '거래처목록', sheetName: '거래처' })}>엑셀 다운로드</Button>
        <Button onClick={() => fileInput.current!.click()}>엑셀 업로드</Button>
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
              setMessage(`${count}건을 신규 행으로 넣었습니다.`);
            } catch (err) {
              setMessage((err as Error).message);
            }
          }}
        />
      </div>
      <DataGrid ref={grid} aria-label="거래처 엑셀" columns={customerColumns} data={rows} rowKey="code" height={300} />
      <p role="status" style={{ margin: 0 }}>
        {message}
      </p>
    </div>
  );
}
