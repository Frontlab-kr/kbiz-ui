import { Dialog as RadixDialog } from 'radix-ui';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import dialogStyles from '../Dialog/Dialog.module.css';
import styles from './Drawer.module.css';

export type DrawerPlacement = 'right' | 'left';

export interface DrawerProps {
  /** 열림 여부 */
  open: boolean;
  /** 닫기 요청(Esc, 바깥 클릭, X 버튼). 이 안에서 `open`을 `false`로 바꾼다. */
  onClose?: () => void;
  /** 제목. 화면 낭독기가 패널 이름으로 읽는다. */
  title: ReactNode;
  /** 내용 */
  children?: ReactNode;
  /** 하단 영역(버튼 등). 없으면 하단 영역을 그리지 않는다. */
  footer?: ReactNode;
  /** 제목 오른쪽 영역(버튼 등) */
  extra?: ReactNode;
  /** 나오는 쪽 @default 'right' */
  placement?: DrawerPlacement;
  /** 너비. 숫자는 px. 화면보다 넓으면 화면에 맞춘다. @default 480 */
  width?: number | string;
  /** 오른쪽 위 닫기(X) 버튼 @default true */
  closable?: boolean;
  /** 바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다. @default true */
  maskClosable?: boolean;
  /** 내용 설명. 화면 낭독기가 제목과 함께 읽는다. */
  description?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 화면 옆에서 나오는 패널. 목록을 보면서 한 건의 상세를 확인·수정할 때 쓴다.
 *
 * 모달이다. 열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 요소로 돌아간다.
 * 안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜬다.
 */
export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  extra,
  placement = 'right',
  width = 480,
  closable = true,
  maskClosable = true,
  description,
  className,
  style,
}: DrawerProps) {
  const returnFocusRef = useRef<HTMLElement | null>(null);

  return (
    <RadixDialog.Root open={open} onOpenChange={(next) => !next && onClose?.()}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className={dialogStyles.overlay} />
        <RadixDialog.Content
          className={cx(styles.content, styles[placement], className)}
          style={{ ...style, width: typeof width === 'number' ? `${width}px` : width }}
          {...(description ? {} : { 'aria-describedby': undefined })}
          onOpenAutoFocus={() => {
            returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(e) => {
            const target = returnFocusRef.current;
            if (target && target.isConnected) {
              e.preventDefault();
              target.focus();
            }
          }}
          onPointerDownOutside={(e) => {
            if (!maskClosable) e.preventDefault();
          }}
          onInteractOutside={(e) => {
            if (!maskClosable) e.preventDefault();
          }}
        >
          <div className={dialogStyles.header}>
            <RadixDialog.Title className={dialogStyles.title}>{title}</RadixDialog.Title>
            {extra != null && <div className={styles.extra}>{extra}</div>}
            {closable && (
              <RadixDialog.Close className={dialogStyles.close} aria-label="닫기">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                  <path d="m2 2 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </RadixDialog.Close>
            )}
          </div>
          <div className={dialogStyles.body}>
            {description && <RadixDialog.Description className={dialogStyles.description}>{description}</RadixDialog.Description>}
            {children}
          </div>
          {footer != null && <div className={dialogStyles.footer}>{footer}</div>}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
