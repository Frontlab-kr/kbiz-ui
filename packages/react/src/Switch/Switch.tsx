import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { Switch as RadixSwitch } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Switch.module.css';

export interface SwitchProps {
  /** 켜짐 여부(제어). */
  checked?: boolean;
  /** 처음 켜짐 여부(비제어). */
  defaultChecked?: boolean;
  /** 바뀔 때. 이벤트가 아니라 켜짐 여부를 받는다. */
  onChange?: (checked: boolean) => void;
  /** 비활성 */
  disabled?: boolean;
  /** 크기. @default 'middle' */
  size?: 'small' | 'middle';
  /** 폼 제출 시 이름. 켜져 있으면 `value`가 전송된다. */
  name?: string;
  /** 폼 제출 값. @default 'on' */
  value?: string;
  /** 오른쪽 라벨. 없으면 FormField 라벨이나 `aria-label`로 이름을 줘야 한다. */
  children?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/**
 * 켜기·끄기 스위치. 누르는 즉시 적용되는 설정(사용 여부, 알림 받기)에 쓴다.
 * 저장 버튼을 눌러야 반영되는 폼 항목은 Checkbox가 더 알맞다.
 *
 * `className`·`style`은 바깥 요소에, `ref`는 스위치(`role="switch"`)에 붙는다.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked, onChange, disabled, size = 'middle', name, value, children, className, style, ...rest },
  ref,
) {
  const field = useFieldProps({ ...rest, disabled });
  const isDisabled = field.disabled ?? false;
  return (
    <label className={cx(styles.root, size === 'small' && styles.small, isDisabled && styles.disabled, className)} style={style}>
      <RadixSwitch.Root
        ref={ref}
        className={styles.track}
        id={field.id}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onChange}
        disabled={isDisabled}
        name={name}
        value={value}
        aria-label={rest['aria-label']}
        aria-labelledby={rest['aria-labelledby']}
        aria-describedby={field['aria-describedby']}
      >
        <RadixSwitch.Thumb className={styles.thumb} />
      </RadixSwitch.Root>
      {children != null && <span>{children}</span>}
    </label>
  );
});
