import { forwardRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { CheckIcon, ChevronIcon, ClearIcon } from './icons';
import styles from './Select.module.css';

export interface SelectOption {
  /** 값. 빈 문자열은 쓸 수 없다(빈 값은 `null`). */
  value: string;
  /** 화면에 보이는 이름 */
  label: ReactNode;
  /** 고를 수 없는 항목 */
  disabled?: boolean;
}

export interface SelectProps {
  /** 고를 항목 */
  options: SelectOption[];
  /** 고른 값(제어). 아무것도 고르지 않았으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어) */
  defaultValue?: string | null;
  /** 값이 바뀔 때. 지우면 `null`. */
  onChange?: (value: string | null) => void;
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
  /** 폼 제출 시 쓸 이름. 고른 값이 전송된다. */
  name?: string;
  /** 목록이 열리고 닫힐 때 */
  onOpenChange?: (open: boolean) => void;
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

/**
 * 목록에서 하나 고르기. 항목이 많아 검색이 필요하면 Combobox를 쓴다.
 *
 * `ref`는 목록을 여는 버튼을 가리킨다.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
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
    ...aria
  },
  ref,
) {
  const field = useFieldProps({ ...aria, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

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
          ref={ref}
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
        <RadixSelect.Portal>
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
