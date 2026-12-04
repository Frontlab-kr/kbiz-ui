import { Button, Empty, Input, Select } from '@kbiz-ui/react';
import { Search } from '@kbiz-ui/icons';
import { useState, type FormEvent } from 'react';

const customers = [
  { name: '(주)한빛상사', region: 'SEOUL' },
  { name: '대성물산(주)', region: 'BUSAN' },
  { name: '미래정밀', region: 'SEOUL' },
];
const regions = [
  { value: 'ALL', label: '전체' },
  { value: 'SEOUL', label: '서울' },
  { value: 'BUSAN', label: '부산' },
  { value: 'DAEGU', label: '대구' },
];

/** 조회 결과가 없으면 조건을 보여 주고, 조건 초기화 버튼으로 바로 다시 조회하게 한다. */
export default function NoResult() {
  const [keyword, setKeyword] = useState('정밀');
  const [region, setRegion] = useState<string | null>('BUSAN');
  const [query, setQuery] = useState({ keyword: '정밀', region: 'BUSAN' });

  const rows = customers.filter(
    (c) => c.name.includes(query.keyword) && (query.region === 'ALL' || c.region === query.region),
  );
  const search = (e: FormEvent) => {
    e.preventDefault();
    setQuery({ keyword: keyword.trim(), region: region ?? 'ALL' });
  };
  const reset = () => {
    setKeyword('');
    setRegion('ALL');
    setQuery({ keyword: '', region: 'ALL' });
  };

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 520 }}>
      <form onSubmit={search} role="search" aria-label="거래처 조회" style={{ display: 'flex', gap: 8 }}>
        <Input aria-label="거래처명" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="거래처명" />
        <Select aria-label="지역" options={regions} value={region} onChange={setRegion} />
        <Button type="primary" htmlType="submit" icon={<Search size={16} />}>
          조회
        </Button>
      </form>
      {/* 조회 뒤 건수를 화면 낭독기에 알린다. Empty 자체는 알림 영역이 아니다. */}
      <p role="status" style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>
        총 {rows.length}건
      </p>
      <div style={{ borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-muted)' }}>
        {rows.length > 0 ? (
          <ul style={{ margin: 0, padding: 16, listStyle: 'none', display: 'grid', gap: 6 }}>
            {rows.map((r) => (
              <li key={r.name}>{r.name}</li>
            ))}
          </ul>
        ) : (
          <Empty
            description={
              <>
                <strong>‘{query.keyword || '전체'}’</strong>, {regions.find((r) => r.value === query.region)?.label} 조건에 맞는 거래처가 없습니다.
                <br />
                검색어를 줄이거나 조건을 바꿔 보세요.
              </>
            }
          >
            <Button onClick={reset}>조건 초기화</Button>
          </Empty>
        )}
      </div>
    </div>
  );
}
