import { MonthPicker } from '@kbiz-ui/react';
import { useId, useState } from 'react';

/** 두 월 사이의 개월 수(양 끝 포함) */
function monthsBetween(start: string, end: string) {
  const toIndex = (m: string) => Number(m.slice(0, 4)) * 12 + Number(m.slice(5, 7));
  return toIndex(end) - toIndex(start) + 1;
}

/**
 * 시작~종료 월. 시작의 max는 종료, 종료의 min은 시작으로 묶어 거꾸로 된 기간을 막는다.
 * 기간은 최대 12개월로 제한한다.
 */
export default function Range() {
  const labelId = useId();
  const [start, setStart] = useState<string | null>('2026-01');
  const [end, setEnd] = useState<string | null>('2026-06');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <span id={labelId} style={{ fontWeight: 700 }}>
        매출 집계 기간
      </span>
      <div role="group" aria-labelledby={labelId} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <MonthPicker aria-label="시작월" value={start} onChange={setStart} max={end ?? undefined} style={{ width: 130 }} />
        <span aria-hidden="true">~</span>
        <MonthPicker aria-label="종료월" value={end} onChange={setEnd} min={start ?? undefined} style={{ width: 130 }} />
      </div>
      <p style={{ margin: 0 }} role="status">
        {start && end ? `${monthsBetween(start, end)}개월` : '기간을 모두 고르세요.'}
      </p>
    </div>
  );
}
