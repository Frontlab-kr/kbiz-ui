import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { seriesColor } from '../core/colors';
import { ChartShell, TooltipRow, TooltipTitle, type LegendItem } from '../core/ChartShell';
import styles from '../core/Chart.module.css';
import { compactAxis, formatCompact, formatNumber } from '../core/format';
import { alignedTicks, linear, niceTicks } from '../core/scale';
import { linePath } from './curve';
import { textWidth } from './text';

export type SeriesType = 'bar' | 'line' | 'area';

export interface ChartSeries<T> {
  /** 값이 들어 있는 필드 이름 */
  key: keyof T & string;
  /** 범례·툴팁·표에 보일 이름 */
  name: string;
  /** 색. 기본은 계열 순서대로 차트 토큰 색(`--kb-chart-series1`…) */
  color?: string;
  /** 그리는 모양. `ComboChart`에서만 계열마다 고른다. */
  type?: SeriesType;
  /** 값 축. `right`면 오른쪽 축을 따로 쓴다(단위가 다른 값을 함께 볼 때). @default 'left' */
  axis?: 'left' | 'right';
  /** 같은 이름끼리 쌓는다. 차트의 `stacked`를 주면 모든 막대(영역)를 한 묶음으로 쌓는다. */
  stack?: string;
  /** 이 계열의 값 표시 형식. 기본은 차트의 `valueFormat` */
  format?: (value: number) => string;
}

export interface CartesianBaseProps<T> {
  /** 행 데이터. 한 행이 x축 항목 하나다. */
  data: T[];
  /** x축 항목 이름이 들어 있는 필드 */
  xKey: keyof T & string;
  /** 차트 이름. 화면 낭독기가 읽고 표로 보기의 제목이 된다. */
  'aria-label': string;
  /** 그림 영역 높이(px). @default 280 */
  height?: number;
  /** 모든 막대(영역)를 쌓는다. @default false */
  stacked?: boolean;
  /** 툴팁·표의 값 형식. 기본은 콤마 숫자 + `unit` */
  valueFormat?: (value: number) => string;
  /** 값 단위. 기본 값 형식 뒤에 붙는다. 예: `'원'`, `'건'` */
  unit?: string;
  /** 왼쪽 축 눈금 형식. 기본은 한국식 줄임(1,250만·3.4억) */
  axisFormat?: (value: number) => string;
  /** 오른쪽 축 눈금 형식 */
  rightAxisFormat?: (value: number) => string;
  /** x축 항목 표시 형식 */
  xFormat?: (value: unknown) => string;
  /** 표로 보기의 첫 열 머리글. @default '항목' */
  categoryLabel?: string;
  /** 범례. 기본은 계열이 둘 이상일 때 보인다. 범례 항목을 누르면 계열을 숨기거나 보인다. */
  showLegend?: boolean;
  /** 범례 위치. @default 'top' */
  legendPosition?: 'top' | 'bottom';
  /** 가로 눈금선. @default true */
  showGrid?: boolean;
  /** 막대·점 위에 값을 쓴다. @default false */
  showValues?: boolean;
  /** 값 축에 0을 포함한다. 선 차트에서 변화폭을 크게 보려면 `false`. @default true */
  includeZero?: boolean;
  /** 값 축 최솟값·최댓값을 고정한다. */
  yMin?: number;
  yMax?: number;
  /** 표로 보기(접힌 표). @default true */
  showTable?: boolean;
  /** 차트 아래 설명(출처·기준일 등) */
  description?: ReactNode;
  /** 항목을 누르거나 키보드로 고르고 Enter를 누를 때 */
  onItemClick?: (datum: T, index: number) => void;
  /** 데이터가 없을 때 보일 글자 */
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface CartesianInternalProps<T> extends CartesianBaseProps<T> {
  series: ChartSeries<T>[];
  /** 기본 계열 모양 */
  kind: SeriesType;
  horizontal?: boolean;
  curve?: 'linear' | 'smooth';
  showDots?: boolean;
}

interface Resolved<T> extends ChartSeries<T> {
  type: SeriesType;
  color: string;
  axis: 'left' | 'right';
  index: number;
}

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};

