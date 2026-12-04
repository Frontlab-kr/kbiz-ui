import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Statistic.module.css';

export interface StatisticTrend {
  /** 증감 값(양수 = 증가, 음수 = 감소, 0 = 변동 없음). 절댓값으로 표시한다. */
  value: number;
  /** 비교 기준 문구(예: '전일 대비', '전월 대비') */
  label?: ReactNode;
  /** 증감 값 단위. @default '%' */
  suffix?: string;
}

export interface StatisticProps {
  /** 지표 이름(예: '오늘 주문') */
  title?: ReactNode;
  /** 값. 숫자이거나 숫자 모양 문자열이면 천 단위 구분 기호를 넣는다. */
  value?: number | string;
  /** 소수 자릿수. 주면 반올림해 자릿수를 맞춘다. */
  precision?: number;
  /** 값 앞에 붙는 것(예: '₩', 아이콘) */
  prefix?: ReactNode;
  /** 값 뒤에 붙는 단위(예: '원', '건', '명', '%') */
  suffix?: ReactNode;
  /** 천 단위 구분 기호. @default ',' */
  groupSeparator?: string;
  /** 소수점 기호. @default '.' */
  decimalSeparator?: string;
  /** 값 표시를 직접 만든다. 주면 `precision`·`groupSeparator`는 쓰지 않는다. */
  formatter?: (value: number | string | undefined) => ReactNode;
  /** 증감 표시. 화살표는 장식이고 '전일 대비 12.5% 증가'처럼 글자로 읽힌다. */
  trend?: StatisticTrend;
  /** 증감 색. `normal`은 증가 = 초록·감소 = 빨강, `inverse`는 반대(반품률처럼 낮을수록 좋은 지표). @default 'normal' */
  trendColor?: 'normal' | 'inverse';
  /** 불러오는 중이면 값 자리에 자리표시를 보여 준다. @default false */
  loading?: boolean;
  className?: string;
  style?: CSSProperties;
}

function groupInt(int: string, sep: string): string {
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

const NUMERIC = /^-?\d+(\.\d+)?$/;

function formatNumber(
  value: number | string,
  precision: number | undefined,
  groupSeparator: string,
  decimalSeparator: string,
): { int: string; decimal: string } | null {
  let str: string;
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return null;
    str = precision != null ? value.toFixed(precision) : String(value);
    if (/e/i.test(str)) return null;
  } else {
    const trimmed = value.trim();
    if (!NUMERIC.test(trimmed)) return null;
    str = precision != null ? Number(trimmed).toFixed(precision) : trimmed;
  }
  const negative = str.startsWith('-');
  const [int = '0', dec] = (negative ? str.slice(1) : str).split('.');
  return {
    int: `${negative ? '-' : ''}${groupInt(int, groupSeparator)}`,
    decimal: dec != null ? `${decimalSeparator}${dec}` : '',
  };
}

/**
 * 통계 값. 대시보드의 KPI 숫자(오늘 주문 건수·매출·처리율)를 제목·단위·증감과 함께 보여 준다.
 *
 * 증감 화살표는 장식(`aria-hidden`)이고, 화면 낭독기에는 '전일 대비 12.5% 증가'처럼 글자로 읽힌다.
 */
export const Statistic = forwardRef<HTMLDivElement, StatisticProps>(function Statistic(
  {
    title,
    value,
    precision,
    prefix,
    suffix,
    groupSeparator = ',',
    decimalSeparator = '.',
    formatter,
    trend,
    trendColor = 'normal',
    loading = false,
    className,
    style,
  },
  ref,
) {
  let display: ReactNode;
  if (formatter) {
    display = formatter(value);
  } else if (value != null) {
    const parts = formatNumber(value, precision, groupSeparator, decimalSeparator);
    display = parts ? (
      <>
        {parts.int}
        {parts.decimal && <span className={styles.decimal}>{parts.decimal}</span>}
      </>
    ) : (
      value
    );
  }

  let trendNode: ReactNode = null;
  if (trend && !loading) {
    const dir = trend.value > 0 ? 'up' : trend.value < 0 ? 'down' : 'flat';
    const good = dir === 'flat' ? null : (dir === 'up') !== (trendColor === 'inverse');
    const amount = formatNumber(Math.abs(trend.value), undefined, groupSeparator, decimalSeparator);
    const amountText = `${amount ? amount.int + amount.decimal : Math.abs(trend.value)}${trend.suffix ?? '%'}`;
    trendNode = (
      <div className={cx(styles.trend, good === true && styles.good, good === false && styles.bad)}>
        {trend.label != null && <span className={styles.trendLabel}>{trend.label} </span>}
        <span className={styles.trendValue}>
          <span className={styles.arrow} aria-hidden="true">
            {dir === 'up' ? '▲' : dir === 'down' ? '▼' : '–'}
          </span>
          {dir === 'flat' ? (
            <>
              <span aria-hidden="true">{amountText}</span>
              <span className={styles.visuallyHidden}>변동 없음</span>
            </>
          ) : (
            <>
              {amountText}
              <span className={styles.visuallyHidden}>{dir === 'up' ? ' 증가' : ' 감소'}</span>
            </>
          )}
        </span>
      </div>
    );
  }

  return (
    <div ref={ref} className={cx(styles.root, className)} style={style} aria-busy={loading || undefined}>
      {title != null && <div className={styles.title}>{title}</div>}
      {loading ? (
        <div className={styles.value}>
          <span className={styles.skeleton} aria-hidden="true" />
          <span className={styles.visuallyHidden}>불러오는 중</span>
        </div>
      ) : (
        <div className={styles.value}>
          {prefix != null && <span className={styles.prefix}>{prefix}</span>}
          <span className={styles.number}>{display}</span>
          {suffix != null && <span className={styles.suffix}>{suffix}</span>}
        </div>
      )}
      {trendNode}
    </div>
  );
});
