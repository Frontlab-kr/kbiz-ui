import { Combobox, type ComboboxOption } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';

const all = ['(주)한빛상사', '대성물산(주)', '한국정밀', '한림유통', '삼우기공', '동해산업', '한솔테크'];

/** 서버 검색 흉내: 300ms 뒤 결과를 돌려준다. */
function searchCustomers(text: string): Promise<ComboboxOption[]> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(all.filter((n) => n.includes(text)).map((n) => ({ value: `C-${1000 + all.indexOf(n)}`, label: n }))), 300),
  );
}

export default function Server() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<ComboboxOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    searchCustomers(text).then((result) => {
      if (alive) {
        setOptions(result);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, [text]);

  return (
    <Combobox
      aria-label="거래처"
      options={options}
      filterOption={false}
      onSearch={setText}
      notFoundContent={loading ? '검색 중…' : '검색 결과가 없습니다.'}
      placeholder="거래처명 검색"
      style={{ width: 260 }}
    />
  );
}
