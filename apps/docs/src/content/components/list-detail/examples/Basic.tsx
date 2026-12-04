import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { ListDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Customer {
  code: string;
  name: string;
  kind: string;
  manager: string;
  limit: number;
}

const kinds = [
  { value: 'B', label: '매입처' },
  { value: 'S', label: '매출처' },
];

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '코드', width: 80 },
  { key: 'name', title: '거래처명', width: 140 },
  { key: 'kind', title: '구분', type: 'select', options: kinds, width: 80 },
  { key: 'limit', title: '여신한도', type: 'number', width: 110 },
];

const data: Customer[] = [
  { code: 'C-001', name: '(주)한빛상사', kind: 'B', manager: '김민수', limit: 12500000 },
  { code: 'C-002', name: '대성물산(주)', kind: 'S', manager: '이서연', limit: 3280000 },
  { code: 'C-003', name: '가람유통', kind: 'S', manager: '박지훈', limit: 500000 },
];

export default function Basic() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const [current, setCurrent] = useState<{ key: string; row: Customer } | null>(null);
  const [changes, setChanges] = useState('');

  // 상세 폼을 고치면 그리드 행도 고친다(행 상태가 '수정'이 된다).
  const change = (patch: Partial<Customer>) => {
    if (!current) return;
    grid.current?.updateRow(current.key, patch);
    setCurrent({ ...current, row: { ...current.row, ...patch } });
  };

  return (
    <ListDetail
      listTitle="거래처 목록"
      listCount={data.length}
      list={
        <DataGrid
          ref={grid}
          aria-label="거래처 목록"
          columns={columns}
          data={data}
          rowKey="code"
          height={200}
          rowStatus
          onActiveRowChange={(row, key) => setCurrent(row && key ? { key, row } : null)}
        />
      }
      detailTitle="거래처 상세"
      detailExtra={
        <Button size="small" onClick={() => setChanges(JSON.stringify(grid.current?.getChanges().updated.map((c) => c.code)))}>
          변경 확인
        </Button>
      }
      detail={
        current ? (
          <div style={{ display: 'grid', gap: 8 }}>
            <FormField label="거래처명" layout="horizontal" labelWidth={72} required>
              <Input value={current.row.name} onChange={(e) => change({ name: e.target.value })} />
            </FormField>
            <FormField label="구분" layout="horizontal" labelWidth={72}>
              <Select value={current.row.kind} options={kinds} onChange={(kind) => change({ kind: kind ?? '' })} />
            </FormField>
            <FormField label="담당자" layout="horizontal" labelWidth={72}>
              <Input value={current.row.manager} onChange={(e) => change({ manager: e.target.value })} />
            </FormField>
            <FormField label="여신한도" layout="horizontal" labelWidth={72}>
              <NumberInput value={current.row.limit} min={0} suffix="원" onChange={(limit) => change({ limit: limit ?? 0 })} />
            </FormField>
            <p role="status" style={{ margin: 0 }}>
              {changes && <>수정된 행: <code>{changes}</code></>}
            </p>
          </div>
        ) : (
          <p>목록에서 거래처를 고르세요.</p>
        )
      }
    />
  );
}
