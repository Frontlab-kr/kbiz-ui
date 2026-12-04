import { Popover as RadixPopover } from 'radix-ui';
import { useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { cx } from '../utils/cx';
import popoverStyles from '../Popover/Popover.module.css';
import styles from './Popconfirm.module.css';

export type PopconfirmPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface PopconfirmProps {
  /** 확인 문구. 예: `'선택한 2건을 삭제할까요?'` */
  title: ReactNode;
  /** 보충 설명 */
  description?: ReactNode;
  /**
   * 확인 버튼을 누를 때. Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고,
   * 성공하면 닫고 실패하면 열어 둔다.
   */
  onConfirm?: () => void | Promise<unknown>;
  /** 취소(취소 버튼, Esc, 바깥 클릭) */
  onCancel?: () => void;
  /** 확인 버튼 글자 @default '확인' */
  okText?: ReactNode;
  /** 취소 버튼 글자 @default '취소' */
  cancelText?: ReactNode;
  /** 확인 버튼 종류. 삭제처럼 되돌리기 어려운 동작은 `'danger'`. @default 'primary' */
  okType?: 'primary' | 'danger';
  /** 확인을 묻는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다. */
  children: ReactElement;
  /** 위치 @default 'top' */
  placement?: PopconfirmPlacement;
  /** 묻지 않게 막기(트리거를 눌러도 열리지 않는다) */
  disabled?: boolean;
  /** 열림 여부(제어) */
  open?: boolean;
  /** 열림이 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * 버튼 옆에 바로 뜨는 짧은 확인. 대화상자를 띄울 만큼은 아닌 삭제·초기화 확인에 쓴다.
 *
 * `role="alertdialog"`로 문구를 읽어 주고, 열리면 포커스가 버튼으로 들어간다.
 * 위험 동작(`okType="danger"`)이면 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스를 둔다.
 * 닫히면 트리거로 돌아간다.
 */
export function Popconfirm({
  title,
  description,
  onConfirm,
  onCancel,
  okText = '확인',
  cancelText = '취소',
  okType = 'primary',
  children,
  placement = 'top',
  disabled = false,
  open: openProp,
  onOpenChange,
  className,
}: PopconfirmProps) {
  const [innerOpen, setInnerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const open = openProp ?? innerOpen;
  const titleId = useId();
  const descId = useId();
  const okRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const confirm = async () => {
    const result = onConfirm?.();
    if (result && typeof (result as Promise<unknown>).then === 'function') {
      setLoading(true);
      try {
        await result;
        setOpen(false);
      } catch {
        // 실패하면 열어 둔다(오류 안내는 onConfirm 쪽에서 한다).
      } finally {
        setLoading(false);
      }
      return;
    }
    setOpen(false);
  };

  return (
    <RadixPopover.Root
      open={open}
      onOpenChange={(next) => {
        if (next && disabled) return;
        if (!next && loading) return;
        if (!next) onCancel?.();
        setOpen(next);
      }}
    >
      <RadixPopover.Trigger asChild>{children}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          role="alertdialog"
          side={placement}
          sideOffset={6}
          collisionPadding={8}
          className={cx(popoverStyles.content, styles.content, className)}
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (okType === 'danger' ? cancelRef : okRef).current?.focus();
          }}
        >
          <div className={styles.message}>
            <svg className={styles.icon} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <circle cx="8" cy="8" r="7" fill="currentColor" />
              <path d="M8 4.5v4.2" stroke="var(--kb-color-bg)" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="8" cy="11.3" r="0.9" fill="var(--kb-color-bg)" />
            </svg>
            <div>
              <div id={titleId} className={styles.title}>
                {title}
              </div>
              {description && (
                <div id={descId} className={styles.description}>
                  {description}
                </div>
              )}
            </div>
          </div>
          <div className={styles.buttons}>
            <Button
              ref={cancelRef}
              size="small"
              disabled={loading}
              onClick={() => {
                onCancel?.();
                setOpen(false);
              }}
            >
              {cancelText}
            </Button>
            <Button ref={okRef} size="small" type="primary" danger={okType === 'danger'} loading={loading} onClick={confirm}>
              {okText}
            </Button>
          </div>
          <RadixPopover.Arrow className={popoverStyles.arrow} width={12} height={6} />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
