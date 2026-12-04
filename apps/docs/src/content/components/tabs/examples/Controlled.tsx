import { Button, Tabs } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Controlled() {
  const [active, setActive] = useState('wait');
  return (
    <Tabs
      aria-label="결재 문서함"
      activeKey={active}
      onChange={setActive}
      activationMode="manual"
      tabBarExtraContent={<Button size="small">새로 고침</Button>}
      items={[
        { key: 'wait', label: '결재 대기 (3)', children: <p>결재할 문서 3건</p> },
        { key: 'progress', label: '진행 중', children: <p>결재가 진행 중인 문서</p> },
        { key: 'done', label: '완료', children: <p>결재가 끝난 문서</p> },
      ]}
    />
  );
}
