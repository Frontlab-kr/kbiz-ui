import { Button, Transfer, type TransferDirection } from '@kbiz-ui/react';
import { useState } from 'react';

const sites = [
  { key: 'seoul', title: '서울 본사' },
  { key: 'pangyo', title: '판교 연구소' },
  { key: 'busan', title: '부산 지사' },
  { key: 'daegu', title: '대구 지사' },
  { key: 'gwangju', title: '광주 지사' },
  { key: 'ochang', title: '오창 공장' },
];

export default function Controlled() {
  const [targetKeys, setTargetKeys] = useState<string[]>(['seoul']);
  const [last, setLast] = useState('');

  const handleChange = (keys: string[], direction: TransferDirection, moveKeys: string[]) => {
    setTargetKeys(keys);
    setLast(`${direction === 'right' ? '추가' : '제외'}: ${moveKeys.join(', ')}`);
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Transfer
        aria-label="출입 허용 사업장"
        dataSource={sites}
        titles={['사업장', '출입 허용']}
        targetKeys={targetKeys}
        onChange={handleChange}
        listHeight={200}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button size="small" onClick={() => setTargetKeys(sites.map((s) => s.key))}>
          모두 허용
        </Button>
        <Button size="small" onClick={() => setTargetKeys([])}>
          모두 해제
        </Button>
        <span>
          targetKeys: <code>{JSON.stringify(targetKeys)}</code>
        </span>
        {last && <span>마지막 변경 — {last}</span>}
      </div>
    </div>
  );
}
