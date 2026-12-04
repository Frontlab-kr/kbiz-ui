import { Breadcrumb } from '@kbiz-ui/react';
import { useState } from 'react';

// 라우터를 쓰는 화면은 href 대신 onClick으로 이동한다(링크 모양의 버튼이 된다).
export default function Router() {
  const [last, setLast] = useState('없음');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Breadcrumb
        separator="/"
        aria-label="메뉴 경로"
        items={[
          { title: '구매관리', onClick: () => setLast('구매관리') },
          { title: '발주', onClick: () => setLast('발주') },
          { title: '발주 등록' },
        ]}
      />
      <p style={{ margin: 0 }}>마지막으로 누른 경로: {last}</p>
    </div>
  );
}
