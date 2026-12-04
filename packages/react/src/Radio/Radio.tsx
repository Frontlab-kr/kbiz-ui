import { forwardRef, useId, type CSSProperties, type ReactNode } from 'react';
import { RadioGroup as RadixRadio } from 'radix-ui';
import { useGroupLabel } from '../Checkbox/useGroupLabel';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Radio.module.css';

export interface RadioProps {
  /** 이 라디오의 값 */
  value: string;
  /** 라벨 */
  children?: ReactNode;
  /** 비활성 */
  disabled?: boolean;
  id?: string;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

/**
 * 라디오 하나. 반드시 `RadioGroup` 안에 둔다.
 * 선택지가 단순하면 `RadioGroup`의 `options`를 쓰는 편이 짧다.
 */
export const Radio = forwardRef<HTMLButtonElement, RadioProps>(function Radio(
  { value, children, disabled, id, className, style, ...rest },
  ref,
) {
  const autoId = useId();
  const itemId = id ?? `kb-radio-${autoId}`;
  return (
    <span className={cx(styles.root, disabled && styles.disabled, className)} style={style}>
      <RadixRadio.Item ref={ref} id={itemId} value={value} disabled={disabled} className={styles.circle} aria-label={rest['aria-label']}>
        <RadixRadio.Indicator className={styles.dot} />
      </RadixRadio.Item>
      {children != null && (
        <label htmlFor={itemId} className={styles.label}>
          {children}
        </label>
      )}
    </span>
  );
});

export interface RadioOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** 선택지. 문자열 배열이면 라벨과 값이 같다. `children`으로 `Radio`를 직접 넣어도 된다. */
  options?: Array<string | RadioOption>;
  /** 선택된 값(제어). 선택 안 함은 `''`. */
  value?: string;
  /** 처음 선택된 값(비제어). */
  defaultValue?: string;
  /** 선택이 바뀔 때. 이벤트가 아니라 값을 받는다. */
  onChange?: (value: string) => void;
  /** 폼 제출 시 이름 */
  name?: string;
  /** 모두 비활성 */
  disabled?: boolean;
  /** 필수 */
  required?: boolean;
  /** 배치. @default 'horizontal' */
  direction?: 'horizontal' | 'vertical';
  /** 직접 넣는 `Radio`들 */
  children?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** 그룹 이름. FormField 안에서는 라벨이 자동으로 이름이 된다. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

/**
 * 라디오 묶음. 여러 선택지 중 하나만 고른다.
 *
 * 방향키로 선택을 옮기고, Tab은 묶음 전체를 한 번에 지나간다.
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  { options, value, defaultValue, onChange, name, disabled, required, direction = 'horizontal', children, className, style, ...rest },
  ref,
) {
  const field = useFieldProps({ ...rest, disabled });
  const autoId = useId();
  const groupId = field.id ?? `kb-radio-group-${autoId}`;
  const labelledBy = useGroupLabel(rest['aria-label'] ? undefined : field.id, rest['aria-labelledby']);
  const isDisabled = field.disabled ?? false;

  return (
    <RadixRadio.Root
      ref={ref}
      id={groupId}
      className={cx(styles.group, direction === 'vertical' && styles.vertical, className)}
      style={style}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onChange}
      name={name}
      disabled={isDisabled}
      required={required}
      orientation={direction}
      aria-label={rest['aria-label']}
      aria-labelledby={labelledBy}
      aria-describedby={field['aria-describedby']}
      aria-invalid={field['aria-invalid']}
      aria-required={field['aria-required'] || required || undefined}
    >
      {options?.map((o) => {
        const opt = typeof o === 'string' ? { label: o, value: o } : o;
        return (
          <Radio key={opt.value} id={`${groupId}-${opt.value}`} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </Radio>
        );
      })}
      {children}
    </RadixRadio.Root>
  );
});
