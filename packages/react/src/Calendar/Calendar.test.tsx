import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Calendar, type CalendarEvent } from './Calendar';

const TODAY = '2026-12-05';
const events: CalendarEvent[] = [
  { key: 1, date: '2026-12-04', title: '주간 회의' },
  { key: 2, date: '2026-12-04', endDate: '2026-12-07', title: '김민준 휴가', color: 'success' },
  { key: 3, date: '2026-12-10', title: 'A' },
  { key: 4, date: '2026-12-10', title: 'B' },
  { key: 5, date: '2026-12-10', title: 'C' },
  { key: 6, date: '2026-12-10', title: 'D' },
  { key: 7, date: '2026-12-10', title: 'E' },
];

const cell = (name: RegExp | string) => screen.getByRole('gridcell', { name });

describe('Calendar', () => {
  it('제목·요일 머리·날짜 칸 이름(요일·일정 수)·오늘 표시', () => {
    render(<Calendar today={TODAY} events={events} />);
    const grid = screen.getByRole('grid', { name: '2026년 12월' });
    expect(within(grid).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['일', '월', '화', '수', '목', '금', '토']);
    expect(cell(/2026년 12월 4일 금요일\s*,\s*일정 2개/)).toBeInTheDocument();
    expect(cell(/2026년 12월 5일 토요일\s*,\s*일정 1개/)).toHaveAttribute('aria-current', 'date');
    // 오늘 칸이 Tab 진입점
    expect(cell(/12월 5일/)).toHaveAttribute('tabindex', '0');
  });

  it('여러 날 걸친 일정은 날마다 칩으로 반복된다', () => {
    render(<Calendar today={TODAY} events={events} />);
    for (const d of [4, 5, 6, 7]) expect(within(cell(new RegExp(`12월 ${d}일 `))).getByText('김민준 휴가')).toBeInTheDocument();
    expect(within(cell(/12월 8일 /)).queryByText('김민준 휴가')).not.toBeInTheDocument();
  });

  it('weekStartsOn=1이면 월요일부터', () => {
    render(<Calendar today={TODAY} weekStartsOn={1} />);
    expect(screen.getAllByRole('columnheader')[0]).toHaveTextContent('월');
    expect(screen.getAllByRole('row')[1]!.querySelector('td')).toHaveAttribute('data-date', '2026-11-30');
  });

  it('공휴일 이름을 보여 주고 함께 읽는다', () => {
    render(<Calendar today={TODAY} holidays={{ '2026-12-25': '성탄절' }} />);
    const c = cell(/2026년 12월 25일 금요일\s*성탄절/);
    expect(c).toHaveTextContent('성탄절');
  });

  it('방향키·Home·End·PageUp/Down으로 이동하고 Enter로 선택한다', async () => {
    const onSelect = vi.fn();
    const onMonthChange = vi.fn();
    render(<Calendar today={TODAY} onSelect={onSelect} onMonthChange={onMonthChange} />);
    await userEvent.tab(); // 이전 달
    await userEvent.tab(); // 오늘
    await userEvent.tab(); // 다음 달
    await userEvent.tab();
    expect(cell(/12월 5일/)).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(cell(/12월 6일/)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(cell(/12월 13일/)).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(cell(/12월 19일/)).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(cell(/12월 13일/)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith('2026-12-13');
    expect(cell(/12월 13일/)).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{PageDown}');
    expect(onMonthChange).toHaveBeenCalledWith('2027-01');
    expect(screen.getByRole('grid', { name: '2027년 1월' })).toBeInTheDocument();
    expect(cell(/2027년 1월 13일/)).toHaveFocus();
    await userEvent.keyboard('{PageUp}{PageUp}');
    expect(cell(/2026년 11월 13일/)).toHaveFocus();
  });

  it('달 경계를 방향키로 넘으면 달이 바뀐다', async () => {
    render(<Calendar today={TODAY} defaultValue="2026-12-01" />);
    cell(/12월 1일/).focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('grid', { name: '2026년 11월' })).toBeInTheDocument();
    expect(cell(/11월 30일/)).toHaveFocus();
  });

  it('이전·다음 달·오늘 버튼', async () => {
    render(<Calendar today={TODAY} defaultMonth="2026-03" />);
    await userEvent.click(screen.getByRole('button', { name: '다음 달' }));
    expect(screen.getByRole('grid', { name: '2026년 4월' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '이전 달' }));
    await userEvent.click(screen.getByRole('button', { name: '이전 달' }));
    expect(screen.getByRole('grid', { name: '2026년 2월' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '오늘' }));
    expect(screen.getByRole('grid', { name: '2026년 12월' })).toBeInTheDocument();
  });

  it('제어형 month는 onMonthChange로만 바뀐다', async () => {
    const onMonthChange = vi.fn();
    const { rerender } = render(<Calendar today={TODAY} month="2026-06" onMonthChange={onMonthChange} />);
    await userEvent.click(screen.getByRole('button', { name: '다음 달' }));
    expect(onMonthChange).toHaveBeenCalledWith('2026-07');
    expect(screen.getByRole('grid', { name: '2026년 6월' })).toBeInTheDocument();
    rerender(<Calendar today={TODAY} month="2026-07" onMonthChange={onMonthChange} />);
    expect(screen.getByRole('grid', { name: '2026년 7월' })).toBeInTheDocument();
  });

  it('칸을 누르면 선택, 일정 칩은 onEventClick만 부른다', async () => {
    const onSelect = vi.fn();
    const onEventClick = vi.fn();
    render(<Calendar today={TODAY} events={events} onSelect={onSelect} onEventClick={onEventClick} />);
    await userEvent.click(within(cell(/12월 4일/)).getByRole('button', { name: '주간 회의' }));
    expect(onEventClick).toHaveBeenCalledWith(events[0], '2026-12-04');
    expect(onSelect).not.toHaveBeenCalled();
    await userEvent.click(cell(/12월 4일/));
    expect(onSelect).toHaveBeenCalledWith('2026-12-04');
  });

  it('칩은 포커스된 칸 것만 Tab으로 닿는다', () => {
    render(<Calendar today={TODAY} defaultValue="2026-12-04" events={events} onEventClick={() => {}} />);
    expect(within(cell(/12월 4일/)).getByRole('button', { name: '주간 회의' })).toHaveAttribute('tabindex', '0');
    expect(within(cell(/12월 6일/)).getByRole('button', { name: '김민준 휴가' })).toHaveAttribute('tabindex', '-1');
  });

  it('maxEventsPerDay를 넘으면 +N개 버튼 → onMoreClick', async () => {
    const onMoreClick = vi.fn();
    render(<Calendar today={TODAY} events={events} maxEventsPerDay={2} onMoreClick={onMoreClick} />);
    const c = cell(/2026년 12월 10일 목요일\s*,\s*일정 5개/);
    expect(within(c).getAllByRole('listitem')).toHaveLength(2);
    await userEvent.click(within(c).getByRole('button', { name: '12월 10일 일정 3개 더 보기' }));
    expect(onMoreClick).toHaveBeenCalledWith('2026-12-10', events.slice(2));
  });

  it('onMoreClick이 없으면 +N개는 글자로만 보인다', () => {
    render(<Calendar today={TODAY} events={events} />);
    const c = cell(/12월 10일/);
    expect(c).toHaveTextContent('+2개');
    expect(within(c).queryByRole('button')).not.toBeInTheDocument();
  });

  it('dateCellRender 내용은 칸 설명으로 연결된다', () => {
    render(<Calendar today={TODAY} dateCellRender={(d) => (d === '2026-12-04' ? '1,200,000원' : null)} />);
    const c = cell(/12월 4일/);
    expect(c).toHaveAccessibleDescription('1,200,000원');
    expect(cell(/12월 3일/)).not.toHaveAttribute('aria-describedby');
  });

  it('제어형 value', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>('2026-12-01');
      return <Calendar today={TODAY} value={v} onSelect={setV} />;
    }
    render(<Controlled />);
    expect(cell(/12월 1일/)).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(cell(/12월 2일/));
    expect(cell(/12월 2일/)).toHaveAttribute('aria-selected', 'true');
    expect(cell(/12월 1일/)).toHaveAttribute('aria-selected', 'false');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <Calendar
        today={TODAY}
        events={events}
        holidays={{ '2026-12-25': '성탄절' }}
        onEventClick={() => {}}
        onMoreClick={() => {}}
        dateCellRender={(d) => (d.endsWith('5') ? '매출 100' : null)}
      />,
    );
    await expectNoA11yViolations(container);
  });
});
