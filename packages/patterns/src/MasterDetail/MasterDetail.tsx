import type { CSSProperties, ReactNode } from 'react';
import { Section, type HeadingLevel } from '../shared/Section';
import styles from './MasterDetail.module.css';

export interface MasterDetailProps {
  /** 마스터 제목. 예: 주문 목록 */
  masterTitle: ReactNode;
  /** 마스터 영역. 보통 DataGrid를 넣는다. */
  master: ReactNode;
  /** 마스터 건수. 주면 "총 N건"을 보인다. */
  masterCount?: number;
  /** 마스터 도구 영역 */
  masterExtra?: ReactNode;
  /** 디테일 제목. 예: 주문 품목 */
  detailTitle: ReactNode;
  /** 디테일 영역. 마스터에서 고른 행의 하위 데이터를 보여 주는 DataGrid */
  detail: ReactNode;
  /** 디테일 건수 */
  detailCount?: number;
  /** 디테일 도구 영역(행 추가·삭제 등) */
  detailExtra?: ReactNode;
  /** 전체 높이. 주면 `ratio`대로 나눠 쓰고, 안의 그리드는 `height="100%"`로 채운다. 없으면 각 그리드의 `height`를 따른다. */
  height?: number | string;
  /** `height`가 있을 때 마스터:디테일 높이 비율 @default [1, 1] */
  ratio?: [number, number];
  /** 영역 제목의 수준 @default 2 */
  headingLevel?: HeadingLevel;
  className?: string;
  style?: CSSProperties;
}

/**
 * 마스터-디테일 화면. 위 그리드(마스터)에서 행을 고르면 아래 그리드(디테일)에 하위 데이터를 보여 준다.
 */
export function MasterDetail({
  masterTitle,
  master,
  masterCount,
  masterExtra,
  detailTitle,
  detail,
  detailCount,
  detailExtra,
  height,
  ratio = [1, 1],
  headingLevel = 2,
  className,
  style,
}: MasterDetailProps) {
  const fill = height !== undefined;
  const vars = fill ? { '--kb-master-ratio': `${ratio[0]}fr`, '--kb-detail-ratio': `${ratio[1]}fr`, height } : {};
  return (
    <div className={[styles.root, fill && styles.fill, className].filter(Boolean).join(' ')} style={{ ...vars, ...style } as CSSProperties}>
      <Section title={masterTitle} count={masterCount} extra={masterExtra} level={headingLevel}>
        {master}
      </Section>
      <Section title={detailTitle} count={detailCount} extra={detailExtra} level={headingLevel}>
        {detail}
      </Section>
    </div>
  );
}
