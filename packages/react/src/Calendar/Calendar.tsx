import { forwardRef, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { addDays, addMonths, dayOfWeek, daysInMonth, describeDate, parseISO, todayISO, WEEKDAYS } from '../DatePicker/date';
import { cx } from '../utils/cx';
import styles from './Calendar.module.css';

/** 일정 칩 색. Tag 색과 같은 의미로 쓴다. */
export type CalendarEventColor = 'default' | 'primary' | 'success' | 'warning' | 'danger';

export interface CalendarEvent {
  /** 고유 키 */
  key: string | number;
  /** 시작 날짜 (`YYYY-MM-DD`) */
  date: string;
  /** 끝 날짜 (`YYYY-MM-DD`). 있으면 시작~끝 날마다 칩을 반복해 보여 준다. */
  endDate?: string;
  /** 일정 이름 */
  title: string;
  /** 칩 색. @default 'primary' */
  color?: CalendarEventColor;
}

export interface CalendarProps {
  /** 선택된 날짜 (`YYYY-MM-DD`, 제어) */
  value?: string | null;
  /** 처음 선택된 날짜 (`YYYY-MM-DD`, 비제어) */
  defaultValue?: string | null;
  /** 날짜를 눌렀을 때(또는 Enter·Space). 선택한 날짜(`YYYY-MM-DD`)를 받는다. */
  onSelect?: (date: string) => void;
  /** 보이는 달 (`YYYY-MM`, 제어) */
  month?: string;
  /** 처음 보이는 달 (`YYYY-MM`, 비제어). 없으면 선택 날짜의 달, 그것도 없으면 오늘이 속한 달. */
  defaultMonth?: string;
  /** 보이는 달이 바뀔 때 (`YYYY-MM`) */
  onMonthChange?: (month: string) => void;
  /** 날짜 칸에 보여 줄 일정 목록 */
  events?: CalendarEvent[];
  /** 날짜 칸 안을 직접 그린다(매출 숫자 등). 일정 칩 아래에 붙는다. */
  dateCellRender?: (date: string) => ReactNode;
  /** 일정 칩을 눌렀을 때. 있으면 칩이 버튼이 된다. 두 번째 인자는 누른 칸의 날짜. */
  onEventClick?: (event: CalendarEvent, date: string) => void;
  /** 한 칸에 보여 줄 일정 수. 넘으면 "+N개"를 보여 준다. @default 3 */
  maxEventsPerDay?: number;
  /** "+N개"를 눌렀을 때. 없으면 "+N개"는 글자로만 보인다. 두 번째 인자는 그날 일정 전체. */
  onMoreClick?: (date: string, events: CalendarEvent[]) => void;
  /** 한 주의 첫 요일. 0 = 일요일, 1 = 월요일. @default 0 */
  weekStartsOn?: 0 | 1;
  /** 공휴일·회사 휴일 (`{ 'YYYY-MM-DD': '이름' }`). 빨간 글자로 보이고 이름이 함께 읽힌다. 공휴일 데이터는 내장하지 않는다. */
  holidays?: Record<string, string>;
  /** 오늘 날짜 (`YYYY-MM-DD`). 서버 기준 날짜를 쓸 때 넘긴다. @default 사용자 PC의 오늘 */
  today?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

const MONTH_RE = /^(\d{4})-(\d{2})$/;
const monthOf = (iso: string) => iso.slice(0, 7);
const isMonth = (m: string | undefined): m is string => !!m && MONTH_RE.test(m) && Number(m.slice(5)) >= 1 && Number(m.slice(5)) <= 12;

/** 그날에 걸친 일정 */
function eventsOn(events: CalendarEvent[] | undefined, date: string): CalendarEvent[] {
  if (!events) return [];
  return events.filter((e) => e.date <= date && date <= (e.endDate && e.endDate > e.date ? e.endDate : e.date));
}

/**
 * 월간 일정표. 그룹웨어 일정·휴가·배송 예정처럼 날짜별 내용을 한 달 판에 보여 준다.
 * 입력용 작은 달력은 DatePicker를 쓴다.
 *
 * 날짜 표는 WAI-ARIA 그리드 패턴을 따른다: 방향키로 날짜 이동, PageUp·PageDown으로 달 이동, Enter로 선택.
 */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  {
    value,
    defaultValue,
    onSelect,
    month,
    defaultMonth,
    onMonthChange,
    events,
    dateCellRender,
    onEventClick,
    maxEventsPerDay = 3,
    onMoreClick,
    weekStartsOn = 0,
    holidays,
    today: todayProp,
    id,
    className,
    style,
  },
  ref,
) {
  const today = todayProp && parseISO(todayProp) ? todayProp : todayISO();
  const [innerValue, setInnerValue] = useState<string | null>(defaultValue ?? null);
  const selected = value !== undefined ? value : innerValue;

  const [innerMonth, setInnerMonth] = useState<string>(() => {
    if (isMonth(defaultMonth)) return defaultMonth;
    const v = value ?? defaultValue;
    return v && parseISO(v) ? monthOf(v) : monthOf(today);
  });
  const viewMonth = isMonth(month) ? month : innerMonth;
  const year = Number(viewMonth.slice(0, 4));
  const mon = Number(viewMonth.slice(5));
  const first = `${viewMonth}-01`;

  const [focused, setFocused] = useState<string | null>(null);
  // 포커스 날짜가 보이는 달 밖이면 선택 날짜 → 오늘 → 1일 순으로 정한다.
  const active =
    focused && monthOf(focused) === viewMonth
      ? focused
      : selected && monthOf(selected) === viewMonth && parseISO(selected)
        ? selected
        : monthOf(today) === viewMonth
          ? today
          : first;

  const titleId = useId();
  const baseId = useId();
  const gridRef = useRef<HTMLTableElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLElement>(`td[data-date="${active}"]`)?.focus();
  }, [active]);

  const changeMonth = (next: string) => {
    if (next === viewMonth) return;
    if (!isMonth(month)) setInnerMonth(next);
    onMonthChange?.(next);
  };

  const select = (date: string) => {
    if (value === undefined) setInnerValue(date);
    onSelect?.(date);
  };

  const goTo = (date: string, focus: boolean) => {
    moveFocus.current = focus;
    setFocused(date);
    changeMonth(monthOf(date));
  };

  const offset = (dayOfWeek(first) - weekStartsOn + 7) % 7;
  const start = addDays(first, -offset);
  const weekCount = Math.ceil((offset + daysInMonth(year, mon)) / 7);
  const weeks: string[][] = [];
  for (let w = 0; w < weekCount; w++) {
    const week: string[] = [];
    for (let d = 0; d < 7; d++) week.push(addDays(start, w * 7 + d));
    weeks.push(week);
  }
  const order = Array.from({ length: 7 }, (_, i) => (i + weekStartsOn) % 7);

  const onKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    const target = e.target as HTMLElement;
    const onCell = target.tagName === 'TD';
    if ((e.key === 'Enter' || e.key === ' ') && onCell) {
      e.preventDefault();
      select(active);
      return;
    }
    const col = (dayOfWeek(active) - weekStartsOn + 7) % 7;
    const map: Record<string, () => string> = {
      ArrowLeft: () => addDays(active, -1),
      ArrowRight: () => addDays(active, 1),
      ArrowUp: () => addDays(active, -7),
      ArrowDown: () => addDays(active, 7),
      Home: () => addDays(active, -col),
      End: () => addDays(active, 6 - col),
      PageUp: () => addMonths(active, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(active, e.shiftKey ? 12 : 1),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    goTo(fn(), true);
  };

  return (
    <div ref={ref} id={id} className={cx(styles.root, className)} style={style}>
      <div className={styles.header}>
        <div id={titleId} className={styles.title} aria-live="polite">
          {year}년 {mon}월
        </div>
        <div className={styles.nav}>
          <IconButton size="small" label="이전 달" icon={<Chevron dir="left" />} onClick={() => goTo(addMonths(active, -1), false)} />
          <Button size="small" onClick={() => goTo(today, false)}>
            오늘
          </Button>
          <IconButton size="small" label="다음 달" icon={<Chevron dir="right" />} onClick={() => goTo(addMonths(active, 1), false)} />
        </div>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={titleId} className={styles.grid} onKeyDown={onKeyDown}>
        <thead>
          <tr>
            {order.map((w) => (
              <th key={w} scope="col" abbr={`${WEEKDAYS[w]}요일`} className={cx(styles.weekday, w === 0 && styles.sun, w === 6 && styles.sat)}>
                {WEEKDAYS[w]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((d) => {
                const p = parseISO(d)!;
                const dow = dayOfWeek(d);
                const inMonth = monthOf(d) === viewMonth;
                const holiday = holidays?.[d];
                const dayEvents = eventsOn(events, d);
                const shown = dayEvents.slice(0, Math.max(0, maxEventsPerDay));
                const hidden = dayEvents.length - shown.length;
                const custom = dateCellRender?.(d);
                const hasCustom = custom !== undefined && custom !== null && custom !== false;
                const isActive = d === active;
                const isSelected = d === selected;
                const customId = `${baseId}-${d}-c`;
                // 칸 이름은 내용에서 만든다(보이는 글자가 이름에 그대로 들어가게). 날짜 앞뒤 글자는 화면 낭독기에만 읽힌다.
                const describedBy = hasCustom ? customId : undefined;
                const weekday = describeDate(d).split(' ').pop();
                return (
                  <td
                    role="gridcell"
                    key={d}
                    data-date={d}
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isSelected}
                    aria-current={d === today ? 'date' : undefined}
                    aria-describedby={describedBy}
                    className={cx(styles.cell, !inMonth && styles.outside, isSelected && styles.selected)}
                    onClick={() => {
                      goTo(d, true);
                      select(d);
                    }}
                  >
                    <div className={styles.dayHead}>
                      <span
                        className={cx(
                          styles.dayNum,
                          inMonth && (dow === 0 || holiday) && styles.sun,
                          inMonth && dow === 6 && !holiday && styles.sat,
                          d === today && styles.today,
                        )}
                      >
                        <span aria-hidden="true">{p.day}</span>
                        <span className={styles.srOnly}>{`${p.year}년 ${p.month}월 ${p.day}일 ${weekday}`}</span>
                      </span>
                      {holiday && <span className={cx(styles.holiday, inMonth && styles.sun)}>{holiday}</span>}
                      {dayEvents.length > 0 && <span className={styles.srOnly}>{`, 일정 ${dayEvents.length}개`}</span>}
                    </div>
                    {shown.length > 0 && (
                      <ul className={styles.events}>
                        {shown.map((ev) => {
                          const end = ev.endDate && ev.endDate > ev.date ? ev.endDate : ev.date;
                          const chipClass = cx(
                            styles.chip,
                            styles[ev.color ?? 'primary'],
                            ev.date < d && styles.continuesBefore,
                            end > d && styles.continuesAfter,
                          );
                          return (
                            <li key={ev.key} className={styles.eventItem}>
                              {onEventClick ? (
                                <button
                                  type="button"
                                  className={chipClass}
                                  tabIndex={isActive ? 0 : -1}
                                  title={ev.title}
                                  onClick={(e: MouseEvent) => {
                                    e.stopPropagation();
                                    onEventClick(ev, d);
                                  }}
                                >
                                  {ev.title}
                                </button>
                              ) : (
                                <span className={chipClass} title={ev.title}>
                                  {ev.title}
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {hidden > 0 &&
                      (onMoreClick ? (
                        <button
                          type="button"
                          className={styles.more}
                          tabIndex={isActive ? 0 : -1}
                          aria-label={`${p.month}월 ${p.day}일 일정 ${hidden}개 더 보기`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onMoreClick(d, dayEvents);
                          }}
                        >
                          +{hidden}개
                        </button>
                      ) : (
                        <span className={styles.more}>+{hidden}개</span>
                      ))}
                    {hasCustom && (
                      <div id={customId} className={styles.custom}>
                        {custom}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d={dir === 'left' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
