import { forwardRef, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { useGroupLabel } from '../Checkbox/useGroupLabel';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Segmented.module.css';

export interface SegmentedOption {
  /** 화면에 보이는 이름 */
  label: ReactNode;
  /** 값 */
  value: string;
  /** 고를 수 없는 항목 */
  disabled?: boolean;
  /** 이름 앞에 붙는 아이콘 */
  icon?: ReactNode;
  /** 아이콘만 있을 때 읽어 줄 이름 */
  'aria-label'?: string;
}

export interface SegmentedProps {
  /** 선택지. 문자열 배열이면 이름과 값이 같다. */
  options: Array<string | SegmentedOption>;
  /** 선택된 값(제어) */
  value?: string;
  /** 처음 선택된 값(비제어). 없으면 첫 번째 선택지. */
  defaultValue?: string;
  /** 선택이 바뀔 때. 이벤트가 아니라 값을 받는다. */
  onChange?: (value: string) => void;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: 'small' | 'middle' | 'large';
  /** 부모 너비를 꽉 채우고 칸을 같은 너비로 나눈다. */
  block?: boolean;
  /** 모두 비활성 */
  disabled?: boolean;
  /** 폼 제출 시 이름. 선택된 값이 전송된다. */
  name?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** 묶음 이름. FormField 안에서는 라벨이 자동으로 이름이 된다. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

const normalize = (o: string | SegmentedOption): SegmentedOption => (typeof o === 'string' ? { label: o, value: o } : o);

const NEXT_KEYS = ['ArrowRight', 'ArrowDown'];
const PREV_KEYS = ['ArrowLeft', 'ArrowUp'];

/**
 * 몇 개 안 되는 선택지 중 하나를 버튼 묶음 모양으로 고른다. 조회 단위(일·주·월)나 보기 방식 전환에 쓴다.
 *
 * 라디오 묶음과 같은 의미(`role="radiogroup"`)이며, 방향키로 고르고 Tab은 묶음을 한 번에 지나간다.
 */
export const Segmented = forwardRef<HTMLDivElement, SegmentedProps>(function Segmented(
  { options, value, defaultValue, onChange, size = 'middle', block = false, disabled, name, className, style, ...rest },
  ref,
) {
  const items = options.map(normalize);
  const field = useFieldProps({ ...rest, disabled });
  const autoId = useId();
  const groupId = field.id ?? `kb-segmented-${autoId}`;
  const labelledBy = useGroupLabel(rest['aria-label'] ? undefined : field.id, rest['aria-labelledby']);
  const isDisabled = field.disabled ?? false;
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const [inner, setInner] = useState<string | undefined>(defaultValue ?? items.find((o) => !o.disabled)?.value);
  const current = value !== undefined ? value : inner;

  const select = (next: string) => {
    if (value === undefined) setInner(next);
    if (next !== current) onChange?.(next);
  };

  const enabled = (i: number) => !isDisabled && !items[i]!.disabled;
  // 포커스를 받을 칸: 선택된 칸, 없거나 비활성이면 첫 번째 활성 칸
  const selectedIndex = items.findIndex((o) => o.value === current);
  const tabStop = selectedIndex !== -1 && enabled(selectedIndex) ? selectedIndex : items.findIndex((_, i) => enabled(i));

  // 포커스 이동과 선택을 keydown에서 바로 처리한다(키를 아주 짧게 눌러도 선택이 따라온다).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let step = 0;
    if (NEXT_KEYS.includes(e.key)) step = 1;
    else if (PREV_KEYS.includes(e.key)) step = -1;
    else if (e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const n = items.length;
    let i = e.key === 'Home' ? -1 : e.key === 'End' ? n : index;
    const dir = e.key === 'Home' ? 1 : e.key === 'End' ? -1 : step;
    for (let k = 0; k < n; k++) {
      i = e.key === 'Home' || e.key === 'End' ? i + dir : (i + dir + n) % n;
      if (i < 0 || i >= n) return;
      if (enabled(i)) break;
    }
    if (!enabled(i)) return;
    buttons.current[i]?.focus();
    select(items[i]!.value);
  };

  return (
    <div
      ref={ref}
      role="radiogroup"
      id={groupId}
      className={cx(styles.root, size !== 'middle' && styles[size], block && styles.block, isDisabled && styles.disabled, className)}
      style={style}
      aria-label={rest['aria-label']}
      aria-labelledby={labelledBy}
      aria-describedby={field['aria-describedby']}
      aria-disabled={isDisabled || undefined}
    >
      {items.map((o, i) => {
        const checked = o.value === current;
        return (
          <button
            key={o.value}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={o['aria-label']}
            tabIndex={i === tabStop ? 0 : -1}
            disabled={!enabled(i)}
            className={cx(styles.item, checked && styles.selected)}
            onClick={() => select(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {o.icon != null && <span className={styles.icon}>{o.icon}</span>}
            {o.label != null && o.label !== '' && <span className={styles.label}>{o.label}</span>}
          </button>
        );
      })}
      {name && current !== undefined && <input type="hidden" name={name} value={current} />}
    </div>
  );
});
