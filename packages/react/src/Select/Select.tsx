import { forwardRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { usePortalContainer } from '../utils/usePortalContainer';
import { CheckIcon, ChevronIcon, ClearIcon } from './icons';
import { SearchSelect } from './SearchSelect';
import styles from './Select.module.css';

export interface SelectOption {
  /** 값. 빈 문자열은 쓸 수 없다(빈 값은 `null`). */
  value: string;
  /** 화면에 보이는 이름 */
  label: ReactNode;
  /** 고를 수 없는 항목 */
  disabled?: boolean;
}

interface SelectBaseProps {
  /** 고를 항목 */
  options: SelectOption[];
  /** 아무것도 고르지 않았을 때 보이는 글자. @default '선택' */
  placeholder?: string;
  /** 값이 있을 때 지우기 버튼을 보여 준다. */
  allowClear?: boolean;
  /** 비활성 */
  disabled?: boolean;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: InputSize;
  /** 폼 제출 시 쓸 이름. 고른 값이 전송된다(여러 개면 값마다 같은 이름으로). */
  name?: string;
  /** 목록이 열리고 닫힐 때 */
  onOpenChange?: (open: boolean) => void;
  /** 글자를 쳐서 목록을 거른다. 한글 조합 중에는 Enter·방향키를 가로채지 않는다. */
  showSearch?: boolean;
  /**
   * 검색 방식(`showSearch`일 때). `false`면 거르지 않는다(서버 검색 결과를 그대로 보여 줄 때).
   * 기본은 이름에 검색어가 들어 있는지(대소문자·공백 무시) 본다. 이름이 글자가 아니면 값으로 찾는다.
   */
  filterOption?: boolean | ((input: string, option: SelectOption) => boolean);
  /** 검색어가 바뀔 때(`showSearch`일 때). 서버에서 목록을 불러올 때 쓴다. */
  onSearch?: (text: string) => void;
  /** 검색 결과가 없을 때 보이는 내용. @default '검색 결과가 없습니다.' */
  notFoundContent?: ReactNode;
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

/** 하나 고르기(기본) */
export interface SelectSingleProps extends SelectBaseProps {
  /** 선택 방식. `'multiple'`이면 여러 개를 고르고 값이 배열이 된다. */
  mode?: undefined;
  /** 고른 값(제어). 아무것도 고르지 않았으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어) */
  defaultValue?: string | null;
  /** 값이 바뀔 때. 지우면 `null`. */
  onChange?: (value: string | null) => void;
}

/** 여러 개 고르기 */
export interface SelectMultipleProps extends SelectBaseProps {
  /** 선택 방식. `'multiple'`이면 여러 개를 고르고 값이 배열이 된다. */
  mode: 'multiple';
  /** 고른 값들(제어). 선택지 순서대로 정렬된다. */
  value?: string[];
  /** 처음 값들(비제어) */
  defaultValue?: string[];
  /** 값이 바뀔 때. 선택지 순서대로 정렬된 배열을 받는다. */
  onChange?: (value: string[]) => void;
  /** 상자에 보여 줄 태그 수. 넘치면 `+N`으로 줄인다. 없으면 모두 보여 주고 줄을 바꾼다. */
  maxTagCount?: number;
}

export type SelectProps = SelectSingleProps | SelectMultipleProps;

/**
 * 목록에서 고르기. 기본은 하나를 고르고, `mode="multiple"`이면 여러 개, `showSearch`면 글자를 쳐서 거른다.
 * 거래처·사원처럼 항목이 아주 많거나 서버에서 찾아야 하면 Combobox를 쓴다.
 *
 * `ref`는 기본 모드에서는 목록을 여는 버튼, `mode="multiple"`·`showSearch`에서는 입력 요소를 가리킨다.
 */
export const Select = forwardRef<HTMLElement, SelectProps>(function Select(props, ref) {
  if (props.mode === 'multiple' || props.showSearch) return <SearchSelect {...props} ref={ref as Ref<HTMLInputElement>} />;
  return <RadixSingleSelect {...props} ref={ref as Ref<HTMLButtonElement>} />;
});

/** 기본(하나 고르기, 검색 없음): Radix Select */
const RadixSingleSelect = forwardRef<HTMLButtonElement, SelectSingleProps>(function RadixSingleSelect(
  {
    options,
    value,
    defaultValue,
    onChange,
    placeholder = '선택',
    allowClear = false,
    disabled,
    status,
    size = 'middle',
    name,
    onOpenChange,
    className,
    style,
    // 검색 관련 옵션은 이 모드에서 쓰지 않는다.
    mode: _mode,
    showSearch: _showSearch,
    filterOption: _filterOption,
    onSearch: _onSearch,
    notFoundContent: _notFoundContent,
    ...aria
  },
  ref,
) {
  const field = useFieldProps({ ...aria, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;
  const [triggerRef, container] = usePortalContainer<HTMLButtonElement>(ref);

  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;

  const change = (next: string | null) => {
    if (value === undefined) setInner(next);
    if (next !== current) onChange?.(next);
  };

  const showClear = allowClear && !isDisabled && current !== null;

  return (
    <span
      className={cx(
        inputStyles.root,
        styles.root,
        resolvedStatus && inputStyles[resolvedStatus],
        size !== 'middle' && inputStyles[size],
        size === 'small' && styles.small,
        showClear && styles.clearable,
        isDisabled && inputStyles.disabled,
        className,
      )}
      style={style}
    >
      <RadixSelect.Root
        value={current ?? ''}
        onValueChange={(v) => change(v === '' ? null : v)}
        disabled={isDisabled}
        name={name}
        required={field['aria-required']}
        onOpenChange={onOpenChange}
      >
        <RadixSelect.Trigger
          ref={triggerRef}
          className={styles.trigger}
          id={field.id}
          aria-label={aria['aria-label']}
          aria-labelledby={aria['aria-labelledby']}
          aria-describedby={field['aria-describedby']}
          aria-invalid={field['aria-invalid']}
          aria-required={field['aria-required']}
        >
          <span className={cx(styles.value, current === null && styles.placeholder)}>
            <RadixSelect.Value placeholder={placeholder} />
          </span>
          <RadixSelect.Icon className={styles.chevron}>
            <ChevronIcon />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal container={container}>
          <RadixSelect.Content className={cx(styles.panel, styles.radixPanel)} position="popper" sideOffset={4}>
            <RadixSelect.Viewport className={styles.viewport}>
              {options.map((o) => (
                <RadixSelect.Item key={o.value} value={o.value} disabled={o.disabled} className={styles.option}>
                  <RadixSelect.ItemText>
                    <span className={styles.optionLabel}>{o.label}</span>
                  </RadixSelect.ItemText>
                  <span className={styles.check}>
                    <RadixSelect.ItemIndicator>
                      <CheckIcon />
                    </RadixSelect.ItemIndicator>
                  </span>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
      {showClear && (
        <button
          type="button"
          className={cx(inputStyles.clear, styles.clearButton)}
          aria-label="선택 지우기"
          tabIndex={-1}
          onPointerDown={(e) => e.preventDefault()}
          onClick={() => change(null)}
        >
          <ClearIcon />
        </button>
      )}
    </span>
  );
});
