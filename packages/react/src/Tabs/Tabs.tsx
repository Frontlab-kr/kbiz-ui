import { Tabs as RadixTabs } from 'radix-ui';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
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
  /**
   * 닫기 버튼을 보일지. `type="editable-card"`에서는 기본으로 보이고 `false`로 숨긴다.
   * 닫으면 `onEdit(key, 'remove')`를 부른다.
   */
  closable?: boolean;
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
  /**
   * 모양. `card`는 카드형 탭, `editable-card`는 닫기·추가 버튼이 있는 카드형 탭(여러 화면을 탭으로 여는 업무 화면).
   * @default 'line'
   */
  type?: 'line' | 'card' | 'editable-card';
  /** 탭을 추가하거나 닫을 때. 추가는 `key`가 없다. 탭 목록(`items`)은 직접 바꾼다. */
  onEdit?: (key: string | undefined, action: 'add' | 'remove') => void;
  /** `editable-card`에서 추가(+) 버튼을 숨긴다. */
  hideAdd?: boolean;
  /** 추가 버튼의 접근성 이름 @default '탭 추가' */
  addLabel?: string;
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
  type = 'line',
  onEdit,
  hideAdd = false,
  addLabel = '탭 추가',
  className,
  style,
  'aria-label': ariaLabel,
}: TabsProps) {
  const [inner, setInner] = useState(() => defaultActiveKey ?? items.find((i) => !i.disabled)?.key ?? '');
  const value = activeKey ?? inner;
  const listRef = useRef<HTMLDivElement>(null);
  /** 키보드로 닫은 뒤 포커스를 옮길 탭 */
  const focusAfterRemove = useRef<string | null>(null);

  const select = (key: string) => {
    if (activeKey === undefined) setInner(key);
    onChange?.(key);
  };

  const isClosable = (item: TabItem) => (type === 'editable-card' ? item.closable !== false : item.closable === true);

  const remove = (key: string, fromKeyboard: boolean) => {
    const usable = items.filter((i) => !i.disabled || i.key === key);
    const idx = usable.findIndex((i) => i.key === key);
    const neighbor = (usable[idx + 1] ?? usable[idx - 1])?.key;
    if (neighbor !== undefined && key === value) select(neighbor);
    if (fromKeyboard) focusAfterRemove.current = neighbor ?? null;
    onEdit?.(key, 'remove');
  };

  // 닫은 탭이 실제로 사라진 뒤 이웃 탭으로 포커스를 옮긴다(포커스를 잃지 않게).
  useEffect(() => {
    const key = focusAfterRemove.current;
    if (key === null) return;
    focusAfterRemove.current = null;
    listRef.current?.querySelector<HTMLElement>(`[data-tab-key="${CSS.escape(key)}"]`)?.focus();
  }, [items]);

  const onTabKeyDown = (item: TabItem) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && isClosable(item) && !item.disabled) {
      e.preventDefault();
      remove(item.key, true);
    }
  };

  const card = type === 'card' || type === 'editable-card';

  return (
    <RadixTabs.Root
      className={cx(styles.root, size === 'small' && styles.small, card && styles.card, className)}
      style={style}
      value={value}
      activationMode={activationMode}
      onValueChange={select}
    >
      <div className={styles.bar}>
        <RadixTabs.List ref={listRef} className={styles.list} aria-label={ariaLabel}>
          {items.map((item) => {
            const closable = isClosable(item);
            const trigger = (
              <RadixTabs.Trigger
                key={item.key}
                value={item.key}
                disabled={item.disabled}
                data-tab-key={item.key}
                className={cx(styles.tab, closable && styles.closableTab)}
                aria-keyshortcuts={closable ? 'Delete' : undefined}
                onKeyDown={closable ? onTabKeyDown(item) : undefined}
              >
                {item.label}
              </RadixTabs.Trigger>
            );
            if (!closable) return trigger;
            return (
              <span key={item.key} className={styles.tabWrap} data-state={item.key === value ? 'active' : 'inactive'}>
                {trigger}
                {/*
                  키보드·화면 낭독기는 탭에서 Delete로 닫는다(aria-keyshortcuts로 알림).
                  tablist 안에는 tab만 둘 수 있으므로 이 버튼은 마우스 전용으로 접근성 트리에서 뺀다.
                */}
                <button
                  type="button"
                  className={styles.close}
                  tabIndex={-1}
                  aria-hidden="true"
                  title={`${typeof item.label === 'string' ? item.label : item.key} 닫기`}
                  disabled={item.disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => remove(item.key, false)}
                >
                  <CloseIcon />
                </button>
              </span>
            );
          })}
        </RadixTabs.List>
        {type === 'editable-card' && !hideAdd && (
          <button type="button" className={styles.add} aria-label={addLabel} onClick={() => onEdit?.(undefined, 'add')}>
            <PlusIcon />
          </button>
        )}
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

function CloseIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <path d="M2 2l6 6m0-6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M6 1.5v9M1.5 6h9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
