import { Children, Fragment, isValidElement, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Space.module.css';

export type SpaceSize = 'small' | 'middle' | 'large' | number;

export interface SpaceProps extends HTMLAttributes<HTMLDivElement> {
  /** 간격. `small` 4px · `middle` 6px · `large` 12px 또는 px 숫자. @default 'middle' */
  size?: SpaceSize;
  /** 늘어놓는 방향. @default 'horizontal' */
  direction?: 'horizontal' | 'vertical';
  /** 교차축 정렬. 가로 배치면 기본이 `center`다. */
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch';
  /** 주축 정렬. 툴바 버튼을 오른쪽에 몰 때 `end`. */
  justify?: 'start' | 'center' | 'end' | 'between';
  /** 자리가 모자라면 다음 줄로 넘긴다. @default false */
  wrap?: boolean;
  /** 부모 너비를 꽉 채운다. */
  block?: boolean;
  /** 항목 사이에 넣을 요소(구분선 등). 장식이면 `aria-hidden`이 붙는다. */
  split?: ReactNode;
  children?: ReactNode;
}

const sizeVar: Record<Exclude<SpaceSize, number>, string> = {
  small: 'var(--kb-space-xs)',
  middle: 'var(--kb-space-sm)',
  large: 'var(--kb-space-lg)',
};

/**
 * 버튼·입력 같은 요소를 일정한 간격으로 늘어놓는다.
 *
 * 그리드 위 툴바, 폼 하단 버튼 줄처럼 간격을 매번 CSS로 주던 곳에 쓴다. 비어 있는 항목(`null`·`false`)은 건너뛴다.
 * 의미 없는 묶음이라 역할이 없는 `div`로 그린다. 버튼 묶음에 이름이 필요하면 `role="group"`과 `aria-label`을 준다.
 */
export function Space({
  size = 'middle',
  direction = 'horizontal',
  align,
  justify,
  wrap = false,
  block = false,
  split,
  className,
  style,
  children,
  ...rest
}: SpaceProps) {
  const items = Children.toArray(children).filter((c) => c !== '');
  const gap = typeof size === 'number' ? `${size}px` : sizeVar[size];
  const resolvedAlign = align ?? (direction === 'horizontal' ? 'center' : undefined);

  return (
    <div
      {...rest}
      className={cx(
        styles.root,
        direction === 'vertical' && styles.vertical,
        wrap && styles.wrap,
        block && styles.block,
        resolvedAlign && styles[`align-${resolvedAlign}`],
        justify && styles[`justify-${justify}`],
        className,
      )}
      style={{ ...style, '--kb-space-gap': gap } as CSSProperties}
    >
      {items.map((item, i) => (
        <Fragment key={isValidElement(item) && item.key != null ? item.key : i}>
          {i > 0 && split != null && (
            <span className={styles.split} aria-hidden="true">
              {split}
            </span>
          )}
          {item}
        </Fragment>
      ))}
    </div>
  );
}
