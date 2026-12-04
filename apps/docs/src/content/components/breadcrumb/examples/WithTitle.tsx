import { Breadcrumb } from '@kbiz-ui/react';

/** 화면 머리글 안에서 쓰는 모양. 경로가 길어지면 줄바꿈되고, 화면 제목은 제목 요소로 따로 둔다(실제 화면에서는 h1). */
export default function WithTitle() {
  return (
    <header style={{ display: 'grid', gap: 4, width: '100%', maxWidth: 420 }}>
      <Breadcrumb
        items={[
          { title: '홈', href: '#with-title' },
          { title: '인사관리', href: '#with-title' },
          { title: '근태관리', href: '#with-title' },
          { title: '연차·휴가 사용 현황(부서별 월간 집계)', href: '#with-title' },
          { title: '개인별 상세' },
        ]}
      />
      <h3 style={{ margin: 0, fontSize: 'var(--kb-font-size-2xl)', fontWeight: 700 }}>개인별 연차 사용 상세</h3>
    </header>
  );
}
