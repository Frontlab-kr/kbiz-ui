import { Input } from '@kbiz-ui/react';

const SearchIcon = (
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Affix() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="검색어" prefix={SearchIcon} placeholder="검색어" />
      <Input aria-label="담당자 이메일" suffix="@company.co.kr" />
      <Input aria-label="홈페이지" prefix="https://" />
    </div>
  );
}
