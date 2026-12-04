import { Button, Space } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <Space direction="vertical" size="large">
      <Space size="small">
        <Button>small</Button>
        <Button>4px</Button>
      </Space>
      <Space>
        <Button>middle</Button>
        <Button>6px</Button>
      </Space>
      <Space size="large">
        <Button>large</Button>
        <Button>12px</Button>
      </Space>
      <Space size={24}>
        <Button>숫자</Button>
        <Button>24px</Button>
      </Space>
    </Space>
  );
}
