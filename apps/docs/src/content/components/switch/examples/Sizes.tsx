import { Switch } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <Switch defaultChecked>기본</Switch>
      <Switch size="small" defaultChecked>
        작게
      </Switch>
      <Switch disabled>비활성</Switch>
      <Switch disabled defaultChecked>
        켜짐 비활성
      </Switch>
    </div>
  );
}
