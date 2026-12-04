import { describe, expect, it } from 'vitest';
import { formatTime, formatTimeTyping, parseTime, parseTimeInput, segmentAt, stepTime } from './time';

describe('time', () => {
  it('값을 읽고 표시한다', () => {
    expect(parseTime('09:30')).toEqual({ hour: 9, minute: 30, second: 0 });
    expect(parseTime('24:00')).toBeNull();
    expect(formatTime('14:05')).toBe('14:05');
    expect(formatTime('14:05:09', 'HH:mm:ss')).toBe('14:05:09');
    expect(formatTime('14:05', 'HH:mm', true)).toBe('오후 02:05');
    expect(formatTime('00:10', 'HH:mm', true)).toBe('오전 12:10');
    expect(formatTime('12:00', 'HH:mm', true)).toBe('오후 12:00');
  });

  it('입력한 글자를 값으로', () => {
    expect(parseTimeInput('0930')).toBe('09:30');
    expect(parseTimeInput('930')).toBe('09:30');
    expect(parseTimeInput('9:3')).toBe('09:03');
    expect(parseTimeInput('2400')).toBeNull();
    expect(parseTimeInput('0960')).toBeNull();
    expect(parseTimeInput('093015', 'HH:mm:ss')).toBe('09:30:15');
    expect(parseTimeInput('09:30', 'HH:mm:ss')).toBe('09:30:00');
    expect(parseTimeInput('오후 2:30')).toBe('14:30');
    expect(parseTimeInput('오전 12:05')).toBe('00:05');
    expect(parseTimeInput('2:30 PM')).toBe('14:30');
    expect(parseTimeInput('오후 13:00')).toBeNull();
    expect(parseTimeInput('12')).toBeNull();
  });

  it('입력 중 콜론을 넣는다', () => {
    expect(formatTimeTyping('09')).toBe('09');
    expect(formatTimeTyping('093')).toBe('09:3');
    expect(formatTimeTyping('0930')).toBe('09:30');
    expect(formatTimeTyping('09301')).toBe('09:30');
    expect(formatTimeTyping('09301', 'HH:mm:ss')).toBe('09:30:1');
    expect(formatTimeTyping('09:')).toBe('09:');
    expect(formatTimeTyping('9:3')).toBe('9:3');
  });

  it('부분 단위로 올리고 내린다', () => {
    const p = { hour: 23, minute: 55, second: 0 };
    expect(stepTime(p, 'hour', 1).hour).toBe(0);
    expect(stepTime(p, 'minute', 10).minute).toBe(5);
    expect(stepTime(p, 'meridiem', 1).hour).toBe(11);
  });

  it('커서 위치의 부분', () => {
    expect(segmentAt('09:30', 1, false)).toBe('hour');
    expect(segmentAt('09:30', 4, false)).toBe('minute');
    expect(segmentAt('09:30:15', 7, false)).toBe('second');
    expect(segmentAt('오후 02:30', 1, true)).toBe('meridiem');
    expect(segmentAt('오후 02:30', 5, true)).toBe('hour');
  });
});
