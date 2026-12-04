import type { CSSProperties, ReactNode } from 'react';
import styles from './PageHeader.module.css';

export interface BreadcrumbItem {
  /** 표시할 이름 */
  label: string;
  /** 링크 주소. 없으면 글자로만 보인다. */
  href?: string;
}

export interface PageHeaderProps {
  /** 화면 제목 */
  title: ReactNode;
  /** 제목 제목 수준. 화면에 h1이 따로 있으면 2를 준다. @default 1 */
  level?: 1 | 2;
  /** 현재 위치. 마지막 항목이 현재 화면이다. 예: `['영업관리', '기준정보', '거래처 관리']` */
  breadcrumb?: Array<string | BreadcrumbItem>;
  /** 제목 아래 짧은 설명 */
  description?: ReactNode;
  /** 화면 버튼 영역(저장·삭제·엑셀 등). 제목 오른쪽에 놓인다. */
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 화면 머리. 현재 위치(브레드크럼), 화면 제목, 화면 버튼 영역을 한 줄에 둔다.
 */
export function PageHeader({ title, level = 1, breadcrumb, description, extra, className, style }: PageHeaderProps) {
  const Heading = `h${level}` as const;
  const items = breadcrumb?.map((b) => (typeof b === 'string' ? { label: b } : b)) ?? [];
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} style={style}>
      {items.length > 0 && (
        <nav className={styles.breadcrumb} aria-label="현재 위치">
          <ol>
            {items.map((item, i) => {
              const last = i === items.length - 1;
              return (
                <li key={`${item.label}-${i}`}>
                  {i > 0 && (
                    <span className={styles.separator} aria-hidden="true">
                      ›
                    </span>
                  )}
                  {item.href && !last ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    <span aria-current={last ? 'page' : undefined}>{item.label}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      <div className={styles.main}>
        <div className={styles.heading}>
          <Heading className={styles.title}>{title}</Heading>
          {description != null && <p className={styles.description}>{description}</p>}
        </div>
        {extra != null && <div className={styles.extra}>{extra}</div>}
      </div>
    </div>
  );
}
