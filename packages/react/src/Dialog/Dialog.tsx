import { Dialog as RadixDialog } from 'radix-ui';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { cx } from '../utils/cx';
import styles from './Dialog.module.css';

export interface DialogProps {
  /** 열림 여부 */
  open: boolean;
  /** 닫기 요청(Esc, 바깥 클릭, X 버튼, 취소 버튼). 이 안에서 `open`을 `false`로 바꾼다. */
  onClose?: () => void;
  /** 제목. 화면 읽기 프로그램이 대화상자 이름으로 읽는다. */
  title: ReactNode;
  /** 내용 */
  children?: ReactNode;
  /**
   * 하단 버튼 영역. 기본은 취소·확인 버튼이다. `null`이면 하단 영역을 숨긴다.
   */
  footer?: ReactNode | null;
  /** 확인 버튼을 누를 때 */
  onOk?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** 확인 버튼 글자. @default '확인' */
  okText?: ReactNode;
  /** 취소 버튼 글자. @default '취소' */
  cancelText?: ReactNode;
  /** 확인 버튼을 위험 동작(삭제 등)으로 표시 */
  okDanger?: boolean;
  /** 확인 버튼 처리 중 표시 */
  confirmLoading?: boolean;
  /** 너비. 숫자는 px. @default 480 */
  width?: number | string;
  /** 오른쪽 위 닫기(X) 버튼. @default true */
  closable?: boolean;
  /** 바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다. @default true */
  maskClosable?: boolean;
  /** 내용 설명. 짧은 확인 문구는 이것으로 주면 화면 읽기 프로그램이 함께 읽는다. */
  description?: ReactNode;
  /** 제목 영역을 끌어 대화상자를 옮길 수 있게 한다(뒤의 화면을 보며 입력할 때). 다시 열면 가운데로 돌아온다. */
  draggable?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * 모달 대화상자. 삭제 확인, 팝업 등록 폼, 상세 보기에 쓴다.
 *
 * 열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 버튼으로 돌아간다.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  onOk,
  okText = '확인',
  cancelText = '취소',
  okDanger = false,
  confirmLoading = false,
  width = 480,
  closable = true,
  maskClosable = true,
  description,
  draggable = false,
  className,
  style,
}: DialogProps) {
  // 대화상자를 연 요소. 닫힐 때 포커스를 돌려준다(Trigger 없이 open으로 여는 방식이라 직접 기억한다).
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // 끌어 옮긴 거리. transform 대신 top/left/bottom/right를 같이 밀어 옮긴다
  // (transform이 있으면 안쪽 position: fixed 팝업의 기준이 대화상자로 바뀐다).
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ pointerId: number; startX: number; startY: number; base: { x: number; y: number }; rect: DOMRect } | null>(null);

  useEffect(() => {
    if (open) setOffset({ x: 0, y: 0 });
  }, [open]);

  const onDragStart = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggable || e.button !== 0 || !contentRef.current) return;
    if ((e.target as HTMLElement).closest('button, a, input, select, textarea')) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, base: offset, rect: contentRef.current.getBoundingClientRect() };
  };

  const onDragMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    // 화면 밖으로 나가지 않게 막는다.
    const dx = Math.min(Math.max(e.clientX - d.startX, -d.rect.left), window.innerWidth - d.rect.right);
    const dy = Math.min(Math.max(e.clientY - d.startY, -d.rect.top), window.innerHeight - d.rect.bottom);
    setOffset({ x: d.base.x + dx, y: d.base.y + dy });
  };

  const onDragEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const defaultFooter = (
    <>
      <Button onClick={() => onClose?.()}>{cancelText}</Button>
      <Button type="primary" danger={okDanger} loading={confirmLoading} onClick={onOk}>
        {okText}
      </Button>
    </>
  );

  return (
    <RadixDialog.Root open={open} onOpenChange={(next) => !next && onClose?.()}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className={styles.overlay} />
        <RadixDialog.Content
          ref={contentRef}
          className={cx(styles.content, className)}
          style={{
            ...style,
            width: typeof width === 'number' ? `${width}px` : width,
            ...(offset.x || offset.y
              ? { top: `${offset.y}px`, bottom: `${-offset.y}px`, left: `${offset.x}px`, right: `${-offset.x}px` }
              : {}),
          }}
          // 설명이 없으면 Radix 경고를 막기 위해 연결을 끊는다.
          {...(description ? {} : { 'aria-describedby': undefined })}
          onOpenAutoFocus={(e) => {
            returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            // 본문에 입력 칸이 있으면 닫기 버튼 대신 첫 입력 칸으로 포커스를 옮긴다.
            const field = contentRef.current
              ?.querySelector(`.${styles.body}`)
              ?.querySelector<HTMLElement>(
                'input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [role="combobox"]:not([aria-disabled="true"]), [autofocus]',
              );
            if (field) {
              e.preventDefault();
              field.focus();
            }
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
          <div
            className={cx(styles.header, draggable && styles.draggable)}
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
          >
            <RadixDialog.Title className={styles.title}>{title}</RadixDialog.Title>
            {closable && (
              <RadixDialog.Close className={styles.close} aria-label="닫기">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                  <path d="m2 2 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </RadixDialog.Close>
            )}
          </div>
          <div className={styles.body}>
            {description && <RadixDialog.Description className={styles.description}>{description}</RadixDialog.Description>}
            {children}
          </div>
          {footer !== null && <div className={styles.footer}>{footer === undefined ? defaultFooter : footer}</div>}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
