import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Breadcrumb.module.css';

export interface BreadcrumbItem {
  /** 표시할 이름 */
  title: ReactNode;
  /** 링크 주소. 마지막 항목(현재 화면)은 링크로 만들지 않는다. */
  href?: string;
  /** 눌렀을 때. `href` 없이 주면 링크 모양의 버튼이 된다(라우터 이동 등). */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export interface BreadcrumbProps {
  /** 경로 항목. 마지막 항목이 현재 화면이다. */
  items: BreadcrumbItem[];
  /** 구분자 @default '›' */
  separator?: ReactNode;
  /** 영역의 접근성 이름 @default '현재 위치' */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * 브레드크럼. 메뉴 경로(영업관리 › 기준정보 › 거래처 관리)를 보여 준다.
 *
 * 화면 머리글 전체가 필요하면 `@kbiz-ui/patterns`의 `PageHeader`를 쓴다.
 */
export function Breadcrumb({ items, separator = '›', 'aria-label': ariaLabel = '현재 위치', className, style }: BreadcrumbProps) {
  return (
    <nav className={cx(styles.root, className)} style={style} aria-label={ariaLabel}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          let content: ReactNode;
          if (last) content = <span aria-current="page">{item.title}</span>;
          else if (item.href)
            content = (
              <a href={item.href} className={styles.link} onClick={item.onClick}>
                {item.title}
              </a>
            );
          else if (item.onClick)
            content = (
              <button type="button" className={cx(styles.link, styles.button)} onClick={item.onClick}>
                {item.title}
              </button>
            );
          else content = <span>{item.title}</span>;
          return (
            <li key={i} className={styles.item}>
              {i > 0 && (
                <span className={styles.separator} aria-hidden="true">
                  {separator}
                </span>
              )}
              {content}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
