import type { CSSProperties, ReactNode } from 'react';
import { Section, type HeadingLevel } from '../shared/Section';
import styles from './ListDetail.module.css';

export interface ListDetailProps {
  /** 목록 제목 */
  listTitle: ReactNode;
  /** 목록 영역. 보통 DataGrid를 넣는다. */
  list: ReactNode;
  /** 목록 건수. 주면 제목 옆에 "총 N건"을 보인다. */
  listCount?: number;
  /** 목록 도구 영역(행 추가·삭제·엑셀 버튼 등) */
  listExtra?: ReactNode;
  /** 상세 제목 */
  detailTitle: ReactNode;
  /** 상세 영역. 보통 FormField로 만든 폼을 넣는다. */
  detail: ReactNode;
  /** 상세 도구 영역 */
  detailExtra?: ReactNode;
  /** 배치. `horizontal`은 목록 왼쪽·상세 오른쪽, `vertical`은 위아래. 좁은 화면에서는 항상 위아래. @default 'horizontal' */
  layout?: 'horizontal' | 'vertical';
  /** 가로 배치일 때 목록 너비. 예: `'60%'`, `640` @default '3fr'(목록:상세 = 3:2) */
  listWidth?: number | string;
  /** 전체 높이. 주면 두 영역이 이 높이를 나눠 쓰고, 안의 그리드는 `height="100%"`로 채운다. */
  height?: number | string;
  /** 영역 제목의 수준. 화면 제목(h1) 아래면 2. @default 2 */
  headingLevel?: HeadingLevel;
  className?: string;
  style?: CSSProperties;
}

/**
 * 목록-상세 화면. 왼쪽(또는 위)의 목록에서 행을 고르면 오른쪽(또는 아래)에 상세를 보여 준다.
 */
export function ListDetail({
  listTitle,
  list,
  listCount,
  listExtra,
  detailTitle,
  detail,
  detailExtra,
  layout = 'horizontal',
  listWidth,
  height,
  headingLevel = 2,
  className,
  style,
}: ListDetailProps) {
  const vars: Record<string, string> = {};
  if (listWidth !== undefined) vars['--kb-list-width'] = typeof listWidth === 'number' ? `${listWidth}px` : listWidth;
  return (
    <div
      className={[styles.root, styles[layout], height !== undefined && styles.fill, className].filter(Boolean).join(' ')}
      style={{ ...vars, ...style, ...(height !== undefined ? { height } : {}) }}
    >
      <Section title={listTitle} count={listCount} extra={listExtra} level={headingLevel}>
        {list}
      </Section>
      <Section title={detailTitle} extra={detailExtra} level={headingLevel}>
        {detail}
      </Section>
    </div>
  );
}
