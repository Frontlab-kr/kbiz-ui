import { Divider } from '@kbiz-ui/react';

/** 게시글·문서 머리글의 작성 정보. 짧은 항목 사이에 세로 줄을 넣는다. */
export default function Meta() {
  return (
    <article style={{ width: '100%', maxWidth: 480 }}>
      <h3 style={{ margin: '0 0 6px', fontWeight: 700 }}>[공지] 2026년 연말정산 서류 제출 안내</h3>
      <p style={{ margin: 0, color: 'var(--kb-color-text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
        <span>인사팀 김민준</span>
        <Divider type="vertical" />
        <span>2026.12.04(금)</span>
        <Divider type="vertical" />
        <span>조회 1,284</span>
      </p>
    </article>
  );
}
