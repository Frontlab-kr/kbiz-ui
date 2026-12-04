import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { seriesColor } from '../core/colors';
import { ChartShell, TooltipRow, TooltipTitle, type LegendItem } from '../core/ChartShell';
import shell from '../core/Chart.module.css';
import { formatNumber, formatPercent } from '../core/format';
import styles from './PieChart.module.css';

export interface PieChartProps<T> {
  /** 행 데이터. 한 행이 조각 하나다. 값이 0 이하이거나 숫자가 아닌 행은 그리지 않는다. */
  data: T[];
  /** 조각 이름이 들어 있는 필드 */
  nameKey: keyof T & string;
  /** 값이 들어 있는 필드 */
  valueKey: keyof T & string;
  /** 차트 이름. 화면 낭독기가 읽고 표로 보기의 제목이 된다. */
  'aria-label': string;
  /** 도넛 구멍 크기(바깥 반지름 대비 비율 0~0.9). 주면 도넛 차트가 되고, 조각을 가리키면 툴팁 대신 가운데에 그 조각의 이름·값·비율을 보인다. @default 0 */
  innerRadius?: number;
  /** 도넛 가운데 위 작은 글자. `null`이면 쓰지 않는다. @default '합계' */
  centerLabel?: ReactNode;
  /** 도넛 가운데 큰 글자. 기본은 보이는 조각의 합계(`valueFormat` 형식) */
  centerValue?: ReactNode;
  /** 조각 색. 순서대로 쓰고 모자라면 차트 토큰 색(`--kb-chart-series1`…)으로 채운다. */
  colors?: string[];
  /** 툴팁·표·가운데 합계의 값 형식. 기본은 콤마 숫자 + `unit` */
  valueFormat?: (value: number) => string;
  /** 값 단위. 기본 값 형식 뒤에 붙는다. 예: `'건'`, `'원'` */
  unit?: string;
  /** 조각 바깥과 범례에 비율(%)을 쓴다. 3% 미만 조각은 조각 라벨을 생략한다. @default true */
  showPercent?: boolean;
  /** 범례. 범례 항목을 누르면 조각을 숨기고 나머지로 비율을 다시 계산한다. @default true */
  showLegend?: boolean;
  /** 범례 위치. 좁은 자리에서는 `'bottom'`. @default 'right' */
  legendPosition?: 'right' | 'bottom';
  /** 그림 영역 높이(px). @default 240 */
  height?: number;
  /** 값이 큰 순서로 정렬해 그린다. @default false */
  sort?: boolean;
  /** 표로 보기의 첫 열 머리글. @default '항목' */
  categoryLabel?: string;
  /** 표로 보기(접힌 표). @default true */
  showTable?: boolean;
  /** 차트 아래 설명(출처·기준일 등) */
  description?: ReactNode;
  /** 조각을 누르거나 키보드로 고르고 Enter를 누를 때. `index`는 `data` 안의 순서다. */
  onItemClick?: (datum: T, index: number) => void;
  /** 표시할 조각이 없을 때 보일 글자 */
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

interface Slice<T> {
  key: string;
  name: string;
  value: number;
  color: string;
  datum: T;
  /** data 안의 순서 */
  index: number;
}

const TAU = Math.PI * 2;
/** 활성 조각을 바깥으로 빼는 거리(px) */
const POP = 6;
/** 이보다 작은 조각(%)은 조각 라벨을 생략한다. */
const MIN_LABEL_PERCENT = 3;

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};

/** 12시 방향에서 시계 방향으로 잰 각도의 좌표 */
const at = (cx: number, cy: number, r: number, a: number): [number, number] => [cx + r * Math.sin(a), cy - r * Math.cos(a)];

const f = (n: number) => Math.round(n * 100) / 100;

