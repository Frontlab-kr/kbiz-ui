import { Avatar } from '@kbiz-ui/react';

// 망분리 환경을 위해 외부 주소 대신 data URI 그림을 쓴다. 실제로는 사내 서버의 사진 주소를 넣는다.
const photo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#c9e2ff"/>' +
      '<circle cx="20" cy="16" r="7" fill="#1957c2"/><path d="M6 40c0-8 6-13 14-13s14 5 14 13z" fill="#1957c2"/></svg>',
  );

const Building = (
  <svg viewBox="0 0 24 24">
    <path d="M4 21V5l8-3v19M12 21V9l8 3v9M2 21h20M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Basic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <Avatar src={photo} name="김민준" />
      <Avatar name="이서연" />
      <Avatar name="남궁민수" />
      <Avatar name="Daniel Park" />
      {/* 사진을 불러오지 못하면 이름 글자로 바뀐다. */}
      <Avatar src="/no-such-photo.png" name="박지훈" />
      <Avatar alt="퇴사자" />
      <Avatar alt="시스템 계정" shape="square" color="gray" icon={Building} />
    </div>
  );
}
