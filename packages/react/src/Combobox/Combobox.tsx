import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { CheckIcon, ChevronIcon, ClearIcon } from '../Select/icons';
import selectStyles from '../Select/Select.module.css';
import { cx } from '../utils/cx';
import { defaultFilter } from './filter';
import styles from './Combobox.module.css';

export interface ComboboxOption {
  /** 값 */
  value: string;
  /** 화면에 보이고 검색되는 이름 */
  label: string;
  /** 고를 수 없는 항목 */
  disabled?: boolean;
}

export interface ComboboxProps {
  /** 고를 항목 */
  options: ComboboxOption[];
  /** 고른 값(제어). 아무것도 고르지 않았으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어) */
  defaultValue?: string | null;
  /** 값이 바뀔 때. 지우면 `null`. */
  onChange?: (value: string | null) => void;
  /** 검색어가 바뀔 때. 서버에서 목록을 불러올 때 쓴다. */
  onSearch?: (text: string) => void;
  /**
   * 검색 방식. `false`면 걸러 내지 않는다(서버 검색 결과를 그대로 보여 줄 때).
   * 기본은 이름에 검색어가 들어 있는지(대소문자·공백 무시) 본다.
   */
  filterOption?: boolean | ((input: string, option: ComboboxOption) => boolean);
  /** 검색 결과가 없을 때 보이는 내용. @default '검색 결과가 없습니다.' */
  notFoundContent?: ReactNode;
  /** 입력 칸에 보이는 안내 글자. @default '검색 또는 선택' */
  placeholder?: string;
  /** 값이 있을 때 지우기 버튼을 보여 준다. */
  allowClear?: boolean;
  /** 비활성 */
  disabled?: boolean;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: InputSize;
  /** 폼 제출 시 쓸 이름. 고른 값이 전송된다. */
  name?: string;
  /** 입력 요소 id. FormField 안에서는 자동으로 정해진다. */
  id?: string;
  /** 화면에 라벨이 없을 때 쓰는 이름 */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
  'aria-invalid'?: boolean;
  className?: string;
  style?: CSSProperties;
}

interface PanelPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
}