/** 조각(또는 도넛 고리 조각) 경로. 한 바퀴 전체도 그린다. */
function arcPath(cx: number, cy: number, r: number, ri: number, a0: number, a1: number): string {
  const span = a1 - a0;
  if (span >= TAU - 1e-6) {
    // 한 바퀴는 호 하나로 그릴 수 없어 반원 둘로 나눈다.
    const outer = `M${f(cx)},${f(cy - r)}A${f(r)},${f(r)} 0 1 1 ${f(cx)},${f(cy + r)}A${f(r)},${f(r)} 0 1 1 ${f(cx)},${f(cy - r)}Z`;
    if (ri <= 0) return outer;
    return `${outer}M${f(cx)},${f(cy - ri)}A${f(ri)},${f(ri)} 0 1 0 ${f(cx)},${f(cy + ri)}A${f(ri)},${f(ri)} 0 1 0 ${f(cx)},${f(cy - ri)}Z`;
  }
  const large = span > Math.PI ? 1 : 0;
  const [x0, y0] = at(cx, cy, r, a0);
  const [x1, y1] = at(cx, cy, r, a1);
  if (ri <= 0) return `M${f(cx)},${f(cy)}L${f(x0)},${f(y0)}A${f(r)},${f(r)} 0 ${large} 1 ${f(x1)},${f(y1)}Z`;
  const [x2, y2] = at(cx, cy, ri, a1);
  const [x3, y3] = at(cx, cy, ri, a0);
  return `M${f(x0)},${f(y0)}A${f(r)},${f(r)} 0 ${large} 1 ${f(x1)},${f(y1)}L${f(x2)},${f(y2)}A${f(ri)},${f(ri)} 0 ${large} 0 ${f(x3)},${f(y3)}Z`;
}

/**
 * 원·도넛 차트. 주문 상태·결제수단처럼 전체에서 각 항목이 차지하는 비율을 볼 때 쓴다.
 * 항목이 6개를 넘으면 작은 항목을 "기타"로 묶거나 막대 차트를 쓰는 편이 읽기 쉽다.
 */
