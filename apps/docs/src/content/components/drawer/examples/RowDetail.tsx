import { Button, Descriptions, Drawer, Tag } from '@kbiz-ui/react';
import { useState } from 'react';

interface Claim {
  no: string;
  employee: string;
  dept: string;
  date: string;
  amount: number;
  purpose: string;
  status: '승인' | '대기';
}

const claims: Claim[] = [
  { no: 'EX-2612-0041', employee: '김민준', dept: '영업1팀', date: '2026-12-02', amount: 184000, purpose: '거래처 미팅 식대', status: '대기' },
  { no: 'EX-2612-0042', employee: '이서연', dept: '구매팀', date: '2026-12-03', amount: 56500, purpose: '시외 출장 교통비', status: '승인' },
  { no: 'EX-2612-0043', employee: '박지호', dept: '총무팀', date: '2026-12-04', amount: 329000, purpose: '사무용품 구입', status: '대기' },
];

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;
const dot = (d: string) => d.replaceAll('-', '.');

/** 목록에서 한 건을 눌러 읽기 전용 상세를 연다. 고칠 때만 "수정"으로 넘어간다. */
export default function RowDetail() {
  const [selected, setSelected] = useState<Claim | null>(null);
  return (
    <>
      <table style={{ borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums' }}>
        <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>경비 청구 목록</caption>
        <thead>
          <tr>
            {['청구번호', '청구자', '금액', '상태'].map((h) => (
              <th key={h} scope="col" style={{ textAlign: 'left', padding: '6px 16px 6px 0' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {claims.map((c) => (
            <tr key={c.no}>
              <td style={{ padding: '6px 16px 6px 0' }}>
                {/* 행 전체가 아니라 번호를 버튼으로 둬야 키보드로 열 수 있다. */}
                <Button type="link" size="small" onClick={() => setSelected(c)}>
                  {c.no}
                </Button>
              </td>
              <td style={{ padding: '6px 16px 6px 0' }}>{c.employee}</td>
              <td style={{ padding: '6px 16px 6px 0', textAlign: 'right' }}>{won(c.amount)}</td>
              <td style={{ padding: '6px 0' }}>
                <Tag color={c.status === '승인' ? 'success' : 'default'}>{c.status}</Tag>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected ? `경비 청구 상세 — ${selected.no}` : '경비 청구 상세'}
        description={selected ? `${selected.dept} ${selected.employee} · ${dot(selected.date)} 청구` : undefined}
        width={420}
        extra={
          <Button size="small" disabled={selected?.status === '승인'}>
            수정
          </Button>
        }
      >
        {selected && (
          <Descriptions
            column={1}
            size="small"
            items={[
              { key: 'no', label: '청구번호', children: selected.no },
              { key: 'employee', label: '청구자', children: `${selected.employee} (${selected.dept})` },
              { key: 'date', label: '청구일', children: dot(selected.date) },
              { key: 'amount', label: '금액', children: won(selected.amount) },
              { key: 'purpose', label: '사용 목적', children: selected.purpose },
              { key: 'status', label: '상태', children: selected.status },
            ]}
          />
        )}
      </Drawer>
    </>
  );
}