export function CartesianChart<T>(props: CartesianInternalProps<T>) {
  const {
    data,
    xKey,
    series,
    kind,
    horizontal = false,
    height = 280,
    stacked = false,
    unit = '',
    valueFormat = (v: number) => `${formatNumber(v)}${unit}`,
    axisFormat: axisFormatProp,
    rightAxisFormat: rightAxisFormatProp,
    xFormat = (v: unknown) => String(v ?? ''),
    categoryLabel = '항목',
    showLegend,
    legendPosition = 'top',
    showGrid = true,
    showValues = false,
    includeZero = true,
    yMin,
    yMax,
    showTable = true,
    description,
    onItemClick,
    emptyText,
    curve = 'linear',
    showDots,
    className,
    style,
  } = props;
  const label = props['aria-label'];

  const [hidden, setHidden] = useState<Set<string>>(() => new Set());
  const [active, setActive] = useState<number | null>(null);
  /** 그리면서 잡은 활성 항목 위치(툴팁 자리) */
  const tipAt = useRef({ x: 0, y: 0 });

  const all: Resolved<T>[] = useMemo(
    () =>
      series.map((s, i) => ({
        ...s,
        type: horizontal ? 'bar' : (s.type ?? kind),
        color: s.color ?? seriesColor(i),
        axis: horizontal ? 'left' : (s.axis ?? 'left'),
        stack: s.stack ?? (stacked ? '__all' : undefined),
        index: i,
      })),
    [series, kind, horizontal, stacked],
  );
  const shown = all.filter((s) => !hidden.has(s.key));
  const n = data.length;
  const categories = data.map((d) => xFormat(d[xKey]));
  const fmt = (s: Resolved<T>, v: number | null) => (v === null ? '-' : (s.format ?? valueFormat)(v));

  // 쌓기 값: stack id → 항목별 [양수 누적, 음수 누적]
  const stackValues = useMemo(() => {
    const out = new Map<string, Array<{ base: number; value: number | null }>>(); // key: series key
    const sums = new Map<string, { pos: number[]; neg: number[] }>();
    for (const s of shown) {
      if (s.type === 'line' || !s.stack) continue;
      const group = `${s.axis}:${s.type}:${s.stack}`;
      if (!sums.has(group)) sums.set(group, { pos: new Array(n).fill(0), neg: new Array(n).fill(0) });
      const g = sums.get(group)!;
      out.set(
        s.key,
        data.map((d, i) => {
          const v = num(d[s.key]);
          if (v === null) return { base: 0, value: null };
          const arr = v >= 0 ? g.pos : g.neg;
          const base = arr[i]!;
          arr[i] = base + v;
          return { base, value: v };
        }),
      );
    }
    return out;
  }, [shown, data, n]);

  const extent = (axis: 'left' | 'right') => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const s of shown) {
      if (s.axis !== axis) continue;
      const stack = stackValues.get(s.key);
      data.forEach((d, i) => {
        const v = num(d[s.key]);
        if (v === null) return;
        const top = stack ? stack[i]!.base + v : v;
        lo = Math.min(lo, top, stack ? stack[i]!.base : top);
        hi = Math.max(hi, top);
      });
    }
    if (lo === Infinity) return null;
    const hasFill = shown.some((s) => s.axis === axis && s.type !== 'line');
    if (includeZero || hasFill) {
      lo = Math.min(lo, 0);
      hi = Math.max(hi, 0);
    }
    return [lo, hi] as [number, number];
  };

  const legend: LegendItem[] = all.map((s) => ({ key: s.key, name: s.name, color: s.color, shape: s.type === 'line' ? 'line' : 'square' }));
  const legendOn = showLegend ?? all.length > 1;

  const announce = (i: number) => `${categories[i]}: ${shown.map((s) => `${s.name} ${fmt(s, num(data[i]![s.key]))}`).join(', ')}`;

  const summary = useMemo(() => {
    const parts = [`항목 ${n}개.`];
    for (const s of shown.slice(0, 3)) {
      let lo: number | null = null;
      let hi: number | null = null;
      data.forEach((d, i) => {
        const v = num(d[s.key]);
        if (v === null) return;
        if (lo === null || v < num(data[lo]![s.key])!) lo = i;
        if (hi === null || v > num(data[hi]![s.key])!) hi = i;
      });
      if (lo !== null && hi !== null) parts.push(`${s.name}: 최저 ${categories[lo]} ${fmt(s, num(data[lo]![s.key]))}, 최고 ${categories[hi]} ${fmt(s, num(data[hi]![s.key]))}.`);
    }
    return parts.join(' ');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, shown, n]);

  const table = {
    head: categoryLabel,
    columns: all.map((s) => s.name),
    rows: data.map((d, i) => ({ label: categories[i]!, values: all.map((s) => fmt(s, num(d[s.key]))) })),
  };

  const render = (width: number) => {
    const leftExt = extent('left') ?? [0, 1];
    const rightExt = extent('right');
    const valueTop = showValues ? 16 : 8;

    if (horizontal) {
      const catW = Math.min(140, Math.max(...categories.map(textWidth), 20)) + 10;
      const plotH = height - valueTop - 24;
      const left = catW;
      const right = showValues ? 48 : 16;
      const plotW = Math.max(10, width - left - right);
      const ticks = niceTicks(yMin ?? leftExt[0], yMax ?? leftExt[1], Math.max(2, Math.floor(plotW / 90)));
      const axisFormat = axisFormatProp ?? compactAxis(Math.max(Math.abs(ticks.min), Math.abs(ticks.max)));
      const x = linear([ticks.min, ticks.max], [left, left + plotW]);
      const band = plotH / Math.max(1, n);
      const cy = (i: number) => valueTop + band * (i + 0.5);
      const barSeries = shown.filter((s) => s.type === 'bar');
      const groups = groupBars(barSeries);
      const groupH = Math.min(band * 0.72, groups.length * 28);
      const gh = groupH / Math.max(1, groups.length);
      if (active !== null) tipAt.current = { x: left + plotW / 2, y: cy(active) };
      return (
        <svg width={width} height={height} aria-hidden="true" focusable="false">
          {showGrid &&
            ticks.ticks.map((t) => <line key={t} className={styles.gridLine} x1={x(t)} x2={x(t)} y1={valueTop} y2={valueTop + plotH} />)}
          {ticks.ticks.map((t) => (
            <text key={t} className={styles.tickLabel} x={x(t)} y={height - 6} textAnchor="middle">
              {axisFormat(t)}
            </text>
          ))}
          {active !== null && <rect className={styles.hoverBand} x={left} y={valueTop + band * active} width={plotW} height={band} />}
          <line className={styles.axisLine} x1={x(Math.max(ticks.min, Math.min(0, ticks.max)))} x2={x(Math.max(ticks.min, Math.min(0, ticks.max)))} y1={valueTop} y2={valueTop + plotH} />
          {categories.map((c, i) => (
            <text key={i} className={styles.tickLabel} x={left - 8} y={cy(i)} dy="0.35em" textAnchor="end">
              {truncate(c, 140)}
            </text>
          ))}
          {groups.map((g, gi) =>
            g.map((s) =>
              data.map((d, i) => {
                const st = stackValues.get(s.key)?.[i];
                const v = st ? st.value : num(d[s.key]);
                if (v === null) return null;
                const base = st ? st.base : 0;
                const x0 = x(base);
                const x1 = x(base + v);
                const y0 = cy(i) - groupH / 2 + gi * gh + 1;
                return (
                  <rect
                    key={`${s.key}-${i}`}
                    className={styles.bar}
                    x={Math.min(x0, x1)}
                    y={y0}
                    width={Math.max(1, Math.abs(x1 - x0))}
                    height={Math.max(1, gh - 2)}
                    rx={st ? 0 : Math.min(3, gh / 4)}
                    fill={s.color}
                  />
                );
              }),
            ),
          )}
          {showValues &&
            groups.map((g, gi) => {
              const last = g[g.length - 1]!;
              return data.map((d, i) => {
                const total = g.reduce((sum, s) => sum + (num(d[s.key]) ?? 0), 0);
                if (g.every((s) => num(d[s.key]) === null)) return null;
                return (
                  <text key={`${last.key}-v-${i}`} className={styles.valueLabel} x={x(total) + 4} y={cy(i) - groupH / 2 + gi * gh + gh / 2} dy="0.35em">
                    {(axisFormatProp ?? formatCompact)(total)}
                  </text>
                );
              });
            })}
          <rect
            x={left}
            y={valueTop}
            width={plotW}
            height={plotH}
            fill="transparent"
            className={onItemClick ? styles.clickable : undefined}
            onMouseMove={(e) => {
              const r = (e.currentTarget.ownerSVGElement ?? e.currentTarget).getBoundingClientRect();
              setActive(clamp(Math.floor((e.clientY - r.top - valueTop) / band), n));
            }}
            onMouseLeave={() => setActive(null)}
            onClick={() => active !== null && onItemClick?.(data[active]!, active)}
          />
        </svg>
      );
    }

    // 세로(기본)
    const plotH = height - valueTop - 24;
    const countY = Math.max(2, Math.floor(plotH / 48));
    const lt = niceTicks(yMin ?? leftExt[0], yMax ?? leftExt[1], countY);
    // 오른쪽 축은 왼쪽 눈금선과 같은 높이에 눈금이 오도록 칸 수를 맞춘다.
    const rt = rightExt ? alignedTicks(rightExt[0], rightExt[1], lt.ticks.length - 1) : null;
    const axisFormat = axisFormatProp ?? compactAxis(Math.max(Math.abs(lt.min), Math.abs(lt.max)));
    const rightAxisFormat = rightAxisFormatProp ?? (rt ? compactAxis(Math.max(Math.abs(rt.min), Math.abs(rt.max))) : axisFormat);
    const left = Math.max(...lt.ticks.map((t) => textWidth(axisFormat(t)))) + 12;
    const right = rt ? Math.max(...rt.ticks.map((t) => textWidth(rightAxisFormat(t)))) + 12 : 12;
    const plotW = Math.max(10, width - left - right);
    const y = linear([lt.min, lt.max], [valueTop + plotH, valueTop]);
    const yr = rt ? linear([rt.min, rt.max], [valueTop + plotH, valueTop]) : y;
    const band = plotW / Math.max(1, n);
    const cx = (i: number) => left + band * (i + 0.5);
    const labelW = Math.max(...categories.map(textWidth), 10) + 10;
    const every = Math.max(1, Math.ceil(labelW / band));
    const barSeries = shown.filter((s) => s.type === 'bar');
    const groups = groupBars(barSeries);
    const groupW = Math.min(band * 0.72, groups.length * 44);
    const gw = groupW / Math.max(1, groups.length);
    const dots = showDots ?? n <= 24;
    const zeroY = y(Math.max(lt.min, Math.min(0, lt.max)));
    const scaleOf = (s: Resolved<T>) => (s.axis === 'right' ? yr : y);
    if (active !== null) tipAt.current = { x: cx(active), y: valueTop + plotH / 2 };

    return (
      <svg width={width} height={height} aria-hidden="true" focusable="false">
        {showGrid && lt.ticks.map((t) => <line key={t} className={styles.gridLine} x1={left} x2={left + plotW} y1={y(t)} y2={y(t)} />)}
        {lt.ticks.map((t) => (
          <text key={t} className={styles.tickLabel} x={left - 8} y={y(t)} dy="0.35em" textAnchor="end">
            {axisFormat(t)}
          </text>
        ))}
        {rt?.ticks.map((t) => (
          <text key={t} className={styles.tickLabel} x={left + plotW + 8} y={yr(t)} dy="0.35em">
            {rightAxisFormat(t)}
          </text>
        ))}
        {active !== null && <rect className={styles.hoverBand} x={left + band * active} y={valueTop} width={band} height={plotH} />}
        {categories.map((c, i) =>
          i % every === 0 ? (
            <text key={i} className={styles.tickLabel} x={cx(i)} y={height - 6} textAnchor="middle">
              {c}
            </text>
          ) : null,
        )}
        {/* 막대 */}
        {groups.map((g, gi) =>
          g.map((s) =>
            data.map((d, i) => {
              const st = stackValues.get(s.key)?.[i];
              const v = st ? st.value : num(d[s.key]);
              if (v === null) return null;
              const sc = scaleOf(s);
              const base = st ? st.base : 0;
              const y0 = sc(base);
              const y1 = sc(base + v);
              return (
                <rect
                  key={`${s.key}-${i}`}
                  className={styles.bar}
                  x={cx(i) - groupW / 2 + gi * gw + 1}
                  y={Math.min(y0, y1)}
                  width={Math.max(1, gw - 2)}
                  height={Math.max(v === 0 ? 0 : 1, Math.abs(y1 - y0))}
                  rx={st ? 0 : Math.min(3, gw / 4)}
                  fill={s.color}
                />
              );
            }),
          ),
        )}
        <line className={styles.axisLine} x1={left} x2={left + plotW} y1={zeroY} y2={zeroY} />
        {/* 영역 */}
        {shown
          .filter((s) => s.type === 'area')
          .map((s) => {
            const sc = scaleOf(s);
            const st = stackValues.get(s.key);
            const top = data.map((d, i) => {
              const v = num(d[s.key]);
              return v === null ? null : ([cx(i), sc((st ? st[i]!.base : 0) + v)] as [number, number]);
            });
            const bottom = data.map((d, i) => (num(d[s.key]) === null ? null : ([cx(i), sc(st ? st[i]!.base : 0)] as [number, number])));
            return (
              <g key={s.key}>
                <path d={areaPath(top, bottom, curve)} fill={s.color} fillOpacity={0.14} stroke="none" />
                <path d={linePath(top, curve)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" />
              </g>
            );
          })}
        {/* 선 */}
        {shown
          .filter((s) => s.type === 'line')
          .map((s) => {
            const sc = scaleOf(s);
            const pts = data.map((d, i) => {
              const v = num(d[s.key]);
              return v === null ? null : ([cx(i), sc(v)] as [number, number]);
            });
            return <path key={s.key} d={linePath(pts, curve)} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />;
          })}
        {/* 점 */}
        {shown
          .filter((s) => s.type !== 'bar')
          .map((s) => {
            const sc = scaleOf(s);
            const st = stackValues.get(s.key);
            return data.map((d, i) => {
              const v = num(d[s.key]);
              if (v === null || (!dots && active !== i)) return null;
              const on = active === i;
              return (
                <circle
                  key={`${s.key}-${i}`}
                  cx={cx(i)}
                  cy={sc((st ? st[i]!.base : 0) + v)}
                  r={on ? 4.5 : 3}
                  fill={on ? s.color : 'var(--kb-color-bg)'}
                  stroke={on ? 'var(--kb-color-bg)' : s.color}
                  strokeWidth={on ? 2 : 1.5}
                />
              );
            });
          })}
        {/* 값 글자 */}
        {showValues && (
          <g>
            {groups.map((g, gi) =>
              data.map((d, i) => {
                if (g.every((s) => num(d[s.key]) === null)) return null;
                const total = g.reduce((sum, s) => sum + (num(d[s.key]) ?? 0), 0);
                return (
                  <text key={`b-${gi}-${i}`} className={styles.valueLabel} x={cx(i) - groupW / 2 + gi * gw + gw / 2} y={scaleOf(g[0]!)(total) - 5} textAnchor="middle">
                    {(axisFormatProp ?? formatCompact)(total)}
                  </text>
                );
              }),
            )}
            {shown
              .filter((s) => s.type !== 'bar')
              .map((s) =>
                data.map((d, i) => {
                  const v = num(d[s.key]);
                  if (v === null || i % every !== 0) return null;
                  const st = stackValues.get(s.key);
                  return (
                    <text key={`${s.key}-v-${i}`} className={styles.valueLabel} x={cx(i)} y={scaleOf(s)((st ? st[i]!.base : 0) + v) - 8} textAnchor="middle">
                      {((s.axis === 'right' ? (rightAxisFormatProp ?? axisFormatProp) : axisFormatProp) ?? formatCompact)(v)}
                    </text>
                  );
                }),
              )}
          </g>
        )}
        <rect
          x={left}
          y={valueTop}
          width={plotW}
          height={plotH}
          fill="transparent"
          className={onItemClick ? styles.clickable : undefined}
          onMouseMove={(e) => {
            const r = (e.currentTarget.ownerSVGElement ?? e.currentTarget).getBoundingClientRect();
            setActive(clamp(Math.floor((e.clientX - r.left - left) / band), n));
          }}
          onMouseLeave={() => setActive(null)}
          onClick={() => active !== null && onItemClick?.(data[active]!, active)}
        />
      </svg>
    );
  };

  const tooltip = () =>
    active !== null && data[active]
      ? {
          ...tipAt.current,
          content: (
            <>
              <TooltipTitle>{categories[active]}</TooltipTitle>
              {shown.map((s) => (
                <TooltipRow key={s.key} color={s.color} name={s.name} value={fmt(s, num(data[active]![s.key]))} shape={s.type === 'line' ? 'line' : 'square'} />
              ))}
            </>
          ),
        }
      : null;

  return (
    <ChartShell
      label={label}
      description={description}
      height={height}
      legend={legendOn ? legend : undefined}
      hidden={hidden}
      onToggle={(key) =>
        setHidden((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        })
      }
      legendPosition={legendPosition}
      table={table}
      showTable={showTable}
      summary={summary}
      count={n}
      active={active}
      onActiveChange={setActive}
      announce={announce}
      onActivate={onItemClick ? (i) => onItemClick(data[i]!, i) : undefined}
      render={render}
      tooltip={tooltip}
      empty={n === 0 || all.length === 0}
      emptyText={emptyText}
      className={className}
      style={style}
    />
  );
}

