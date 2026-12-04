import { Tooltip as RadixTooltip } from 'radix-ui';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { usePortalContainer } from '../utils/usePortalContainer';
import styles from './Tooltip.module.css';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  /** 말풍선 내용. 비어 있으면 말풍선을 띄우지 않는다. */
  title: ReactNode;
  /** 위치. 공간이 없으면 반대쪽으로 바뀐다. @default 'top' */
  placement?: TooltipPlacement;
  /**
   * 말풍선을 띄울 요소 하나. 포커스를 받을 수 있는 요소(버튼·링크)여야 키보드 사용자도 볼 수 있다.
   * ref와 이벤트를 받는 컴포넌트여야 한다.
   */
  children: ReactElement;
  /** 열림 여부(제어) */
  open?: boolean;
  /** 열림이 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  /** 마우스를 올린 뒤 뜨기까지의 시간(ms). @default 300 */
  mouseEnterDelay?: number;
  /** 말풍선 꼬리. @default true */
  arrow?: boolean;
  /** 말풍선을 띄우지 않는다(조건에 따라 끌 때). */
  disabled?: boolean;
  className?: string;
}

/**
 * 도움말 말풍선. 아이콘 버튼의 이름이나 짧은 보충 설명을 보여 준다.
 *
 * 마우스를 올리거나 키보드로 포커스하면 뜨고, Esc로 닫는다. 말풍선 내용은 트리거의 설명(`aria-describedby`)으로 연결된다.
 * 중요한 정보는 말풍선에만 두지 않는다(터치 기기에서는 보이지 않는다).
 */
export function Tooltip({
  title,
  placement = 'top',
  children,
  open,
  onOpenChange,
  mouseEnterDelay = 300,
  arrow = true,
  disabled = false,
  className,
}: TooltipProps) {
  // body에 그리면 영역(landmark) 밖에 놓이고, 모달 안에서는 가려질 수 있다.
  const [triggerRef, container] = usePortalContainer<HTMLElement>();
  if (disabled || title === null || title === undefined || title === '' || title === false) return children;
  // 비활성 버튼은 마우스 이벤트를 받지 않아 말풍선이 뜨지 않는다. 바깥 span이 대신 받는다.
  const childDisabled = isValidElement<{ disabled?: boolean }>(children) && children.props.disabled === true;
  const trigger = childDisabled ? <span className={styles.disabledWrap}>{children}</span> : children;
  return (
    <RadixTooltip.Provider delayDuration={mouseEnterDelay} skipDelayDuration={300}>
      <RadixTooltip.Root open={open} onOpenChange={onOpenChange}>
        <RadixTooltip.Trigger asChild ref={triggerRef}>{trigger}</RadixTooltip.Trigger>
        <RadixTooltip.Portal container={container}>
          <RadixTooltip.Content side={placement} sideOffset={6} collisionPadding={8} className={cx(styles.content, className)}>
            {title}
            {arrow && <RadixTooltip.Arrow className={styles.arrow} width={10} height={5} />}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
