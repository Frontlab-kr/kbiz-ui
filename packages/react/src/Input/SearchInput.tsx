import { forwardRef, useImperativeHandle, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { cx } from '../utils/cx';
import { Input, type InputProps } from './Input';
import styles from './Input.module.css';

export interface SearchInputProps extends Omit<InputProps, 'type'> {
  /**
   * 검색할 때(Enter 또는 검색 버튼). 한글을 조합하는 중의 Enter는 무시한다.
   * 두 번째 인자로 이벤트를 받는다.
   */
  onSearch?: (value: string, event?: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLElement>) => void;
  /** 검색 중 표시. 버튼에 처리 중 표시가 나오고 다시 누를 수 없다. */
  loading?: boolean;
  /**
   * 입력 오른쪽에 붙는 검색 버튼. `true`면 `조회` 글자의 기본 버튼, 글자나 요소를 주면 그 내용으로 만든다.
   * 없으면 입력 안에 작은 돋보기 버튼을 둔다.
   * @default false
   */
  enterButton?: boolean | ReactNode;
  /** 검색 버튼의 접근성 이름. @default '검색' */
  searchLabel?: string;
}

function SearchIcon({ spinning = false }: { spinning?: boolean }) {
  if (spinning) {
    return (
      <svg className={styles.spin} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="7" cy="7" r="4.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10.5 10.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 검색 입력. Enter나 검색 버튼으로 `onSearch`를 부른다.
 *
 * 목록 위 빠른 검색, 코드·이름 찾기처럼 조회조건이 하나뿐인 곳에 쓴다. 조건이 여럿이면 SearchPanel을 쓴다.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { onSearch, loading = false, enterButton = false, searchLabel = '검색', onKeyDown, suffix, className, style, disabled, size, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const search = (event?: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLElement>) => {
    if (loading || disabled) return;
    onSearch?.(inputRef.current?.value ?? '', event);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.key !== 'Enter') return;
    // 한글 조합 중 Enter(조합 확정)는 검색으로 보지 않는다.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    search(e);
  };

  if (enterButton !== false && enterButton !== null && enterButton !== undefined) {
    const content = enterButton === true ? '조회' : enterButton;
    return (
      <span className={cx(styles.group, className)} style={style}>
        <Input {...rest} ref={inputRef} type="search" size={size} disabled={disabled} suffix={suffix} onKeyDown={handleKeyDown} />
        <Button
          type="primary"
          size={size}
          className={styles.groupButton}
          disabled={disabled}
          loading={loading}
          aria-label={typeof content === 'string' ? undefined : searchLabel}
          onClick={(e) => search(e)}
        >
          {content}
        </Button>
      </span>
    );
  }

  return (
    <Input
      {...rest}
      ref={inputRef}
      type="search"
      size={size}
      className={className}
      style={style}
      disabled={disabled}
      onKeyDown={handleKeyDown}
      suffix={
        <>
          {suffix}
          <button
            type="button"
            className={styles.innerButton}
            aria-label={searchLabel}
            aria-busy={loading || undefined}
            disabled={disabled}
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => search(e)}
          >
            <SearchIcon spinning={loading} />
          </button>
        </>
      }
    />
  );
});
