import { Button, Tooltip } from '@kbiz-ui/react';

export default function Placement() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Tooltip title="위" placement="top">
        <Button>top</Button>
      </Tooltip>
      <Tooltip title="아래" placement="bottom">
        <Button>bottom</Button>
      </Tooltip>
      <Tooltip title="왼쪽" placement="left">
        <Button>left</Button>
      </Tooltip>
      <Tooltip title="오른쪽" placement="right">
        <Button>right</Button>
      </Tooltip>
    </div>
  );
}
