import { Tabs as RadixTabs } from 'radix-ui';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Tabs.module.css';

export interface TabItem {
  /** 탭을 구분하는 값 */
  key: string;
  /** 탭 이름 */
  label: ReactNode;
  /** 탭 내용 */
  children?: ReactNode;
  /** 비활성 */
  disabled?: boolean;
}

export interface TabsProps {
  /** 탭 목록 */
  items: TabItem[];
  /** 선택된 탭(제어) */
  activeKey?: string;
  /** 처음 선택할 탭(비제어). 없으면 첫 번째 사용 가능한 탭. */
  defaultActiveKey?: string;
  /** 탭이 바뀔 때 */
  onChange?: (key: string) => void;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: 'small' | 'middle';
  /** 탭 목록의 접근성 이름. 화면에 제목이 없으면 준다. */
  'aria-label'?: string;
  /**
   * 화살표 키로 탭을 옮길 때 바로 선택할지. `manual`이면 Enter·Space로 선택한다.
   * 탭 내용을 바꿀 때 조회가 일어나는 화면은 `manual`을 권장한다.
   * @default 'automatic'
   */
  activationMode?: 'automatic' | 'manual';
  /** 탭 목록 오른쪽에 둘 내용(버튼 등) */
  tabBarExtraContent?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 탭. 상세 화면의 정보 묶음(기본정보·거래내역·첨부)을 나눌 때 쓴다.
 *
 * Ant Design처럼 `items`로 탭을 정의한다.
 */
export function Tabs({
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  size = 'middle',
  activationMode = 'automatic',
  tabBarExtraContent,
  className,
  style,
  'aria-label': ariaLabel,
}: TabsProps) {
  const [inner, setInner] = useState(() => defaultActiveKey ?? items.find((i) => !i.disabled)?.key ?? '');
  const value = activeKey ?? inner;

  return (
    <RadixTabs.Root
      className={cx(styles.root, size === 'small' && styles.small, className)}
      style={style}
      value={value}
      activationMode={activationMode}
      onValueChange={(key) => {
        if (activeKey === undefined) setInner(key);
        onChange?.(key);
      }}
    >
      <div className={styles.bar}>
        <RadixTabs.List className={styles.list} aria-label={ariaLabel}>
          {items.map((item) => (
            <RadixTabs.Trigger key={item.key} value={item.key} disabled={item.disabled} className={styles.tab}>
              {item.label}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
        {tabBarExtraContent != null && <div className={styles.extra}>{tabBarExtraContent}</div>}
      </div>
      {items.map((item) => (
        <RadixTabs.Content key={item.key} value={item.key} className={styles.panel}>
          {item.children}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
