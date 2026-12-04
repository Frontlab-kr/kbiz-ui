import { Button } from '@kbiz-ui/react';
import {
  Children,
  isValidElement,
  useId,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import styles from './SearchPanel.module.css';

export interface SearchPanelItemProps {
  /** 차지할 칸 수. 기간처럼 넓은 입력에 2를 준다. @default 1 */
  span?: number;
  children: ReactNode;
}

/** 조회조건 한 칸. 넓은 칸이 필요할 때만 감싼다. */
function SearchPanelItem({ children }: SearchPanelItemProps) {
  return <>{children}</>;
}

export interface SearchPanelProps {
  /** 조회조건 영역 이름(화면 읽기 프로그램용). @default '조회조건' */
  'aria-label'?: string;
  /** 한 줄에 놓을 칸 수 @default 3 */
  columns?: number;
  /** 조회. Enter를 누르거나 조회 버튼을 누르면 호출된다. */
  onSearch: () => void;
  /** 초기화. 조회조건 값은 쓰는 쪽이 갖고 있으므로 여기서 처음 값으로 되돌린다. 없으면 초기화 버튼을 숨긴다. */
  onReset?: () => void;
  /** 조회 중. 조회 버튼이 처리 중 상태가 된다. */
  loading?: boolean;
  /** 접기·펼치기. 접으면 첫 줄만 보인다. */
  collapsible?: boolean;
  /** 접힘(제어) */
  collapsed?: boolean;
  /** 처음 접힘(비제어) @default true */
  defaultCollapsed?: boolean;
  /** 접힘이 바뀔 때 */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** 조회 버튼 글자 @default '조회' */
  searchText?: string;
  /** 초기화 버튼 글자 @default '초기화' */
  resetText?: string;
  /** 버튼 영역에 더할 내용 */
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** 조회조건. 보통 `FormField layout="horizontal"`을 넣는다. 넓은 칸은 `SearchPanel.Item span={2}`로 감싼다. */
  children: ReactNode;
}

const Chevron = ({ up }: { up: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
    <path d={up ? 'm3 7.5 3-3 3 3' : 'm3 4.5 3 3 3-3'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 조회조건 영역. 라벨-입력을 격자로 놓고 조회·초기화 버튼을 붙인다.
 *
 * 안의 어느 입력에서든 Enter를 누르면 조회된다(`<form role="search">`).
 */
function SearchPanelRoot({
  'aria-label': ariaLabel = '조회조건',
  columns = 3,
  onSearch,
  onReset,
  loading = false,
  collapsible = false,
  collapsed: collapsedProp,
  defaultCollapsed = true,
  onCollapsedChange,
  searchText = '조회',
  resetText = '초기화',
  extra,
  className,
  style,
  children,
}: SearchPanelProps) {
  const fieldsId = useId();
  const [inner, setInner] = useState(defaultCollapsed);
  // 칸 수는 화면 너비가 아니라 패널 자신의 너비로 줄인다(좁은 카드·문서 미리보기 안에서도 입력이 겹치지 않게).
  // 한 칸은 라벨 + 기간 입력이 들어갈 만큼(약 360px)은 되어야 한다.
  const formRef = useRef<HTMLFormElement>(null);
  const [fit, setFit] = useState(columns);
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      setStacked(w < 640);
      setFit(Math.max(1, Math.floor((w - 200) / 360)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const cols = stacked ? 1 : Math.min(columns, fit);
  const collapsed = collapsible && (collapsedProp ?? inner);

  const toggle = () => {
    const next = !collapsed;
    if (collapsedProp === undefined) setInner(next);
    onCollapsedChange?.(next);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!loading) onSearch();
  };

  // 첫 줄에 들어가는 칸까지만 보이고 나머지는 접을 때 숨긴다(값은 유지).
  let used = 0;
  let hasMore = false;
  const items = Children.toArray(children).map((child, i) => {
    const isItem = isValidElement(child) && child.type === SearchPanelItem;
    const span = Math.max(1, Math.min(cols, isItem ? ((child as ReactElement<SearchPanelItemProps>).props.span ?? 1) : 1));
    const firstRow = used + span <= cols;
    used += span;
    if (!firstRow) hasMore = true;
    return (
      <div
        key={isValidElement(child) && child.key != null ? child.key : i}
        className={styles.item}
        style={span > 1 ? { gridColumn: `span ${span}` } : undefined}
        hidden={collapsed && !firstRow}
      >
        {child}
      </div>
    );
  });

  return (
    <form
      ref={formRef}
      data-stacked={stacked || undefined}
      role="search"
      aria-label={ariaLabel}
      className={[styles.root, className].filter(Boolean).join(' ')}
      style={{ ...style, ['--kb-search-columns' as string]: cols }}
      onSubmit={onSubmit}
      noValidate
    >
      <div id={fieldsId} className={styles.fields}>
        {items}
      </div>
      <div className={styles.actions}>
        {extra}
        {collapsible && hasMore && (
          <Button type="text" aria-expanded={!collapsed} aria-controls={fieldsId} onClick={toggle} icon={<Chevron up={!collapsed} />}>
            {collapsed ? '상세 조건 펼치기' : '상세 조건 접기'}
          </Button>
        )}
        {onReset && <Button onClick={onReset}>{resetText}</Button>}
        <Button type="primary" htmlType="submit" loading={loading}>
          {searchText}
        </Button>
      </div>
    </form>
  );
}

type SearchPanelComponent = typeof SearchPanelRoot & { Item: typeof SearchPanelItem };

export const SearchPanel = SearchPanelRoot as SearchPanelComponent;
SearchPanel.Item = SearchPanelItem;
