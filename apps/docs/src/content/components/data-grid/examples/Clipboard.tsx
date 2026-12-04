import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { useState } from 'react';
import { kindOptions, makeCustomers, type Customer } from './data';

const rows = makeCustomers(8);

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110 },
  { key: 'name', title: '거래처명', width: 150, editable: true },
  { key: 'kind', title: '구분', width: 80, type: 'select', options: kindOptions, editable: true },
  { key: 'limit', title: '여신한도', width: 140, type: 'number', editable: true },
  { key: 'since', title: '등록일', width: 110, type: 'date', editable: true },
];

/**
 * Ctrl+C: 현재 칸(행을 체크했으면 체크한 행 전체를 머리글과 함께) 복사.
 * Ctrl+V: 엑셀에서 복사한 범위를 현재 칸부터 붙여 넣는다. 편집할 수 없거나 형식이 틀린 칸은 건너뛴다.
 */
export default function Clipboard() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DataGrid
        aria-label="거래처 목록 (복사·붙여넣기)"
        columns={columns}
        data={rows}
        rowKey="code"
        rowSelection
        rowNumber
        height={320}
        onCellChange={(c) => setLog((l) => [`${c.rowKey} ${c.columnKey}: ${String(c.oldValue)} → ${String(c.value)}`, ...l].slice(0, 5))}
      />
      <pre style={{ margin: 0, minHeight: 60, fontSize: 12 }} aria-label="최근 변경">
        {log.join('\n') || '엑셀에서 두세 칸을 복사해 거래처명 칸에 붙여 넣어 보세요.'}
      </pre>
    </div>
  );
}
