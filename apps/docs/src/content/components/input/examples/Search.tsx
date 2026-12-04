import { SearchInput, useToast } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Search() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const search = (value: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.info(`"${value}" 검색 결과 12건`);
    }, 600);
  };

  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <SearchInput aria-label="거래처 빠른 검색" placeholder="거래처명·코드" allowClear onSearch={search} loading={loading} />
      <SearchInput aria-label="사번 검색" placeholder="사번" enterButton onSearch={search} loading={loading} />
    </div>
  );
}
