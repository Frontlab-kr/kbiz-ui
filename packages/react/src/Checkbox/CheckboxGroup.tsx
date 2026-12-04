import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { FormFieldContext, useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import { Checkbox } from './Checkbox';
import styles from './Checkbox.module.css';
import { useGroupLabel } from './useGroupLabel';

export interface CheckboxOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  /** 선택지. 문자열 배열이면 라벨과 값이 같다. */
  options: Array<string | CheckboxOption>;
  /** 선택된 값들(제어). */
  value?: string[];
  /** 처음 선택된 값들(비제어). */
  defaultValue?: string[];
  /** 선택이 바뀔 때. 선택지 순서대로 정렬된 값 배열을 받는다. */
  onChange?: (value: string[]) => void;
  /** 폼 제출 시 이름. 선택한 값마다 같은 이름으로 전송된다. */
  name?: string;
  /** 모두 비활성 */
  disabled?: boolean;
  /** 배치. @default 'horizontal' */
  direction?: 'horizontal' | 'vertical';
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** 그룹 이름. FormField 안에서는 라벨이 자동으로 이름이 된다. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

function normalize(option: string | CheckboxOption): CheckboxOption {
  return typeof option === 'string' ? { label: option, value: option } : option;
}

/**
 * 체크박스 묶음. 선택지 목록에서 여러 개를 고른다.
 *
 * `role="group"`으로 묶이며 FormField 라벨이 그룹 이름이 된다.
 */
export function CheckboxGroup({
  options,
  value,
  defaultValue,
  onChange,
  name,
  disabled,
  direction = 'horizontal',
  className,
  style,
  ...rest
}: CheckboxGroupProps) {
  const field = useFieldProps({ ...rest, disabled });
  const autoId = useId();
  const groupId = field.id ?? `kb-checkbox-group-${autoId}`;
  const labelledBy = useGroupLabel(rest['aria-label'] ? undefined : field.id, rest['aria-labelledby']);
  const [inner, setInner] = useState<string[]>(defaultValue ?? []);
  const selected = value ?? inner;
  const items = options.map(normalize);

  const toggle = (itemValue: string, on: boolean) => {
    const set = new Set(selected);
    if (on) set.add(itemValue);
    else set.delete(itemValue);
    const next = items.map((o) => o.value).filter((v) => set.has(v));
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      id={groupId}
      className={cx(styles.group, direction === 'vertical' && styles.vertical, className)}
      style={style}
      aria-label={rest['aria-label']}
      aria-labelledby={labelledBy}
      aria-describedby={field['aria-describedby']}
    >
      {/* 안쪽 체크박스는 FormField 연결 정보를 받지 않는다(그룹이 받는다). */}
      <FormFieldContext.Provider value={null}>
      {items.map((o) => (
        <Checkbox
          key={o.value}
          id={`${groupId}-${o.value}`}
          name={name}
          value={o.value}
          checked={selected.includes(o.value)}
          onChange={(on) => toggle(o.value, on)}
          disabled={(field.disabled ?? false) || o.disabled}
        >
          {o.label}
        </Checkbox>
      ))}
      </FormFieldContext.Provider>
    </div>
  );
}
