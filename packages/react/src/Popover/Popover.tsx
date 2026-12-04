import { Popover as RadixPopover } from 'radix-ui';
import { useId, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Popover.module.css';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface PopoverProps {
  /** 제목. 있으면 말풍선의 이름이 된다. */
  title?: ReactNode;
  /** 내용 */
  content: ReactNode;
  /** 말풍선을 여는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다. */
  children: ReactElement;
  /** 위치. 공간이 없으면 반대쪽으로 바뀐다. @default 'bottom' */
  placement?: PopoverPlacement;
  /** 정렬. @default 'center' */
  align?: 'start' | 'center' | 'end';
  /** 열림 여부(제어) */
  open?: boolean;
  /** 열림이 바뀔 때(트리거 클릭, Esc, 바깥 클릭) */
  onOpenChange?: (open: boolean) => void;
  /** 이름. 제목이 없을 때 화면 낭독기가 읽을 이름을 준다. */
  'aria-label'?: string;
  /** 말풍선 너비. 숫자는 px. */
  width?: number | string;
  className?: string;
  style?: CSSProperties;
}

/**
 * 클릭하면 뜨는 말풍선. 툴팁보다 내용이 많거나 버튼·입력처럼 조작할 것이 있을 때 쓴다(예: 거래처 요약, 간단한 필터).
 *
 * 열리면 포커스가 말풍선 안으로 들어가고, Esc나 바깥 클릭으로 닫으면 트리거로 돌아온다.
 */
export function Popover({
  title,
  content,
  children,
  placement = 'bottom',
  align = 'center',
  open,
  onOpenChange,
  width,
  className,
  style,
  ...rest
}: PopoverProps) {
  const titleId = useId();
  const hasTitle = title !== undefined && title !== null && title !== false;
  return (
    <RadixPopover.Root open={open} onOpenChange={onOpenChange}>
      <RadixPopover.Trigger asChild>{children}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          side={placement}
          align={align}
          sideOffset={6}
          collisionPadding={8}
          className={cx(styles.content, className)}
          style={{ ...style, ...(width !== undefined ? { width: typeof width === 'number' ? `${width}px` : width } : {}) }}
          aria-labelledby={hasTitle ? titleId : undefined}
          aria-label={hasTitle ? undefined : rest['aria-label']}
        >
          {hasTitle && (
            <div id={titleId} className={styles.title}>
              {title}
            </div>
          )}
          <div className={styles.body}>{content}</div>
          <RadixPopover.Arrow className={styles.arrow} width={12} height={6} />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
