import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { Button, Empty } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useState } from 'react';

interface Employee {
  id: string;
  name: string;
  dept: string;
}

interface Certificate {
  name: string;
  issuer: string;
  date: string;
}

const employeeColumns: GridColumn<Employee>[] = [
  { key: 'id', title: '사번', width: 100 },
  { key: 'name', title: '이름', width: 100 },
  { key: 'dept', title: '부서', width: 140 },
];

const certColumns: GridColumn<Certificate>[] = [
  { key: 'name', title: '자격증', width: 200 },
  { key: 'issuer', title: '발급 기관', width: 160 },
  { key: 'date', title: '취득일', type: 'date', width: 110 },
];

const employees: Employee[] = [
  { id: '2019031', name: '김민준', dept: '정보전략팀' },
  { id: '2021007', name: '이서연', dept: '인사팀' },
];
const certsById: Record<string, Certificate[]> = {
  '2019031': [
    { name: '정보처리기사', issuer: '한국산업인력공단', date: '2018-11-23' },
    { name: 'SQLD', issuer: '한국데이터산업진흥원', date: '2020-04-10' },
  ],
  '2021007': [],
};

/** 조회 전이나 조회 결과가 0건이면 마스터 행이 없다. 디테일은 무엇을 해야 하는지 안내하고 편집 버튼을 막는다. */
export default function NoSelection() {
  const [list, setList] = useState<Employee[]>([]);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [certs, setCerts] = useState<Certificate[]>([]);

  const detailEmpty = selected ? (
    <Empty size="small" description={`${selected.name} 님은 등록한 자격증이 없습니다.`} />
  ) : (
    <Empty size="small" image={null} description="위 사원 목록에서 사원을 고르면 자격증이 보입니다." />
  );

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button type="primary" onClick={() => setList(employees)}>
          조회
        </Button>
        <Button onClick={() => setList([])}>결과 비우기</Button>
      </div>
      <MasterDetail
        masterTitle="사원 목록"
        masterCount={list.length}
        master={
          <DataGrid
            aria-label="사원 목록"
            columns={employeeColumns}
            data={list}
            rowKey="id"
            height={130}
            emptyText={<Empty size="small" image={null} description="조회 버튼을 눌러 사원을 불러오세요." />}
            onActiveRowChange={(row) => {
              setSelected(row);
              setCerts(row ? (certsById[row.id] ?? []) : []);
            }}
          />
        }
        detailTitle={selected ? `자격증 — ${selected.name}` : '자격증'}
        detailCount={selected ? certs.length : undefined}
        detailExtra={
          <Button size="small" disabled={!selected}>
            자격증 추가
          </Button>
        }
        detail={<DataGrid aria-label="자격증" columns={certColumns} data={certs} rowKey="name" height={150} emptyText={detailEmpty} />}
      />
    </div>
  );
}
