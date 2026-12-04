import { DropdownMenu as RadixMenu } from 'radix-ui';
import { forwardRef, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { Button, type ButtonSize, type ButtonType } from '../Button/Button';
import { cx } from '../utils/cx';
import { usePortalContainer } from '../utils/usePortalContainer';
import styles from './Dropdown.module.css';

/** 메뉴 항목 */
export interface DropdownMenuItemType {
  /** 항목 키. `onClick`에 그대로 전달된다. */
  key: string;
  /** 항목 글자 */
  label: ReactNode;
  /** 앞쪽 아이콘 */
  icon?: ReactNode;
  /** 삭제처럼 위험한 동작 */
  danger?: boolean;
  /** 비활성 */
  disabled?: boolean;
}

/** 구분선 */
export interface DropdownMenuDividerType {
  type: 'divider';
  key?: string;
}

export type DropdownMenuItem = DropdownMenuItemType | DropdownMenuDividerType;

export interface DropdownMenuProps {
  /** 메뉴 항목. `{ type: 'divider' }`는 구분선이다. */
  items: DropdownMenuItem[];
  /** 항목을 고를 때(클릭·Enter·Space). */
  onClick?: (info: { key: string }) => void;
}

export type DropdownPlacement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

export interface DropdownProps {
  /** 메뉴 */
  menu: DropdownMenuProps;
  /**
   * 메뉴를 여는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다.
   */
  children: ReactElement;
  /** 위치. 공간이 없으면 반대쪽으로 바뀐다. @default 'bottomLeft' */
  placement?: DropdownPlacement;
  /** 열 수 없게 막기 */
  disabled?: boolean;
  /** 열림 여부(제어) */
  open?: boolean;
  /** 열림이 바뀔 때 */
  onOpenChange?: (open: boolean) => void;
  /** 메뉴 영역에 붙일 클래스 */
  className?: string;
}

const isDivider = (item: DropdownMenuItem): item is DropdownMenuDividerType => 'type' in item && item.type === 'divider';

const placementMap: Record<DropdownPlacement, { side: 'top' | 'bottom'; align: 'start' | 'end' }> = {
  bottomLeft: { side: 'bottom', align: 'start' },
  bottomRight: { side: 'bottom', align: 'end' },
  topLeft: { side: 'top', align: 'start' },
  topRight: { side: 'top', align: 'end' },
};

/**
 * 드롭다운 메뉴. 화면 버튼 영역에서 자리가 모자랄 때 동작을 묶는다(예: 엑셀 ▾ 다운로드·업로드).
 *
 * WAI-ARIA 메뉴 버튼 패턴을 따른다. ↑↓로 항목을 옮기고 Enter·Space로 고르며, 글자를 치면 그 글자로 시작하는 항목으로 간다.
 */
export function Dropdown({ menu, children, placement = 'bottomLeft', disabled = false, open, onOpenChange, className }: DropdownProps) {
  const { side, align } = placementMap[placement];
  const [triggerRef, container] = usePortalContainer<HTMLElement>();
  return (
    <RadixMenu.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <RadixMenu.Trigger ref={triggerRef} asChild disabled={disabled}>
        {children}
      </RadixMenu.Trigger>
      <RadixMenu.Portal container={container}>
        <RadixMenu.Content side={side} align={align} sideOffset={4} collisionPadding={8} loop className={cx(styles.menu, className)}>
          {menu.items.map((item, i) =>
            isDivider(item) ? (
              <RadixMenu.Separator key={item.key ?? `divider-${i}`} className={styles.divider} />
            ) : (
              <RadixMenu.Item
                key={item.key}
                disabled={item.disabled}
                className={cx(styles.item, item.danger && styles.danger)}
                onSelect={() => menu.onClick?.({ key: item.key })}
              >
                {item.icon != null && <span className={styles.icon}>{item.icon}</span>}
                <span className={styles.label}>{item.label}</span>
              </RadixMenu.Item>
            ),
          )}
        </RadixMenu.Content>
      </RadixMenu.Portal>
    </RadixMenu.Root>
  );
}

export function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export interface DropdownButtonProps {
  /** 주 동작 버튼 글자 */
  children: ReactNode;
  /** 주 동작 버튼을 누를 때 */
  onClick?: () => void;
  /** 오른쪽 화살표 버튼으로 여는 메뉴 */
  menu: DropdownMenuProps;
  /** 버튼 종류 @default 'default' */
  type?: Exclude<ButtonType, 'link' | 'text'>;
  /** 위험 동작 */
  danger?: boolean;
  /** 크기 @default 'middle' */
  size?: ButtonSize;
  /** 비활성(두 버튼 모두) */
  disabled?: boolean;
  /** 주 동작 처리 중 */
  loading?: boolean;
  /** 주 동작 버튼 앞 아이콘 */
  icon?: ReactNode;
  /** 메뉴 위치 @default 'bottomRight' */
  placement?: DropdownPlacement;
  /**
   * 화살표 버튼의 이름. 화면에 글자가 없으므로 화면 낭독기가 읽는다.
   * 기본은 주 동작 글자가 문자열이면 `'<글자> 메뉴 더 보기'`, 아니면 `'메뉴 더 보기'`.
   */
  menuLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * 주 동작 버튼과 메뉴 버튼을 붙인 분할 버튼. 자주 쓰는 동작은 바로 누르고, 나머지는 메뉴에서 고른다.
 */
export const DropdownButton = forwardRef<HTMLDivElement, DropdownButtonProps>(function DropdownButton(
  { children, onClick, menu, type = 'default', danger, size = 'middle', disabled, loading, icon, placement = 'bottomRight', menuLabel, className, style },
  ref,
) {
  const label = menuLabel ?? (typeof children === 'string' ? `${children} 메뉴 더 보기` : '메뉴 더 보기');
  return (
    <div ref={ref} role="group" className={cx(styles.split, className)} style={style}>
      <Button type={type} danger={danger} size={size} disabled={disabled} loading={loading} icon={icon} onClick={onClick} className={styles.splitMain}>
        {children}
      </Button>
      <Dropdown menu={menu} placement={placement} disabled={disabled}>
        <Button type={type} danger={danger} size={size} disabled={disabled} aria-label={label} icon={<ChevronDownIcon />} className={styles.splitMenu} />
      </Dropdown>
    </div>
  );
});
