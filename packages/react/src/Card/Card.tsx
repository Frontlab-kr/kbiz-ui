import { forwardRef, useId, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Card.module.css';

export interface CardProps {
  /** 제목. 주면 `<section>`이 되고 제목이 영역 이름이 된다. */
  title?: ReactNode;
  /** 제목 오른쪽 영역(버튼·링크 등) */
  extra?: ReactNode;
  /** 제목의 제목 수준(h2~h6). 화면의 제목 구조에 맞춘다. @default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 테두리 @default true */
  bordered?: boolean;
  /** 크기. `small`은 머리글과 안쪽 여백이 작다. @default 'default' */
  size?: 'default' | 'small';
  /** 본문 안쪽 여백. 그리드·표를 꽉 채워 넣을 때 `false`로 끈다. @default true */
  bodyPadding?: boolean;
  /** 본문 */
  children?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * 제목이 있는 내용 묶음 상자. 상세 폼·요약 정보·그리드를 화면 안에서 구역으로 나눌 때 쓴다.
 *
 * 제목이 있으면 `<section aria-labelledby>`로 그려 화면 낭독기의 영역 목록에 나온다.
 */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { title, extra, headingLevel = 3, bordered = true, size = 'default', bodyPadding = true, children, id, className, style },
  ref,
) {
  const titleId = `kb-card-${useId()}`;
  const Heading = `h${headingLevel}` as const;
  const hasHeader = title != null || extra != null;
  const Root = title != null ? 'section' : 'div';
  return (
    <Root
      ref={ref as never}
      id={id}
      aria-labelledby={title != null ? titleId : undefined}
      className={cx(styles.root, bordered && styles.bordered, size === 'small' && styles.small, className)}
      style={style}
    >
      {hasHeader && (
        <div className={styles.header}>
          {title != null && (
            <Heading id={titleId} className={styles.title}>
              {title}
            </Heading>
          )}
          {extra != null && <div className={styles.extra}>{extra}</div>}
        </div>
      )}
      <div className={cx(styles.body, !bodyPadding && styles.flush)}>{children}</div>
    </Root>
  );
});