function groupBars<S extends { stack?: string; key: string }>(bars: S[]): S[][] {
  const groups: S[][] = [];
  const byStack = new Map<string, S[]>();
  for (const s of bars) {
    if (!s.stack) {
      groups.push([s]);
      continue;
    }
    if (!byStack.has(s.stack)) {
      const g: S[] = [];
      byStack.set(s.stack, g);
      groups.push(g);
    }
    byStack.get(s.stack)!.push(s);
  }
  return groups;
}

function areaPath(top: Array<[number, number] | null>, bottom: Array<[number, number] | null>, curve: 'linear' | 'smooth') {
  // 빈 값으로 끊긴 구간마다 따로 닫는다.
  const out: string[] = [];
  let seg: number[] = [];
  const flush = () => {
    if (seg.length) {
      const t = seg.map((i) => top[i]!);
      const b = seg.map((i) => bottom[i]!).reverse();
      // 아래 가장자리도 같은 곡선으로 되짚어야 쌓은 영역끼리 틈·겹침이 생기지 않는다(단조 보간은 뒤집어도 같은 곡선).
      out.push(`${linePath(t, curve)}${linePath(b, curve).replace(/^M/, 'L')}Z`);
    }
    seg = [];
  };
  top.forEach((p, i) => (p ? seg.push(i) : flush()));
  flush();
  return out.join('');
}

const clamp = (i: number, n: number) => Math.max(0, Math.min(n - 1, i));

function truncate(text: string, max: number) {
  if (textWidth(text) <= max) return text;
  let out = text;
  while (out.length > 1 && textWidth(`${out}…`) > max) out = out.slice(0, -1);
  return `${out}…`;
}
