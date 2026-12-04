import { Button } from '@kbiz-ui/react';

/** 거래처 관리 화면. 컴포넌트가 준비되는 대로 채운다. */
export function App() {
  return (
    <main className="page" data-density="compact">
      <header className="page-header">
        <h1>거래처 관리</h1>
        <div className="actions">
          <Button type="primary">조회</Button>
          <Button>신규</Button>
          <Button>저장</Button>
          <Button danger>삭제</Button>
          <Button>엑셀</Button>
        </div>
      </header>
      <p className="todo">조회조건 영역 · 그리드 · 상세 폼은 다음 단계에서 추가합니다.</p>
    </main>
  );
}
