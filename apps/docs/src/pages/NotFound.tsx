import { Link } from 'react-router';

export function NotFound() {
  return (
    <>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p className="lead">주소가 바뀌었거나 없는 문서입니다.</p>
      <p>
        <Link to="/">처음으로</Link> · <Link to="/docs/introduction">가이드 보기</Link>
      </p>
    </>
  );
}
