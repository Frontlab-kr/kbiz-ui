import { Button } from '@kbiz-ui/react';

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2v8m0 0-3-3m3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function IconsDemo() {
  return (
    <div className="row">
      <Button icon={<DownloadIcon />}>엑셀 다운로드</Button>
      {/* 아이콘만 있는 버튼은 aria-label이 필수 */}
      <Button icon={<DownloadIcon />} aria-label="엑셀 다운로드" />
    </div>
  );
}