export function PieChart<T>(props: PieChartProps<T>) {
  const {
    data,
    nameKey,
    valueKey,
    innerRadius = 0,
    centerLabel = '합계',
    centerValue,
    colors,
    unit = '',
    valueFormat = (v: number) => `${formatNumber(v)}${unit}`,
    showPercent = true,
    showLegend = true,
    legendPosition = 'right',
    height = 240,
    sort = false,
    categoryLabel = '항목',
    showTable = true,
    description,
    onItemClick,
    emptyText,
    className,
    style,
  } = props;
  const label = props['aria-label'];

  const [hidden, setHidden] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState<number | null>(null);
  const tipAt = useRef({ x: 0, y: 0 });
  /** 도넛 가운데 글자를 그렸는지. 그렸으면 활성 조각을 툴팁 대신 가운데에 보인다(툴팁이 가운데를 가리지 않게). */
  const centerOn = useRef(false);

  const slices: Slice<T>[] = useMemo(() => {
    const out: Array<Omit<Slice<T>, 'color'>> = [];
    data.forEach((d, i) => {
      const v = num(d[valueKey]);
      if (v === null || v <= 0) return;
      out.push({ key: String(i), name: String(d[nameKey] ?? ''), value: v, datum: d, index: i });
    });
    if (sort) out.sort((a, b) => b.value - a.value);
    return out.map((s, i) => ({ ...s, color: colors?.[i] ?? seriesColor(i) }));
  }, [data, nameKey, valueKey, sort, colors]);

  const shown = slices.filter((s) => !hidden.has(s.key));
  const total = shown.reduce((sum, s) => sum + s.value, 0);
  const grand = slices.reduce((sum, s) => sum + s.value, 0);
  const pct = (v: number, of = total) => (of > 0 ? (v / of) * 100 : 0);
  const n = shown.length;
  const hole = Math.max(0, Math.min(0.9, innerRadius));

  const announce = (i: number) => {
    const s = shown[i]!;
    return `${s.name}: ${valueFormat(s.value)} (${formatPercent(pct(s.value))})`;
  };

  const summary = (() => {
    if (!n) return '';
    const top = shown.reduce((a, b) => (b.value > a.value ? b : a));
    return `항목 ${n}개. 전체 ${valueFormat(total)}, 가장 큰 항목 ${top.name}(${formatPercent(pct(top.value), 0)}).`;
  })();

  const legend: LegendItem[] = slices.map((s) => ({
    key: s.key,
    name: showPercent && !hidden.has(s.key) ? `${s.name} ${formatPercent(pct(s.value))}` : s.name,
    color: s.color,
  }));

  const table = {
    head: categoryLabel,
    columns: ['값', '비율'],
    rows: slices.map((s) => ({ label: s.name, values: [valueFormat(s.value), formatPercent(pct(s.value, grand))] })),
  };

  // 조각 라벨 자리(바깥)
  const labelRoom = showPercent ? 24 : 0;
  const pad = POP + 2 + labelRoom;

  const render = (width: number) => {
    const cx = width / 2;
    const cy = height / 2;
    const r = Math.max(10, Math.min(cy - POP - 2 - (showPercent ? 16 : 0), cx - pad));
    const ri = r * hole;
    centerOn.current = hole > 0 && (centerLabel != null || centerValue !== null) && ri > 30;
    const activeSlice = active !== null ? shown[active] : undefined;
    let a = 0;
    const arcs = shown.map((s, i) => {
      const a0 = a;
      const a1 = a + (s.value / total) * TAU;
      a = a1;
      const mid = (a0 + a1) / 2;
      const on = active === i;
      const dx = on && n > 1 ? POP * Math.sin(mid) : 0;
      const dy = on && n > 1 ? -POP * Math.cos(mid) : 0;
      if (on) {
        const [tx, ty] = at(cx, cy, ri + (r - ri) * 0.6, mid);
        tipAt.current = { x: tx + dx, y: ty + dy };
      }
      return { s, i, a0, a1, mid, dx, dy, on };
    });

    return (
      <>
        <svg width={width} height={height} aria-hidden="true" className={styles.svg} onMouseLeave={() => setActive(null)}>
          <g className={active !== null ? styles.dim : undefined}>
            {arcs.map(({ s, i, a0, a1, dx, dy, on }) => (
              <path
                key={s.key}
                d={arcPath(cx, cy, r, ri, a0, a1)}
                fill={s.color}
                fillRule="evenodd"
                transform={dx || dy ? `translate(${f(dx)},${f(dy)})` : undefined}
                className={[styles.slice, on && styles.on, onItemClick && shell.clickable].filter(Boolean).join(' ')}
                onMouseEnter={() => setActive(i)}
                onClick={() => onItemClick?.(s.datum, s.index)}
              />
            ))}
          </g>
          {showPercent &&
            arcs.map(({ s, mid, dx, dy }) => {
              const p = pct(s.value);
              if (p < MIN_LABEL_PERCENT) return null;
              const [x, y] = at(cx, cy, r + POP + 6, mid);
              const sin = Math.sin(mid);
              const anchor = Math.abs(sin) < 0.25 ? 'middle' : sin > 0 ? 'start' : 'end';
              return (
                <text key={s.key} x={f(x + dx)} y={f(y + dy)} textAnchor={anchor} dominantBaseline="middle" className={styles.sliceLabel}>
                  {formatPercent(p)}
                </text>
              );
            })}
        </svg>
        {centerOn.current && (
          <div className={styles.center} style={{ left: cx, top: cy, maxWidth: ri * 1.6 }} aria-hidden="true">
            {activeSlice ? (
              <>
                <span className={styles.centerLabel}>{activeSlice.name}</span>
                <span className={styles.centerValue}>{valueFormat(activeSlice.value)}</span>
                <span className={styles.centerLabel}>{formatPercent(pct(activeSlice.value))}</span>
              </>
            ) : (
              <>
                {centerLabel != null && <span className={styles.centerLabel}>{centerLabel}</span>}
                {centerValue !== null && <span className={styles.centerValue}>{centerValue ?? valueFormat(total)}</span>}
              </>
            )}
          </div>
        )}
      </>
    );
  };

  const tooltip = () => {
    if (active === null || !shown[active] || centerOn.current) return null;
    const s = shown[active];
    return {
      ...tipAt.current,
      content: (
        <>
          <TooltipTitle>{s.name}</TooltipTitle>
          <TooltipRow color={s.color} name="값" value={valueFormat(s.value)} />
          <TooltipRow color={s.color} name="비율" value={formatPercent(pct(s.value))} />
        </>
      ),
    };
  };

  return (
    <ChartShell
      label={label}
      description={description}
      height={height}
      legend={showLegend ? legend : undefined}
      hidden={hidden}
      onToggle={(key) => {
        setActive(null);
        setHidden((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
      }}
      legendPosition={legendPosition}
      table={table}
      showTable={showTable}
      summary={summary}
      count={n}
      active={active}
      onActiveChange={setActive}
      announce={announce}
      onActivate={onItemClick ? (i) => shown[i] && onItemClick(shown[i].datum, shown[i].index) : undefined}
      render={render}
      tooltip={tooltip}
      empty={n === 0}
      emptyText={emptyText}
      className={[styles.pie, legendPosition === 'right' && styles.right, className].filter(Boolean).join(' ')}
      style={style}
    />
  );
}
