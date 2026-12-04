import { Accordion } from 'radix-ui';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Collapse.module.css';

export interface CollapseItem {
  /** 패널을 구분하는 값 */
  key: string;
  /** 패널 제목 */
  label: ReactNode;
  /** 패널 내용 */
  children?: ReactNode;
  /** 제목 줄 오른쪽에 둘 내용(버튼 등). 눌러도 패널이 접히거나 펼쳐지지 않는다. */
  extra?: ReactNode;
  /** 비활성(펼치거나 접을 수 없음) */
  disabled?: boolean;
}

export interface CollapseProps {
  /** 패널 목록 */
  items: CollapseItem[];
  /** 펼쳐진 패널(제어). 아코디언이면 문자열 하나만 써도 된다. */
  activeKey?: string | string[];
  /** 처음 펼칠 패널(비제어) */
  defaultActiveKey?: string | string[];
  /** 펼쳐진 패널이 바뀔 때. 항상 배열을 받는다. */
  onChange?: (keys: string[]) => void;
  /** 한 번에 하나만 펼친다(아코디언). */
  accordion?: boolean;
  /** 테두리. @default true */
  bordered?: boolean;
  /** 배경·테두리 없이 화면에 녹아들게 한다. */
  ghost?: boolean;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: 'small' | 'middle';
  /** 제목의 제목 수준(h2~h6). 문서 구조에 맞춘다. @default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
  style?: CSSProperties;
}

const toArray = (v: string | string[] | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);

/**
 * 접기·펼치기 패널. 상세 화면의 부가 정보(이력·첨부·메모)나 조회조건의 상세 항목을 묶을 때 쓴다.
 *
 * Ant Design의 Collapse처럼 `items`로 패널을 정의한다.
 */
export function Collapse({
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  accordion = false,
  bordered = true,
  ghost = false,
  size = 'middle',
  headingLevel = 3,
  className,
  style,
}: CollapseProps) {
  const [inner, setInner] = useState<string[]>(() => toArray(defaultActiveKey) ?? []);
  const value = toArray(activeKey) ?? inner;
  const Heading = `h${headingLevel}` as const;

  const change = (keys: string[]) => {
    if (activeKey === undefined) setInner(keys);
    onChange?.(keys);
  };

  const rootClass = cx(styles.root, bordered && !ghost && styles.bordered, ghost && styles.ghost, size === 'small' && styles.small, className);

  const panels = items.map((item) => (
    <Accordion.Item key={item.key} value={item.key} disabled={item.disabled} className={styles.item}>
      <Accordion.Header asChild>
        <Heading className={styles.header}>
          <Accordion.Trigger className={styles.trigger}>
            <ChevronIcon />
            <span className={styles.label}>{item.label}</span>
          </Accordion.Trigger>
          {item.extra != null && <span className={styles.extra}>{item.extra}</span>}
        </Heading>
      </Accordion.Header>
      <Accordion.Content className={styles.content}>
        <div className={styles.body}>{item.children}</div>
      </Accordion.Content>
    </Accordion.Item>
  ));

  return accordion ? (
    <Accordion.Root
      type="single"
      collapsible
      value={value[0] ?? ''}
      onValueChange={(v) => change(v ? [v] : [])}
      className={rootClass}
      style={style}
    >
      {panels}
    </Accordion.Root>
  ) : (
    <Accordion.Root type="multiple" value={value} onValueChange={change} className={rootClass} style={style}>
      {panels}
    </Accordion.Root>
  );
}

function ChevronIcon() {
  return (
    <svg className={styles.chevron} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
