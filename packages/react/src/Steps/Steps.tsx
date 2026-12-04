import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Steps.module.css';

export type StepStatus = 'wait' | 'process' | 'finish' | 'error';

export interface StepItem {
  /** 단계 이름 */
  title: ReactNode;
  /** 단계 설명(처리자·일시 등) */
  description?: ReactNode;
  /** 이 단계의 상태. 없으면 `current`로 정한다(앞은 완료, 현재는 진행, 뒤는 대기). */
  status?: StepStatus;
  /** 비활성(눌러서 이동할 수 없음) */
  disabled?: boolean;
}

export interface StepsProps {
  /** 단계 목록 */
  items: StepItem[];
  /** 현재 단계(0부터). @default 0 */
  current?: number;
  /** 현재 단계의 상태. 반려·오류면 `error`. @default 'process' */
  status?: StepStatus;
  /** 배치. @default 'horizontal' */
  direction?: 'horizontal' | 'vertical';
  /** 크기. @default 'default' */
  size?: 'default' | 'small';
  /** 주면 단계를 눌러 이동할 수 있다(단계별 입력 화면). 누른 단계 번호를 받는다. */
  onChange?: (current: number) => void;
  /** 목록의 접근성 이름 @default '진행 단계' */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

const STATUS_TEXT: Record<StepStatus, string> = {
  wait: '대기',
  process: '진행 중',
  finish: '완료',
  error: '오류',
};

/**
 * 단계 표시. 결재·신청처럼 정해진 순서로 진행되는 업무의 현재 위치를 보여 준다(등록 → 승인 → 완료).
 *
 * 각 단계의 상태(완료·진행 중·대기·오류)는 색만이 아니라 아이콘과 숨은 글자로도 전달한다.
 */
export function Steps({
  items,
  current = 0,
  status = 'process',
  direction = 'horizontal',
  size = 'default',
  onChange,
  'aria-label': ariaLabel = '진행 단계',
  className,
  style,
}: StepsProps) {
  return (
    <ol
      className={cx(styles.root, direction === 'vertical' && styles.vertical, size === 'small' && styles.small, className)}
      style={style}
      aria-label={ariaLabel}
    >
      {items.map((item, i) => {
        const st: StepStatus = item.status ?? (i < current ? 'finish' : i === current ? status : 'wait');
        const isCurrent = i === current;
        const inner = (
          <>
            <span className={styles.icon} aria-hidden="true">
              {st === 'finish' ? <CheckIcon /> : st === 'error' ? <ErrorIcon /> : i + 1}
            </span>
            <span className={styles.text}>
              <span className={styles.title}>
                {item.title}
                <span className={styles.visuallyHidden}>{` (${STATUS_TEXT[st]})`}</span>
              </span>
              {item.description != null && <span className={styles.description}>{item.description}</span>}
            </span>
          </>
        );
        return (
          <li key={i} className={cx(styles.step, styles[st])} aria-current={isCurrent ? 'step' : undefined}>
            {onChange ? (
              <button
                type="button"
                className={styles.button}
                disabled={item.disabled}
                onClick={() => !isCurrent && onChange(i)}
              >
                {inner}
              </button>
            ) : (
              <div className={styles.static}>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" focusable="false">
      <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" focusable="false">
      <path d="M3.5 3.5l5 5m0-5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
