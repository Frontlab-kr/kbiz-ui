import { Avatar } from '@kbiz-ui/react';

export default function SizeShape() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name="최유진" size="small" />
        <Avatar name="최유진" />
        <Avatar name="최유진" size="large" />
        <Avatar name="최유진" size={56} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name="재무팀" shape="square" size="small" color="blue" />
        <Avatar name="재무팀" shape="square" color="blue" />
        <Avatar name="재무팀" shape="square" size="large" color="blue" />
        <Avatar name="재무팀" shape="square" size={56} color="blue" />
      </div>
    </div>
  );
}
