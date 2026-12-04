import { forwardRef, useId, type CSSProperties, type Key, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Descriptions.module.css';

export interface DescriptionsItem {
  /** React key. 없으면 순서를 쓴다. */
  key?: Key;
  /** 항목 이름 */
  label: ReactNode;
  /** 값 */
  children?: ReactNode;
  /** 차지하는 칸 수(라벨+값 한 쌍이 1칸). 줄 끝을 넘으면 그 줄 끝까지만 쓴다. @default 1 */
  span?: number;
}

export interface DescriptionsProps {
  /** 항목 목록 */
  items: DescriptionsItem[];
  /** 한 줄에 놓을 항목(라벨+값 쌍) 수 @default 2 */
  column?: number;
  /** 표 제목. 표의 이름이 된다. */
  title?: ReactNode;
  /** 제목 오른쪽 영역(버튼 등) */
  extra?: ReactNode;
  /** 제목의 제목 수준(h2~h6) @default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 칸 테두리와 라벨 배경 @default true */
  bordered?: boolean;
  /** 크기. `small`은 칸 여백이 작다. @default 'default' */
  size?: 'default' | 'small';
  /** 라벨 칸 너비(px 또는 CSS 값). 주지 않으면 내용에 맞춘다. */
  labelWidth?: number | string;
  /** 값이 비었을 때 보여 줄 글자 @default '-' */
  emptyText?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** 제목이 없을 때 표 이름 */
  'aria-label'?: string;
}

interface Cell {
  item: DescriptionsItem;
  index: number;
  span: number;
}

/** 항목을 줄 단위로 나눈다. 줄의 마지막 항목은 남은 칸을 모두 차지한다. */
export function layoutRows(items: DescriptionsItem[], column: number): Cell[][] {
  const cols = Math.max(1, Math.floor(column));
  const rows: Cell[][] = [];
  let row: Cell[] = [];
  let used = 0;
  items.forEach((item, index) => {
    const want = Math.min(Math.max(1, Math.floor(item.span ?? 1)), cols);
    const last = row[row.length - 1];
    if (used + want > cols && last) {
      last.span += cols - used;
      rows.push(row);
      row = [];
      used = 0;
    }
    row.push({ item, index, span: want });
    used += want;
    if (used >= cols) {
      rows.push(row);
      row = [];
      used = 0;
    }
  });
  const tail = row[row.length - 1];
  if (tail) {
    tail.span += cols - used;
    rows.push(row);
  }
  return rows;
}

const isEmpty = (v: ReactNode) => v === null || v === undefined || v === '';

/**
 * 상세 보기 표. "라벨 | 값"을 여러 쌍씩 한 줄에 놓는다. 조회 화면의 상세 정보, 확인 팝업의 요약에 쓴다.
 *
 * 라벨은 `<th scope="row">`, 값은 `<td>`라 화면 낭독기가 값을 읽을 때 라벨을 함께 알려 준다.
 */
export const Descriptions = forwardRef<HTMLDivElement, DescriptionsProps>(function Descriptions(
  {
    items,
    column = 2,
    title,
    extra,
    headingLevel = 3,
    bordered = true,
    size = 'default',
    labelWidth,
    emptyText = '-',
    id,
    className,
    style,
    ...rest
  },
  ref,
) {
  const titleId = `kb-descriptions-${useId()}`;
  const Heading = `h${headingLevel}` as const;
  const rows = layoutRows(items, column);
  const labelStyle = labelWidth !== undefined ? { width: typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth } : undefined;

  return (
    <div ref={ref} id={id} className={cx(styles.root, bordered && styles.bordered, size === 'small' && styles.small, className)} style={style}>
      {(title != null || extra != null) && (
        <div className={styles.header}>
          {title != null && (
            <Heading id={titleId} className={styles.title}>
              {title}
            </Heading>
          )}
          {extra != null && <div className={styles.extra}>{extra}</div>}
        </div>
      )}
      <table className={styles.table} aria-labelledby={title != null ? titleId : undefined} aria-label={title == null ? rest['aria-label'] : undefined}>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map(({ item, index, span }) => (
                <DescriptionsCell key={item.key ?? index} item={item} span={span} labelStyle={labelStyle} emptyText={emptyText} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

function DescriptionsCell({
  item,
  span,
  labelStyle,
  emptyText,
}: {
  item: DescriptionsItem;
  span: number;
  labelStyle?: CSSProperties;
  emptyText: ReactNode;
}) {
  return (
    <>
      <th scope="row" className={styles.label} style={labelStyle}>
        {item.label}
      </th>
      <td className={styles.content} colSpan={span > 1 ? span * 2 - 1 : undefined}>
        {isEmpty(item.children) ? emptyText : item.children}
      </td>
    </>
  );
}
