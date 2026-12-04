import { Space } from '@kbiz-ui/react';

export default function Split() {
  return (
    <Space split="|" size="middle">
      <a href="#split">공지사항</a>
      <a href="#split">사용 안내</a>
      <a href="#split">문의하기</a>
    </Space>
  );
}
