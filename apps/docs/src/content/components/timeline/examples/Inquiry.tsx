import { Timeline } from '@kbiz-ui/react';

const meta = {
  color: 'var(--kb-color-text-secondary)',
  fontSize: 'var(--kb-font-size-sm)',
};

export default function Inquiry() {
  return (
    <Timeline
      aria-label="문의 처리 이력(최신순)"
      reverse
      style={{ width: '100%', maxWidth: 560 }}
      items={[
        {
          label: '2026.12.02 09:03',
          color: 'gray',
          children: (
            <>
              문의 접수 — 세금계산서 재발행 요청
              <div style={meta}>고객 · (주)한빛상사 최지우</div>
            </>
          ),
        },
        {
          label: '2026.12.02 09:40',
          children: (
            <>
              담당자 배정 — 재무팀 한도윤
              <div style={meta}>자동 배정</div>
            </>
          ),
        },
        {
          label: '2026.12.02 14:15',
          children: (
            <>
              고객 답변 — 사업자등록번호 변경분 확인 요청
              <div style={meta}>재무팀 한도윤</div>
            </>
          ),
        },
        {
          label: '2026.12.03 11:02',
          color: 'success',
          statusText: '처리 완료',
          children: (
            <>
              처리 완료 — 수정 세금계산서 발행
              <div style={meta}>재무팀 한도윤</div>
            </>
          ),
        },
      ]}
    />
  );
}
