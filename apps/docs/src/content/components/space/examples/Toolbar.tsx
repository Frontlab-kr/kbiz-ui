import { Button, Space } from '@kbiz-ui/react';

export default function Toolbar() {
  return (
    <Space block justify="between" wrap>
      <span style={{ fontWeight: 600 }}>거래처 목록 (총 320건)</span>
      <Space role="group" aria-label="목록 편집">
        <Button size="small">행 추가</Button>
        <Button size="small" danger>
          행 삭제
        </Button>
        <Button size="small">엑셀 다운로드</Button>
      </Space>
    </Space>
  );
}
