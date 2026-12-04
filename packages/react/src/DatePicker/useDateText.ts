import { useLayoutEffect, useRef, type ChangeEvent } from 'react';
import { caretAfterDateFormat, formatDateTyping, type DateFormat } from './date';

/** 입력 중 구분자를 넣고 커서 위치를 지킨다. */
export function useDateTyping(format: DateFormat, setText: (text: string) => void, text: string) {
  const ref = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);

  useLayoutEffect(() => {
    const input = ref.current;
    if (pendingCaret.current === null || !input) return;
    if (document.activeElement === input) input.setSelectionRange(pendingCaret.current, pendingCaret.current);
    pendingCaret.current = null;
  }, [text]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const caret = e.target.selectionStart ?? raw.length;
    const next = formatDateTyping(raw, format);
    pendingCaret.current = caretAfterDateFormat(raw.slice(0, caret), next);
    setText(next);
  };

  return { ref, onChange };
}

/** 날짜가 고를 수 있는 범위인지 */
export function isAllowed(iso: string, min?: string, max?: string, disabledDate?: (date: string) => boolean): boolean {
  if (min !== undefined && iso < min) return false;
  if (max !== undefined && iso > max) return false;
  return !(disabledDate?.(iso) ?? false);
}
