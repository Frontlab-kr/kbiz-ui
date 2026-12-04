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
  /**
   * 맨 앞에 "전체" 체크박스를 둔다. 문자열을 주면 그 글자가 라벨이 된다.
   * 일부만 고르면 일부 선택(–) 상태가 되고, 누르면 비활성이 아닌 선택지를 모두 고르거나 모두 푼다.
   */
  checkAll?: boolean | ReactNode;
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
  checkAll,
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

  const groupDisabled = field.disabled ?? false;

  const commit = (set: Set<string>) => {
    const next = items.map((o) => o.value).filter((v) => set.has(v));
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  const toggle = (itemValue: string, on: boolean) => {
    const set = new Set(selected);
    if (on) set.add(itemValue);
    else set.delete(itemValue);
    commit(set);
  };

  // 전체 선택: 비활성 선택지는 지금 상태 그대로 둔다.
  const enabledValues = items.filter((o) => !o.disabled).map((o) => o.value);
  const checkedCount = items.filter((o) => selected.includes(o.value)).length;
  const allEnabledChecked = enabledValues.length > 0 && enabledValues.every((v) => selected.includes(v));
  const allChecked = items.length > 0 && checkedCount === items.length;
  const toggleAll = () => {
    const set = new Set(selected);
    if (allEnabledChecked) enabledValues.forEach((v) => set.delete(v));
    else enabledValues.forEach((v) => set.add(v));
    commit(set);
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
      {checkAll != null && checkAll !== false && (
        <Checkbox
          id={`${groupId}-all`}
          className={styles.checkAll}
          checked={allChecked}
          indeterminate={checkedCount > 0 && !allChecked}
          onChange={toggleAll}
          disabled={groupDisabled || enabledValues.length === 0}
        >
          {checkAll === true ? '전체' : checkAll}
        </Checkbox>
      )}
      {items.map((o) => (
        <Checkbox
          key={o.value}
          id={`${groupId}-${o.value}`}
          name={name}
          value={o.value}
          checked={selected.includes(o.value)}
          onChange={(on) => toggle(o.value, on)}
          disabled={groupDisabled || o.disabled}
        >
          {o.label}
        </Checkbox>
      ))}
      </FormFieldContext.Provider>
    </div>
  );
}
