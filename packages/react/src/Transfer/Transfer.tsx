import { forwardRef, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { IconButton } from '../IconButton/IconButton';
import { Input } from '../Input/Input';
import { cx } from '../utils/cx';
import styles from './Transfer.module.css';

export interface TransferItem {
  /** 항목 고유 키 */
  key: string;
  /** 화면에 보이는 이름 */
  title: string;
  /** 이름 아래 보조 설명 */
  description?: string;
  /** 옮길 수 없는 항목 */
  disabled?: boolean;
}

export type TransferDirection = 'left' | 'right';

export interface TransferProps {
  /** 전체 항목. `{ key, title, description, disabled }` 목록. */
  dataSource: TransferItem[];
  /** 오른쪽(선택됨) 목록에 있는 키(제어). 이 순서대로 보인다. */
  targetKeys?: string[];
  /** 처음 오른쪽 목록에 있는 키(비제어). */
  defaultTargetKeys?: string[];
  /** 항목을 옮겼을 때. 바뀐 오른쪽 키 목록, 옮긴 방향, 옮긴 키를 받는다. */
  onChange?: (targetKeys: string[], direction: TransferDirection, moveKeys: string[]) => void;
  /** 왼쪽·오른쪽 목록 제목. @default ['전체', '선택됨'] */
  titles?: [ReactNode, ReactNode];
  /** 목록마다 검색 입력을 둔다. 이름과 설명에서 찾는다. */
  showSearch?: boolean;
  /** 검색 입력 안내 글자. @default '이름으로 검색' */
  searchPlaceholder?: string;
  /** 검색 조건을 바꾼다. 없으면 이름·설명에 검색어가 들어 있는지 본다. */
  filterOption?: (inputValue: string, item: TransferItem) => boolean;
  /** 항목 내용을 직접 그린다. 없으면 이름과 설명을 보여 준다. */
  render?: (item: TransferItem) => ReactNode;
  /** 목록 높이(px). 넘치면 목록 안에서 스크롤된다. @default 240 */
  listHeight?: number;
  /** 모두 비활성 */
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** 전체 묶음 이름. 예: `권한 부여` */
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

/** 받침이 있으면 '으로', 없거나 ㄹ 받침이면 '로' */
function ro(word: string) {
  const c = word.trim().slice(-1).charCodeAt(0);
  if (c >= 0xac00 && c <= 0xd7a3) {
    const jong = (c - 0xac00) % 28;
    return jong === 0 || jong === 8 ? '로' : '으로';
  }
  return '(으)로';
}

const textOf = (t: ReactNode, fallback: string) => (typeof t === 'string' || typeof t === 'number' ? String(t) : fallback);

const defaultFilter = (q: string, item: TransferItem) => {
  const s = q.trim().toLocaleLowerCase();
  return !s || item.title.toLocaleLowerCase().includes(s) || (item.description?.toLocaleLowerCase().includes(s) ?? false);
};

function Arrow({ dir }: { dir: TransferDirection }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d={dir === 'right' ? 'm6 3.5 4.5 4.5L6 12.5' : 'M10 3.5 5.5 8l4.5 4.5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ListProps {
  side: TransferDirection;
  title: ReactNode;
  titleText: string;
  items: TransferItem[];
  checked: Set<string>;
  onToggle: (keys: string[], on: boolean) => void;
  showSearch: boolean;
  searchPlaceholder: string;
  filterOption: (q: string, item: TransferItem) => boolean;
  render?: (item: TransferItem) => ReactNode;
  listHeight: number;
  disabled: boolean;
  allRef: (el: HTMLButtonElement | null) => void;
}

function TransferList({
  side,
  title,
  titleText,
  items,
  checked,
  onToggle,
  showSearch,
  searchPlaceholder,
  filterOption,
  render,
  listHeight,
  disabled,
  allRef,
}: ListProps) {
  const titleId = `kb-transfer-${side}-${useId()}`;
  const [query, setQuery] = useState('');
  const shown = query ? items.filter((it) => filterOption(query, it)) : items;
  const selectable = shown.filter((it) => !it.disabled);
  const selCount = items.filter((it) => checked.has(it.key)).length;
  const allOn = selectable.length > 0 && selectable.every((it) => checked.has(it.key));
  const someOn = !allOn && selectable.some((it) => checked.has(it.key));

  return (
    <div role="group" aria-labelledby={titleId} className={styles.list}>
      <div className={styles.header}>
        <Checkbox
          ref={allRef}
          aria-label={`${titleText} 전체 선택`}
          checked={allOn}
          indeterminate={someOn}
          disabled={disabled || selectable.length === 0}
          onChange={(on) => onToggle(selectable.map((it) => it.key), on)}
        />
        <span id={titleId} className={styles.title}>
          {title}
        </span>
        <span className={styles.count}>
          <span aria-hidden="true">
            {selCount > 0 && `${selCount} / `}
            {items.length}
          </span>
          <span className={styles.srOnly}>
            전체 {items.length}개{selCount > 0 ? `, ${selCount}개 선택됨` : ''}
          </span>
        </span>
      </div>
      {showSearch && (
        <div className={styles.search}>
          <Input
            type="search"
            size="small"
            aria-label={`${titleText} 검색`}
            placeholder={searchPlaceholder}
            value={query}
            allowClear
            disabled={disabled}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}
      <div className={styles.body} style={{ height: listHeight }}>
        {shown.length === 0 ? (
          <p className={styles.empty}>{query ? '검색 결과가 없습니다' : '항목이 없습니다'}</p>
        ) : (
          <ul className={styles.items}>
            {shown.map((it) => (
              <li key={it.key} className={cx(styles.item, checked.has(it.key) && styles.checked)}>
                <Checkbox
                  className={styles.option}
                  checked={checked.has(it.key)}
                  disabled={disabled || it.disabled}
                  onChange={(on) => onToggle([it.key], on)}
                >
                  {render ? (
                    render(it)
                  ) : (
                    <span className={styles.text}>
                      <span className={styles.name}>{it.title}</span>
                      {it.description && <span className={styles.desc}>{it.description}</span>}
                    </span>
                  )}
                </Checkbox>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * 두 목록 사이로 항목을 옮겨 고른다. 권한 부여, 사용자 그룹 배정, 보여 줄 컬럼 고르기에 쓴다.
 *
 * 왼쪽에서 체크하고 가운데 버튼으로 오른쪽(선택됨)에 옮긴다. 옮긴 결과는 화면 낭독기에 바로 알려 준다.
 */
export const Transfer = forwardRef<HTMLDivElement, TransferProps>(function Transfer(
  {
    dataSource,
    targetKeys,
    defaultTargetKeys,
    onChange,
    titles = ['전체', '선택됨'],
    showSearch = false,
    searchPlaceholder = '이름으로 검색',
    filterOption = defaultFilter,
    render,
    listHeight = 240,
    disabled = false,
    className,
    style,
    id,
    ...aria
  },
  ref,
) {
  const [innerTarget, setInnerTarget] = useState<string[]>(defaultTargetKeys ?? []);
  const target = targetKeys ?? innerTarget;
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [message, setMessage] = useState('');
  const allBoxes = useRef<Record<TransferDirection, HTMLButtonElement | null>>({ left: null, right: null });

  const byKey = useMemo(() => new Map(dataSource.map((it) => [it.key, it])), [dataSource]);
  const targetSet = new Set(target);
  const leftItems = dataSource.filter((it) => !targetSet.has(it.key));
  const rightItems = target.map((k) => byKey.get(k)).filter((it): it is TransferItem => it !== undefined);

  const titleText: [string, string] = [textOf(titles[0], '왼쪽 목록'), textOf(titles[1], '오른쪽 목록')];
  const leftChecked = leftItems.filter((it) => checked.has(it.key) && !it.disabled).map((it) => it.key);
  const rightChecked = rightItems.filter((it) => checked.has(it.key) && !it.disabled).map((it) => it.key);

  const toggle = (keys: string[], on: boolean) =>
    setChecked((prev) => {
      const next = new Set(prev);
      keys.forEach((k) => (on ? next.add(k) : next.delete(k)));
      return next;
    });

  const move = (direction: TransferDirection) => {
    const moveKeys = direction === 'right' ? leftChecked : rightChecked;
    if (moveKeys.length === 0) return;
    const moving = new Set(moveKeys);
    const next = direction === 'right' ? [...target, ...moveKeys] : target.filter((k) => !moving.has(k));
    if (targetKeys === undefined) setInnerTarget(next);
    setChecked((prev) => new Set([...prev].filter((k) => !moving.has(k))));
    const dest = direction === 'right' ? titleText[1] : titleText[0];
    setMessage(`${moveKeys.length}개를 ${dest}${ro(dest)} 옮겼습니다`);
    onChange?.(next, direction, moveKeys);
    // 누른 버튼은 곧 비활성이 되므로, 계속 고를 수 있게 원래 목록의 전체 선택으로 포커스를 옮긴다.
    const from = direction === 'right' ? 'left' : 'right';
    requestAnimationFrame(() => {
      const box = allBoxes.current[from];
      if (box && !box.disabled) box.focus();
      else allBoxes.current[direction]?.focus();
    });
  };

  const common = { checked, onToggle: toggle, showSearch, searchPlaceholder, filterOption, render, listHeight, disabled };

  return (
    <div
      ref={ref}
      id={id}
      role="group"
      aria-label={aria['aria-label']}
      aria-labelledby={aria['aria-labelledby']}
      className={cx(styles.root, disabled && styles.disabled, className)}
      style={style}
    >
      <TransferList
        {...common}
        side="left"
        title={titles[0]}
        titleText={titleText[0]}
        items={leftItems}
        allRef={(el) => {
          allBoxes.current.left = el;
        }}
      />
      <div className={styles.operations}>
        <IconButton
          icon={<Arrow dir="right" />}
          label="선택한 항목을 오른쪽으로 이동"
          type={leftChecked.length ? 'primary' : 'default'}
          disabled={disabled || leftChecked.length === 0}
          onClick={() => move('right')}
        />
        <IconButton
          icon={<Arrow dir="left" />}
          label="선택한 항목을 왼쪽으로 이동"
          type={rightChecked.length ? 'primary' : 'default'}
          disabled={disabled || rightChecked.length === 0}
          onClick={() => move('left')}
        />
      </div>
      <TransferList
        {...common}
        side="right"
        title={titles[1]}
        titleText={titleText[1]}
        items={rightItems}
        allRef={(el) => {
          allBoxes.current.right = el;
        }}
      />
      <div className={styles.srOnly} role="status" aria-live="polite">
        {message}
      </div>
    </div>
  );
});
