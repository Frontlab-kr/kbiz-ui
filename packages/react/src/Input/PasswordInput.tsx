import { forwardRef, useState } from 'react';
import { Input, type InputProps } from './Input';
import styles from './Input.module.css';

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  /** 보기/숨기기 버튼을 보여 준다. @default true */
  visibilityToggle?: boolean;
  /** 글자 보임 여부(제어) */
  visible?: boolean;
  /** 보임 여부가 바뀔 때 */
  onVisibleChange?: (visible: boolean) => void;
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
      {off && <path d="m2.5 2.5 11 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  );
}

/**
 * 비밀번호 입력. 보기 버튼으로 입력한 글자를 확인할 수 있다.
 *
 * 보기 버튼은 `aria-pressed`로 상태를 알린다. 자동 완성 값은 `autoComplete`(`current-password`·`new-password`)로 정한다.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { visibilityToggle = true, visible, onVisibleChange, suffix, disabled, ...rest },
  ref,
) {
  const [innerVisible, setInnerVisible] = useState(false);
  const shown = visible ?? innerVisible;
  const toggle = () => {
    setInnerVisible(!shown);
    onVisibleChange?.(!shown);
  };

  return (
    <Input
      {...rest}
      ref={ref}
      type={shown ? 'text' : 'password'}
      disabled={disabled}
      suffix={
        visibilityToggle ? (
          <>
            {suffix}
            <button
              type="button"
              className={styles.innerButton}
              aria-label="비밀번호 보기"
              aria-pressed={shown}
              disabled={disabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={toggle}
            >
              <EyeIcon off={shown} />
            </button>
          </>
        ) : (
          suffix
        )
      }
    />
  );
});