/** 검색어와 일치하는 부분을 굵게 표시한다. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className={styles.highlight}>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/**
 * 검색해서 고르는 선택 상자. 거래처·부서·사원처럼 항목이 많을 때 쓴다.
 *
 * 입력한 글자로 목록을 거르고, 목록에 있는 항목만 값이 된다. 고르지 않고 나가면 이전 값으로 돌아간다.
 * `ref`는 입력 요소를 가리킨다.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  {
    options,
    value,
    defaultValue,
    onChange,
    onSearch,
    filterOption = true,
    notFoundContent = '검색 결과가 없습니다.',
    placeholder = '검색 또는 선택',
    allowClear = false,
    disabled,
    status,
    size = 'middle',
    name,
    className,
    style,
    ...aria
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const field = useFieldProps({ ...aria, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;
  const selected = options.find((o) => o.value === current) ?? null;

  const [open, setOpen] = useState(false);
  /** 검색 중인 글자. null이면 검색 중이 아니고 고른 항목 이름을 보여 준다. */
  const [query, setQuery] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  const composing = useRef(false);

  const baseId = useId();
  const listId = `kb-combobox-${baseId}-list`;
  const optionId = (i: number) => `kb-combobox-${baseId}-opt-${i}`;

  const filtered = useMemo(() => {
    if (query === null || query === '' || filterOption === false) return options;
    const fn = typeof filterOption === 'function' ? filterOption : (q: string, o: ComboboxOption) => defaultFilter(q, o.label);
    return options.filter((o) => fn(query, o));
  }, [options, query, filterOption]);

  const firstEnabled = (list: ComboboxOption[], from = 0, dir: 1 | -1 = 1) => {
    for (let i = from; i >= 0 && i < list.length; i += dir) if (!list[i]!.disabled) return i;
    return -1;
  };

  const openList = (activate?: 'selected' | 'first' | 'last') => {
    if (isDisabled) return;
    setOpen(true);
    if (activate === 'last') setActiveIndex(firstEnabled(filtered, filtered.length - 1, -1));
    else if (activate === 'first') setActiveIndex(firstEnabled(filtered));
    else {
      const i = filtered.findIndex((o) => o.value === current);
      setActiveIndex(i !== -1 ? i : firstEnabled(filtered));
    }
  };

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, []);

  const commit = (next: string | null) => {
    if (value === undefined) setInner(next);
    if (next !== current) onChange?.(next);
    setQuery(null);
    close();
  };

  // 목록 위치: 입력 상자 바로 아래, 너비는 입력 상자와 같게. 아래 공간이 좁으면 위로 연다.
  const place = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - 8;
    const above = r.top - 8;
    const up = below < 160 && above > below;
    const maxHeight = Math.min(320, Math.max(80, up ? above - 4 : below - 4));
    setPosition({ top: up ? Math.max(4, r.top - 4 - maxHeight) : r.bottom + 4, left: r.left, width: r.width, maxHeight });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, place]);

  // 활성 항목이 보이도록 스크롤
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document.getElementById(optionId(activeIndex))?.scrollIntoView?.({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeIndex]);

  const move = (dir: 1 | -1) => {
    if (!open) return openList(dir === 1 ? 'selected' : 'last');
    if (filtered.length === 0) return;
    let i = activeIndex;
    for (let n = 0; n < filtered.length; n++) {
      i = i === -1 ? (dir === 1 ? 0 : filtered.length - 1) : (i + dir + filtered.length) % filtered.length;
      if (!filtered[i]!.disabled) break;
    }
    setActiveIndex(i);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합 중 Enter·화살표는 IME가 처리한다.
    if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (e.altKey) openList();
        else move(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (e.altKey) close();
        else move(-1);
        break;
      case 'Enter': {
        if (!open) return;
        e.preventDefault();
        const o = filtered[activeIndex];
        if (o && !o.disabled) commit(o.value);
        break;
      }
      case 'Escape':
        if (open) {
          e.preventDefault();
          close();
          setQuery(null);
        } else if (query !== null) {
          e.preventDefault();
          setQuery(null);
        }
        break;
      case 'Tab':
        close();
        break;
    }
  };

  const handleBlur = () => {
    // 고르지 않고 나가면 이전 값 이름으로 되돌린다. 검색어를 모두 지웠으면 값도 지운다.
    if (query !== null && query.trim() === '' && allowClear) commit(null);
    else setQuery(null);
    close();
  };

  const inputText = query ?? (selected ? selected.label : '');
  const showClear = allowClear && !isDisabled && (current !== null || (query ?? '') !== '');
  const listLabel = aria['aria-label'] ?? (open ? inputRef.current?.labels?.[0]?.textContent ?? undefined : undefined);
  const activeId = open && activeIndex >= 0 && filtered[activeIndex] ? optionId(activeIndex) : undefined;

  return (
    <span
      ref={rootRef}
      className={cx(
        inputStyles.root,
        styles.root,
        resolvedStatus && inputStyles[resolvedStatus],
        size !== 'middle' && inputStyles[size],
        showClear && styles.clearable,
        open && styles.open,
        isDisabled && inputStyles.disabled,
        className,
      )}
      style={style}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          inputRef.current?.focus();
          if (open) close();
          else openList();
        }
      }}
    >
      <input
        ref={inputRef}
        className={inputStyles.input}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={activeId}
        aria-label={aria['aria-label']}
        aria-labelledby={aria['aria-labelledby']}
        id={field.id}
        aria-describedby={field['aria-describedby']}
        aria-invalid={field['aria-invalid']}
        aria-required={field['aria-required']}
        disabled={isDisabled}
        placeholder={placeholder}
        value={inputText}
        onChange={(e) => {
          const text = e.target.value;
          setQuery(text);
          onSearch?.(text);
          setOpen(true);
          setActiveIndex(0);
        }}
        onCompositionStart={() => {
          composing.current = true;
        }}
        onCompositionEnd={() => {
          composing.current = false;
        }}
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
      />
      {showClear && (
        <button
          type="button"
          className={cx(inputStyles.clear, selectStyles.clearButton)}
          aria-label="선택 지우기"
          tabIndex={-1}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            commit(null);
            inputRef.current?.focus();
          }}
        >
          <ClearIcon />
        </button>
      )}
      <span className={styles.chevron}>
        <ChevronIcon />
      </span>
      {name && <input type="hidden" name={name} value={current ?? ''} />}
      {open &&
        createPortal(
          <div
            id={listId}
            role="listbox"
            aria-label={listLabel}
            className={cx(selectStyles.panel, styles.panel)}
            style={
              position
                ? { top: position.top, left: position.left, width: position.width, maxHeight: position.maxHeight }
                : { visibility: 'hidden' }
            }
            onMouseDown={(e) => e.preventDefault()}
          >
            {filtered.length === 0 ? (
              <div className={selectStyles.empty} role="presentation">
                {notFoundContent}
              </div>
            ) : (
              filtered.map((o, i) => (
                <div
                  key={o.value}
                  id={optionId(i)}
                  role="option"
                  aria-selected={o.value === current}
                  aria-disabled={o.disabled || undefined}
                  data-active={i === activeIndex}
                  className={selectStyles.option}
                  onMouseMove={() => !o.disabled && i !== activeIndex && setActiveIndex(i)}
                  onClick={() => !o.disabled && commit(o.value)}
                >
                  <span className={selectStyles.optionLabel}>
                    <Highlight text={o.label} query={query ?? ''} />
                  </span>
                  <span className={selectStyles.check}>{o.value === current && <CheckIcon />}</span>
                </div>
              ))
            )}
          </div>,
          // 대화상자 안이면 그 안에 그린다(밖에 그리면 모달이 클릭을 막고 바깥 클릭으로 여겨 닫힌다).
          // 아니면 main 영역 안에 두어 화면 낭독기의 영역 탐색에서 빠지지 않게 한다.
          inputRef.current?.closest<HTMLElement>('[role="dialog"], [role="alertdialog"], dialog, main, [role="main"]') ?? document.body,
        )}
    </span>
  );
});
