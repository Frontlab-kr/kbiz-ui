import { Avatar } from '@kbiz-ui/react';

const approvers = ['김민준', '이서연', '박지훈', '최유진', '정하은', '강도윤'];

export default function Group() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ minWidth: 72 }}>결재선</span>
        <Avatar.Group max={4} aria-label={`결재선 ${approvers.length}명: ${approvers.join(', ')}`}>
          {approvers.map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </Avatar.Group>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ minWidth: 72 }}>공동 담당</span>
        <Avatar.Group size="small">
          <Avatar name="한지민" />
          <Avatar name="오세훈" />
          <Avatar name="Emily Choi" />
        </Avatar.Group>
      </div>
    </div>
  );
}
