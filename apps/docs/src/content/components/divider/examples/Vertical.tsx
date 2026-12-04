import { Divider } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <p style={{ margin: 0 }}>
      <a href="#vertical">수정</a>
      <Divider type="vertical" />
      <a href="#vertical">삭제</a>
      <Divider type="vertical" />
      <a href="#vertical">이력 보기</a>
    </p>
  );
}
