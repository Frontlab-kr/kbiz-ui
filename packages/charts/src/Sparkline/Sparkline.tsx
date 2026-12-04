import { useId, type CSSProperties, type ReactNode } from 'react';
import { formatNumber } from '../core/format';
import { useWidth } from '../core/useWidth';
import { linePath } from '../cartesian/curve';
import styles from './Sparkline.module.css';

export interface SparklineProps {
  /** 값 배열(시간 순서). `null`은 빈 구간으로 끊어 그린다. */
  data: Array<number | null>;
  /** 이름. 화면 낭독기는 "이름: 최저 …, 최고 …, 마지막 …"으로 읽는다. */
  'aria-label': string;
  /** 너비(px). 기본은 놓인 자리의 너비를 채운다. */
  width?: number;
  /** 높이(px). @default 32 */
  height?: number;
  /** 선·막대 색. @default 'var(--kb-chart-series1)' */
  color?: string;
  /** 선 아래를 옅게 채운다(`type="line"`일 때). @default true */
  area?: boolean;
  /** 마지막 값을 점(막대면 진한 막대)으로 강조한다. @default true */
  showLast?: boolean;
  /** 모양. @default 'line' */
  type?: 'line' | 'bar';
  /** 화면 낭독기가 읽을 값 형식. @default 콤마 숫자 */
  valueFormat?: (value: number) => string;
  /** 값 축 최솟값. 기본은 데이터 최솟값(막대는 0) */
  min?: number;
  /** 값 축 최댓값. 기본은 데이터 최댓값 */
  max?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * 스파크라인. 요약 카드 안에서 숫자 옆에 최근 추세를 작게 보여 준다.
 * 축·툴팁·키보드 탐색이 없는 그림이므로 정확한 값은 곁의 글자나 표로 함께 보여 준다.
 */
export function Sparkline(props: SparklineProps) {
  const {
    data,
    width: widthProp,
    height = 32,
    color = 'var(--kb-chart-series1)',
    area = true,
    showLast = true,
    type = 'line',
    valueFormat = formatNumber,
    min,
    max,
    className,
    style,
  } = props;
  const label = props['aria-label'];
  const gid = `kb-spark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [ref, measured] = useWidth<HTMLSpanElement>(120);
  const width = widthProp ?? measured;

  const values = data.filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  let lastIndex = -1;
  data.forEach((v, i) => {
    if (typeof v === 'number' && Number.isFinite(v)) lastIndex = i;
  });
  const name =
    values.length === 0
      ? `${label}: 데이터 없음`
      : `${label}: 최저 ${valueFormat(Math.min(...values))}, 최고 ${valueFormat(Math.max(...values))}, 마지막 ${valueFormat(data[lastIndex] as number)}`;

  let lo = min ?? (values.length ? Math.min(...values) : 0);
  let hi = max ?? (values.length ? Math.max(...values) : 1);
  if (type === 'bar' && min === undefined) lo = Math.min(lo, 0);
  if (type === 'bar' && max === undefined) hi = Math.max(hi, 0);
  if (hi === lo) {
    hi += 1;
    lo -= type === 'bar' ? 0 : 1;
  }

  // 선 굵기·마지막 점이 잘리지 않게 위아래 여유를 둔다.
  const padY = type === 'line' ? (showLast ? 3.5 : 1.5) : 0;
  const padX = type === 'line' && showLast ? 3.5 : 0;
  const n = data.length;
  const y = (v: number) => padY + (1 - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * (height - padY * 2);

  let body: ReactNode = null;
  if (values.length > 0 && width > 0) {
    if (type === 'bar') {
      const band = width / n;
      const gap = band > 4 ? Math.min(2, band * 0.25) : 0;
      const zero = y(Math.min(hi, Math.max(lo, 0)));
      body = data.map((v, i) => {
        if (typeof v !== 'number' || !Number.isFinite(v)) return null;
        const yv = y(v);
        const h = Math.max(1, Math.abs(zero - yv));
        return (
          <rect
            key={i}
            x={i * band + gap / 2}
            y={Math.min(zero, yv)}
            width={Math.max(1, band - gap)}
            height={h}
            fill={color}
            opacity={showLast && i !== lastIndex ? 0.55 : 1}
          />
        );
      });
    } else {
      const x = (i: number) => (n <= 1 ? width / 2 : padX + (i / (n - 1)) * (width - padX * 2));
      const pts = data.map((v, i) => (typeof v === 'number' && Number.isFinite(v) ? ([x(i), y(v)] as [number, number]) : null));
      const segs: Array<Array<[number, number]>> = [];
      let cur: Array<[number, number]> = [];
      for (const p of pts) {
        if (p) cur.push(p);
        else if (cur.length) {
          segs.push(cur);
          cur = [];
        }
      }
      if (cur.length) segs.push(cur);
      const base = height - padY;
      body = (
        <>
          {area && (
            <>
              <defs>
                <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.22} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              {segs
                .filter((s) => s.length > 1)
                .map((s, i) => (
                  <path key={i} d={`${linePath(s, 'linear')}L${s[s.length - 1]![0]},${base}L${s[0]![0]},${base}Z`} fill={`url(#${gid})`} />
                ))}
            </>
          )}
          {segs.map((s, i) => (
            <path key={i} d={linePath(s, 'linear')} fill="none" stroke={color} className={styles.line} />
          ))}
          {showLast && pts[lastIndex] && (
            <circle cx={pts[lastIndex]![0]} cy={pts[lastIndex]![1]} r={2.5} fill={color} className={styles.last} />
          )}
        </>
      );
    }
  }

  return (
    <span ref={ref} className={[styles.root, widthProp === undefined && styles.fluid, className].filter(Boolean).join(' ')} style={{ width: widthProp, height, ...style }}>
      <svg role="img" aria-label={name} width={width} height={height} className={styles.svg}>
        {body}
      </svg>
    </span>
  );
}
