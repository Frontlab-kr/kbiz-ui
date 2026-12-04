import { useId, type ReactNode } from 'react';
import styles from './Section.module.css';

export type HeadingLevel = 2 | 3 | 4;

export interface SectionProps {
  title: ReactNode;
  extra?: ReactNode;
  count?: number;
  level: HeadingLevel;
  className?: string;
  children: ReactNode;
}

/** 제목·건수·도구 영역이 있는 화면 구역. 패턴 컴포넌트 안에서만 쓴다. */
export function Section({ title, extra, count, level, className, children }: SectionProps) {
  const id = useId();
  const Heading = `h${level}` as const;
  return (
    <section className={[styles.root, className].filter(Boolean).join(' ')} aria-labelledby={id}>
      <div className={styles.header}>
        <Heading id={id} className={styles.title}>
          {title}
        </Heading>
        {count !== undefined && (
          <span className={styles.count}>
            총 <strong>{count.toLocaleString('ko-KR')}</strong>건
          </span>
        )}
        {extra != null && <div className={styles.extra}>{extra}</div>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
