import { forwardRef, type AriaRole, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Result.module.css';

export type ResultStatus = 'success' | 'error' | 'info' | 'warning' | '403' | '404' | '500';

const DEFAULT_TITLE: Partial<Record<ResultStatus, string>> = {
  '403': '접근 권한이 없습니다',
  '404': '페이지를 찾을 수 없습니다',
  '500': '서버에 오류가 발생했습니다',
};

export interface ResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
  /** 결과 종류. `403`·`404`·`500`은 큰 숫자를 보이고 제목을 주지 않으면 기본 문구를 쓴다. @default 'info' */
  status?: ResultStatus;
  /** 제목(굵게). `403`·`404`·`500`은 기본 문구가 있다. `null`이면 숨긴다. */
  title?: ReactNode;
  /** 제목 아래 설명(예: 처리 건수, 다음에 할 일) */
  subTitle?: ReactNode;
  /** 아래 버튼 영역(예: 목록으로, 다시 시도) */
  extra?: ReactNode;
  /** 상태 아이콘을 바꾼다. `null`이면 아이콘을 숨긴다. 아이콘은 장식(aria-hidden)이다. */
  icon?: ReactNode;
  /** 제목의 heading 수준(h1~h6). 화면 구조에 맞춘다. @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * 동작 결과로 화면 안에 새로 나타날 때 화면 낭독기가 바로 읽게 하려면 `status`(성공·안내) 또는 `alert`(오류)를 준다.
   * 페이지 전체가 결과 화면(404 등)이면 주지 않는다.
   */
  role?: AriaRole;
  /** 추가 내용(예: 오류 코드 상자, 처리 내역). 회색 면 상자 안에 보인다. */
  children?: ReactNode;
}

/**
 * 처리 결과·오류 화면. 저장 완료, 처리 실패, 권한 없음(403), 페이지 없음(404), 서버 오류(500)처럼
 * 화면 하나 또는 큰 영역을 결과 안내로 채울 때 쓴다. 짧은 알림은 Toast, 화면 안의 고정 안내는 Alert를 쓴다.
 */
export const Result = forwardRef<HTMLDivElement, ResultProps>(function Result(
  { status = 'info', title, subTitle, extra, icon, headingLevel = 2, children, className, ...rest },
  ref,
) {
  const Heading = `h${headingLevel}` as 'h2';
  const finalTitle = title === undefined ? DEFAULT_TITLE[status] : title;
  const picture = icon === undefined ? <StatusIcon status={status} /> : icon;

  return (
    <div ref={ref} className={cx(styles.root, styles[`s${status}`], className)} {...rest}>
      {picture != null && (
        <div className={styles.icon} aria-hidden="true">
          {picture}
        </div>
      )}
      {finalTitle != null && <Heading className={styles.title}>{finalTitle}</Heading>}
      {subTitle != null && <div className={styles.subTitle}>{subTitle}</div>}
      {children != null && <div className={styles.content}>{children}</div>}
      {extra != null && <div className={styles.extra}>{extra}</div>}
    </div>
  );
});

function StatusIcon({ status }: { status: ResultStatus }) {
  if (status === '403' || status === '404' || status === '500') {
    return <span className={styles.code}>{status}</span>;
  }
  return (
    <svg className={styles.mark} viewBox="0 0 56 56" width="56" height="56" focusable="false">
      <circle cx="28" cy="28" r="28" fill="currentColor" />
      {status === 'success' && (
        <path d="m17 28.5 7.5 7.5L39.5 21" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {status === 'error' && <path d="m20 20 16 16m0-16L20 36" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />}
      {status === 'info' && (
        <>
          <circle cx="28" cy="18.5" r="2.75" fill="#fff" />
          <path d="M28 26v13" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {status === 'warning' && (
        <>
          <path d="M28 16v14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <circle cx="28" cy="38.5" r="2.75" fill="#fff" />
        </>
      )}
    </svg>
  );
}
