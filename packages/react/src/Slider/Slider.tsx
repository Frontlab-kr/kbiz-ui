import { forwardRef, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { Slider as RadixSlider } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Slider.module.css';

export type SliderRangeValue = [number, number];

export interface SliderTooltip {
  /** 말풍선·화면 낭독기에 쓸 값 글자. 문자열·숫자를 돌려주면 `aria-valuetext`로도 쓰인다. 예: `(v) => \`${v}만원\`` */
  formatter?: (value: number) => ReactNode;
  /** 말풍선을 늘 보여 준다. 기본은 손잡이에 마우스를 올리거나 포커스·끌 때만 보인다. */
  open?: boolean;
}

interface SliderBaseProps {
  /** 최솟값. @default 0 */
  min?: number;
  /** 최댓값. @default 100 */
  max?: number;
  /** 한 칸 크기. 방향키 한 번에 움직이는 양이다. @default 1 */
  step?: number;
  /** 눈금. `{ 값: 라벨 }` 꼴로 트랙 아래에 보인다. */
  marks?: Record<number, ReactNode>;
  /** 비활성 */
  disabled?: boolean;
  /** 값 말풍선 설정. `false`면 말풍선을 보이지 않는다. @default {} */
  tooltip?: SliderTooltip | false;
  /** 폼 제출 이름. 범위면 `이름[]`으로 두 값이 전송된다. */
  name?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** 손잡이 이름. 범위면 "<이름> 최소"·"<이름> 최대"로 읽힌다. */
  'aria-label'?: string;
  /** 손잡이 이름을 가진 요소 id(보이는 라벨). 범위면 뒤에 "최소"·"최대"가 붙어 읽힌다. */
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export interface SliderSingleProps extends SliderBaseProps {
  /** 손잡이 두 개로 범위를 고른다. 값은 `[시작, 끝]`. @default false */
  range?: false;
  /** 값(제어). 범위면 `[시작, 끝]`. */
  value?: number;
  /** 처음 값(비제어). 범위면 `[시작, 끝]`. @default min */
  defaultValue?: number;
  /** 값이 바뀔 때(끄는 중에도 계속). */
  onChange?: (value: number) => void;
  /** 끌기를 마치거나 키보드로 값을 바꾼 뒤 한 번. 조회처럼 무거운 동작은 여기서 한다. */
  onChangeComplete?: (value: number) => void;
}

export interface SliderRangeProps extends SliderBaseProps {
  range: true;
  value?: SliderRangeValue;
  defaultValue?: SliderRangeValue;
  onChange?: (value: SliderRangeValue) => void;
  onChangeComplete?: (value: SliderRangeValue) => void;
}

export type SliderProps = SliderSingleProps | SliderRangeProps;

const THUMB_NAMES = ['최소', '최대'] as const;

/**
 * 범위 안의 숫자를 끌어서 고르는 슬라이더. 손잡이 두 개로 가격·기간 범위도 고른다.
 * 정확한 값 입력이 중요하면 NumberInput을 옆에 함께 둔다.
 *
 * `ref`·`className`·`style`은 바깥 요소에 붙는다. 손잡이는 `role="slider"`이며 방향키·Home·End·PageUp·PageDown으로 움직인다.
 */
export const Slider = forwardRef<HTMLSpanElement, SliderProps>(function Slider(props, ref) {
  const {
    min = 0,
    max = 100,
    step = 1,
    marks,
    disabled,
    tooltip = {},
    name,
    id,
    className,
    style,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
  } = props;
  const range = props.range === true;
  const field = useFieldProps({ id, disabled, 'aria-describedby': props['aria-describedby'] });
  const isDisabled = field.disabled ?? false;
  const baseId = useId();

  const toArray = (v: number | SliderRangeValue | undefined): number[] | undefined =>
    v === undefined ? undefined : Array.isArray(v) ? [v[0], v[1]] : [v];

  const [inner, setInner] = useState<number[]>(() => toArray(props.defaultValue) ?? (range ? [min, max] : [min]));
  const values = toArray(props.value) ?? inner;

  const emit = (next: number[], fn: ((v: never) => void) | undefined) => {
    if (!fn) return;
    (fn as (v: number | SliderRangeValue) => void)(range ? [next[0]!, next[1]!] : next[0]!);
  };

  const format = tooltip ? tooltip.formatter : undefined;
  const textOf = (v: number): ReactNode => (format ? format(v) : v.toLocaleString('ko-KR'));
  const percent = (v: number) => (max === min ? 0 : ((v - min) / (max - min)) * 100);
  const lo = range ? values[0]! : min;
  const hi = range ? values[1]! : values[0]!;
  const markEntries = marks
    ? Object.entries(marks)
        .map(([k, label]) => [Number(k), label] as const)
        .filter(([v]) => v >= min && v <= max)
        .sort((a, b) => a[0] - b[0])
    : [];

  return (
    <RadixSlider.Root
      ref={ref}
      id={field.id}
      className={cx(styles.root, markEntries.length > 0 && styles.withMarks, isDisabled && styles.disabled, className)}
      style={style}
      min={min}
      max={max}
      step={step}
      value={values}
      disabled={isDisabled}
      name={name}
      onValueChange={(next) => {
        if (props.value === undefined) setInner(next);
        emit(next, props.onChange);
      }}
      onValueCommit={(next) => emit(next, props.onChangeComplete)}
    >
      <RadixSlider.Track className={styles.track}>
        <RadixSlider.Range className={styles.range} />
      </RadixSlider.Track>
      {markEntries.length > 0 && (
        <span className={styles.marks} aria-hidden="true">
          {markEntries.map(([v, label]) => {
            const p = percent(v);
            // Radix는 손잡이가 트랙 밖으로 나가지 않게 안쪽으로 당긴다. 눈금도 같은 만큼 당겨 손잡이 중심과 맞춘다.
            const left = `calc(${p}% + ${1 - p / 50} * var(--_thumb-half))`;
            return (
              <span key={v} className={styles.mark} style={{ left }}>
                <span className={cx(styles.dot, v >= lo && v <= hi && styles.dotActive)} />
                <span className={styles.markLabel}>{label}</span>
              </span>
            );
          })}
        </span>
      )}
      {values.map((v, i) => {
        const thumbId = `${baseId}-${i}`;
        const own = range ? THUMB_NAMES[i] : undefined;
        const text = textOf(v);
        const valueText = format && (typeof text === 'string' || typeof text === 'number') ? String(text) : undefined;
        return (
          <RadixSlider.Thumb
            key={i}
            id={thumbId}
            className={styles.thumb}
            aria-label={ariaLabelledby ? own : ariaLabel ? (own ? `${ariaLabel} ${own}` : ariaLabel) : own}
            aria-labelledby={ariaLabelledby ? (own ? `${ariaLabelledby} ${thumbId}` : ariaLabelledby) : undefined}
            aria-describedby={field['aria-describedby']}
            aria-valuetext={valueText}
            aria-disabled={isDisabled || undefined}
          >
            {tooltip && (
              <span className={cx(styles.tooltip, tooltip.open && styles.tooltipOpen)} aria-hidden="true">
                {text}
              </span>
            )}
          </RadixSlider.Thumb>
        );
      })}
    </RadixSlider.Root>
  );
});
