import { Tabs, type TabItem } from '@kbiz-ui/react';
import { useRef, useState } from 'react';

const menus = ['주문 관리', '출고 관리', '재고 조회', '매출 현황'];

export default function Editable() {
  const [tabs, setTabs] = useState<TabItem[]>([
    { key: 'home', label: '홈', closable: false, children: <p>대시보드</p> },
    { key: 'customer', label: '거래처 관리', children: <p>거래처 관리 화면</p> },
  ]);
  const [active, setActive] = useState('customer');
  const next = useRef(0);

  return (
    <Tabs
      type="editable-card"
      aria-label="열린 화면"
      items={tabs}
      activeKey={active}
      onChange={setActive}
      onEdit={(key, action) => {
        if (action === 'remove') {
          // 열린 탭을 닫으면 Tabs가 이웃 탭으로 onChange를 먼저 부른다.
          setTabs((prev) => prev.filter((t) => t.key !== key));
          return;
        }
        const label = menus[next.current++ % menus.length];
        const newKey = `${label}-${next.current}`;
        setTabs((prev) => [...prev, { key: newKey, label, children: <p>{label} 화면</p> }]);
        setActive(newKey);
      }}
    />
  );
}
