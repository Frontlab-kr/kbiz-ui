import { Timeline } from '@kbiz-ui/react';

const note = {
  color: 'var(--kb-color-text-secondary)',
  fontSize: 'var(--kb-font-size-sm)',
};

export default function Approval() {
  return (
    <Timeline
      aria-label="결재 진행"
      style={{ width: '100%', maxWidth: 520 }}
      items={[
        {
          label: '2026.12.01 09:12',
          color: 'gray',
          children: (
            <>
              <strong>기안</strong> 김민준 사원 · 영업1팀
            </>
          ),
        },
        {
          label: '2026.12.01 13:40',
          color: 'success',
          statusText: '승인',
          children: (
            <>
              <strong>승인</strong> 이서연 팀장
            </>
          ),
        },
        {
          label: '2026.12.02 10:05',
          color: 'danger',
          statusText: '반려',
          children: (
            <>
              <strong>반려</strong> 정하준 본부장
              <div style={note}>견적서 첨부 누락. 보완 후 재상신 바랍니다.</div>
            </>
          ),
        },
        {
          label: '2026.12.02 16:30',
          color: 'warning',
          statusText: '대기',
          children: (
            <>
              <strong>재상신 · 승인 대기</strong> 정하준 본부장
            </>
          ),
        },
      ]}
    />
  );
}
