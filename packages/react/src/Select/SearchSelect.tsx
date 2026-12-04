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
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { defaultFilter } from '../Combobox/filter';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { CheckIcon, ChevronIcon, ClearIcon } from './icons';
import type { SelectOption, SelectProps } from './Select';
import styles from './Select.module.css';

interface PanelPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
}

/** 항목 이름을 글자로. 검색·태그 설명·입력 칸 표시에 쓴다. */
export function optionText(o: SelectOption): string {
  return typeof o.label === 'string' || typeof o.label === 'number' ? String(o.label) : o.value;
}

/**
 * 여러 개 고르기(`mode="multiple"`)와 검색(`showSearch`)을 맡는 Select 내부 구현.
 * Radix Select는 둘 다 지원하지 않으므로 WAI-ARIA 콤보박스(입력 + 목록) 패턴으로 직접 만든다.
 */
export const SearchSelect = forwardRef<HTMLInputElement, SelectProps>(function SearchSelect(props, ref) {
  const {
    options,
    placeholder = '선택',
    allowClear = false,
    disabled,
    status,
    size = 'middle',
    name,
    onOpenChange,
    showSearch = false,
    filterOption = true,
    onSearch,
    notFoundContent = '검색 결과가 없습니다.',
    className,
    style,
  } = props;
  const multiple = props.mode === 'multiple';
  const maxTagCount = props.mode === 'multiple' ? props.maxTagCount : undefined;
  const aria = {
    id: props.id,
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
    'aria-describedby': props['aria-describedby'],
    'aria-required': props['aria-required'],
    'aria-invalid': props['aria-invalid'],
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const field = useFieldProps({ ...aria, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  // 값은 안에서 항상 배열로 다룬다(단일 선택이면 0~1개).
  const toArray = (v: string | string[] | null | undefined): string[] => (v == null ? [] : Array.isArray(v) ? v : [v]);
  const controlled = props.value !== undefined;
  const [inner, setInner] = useState<string[]>(() => toArray(props.defaultValue));
  const values = controlled ? toArray(props.value) : inner;
  const byValue = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);

  const [open, setOpenState] = useState(false);
  /** 검색 중인 글자. null이면 검색 중이 아니다. */
  const [query, setQuery] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  const composing = useRef(false);

  const baseId = useId();
  const listId = `kb-select-${baseId}-list`;
  const summaryId = `kb-select-${baseId}-summary`;
  const optionId = (i: number) => `kb-select-${baseId}-opt-${i}`;

  const setOpen = (next: boolean) => {
    if (next === open) return;
    setOpenState(next);
    onOpenChange?.(next);
  };

  const filtered = useMemo(() => {
    if (!showSearch || query === null || query === '' || filterOption === false) return options;
    const fn = typeof filterOption === 'function' ? filterOption : (q: string, o: SelectOption) => defaultFilter(q, optionText(o));
    return options.filter((o) => fn(query, o));
  }, [options, query, filterOption, showSearch]);

  const firstEnabled = (list: SelectOption[], from = 0, dir: 1 | -1 = 1) => {
    for (let i = from; i >= 0 && i < list.length; i += dir) if (!list[i]!.disabled) return i;
    return -1;
  };

  const openList = (activate?: 'selected' | 'last') => {
    if (isDisabled) return;
    setOpen(true);
    if (activate === 'last') setActiveIndex(firstEnabled(filtered, filtered.length - 1, -1));
    else {
      const i = filtered.findIndex((o) => values.includes(o.value));
      setActiveIndex(i !== -1 ? i : firstEnabled(filtered));
    }
  };

  const close = useCallback(() => {
    setOpenState((was) => {
      if (was) onOpenChange?.(false);
      return false;
    });
    setActiveIndex(-1);
  }, [onOpenChange]);

  const change = (next: string[]) => {
    // 선택지 순서대로 정렬한다(고른 순서와 상관없이 같은 값이면 같은 배열).
    const ordered = multiple ? options.map((o) => o.value).filter((v) => next.includes(v)) : next.slice(0, 1);
    if (!controlled) setInner(ordered);
    if (props.mode === 'multiple') {
      if (ordered.join('\u0000') !== values.join('\u0000')) props.onChange?.(ordered);
    } else {
      const single = ordered[0] ?? null;
      if (single !== (values[0] ?? null)) props.onChange?.(single);
    }
  };

  const pick = (o: SelectOption) => {
    if (o.disabled) return;
    if (multiple) {
      change(values.includes(o.value) ? values.filter((v) => v !== o.value) : [...values, o.value]);
      setQuery(null);
    } else {
      change([o.value]);
      setQuery(null);
      close();
    }
  };

  // 목록 위치: 상자 바로 아래, 너비는 상자와 같게. 아래 공간이 좁으면 위로 연다.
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
    // 태그가 늘어 상자 높이가 바뀌면 다시 잰다.
  }, [open, place, values.length]);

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
    // 한글 조합 중 Enter·화살표·Backspace는 IME가 처리한다.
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
      case 'Home':
      case 'End':
        if (!open || showSearch) return;
        e.preventDefault();
        setActiveIndex(e.key === 'Home' ? firstEnabled(filtered) : firstEnabled(filtered, filtered.length - 1, -1));
        break;
      case ' ':
      case 'Enter': {
        // 검색 칸에서 Space는 공백 입력이다.
        if (e.key === ' ' && showSearch) return;
        e.preventDefault();
        if (!open) return openList();
        const o = filtered[activeIndex];
        if (o) pick(o);
        break;
      }
      case 'Backspace':
        if (multiple && (query ?? '') === '' && values.length > 0) {
          e.preventDefault();
          change(values.slice(0, -1));
        }
        break;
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

  const selectedOptions = values.map((v) => byValue.get(v) ?? { value: v, label: v });
  const single = multiple ? null : (selectedOptions[0] ?? null);
  const shownTags = maxTagCount !== undefined ? selectedOptions.slice(0, Math.max(0, maxTagCount)) : selectedOptions;
  const hiddenTags = selectedOptions.slice(shownTags.length);

  const inputText = query ?? (single ? optionText(single) : '');
  const showClear = allowClear && !isDisabled && (values.length > 0 || (query ?? '') !== '');
  const listLabel = aria['aria-label'] ?? (open ? (inputRef.current?.labels?.[0]?.textContent ?? undefined) : undefined);
  const activeId = open && activeIndex >= 0 && filtered[activeIndex] ? optionId(activeIndex) : undefined;
  const describedBy = [field['aria-describedby'], multiple ? summaryId : undefined].filter(Boolean).join(' ') || undefined;
  const showPlaceholder = values.length === 0;

  const input = (
    <input
      ref={inputRef}
      className={cx(inputStyles.input, styles.searchInput, !showSearch && styles.readOnlyInput)}
      type="text"
      role="combobox"
      autoComplete="off"
      aria-autocomplete={showSearch ? 'list' : 'none'}
      aria-expanded={open}
      aria-controls={open ? listId : undefined}
      aria-activedescendant={activeId}
      aria-label={aria['aria-label']}
      aria-labelledby={aria['aria-labelledby']}
      id={field.id}
      aria-describedby={describedBy}
      aria-invalid={field['aria-invalid']}
      aria-required={field['aria-required']}
      disabled={isDisabled}
      readOnly={!showSearch}
      placeholder={showPlaceholder ? placeholder : undefined}
      value={inputText}
      size={multiple ? Math.max(1, (query ?? '').length + 1) : undefined}
      onChange={(e) => {
        if (!showSearch) return;
        const text = e.target.value;
        setQuery(text);
        onSearch?.(text);
        if (!open) setOpen(true);
      }}
      onCompositionStart={() => {
        composing.current = true;
      }}
      onCompositionEnd={() => {
        composing.current = false;
      }}
      onClick={() => (open ? close() : openList())}
      onKeyDown={handleKeyDown}
      onBlur={() => {
        // 단일 검색에서 글자를 모두 지우고 나가면(지우기 허용 시) 값도 지운다. 아니면 이전 값으로 돌아간다.
        if (!multiple && allowClear && query !== null && query.trim() === '') change([]);
        setQuery(null);
        close();
      }}
    />
  );

  // 검색어가 바뀌면 첫 활성 항목을 다시 고른다.
  useEffect(() => {
    if (open && query !== null) setActiveIndex(firstEnabled(filtered));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered]);

  return (
    <span
      ref={rootRef}
      className={cx(
        inputStyles.root,
        styles.searchRoot,
        multiple && styles.multiple,
        resolvedStatus && inputStyles[resolvedStatus],
        size !== 'middle' && inputStyles[size],
        size === 'small' && styles.small,
        showClear && styles.clearable,
        open && styles.open,
        isDisabled && inputStyles.disabled,
        className,
      )}
      style={style}
      onMouseDown={(e) => {
        // 입력 칸·태그 지우기·지우기 버튼 밖(빈 곳·태그·화살표)을 누르면 목록을 연다.
        // 목록은 포털이라 React 이벤트가 여기까지 올라온다. 상자 밖(목록)에서 온 것은 무시한다.
        if (!e.currentTarget.contains(e.target as Node)) return;
        if ((e.target as HTMLElement).closest('button, input')) return;
        e.preventDefault();
        if (isDisabled) return;
        inputRef.current?.focus();
        if (open) close();
        else openList();
      }}
    >
      {multiple ? (
        <span className={styles.tags}>
          {shownTags.map((o) => (
            <span key={o.value} className={styles.tag}>
              <span className={styles.tagLabel}>{o.label}</span>
              {!isDisabled && (
                <button
                  type="button"
                  className={styles.tagRemove}
                  aria-label={`${optionText(o)} 빼기`}
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    change(values.filter((v) => v !== o.value));
                    inputRef.current?.focus();
                  }}
                >
                  <ClearIcon />
                </button>
              )}
            </span>
          ))}
          {hiddenTags.length > 0 && (
            <span className={cx(styles.tag, styles.tagMore)} title={hiddenTags.map(optionText).join(', ')}>
              +{hiddenTags.length}
            </span>
          )}
          {input}
          <span id={summaryId} className={styles.visuallyHidden}>
            {values.length > 0 ? `${values.length}개 선택: ${selectedOptions.map(optionText).join(', ')}` : ''}
          </span>
        </span>
      ) : (
        input
      )}
      {showClear && (
        <button
          type="button"
          className={cx(inputStyles.clear, styles.clearButton)}
          aria-label="선택 지우기"
          tabIndex={-1}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            change([]);
            setQuery(null);
            inputRef.current?.focus();
          }}
        >
          <ClearIcon />
        </button>
      )}
      <span className={styles.searchChevron}>
        <ChevronIcon />
      </span>
      {name && (values.length ? values.map((v) => <input key={v} type="hidden" name={name} value={v} />) : multiple ? null : <input type="hidden" name={name} value="" />)}
      {open &&
        createPortal(
          <div
            id={listId}
            role="listbox"
            aria-label={listLabel}
            aria-multiselectable={multiple || undefined}
            className={cx(styles.panel, styles.fixedPanel)}
            style={
              position
                ? { top: position.top, left: position.left, width: position.width, maxHeight: position.maxHeight }
                : { visibility: 'hidden' }
            }
            onMouseDown={(e) => e.preventDefault()}
          >
            {filtered.length === 0 ? (
              <div className={styles.empty} role="presentation">
                {notFoundContent as ReactNode}
              </div>
            ) : (
              filtered.map((o, i) => {
                const isSelected = values.includes(o.value);
                return (
                  <div
                    key={o.value}
                    id={optionId(i)}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={o.disabled || undefined}
                    data-active={i === activeIndex}
                    className={styles.option}
                    onMouseMove={() => !o.disabled && i !== activeIndex && setActiveIndex(i)}
                    onClick={() => pick(o)}
                  >
                    <span className={styles.optionLabel}>{o.label}</span>
                    <span className={styles.check}>{isSelected && <CheckIcon />}</span>
                  </div>
                );
              })
            )}
          </div>,
          // 대화상자 안이면 그 안에, 아니면 main 안에 그린다(Combobox와 같은 이유).
          rootRef.current?.closest<HTMLElement>('[role="dialog"], [role="alertdialog"], dialog, main, [role="main"]') ?? document.body,
        )}
    </span>
  );
});
