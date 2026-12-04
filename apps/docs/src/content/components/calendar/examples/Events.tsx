import { Calendar, type CalendarEvent } from '@kbiz-ui/react';
import { useState } from 'react';

const events: CalendarEvent[] = [
  { key: 'w1', date: '2026-12-07', title: '주간 업무 회의', color: 'default' },
  { key: 'w2', date: '2026-12-14', title: '주간 업무 회의', color: 'default' },
  { key: 'w3', date: '2026-12-21', title: '주간 업무 회의', color: 'default' },
  { key: 'v1', date: '2026-12-09', endDate: '2026-12-11', title: '김민준 연차', color: 'success' },
  { key: 'v2', date: '2026-12-28', endDate: '2026-12-31', title: '이서연 연차', color: 'success' },
  { key: 'r1', date: '2026-12-15', title: '4분기 실적 보고', color: 'primary' },
  { key: 'd1', date: '2026-12-15', title: '협력사 계약 마감', color: 'danger' },
  { key: 'e1', date: '2026-12-15', title: '보안 교육(온라인)', color: 'warning' },
  { key: 'e2', date: '2026-12-15', title: '팀 회식', color: 'default' },
  { key: 's1', date: '2026-12-24', title: '시스템 정기 점검 22:00', color: 'warning' },
];

export default function Events() {
  const [message, setMessage] = useState('일정이나 "+N개"를 눌러 보세요.');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Calendar
        defaultMonth="2026-12"
        events={events}
        maxEventsPerDay={3}
        onEventClick={(event, date) => setMessage(`${date} · ${event.title} 상세 열기`)}
        onMoreClick={(date, list) => setMessage(`${date} 일정 ${list.length}건 목록 열기`)}
      />
      <p style={{ margin: 0 }} aria-live="polite">
        {message}
      </p>
    </div>
  );
}
