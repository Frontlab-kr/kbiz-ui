import {
  forwardRef,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx } from '../utils/cx';
import styles from './Tree.module.css';

export interface TreeNode {
  /** 노드 고유 키. 트리 전체에서 겹치면 안 된다. */
  key: string;
  /** 화면에 보이는 이름. 글자로 찾기는 문자열일 때만 동작한다. */
  title: ReactNode;
  /** 하위 노드 */
  children?: TreeNode[];
  /** 고를 수도, 체크할 수도 없는 노드. 포커스는 받는다. */
  disabled?: boolean;
  /** `true`면 하위가 있어도 끝 노드로 보인다. */
  isLeaf?: boolean;
  /** 이름 앞에 붙는 아이콘(장식). */
  icon?: ReactNode;
}

export interface TreeCheckInfo {
  /** 체크를 바꾼 노드 */
  node: TreeNode;
  /** 바꾼 뒤 체크 여부 */
  checked: boolean;
  /** 하위 일부만 체크된(–) 노드 키 */
  halfCheckedKeys: string[];
}

export interface TreeProps {
  /** 트리 데이터. `{ key, title, children, disabled, isLeaf, icon }` 목록. */
  treeData: TreeNode[];
  /** 노드 앞에 체크 상자를 둔다. 부모와 자식 체크가 서로 연동되고, 일부만 체크된 부모는 –로 보인다. */
  checkable?: boolean;
  /** 체크된 키(제어). 부모 키만 주면 하위도 모두 체크된 것으로 본다. */
  checkedKeys?: string[];
  /** 처음 체크된 키(비제어). */
  defaultCheckedKeys?: string[];
  /** 체크가 바뀔 때. 완전히 체크된 노드 키(부모 포함)를 받는다. */
  onCheck?: (checkedKeys: string[], info: TreeCheckInfo) => void;
  /** 펼쳐진 키(제어). */
  expandedKeys?: string[];
  /** 처음 펼쳐진 키(비제어). */
  defaultExpandedKeys?: string[];
  /** 처음에 모든 노드를 펼친다(비제어). */
  defaultExpandAll?: boolean;
  /** 펼침이 바뀔 때. */
  onExpand?: (expandedKeys: string[], info: { node: TreeNode; expanded: boolean }) => void;
  /** 노드를 골라 강조할 수 있다. @default true */
  selectable?: boolean;
  /** 여러 노드를 고를 수 있다. */
  multiple?: boolean;
  /** 선택된 키(제어). */
  selectedKeys?: string[];
  /** 처음 선택된 키(비제어). */
  defaultSelectedKeys?: string[];
  /** 선택이 바뀔 때. 이미 선택된 노드를 다시 누르면 선택이 풀린다. */
  onSelect?: (selectedKeys: string[], info: { node: TreeNode; selected: boolean }) => void;
  /** 단계를 잇는 세로 안내선을 그린다. */
  showLine?: boolean;
  /** 높이(px). 주면 이 높이 안에서 스크롤되고, 없으면 내용만큼 늘어난다. */
  height?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** 트리 이름(필수 권장). 예: `메뉴 권한` */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

interface Meta {
  node: TreeNode;
  parent: string | null;
  level: number;
  hasChildren: boolean;
  /** 트리 전체에서의 순번(요소 id용) */
  index: number;
}

const hasKids = (n: TreeNode) => n.isLeaf !== true && (n.children?.length ?? 0) > 0;

function buildMeta(data: TreeNode[]) {
  const map = new Map<string, Meta>();
  const walk = (nodes: TreeNode[], parent: string | null, level: number) => {
    for (const node of nodes) {
      map.set(node.key, { node, parent, level, hasChildren: hasKids(node), index: map.size });
      if (node.children) walk(node.children, node.key, level + 1);
    }
  };
  walk(data, null, 1);
  return map;
}

/** 체크 키 묶음을 부모-자식 연동 규칙대로 정리한다(위→아래 전파 후 아래→위 계산). */
function conduct(data: TreeNode[], keys: Iterable<string>) {
  const checked = new Set<string>();
  const half = new Set<string>();
  const input = new Set(keys);
  const down = (n: TreeNode, forced: boolean) => {
    const on = !n.disabled && (forced || input.has(n.key));
    if (on || (n.disabled && input.has(n.key))) checked.add(n.key);
    n.children?.forEach((c) => down(c, on));
  };
  data.forEach((n) => down(n, false));
  const up = (n: TreeNode) => {
    if (!n.children?.length) return;
    n.children.forEach(up);
    if (n.disabled) return;
    const enabled = n.children.filter((c) => !c.disabled);
    if (enabled.length === 0) return;
    const all = enabled.every((c) => checked.has(c.key));
    if (all) {
      checked.add(n.key);
      half.delete(n.key);
    } else {
      checked.delete(n.key);
      if (enabled.some((c) => checked.has(c.key) || half.has(c.key))) half.add(n.key);
    }
  };
  data.forEach(up);
  return { checked, half };
}

function collectParents(data: TreeNode[]) {
  const out: string[] = [];
  const walk = (nodes: TreeNode[]) =>
    nodes.forEach((n) => {
      if (hasKids(n)) out.push(n.key);
      if (n.children) walk(n.children);
    });
  walk(data);
  return out;
}

const textOf = (t: ReactNode): string => (typeof t === 'string' || typeof t === 'number' ? String(t) : '');

function Caret() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="m4.5 2.5 3.5 3.5-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 계층 목록. 메뉴 권한 트리, 부서 조직도, 코드 분류 트리에 쓴다.
 *
 * WAI-ARIA tree 패턴을 따른다. 트리 전체가 Tab 한 번에 들어가고 나오며, 안에서는 방향키로 움직인다.
 */
export const Tree = forwardRef<HTMLUListElement, TreeProps>(function Tree(
  {
    treeData,
    checkable = false,
    checkedKeys,
    defaultCheckedKeys,
    onCheck,
    expandedKeys,
    defaultExpandedKeys,
    defaultExpandAll = false,
    onExpand,
    selectable = true,
    multiple = false,
    selectedKeys,
    defaultSelectedKeys,
    onSelect,
    showLine = false,
    height,
    className,
    style,
    id,
    ...aria
  },
  ref,
) {
  const meta = useMemo(() => buildMeta(treeData), [treeData]);
  const baseId = `kb-tree-${useId()}`;

  const [innerExpanded, setInnerExpanded] = useState<string[]>(() =>
    defaultExpandAll ? collectParents(treeData) : (defaultExpandedKeys ?? []),
  );
  const expanded = useMemo(() => new Set(expandedKeys ?? innerExpanded), [expandedKeys, innerExpanded]);

  const [innerSelected, setInnerSelected] = useState<string[]>(defaultSelectedKeys ?? []);
  const selected = selectedKeys ?? innerSelected;

  const [innerChecked, setInnerChecked] = useState<string[]>(defaultCheckedKeys ?? []);
  const checkState = useMemo(() => conduct(treeData, checkedKeys ?? innerChecked), [treeData, checkedKeys, innerChecked]);

  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const items = useRef(new Map<string, HTMLLIElement>());
  const typeahead = useRef({ text: '', time: 0 });

  // 지금 화면에 보이는 노드(펼쳐진 부모 아래만) 순서
  const visible = useMemo(() => {
    const out: string[] = [];
    const walk = (nodes: TreeNode[]) =>
      nodes.forEach((n) => {
        out.push(n.key);
        if (hasKids(n) && expanded.has(n.key)) walk(n.children!);
      });
    walk(treeData);
    return out;
  }, [treeData, expanded]);

  const tabStop =
    (focusedKey && visible.includes(focusedKey) && focusedKey) || selected.find((k) => visible.includes(k)) || visible[0];

  const focusKey = (key: string | undefined) => {
    if (!key) return;
    setFocusedKey(key);
    items.current.get(key)?.focus();
  };

  const setExpanded = (node: TreeNode, open: boolean) => {
    if (expanded.has(node.key) === open) return;
    const next = open ? [...expanded, node.key] : [...expanded].filter((k) => k !== node.key);
    if (expandedKeys === undefined) setInnerExpanded(next);
    onExpand?.(next, { node, expanded: open });
  };

  const toggleSelect = (node: TreeNode) => {
    if (!selectable || node.disabled) return;
    const isOn = selected.includes(node.key);
    const next = isOn ? selected.filter((k) => k !== node.key) : multiple ? [...selected, node.key] : [node.key];
    if (selectedKeys === undefined) setInnerSelected(next);
    onSelect?.(next, { node, selected: !isOn });
  };

  const toggleCheck = (node: TreeNode) => {
    if (!checkable || node.disabled) return;
    const on = !checkState.checked.has(node.key);
    const set = new Set(checkState.checked);
    const apply = (n: TreeNode) => {
      if (n.disabled) return;
      if (on) set.add(n.key);
      else set.delete(n.key);
      n.children?.forEach(apply);
    };
    apply(node);
    // 위쪽 부모는 아래에서 다시 계산되도록 지운다.
    for (let p = meta.get(node.key)?.parent; p; p = meta.get(p)?.parent ?? null) {
      if (!meta.get(p)!.node.disabled) set.delete(p);
    }
    const result = conduct(treeData, set);
    const next = [...result.checked];
    if (checkedKeys === undefined) setInnerChecked(next);
    onCheck?.(next, { node, checked: on, halfCheckedKeys: [...result.half] });
  };

  const activate = (node: TreeNode, key: 'Enter' | ' ') => {
    if (checkable && (key === ' ' || !selectable)) toggleCheck(node);
    else toggleSelect(node);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
    const key = li?.dataset.key;
    if (!key || e.target !== li) return;
    const m = meta.get(key)!;
    const index = visible.indexOf(key);
    const open = m.hasChildren && expanded.has(key);
    let handled = true;
    switch (e.key) {
      case 'ArrowDown':
        focusKey(visible[index + 1]);
        break;
      case 'ArrowUp':
        focusKey(visible[index - 1]);
        break;
      case 'ArrowRight':
        if (m.hasChildren && !open) setExpanded(m.node, true);
        else if (open) focusKey(m.node.children![0]!.key);
        break;
      case 'ArrowLeft':
        if (open) setExpanded(m.node, false);
        else focusKey(m.parent ?? undefined);
        break;
      case 'Home':
        focusKey(visible[0]);
        break;
      case 'End':
        focusKey(visible[visible.length - 1]);
        break;
      case 'Enter':
      case ' ':
        activate(m.node, e.key);
        break;
      case '*': {
        const siblings = m.parent ? meta.get(m.parent)!.node.children! : treeData;
        const add = siblings.filter((s) => hasKids(s) && !expanded.has(s.key));
        if (add.length) {
          const next = [...expanded, ...add.map((s) => s.key)];
          if (expandedKeys === undefined) setInnerExpanded(next);
          add.forEach((s) => onExpand?.(next, { node: s, expanded: true }));
        }
        break;
      }
      default:
        handled = false;
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          // 글자로 찾기: 이어서 친 글자를 모아 그 글자로 시작하는 다음 노드로 간다.
          const now = Date.now();
          const t = typeahead.current;
          t.text = now - t.time < 600 ? t.text + e.key : e.key;
          t.time = now;
          const q = t.text.toLocaleLowerCase();
          const start = t.text.length === 1 ? index + 1 : index;
          for (let i = 0; i < visible.length; i++) {
            const k = visible[(start + i) % visible.length]!;
            if (textOf(meta.get(k)!.node.title).toLocaleLowerCase().startsWith(q)) {
              focusKey(k);
              break;
            }
          }
          handled = true;
        }
    }
    if (handled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const renderNodes = (nodes: TreeNode[], level: number): ReactNode =>
    nodes.map((node, i) => {
      const m = meta.get(node.key)!;
      const open = m.hasChildren && expanded.has(node.key);
      const isChecked = checkState.checked.has(node.key);
      const isHalf = !isChecked && checkState.half.has(node.key);
      const isSelected = selected.includes(node.key);
      return (
        <li
          key={node.key}
          ref={(el) => {
            if (el) items.current.set(node.key, el);
            else items.current.delete(node.key);
          }}
          role="treeitem"
          data-key={node.key}
          aria-labelledby={`${baseId}-${m.index}`}
          aria-level={level}
          aria-setsize={nodes.length}
          aria-posinset={i + 1}
          aria-expanded={m.hasChildren ? open : undefined}
          aria-selected={selectable ? isSelected : undefined}
          aria-checked={checkable ? (isHalf ? 'mixed' : isChecked) : undefined}
          aria-disabled={node.disabled || undefined}
          tabIndex={node.key === tabStop ? 0 : -1}
          className={styles.item}
          onFocus={(e) => {
            if (e.target === e.currentTarget) setFocusedKey(node.key);
          }}
        >
          <div
            className={cx(styles.row, isSelected && styles.selected, node.disabled && styles.disabled)}
            style={{ '--_level': level - 1 } as CSSProperties}
            onClick={(e: MouseEvent) => {
              e.stopPropagation();
              focusKey(node.key);
              if (checkable && !selectable) toggleCheck(node);
              else toggleSelect(node);
            }}
          >
            <span
              className={cx(styles.switcher, open && styles.open)}
              aria-hidden="true"
              onClick={(e) => {
                if (!m.hasChildren) return;
                e.stopPropagation();
                focusKey(node.key);
                setExpanded(node, !open);
              }}
            >
              {m.hasChildren && <Caret />}
            </span>
            {checkable && (
              <span
                className={cx(styles.check, (isChecked || isHalf) && styles.checkOn)}
                aria-hidden="true"
                onClick={(e) => {
                  e.stopPropagation();
                  focusKey(node.key);
                  toggleCheck(node);
                }}
              >
                {isChecked ? (
                  <svg viewBox="0 0 12 12" focusable="false">
                    <path d="m2.5 6.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : isHalf ? (
                  <svg viewBox="0 0 12 12" focusable="false">
                    <path d="M3 6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ) : null}
              </span>
            )}
            {node.icon != null && (
              <span className={styles.icon} aria-hidden="true">
                {node.icon}
              </span>
            )}
            <span id={`${baseId}-${m.index}`} className={styles.title}>
              {node.title}
            </span>
          </div>
          {open && (
            <ul role="group" className={styles.group} style={{ '--_level': level - 1 } as CSSProperties}>
              {renderNodes(node.children!, level + 1)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul
      ref={ref}
      role="tree"
      id={id}
      aria-label={aria['aria-label']}
      aria-labelledby={aria['aria-labelledby']}
      aria-describedby={aria['aria-describedby']}
      aria-multiselectable={selectable && multiple ? true : undefined}
      className={cx(styles.root, showLine && styles.showLine, height !== undefined && styles.scroll, className)}
      style={height !== undefined ? { ...style, height } : style}
      onKeyDown={onKeyDown}
    >
      {renderNodes(treeData, 1)}
    </ul>
  );
});
