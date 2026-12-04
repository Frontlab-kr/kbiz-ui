import { Breadcrumb, Button, Dropdown } from '@kbiz-ui/react';
import { useState } from 'react';

const screens = [
  { key: 'customer', label: '거래처 관리' },
  { key: 'product', label: '품목 관리' },
  { key: 'price', label: '단가 관리' },
  { key: 'warehouse', label: '창고 관리' },
];

/** 중간 단계를 메뉴 버튼으로 만들어, 같은 메뉴의 다른 화면으로 바로 옮겨 가게 한다. */
export default function Siblings() {
  const [current, setCurrent] = useState('customer');
  const currentLabel = screens.find((s) => s.key === current)?.label;
  return (
    <Breadcrumb
      items={[
        { title: '홈', href: '#siblings' },
        { title: '영업관리', href: '#siblings' },
        {
          title: (
            <Dropdown menu={{ items: screens.filter((s) => s.key !== current), onClick: ({ key }) => setCurrent(key) }}>
              {/* 메뉴 버튼(aria-haspopup)으로 읽힌다. 화살표는 장식이다. */}
              <Button type="text" size="small">
                기준정보 <span aria-hidden="true">▾</span>
              </Button>
            </Dropdown>
          ),
        },
        { title: currentLabel },
      ]}
    />
  );
}
