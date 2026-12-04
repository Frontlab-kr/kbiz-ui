import type { CSSProperties } from 'react';
import { formatPercent } from '../core/format';
import styles from './Gauge.module.css';

export interface GaugeThreshold {
  /** 이 값 이상이면 `color`를 쓴다. */
  value: number;
  /** 구간 색 */
  color: string;
}

export interface GaugeProps {
  /** 현재 값 */
  value: number;
  /** 최솟값. @default 0 */
  min?: number;
  /** 최댓값(목표). @default 100 */
  max?: number;
  /** 이름. 화면 낭독기가 읽는다. 예: `'12월 매출 목표 달성률'` */
  'aria-label': string;
  /** 가운데 큰 글자 형식. `percent`는 최솟값~최댓값 사이 비율(0~100). 화면 낭독기도 이 글자를 읽는다. 기본은 `"72%"` */
  format?: (value: number, percent: number) => string;
  /** 가운데 아래 작은 글자. 예: `'목표 대비'` */
  label?: string;
  /** 지름(px). @default 180 */
  size?: number;
  /** 호 두께(px). 기본은 지름의 1/10 */
  thickness?: number;
  /** 값 호 색. @default 'var(--kb-color-primary)' */
  color?: string;
  /**
   * 구간 색. 값이 `value` 이상인 구간 가운데 가장 큰 것의 색을 쓰고, 어느 구간에도 들지 않으면 `color`를 쓴다.
   * 예: `[{ value: 0, color: 'var(--kb-color-danger)' }, { value: 70, color: 'var(--kb-color-warning)' }, { value: 100, color: 'var(--kb-color-success)' }]`
   */
  thresholds?: GaugeThreshold[];
  /** 목표 값. 호 위에 눈금선으로 표시한다. */
  target?: number;
  /** 목표 값 읽기 형식. 기본은 `format`과 같은 방식 */
  targetFormat?: (value: number, percent: number) => string;
  className?: string;
  style?: CSSProperties;
}

const f = (n: number) => Math.round(n * 100) / 100;

/** 글자 너비 어림(글자 크기 1 기준). 한글은 1, 그 밖은 0.6 */
const textUnits = (text: string) => [...text].reduce((w, ch) => w + (/[\u3131-\uD79D]/.test(ch) ? 1 : ch === ' ' ? 0.3 : 0.6), 0);
/** 주어진 너비 안에 들도록 글자 크기를 줄인다. */
const fit = (text: string, size: number, maxWidth: number, minSize = 10) => Math.max(minSize, Math.min(size, Math.floor(maxWidth / Math.max(1, textUnits(text)))));

/**
 * 반원 게이지. 월 매출 목표 달성률처럼 값 하나가 범위 안 어디쯤인지 보여 준다.
 * `role="meter"`로 현재 값·범위를 화면 낭독기에 알린다.
 */
export function Gauge(props: GaugeProps) {
  const {
    value,
    min = 0,
    max = 100,
    format = (_v: number, p: number) => formatPercent(p, 0),
    label,
    size = 180,
    thickness: thicknessProp,
    color = 'var(--kb-color-primary)',
    thresholds,
    target,
    targetFormat = format,
    className,
    style,
  } = props;
  const name = props['aria-label'];

  const span = max - min || 1;
  const clamped = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
  const ratio = (clamped - min) / span;
  // 글자는 범위를 넘은 실제 값(예: 112%)을 보여 준다.
  const percent = ((Number.isFinite(value) ? value : min) - min) / span * 100;
  const text = format(value, percent);

  const fill =
    [...(thresholds ?? [])].sort((a, b) => a.value - b.value).filter((t) => value >= t.value).pop()?.color ?? color;

  const thickness = thicknessProp ?? Math.max(6, Math.round(size / 10));
  const r = size / 2;
  const rc = r - thickness / 2;
  const cx = r;
  const cy = r;
  const pt = (t: number, radius: number): [number, number] => {
    const a = Math.PI * (1 - t); // t=0 왼쪽, t=1 오른쪽
    return [cx + radius * Math.cos(a), cy - radius * Math.sin(a)];
  };
  const arc = (t: number) => {
    const [x0, y0] = pt(0, rc);
    const [x1, y1] = pt(t, rc);
    return `M${f(x0)},${f(y0)}A${f(rc)},${f(rc)} 0 0 1 ${f(x1)},${f(y1)}`;
  };

  // 가운데 글자는 호 안쪽 폭에, 아래 글자는 지름 안에 들게 줄인다.
  const inner = (r - thickness) * 2;
  const valueSize = fit(text, Math.max(14, Math.round(size * 0.15)), inner * 0.82, 12);
  const labelSize = label ? fit(label, Math.max(11, Math.round(size * 0.068)), size, 10) : 0;
  const bottom = label ? labelSize + 8 : 4;
  const height = r + bottom;

  let targetEl = null;
  let targetText = '';
  if (target !== undefined && Number.isFinite(target)) {
    const t = Math.min(1, Math.max(0, (target - min) / span));
    const [x0, y0] = pt(t, rc - thickness / 2 - 3);
    const [x1, y1] = pt(t, rc + thickness / 2 + 3);
    targetEl = <line x1={f(x0)} y1={f(y0)} x2={f(x1)} y2={f(y1)} className={styles.target} />;
    targetText = `, 목표 ${targetFormat(target, ((target - min) / span) * 100)}`;
  }

  return (
    <div
      role="meter"
      aria-label={name}
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={`${text}${targetText}`}
      className={[styles.root, className].filter(Boolean).join(' ')}
      style={{ width: size, ...style }}
    >
      <svg width={size} height={height} viewBox={`0 0 ${size} ${height}`} aria-hidden="true" className={styles.svg}>
        <path d={arc(1)} className={styles.track} strokeWidth={thickness} />
        {ratio > 0 && <path d={arc(ratio)} stroke={fill} strokeWidth={thickness} className={styles.bar} />}
        {targetEl}
        <text x={cx} y={cy - 2} textAnchor="middle" className={styles.value} style={{ fontSize: valueSize }}>
          {text}
        </text>
        {label && (
          <text x={cx} y={cy + labelSize + 4} textAnchor="middle" className={styles.label} style={{ fontSize: labelSize }}>
            {label}
          </text>
        )}
      </svg>
    </div>
  );
}
