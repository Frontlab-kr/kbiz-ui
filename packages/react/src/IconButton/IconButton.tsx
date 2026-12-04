import { forwardRef, type ReactNode } from 'react';
import { Button, type ButtonProps } from '../Button/Button';

export interface IconButtonProps extends Omit<ButtonProps, 'icon' | 'children' | 'block' | 'aria-label'> {
  /** 아이콘. 장식이므로 `aria-hidden`이 붙은 SVG를 넣는다. */
  icon: ReactNode;
  /** 버튼 이름(필수). 화면 읽기 프로그램이 읽는 `aria-label`과 마우스를 올렸을 때 보이는 `title`로 쓰인다. */
  label: string;
  /** 마우스를 올렸을 때 이름을 보여 주는 `title`을 끈다. Tooltip으로 따로 보여 줄 때 쓴다. @default false */
  hideTitle?: boolean;
}

/**
 * 아이콘만 있는 정사각형 버튼.
 *
 * 그리드 툴바의 행 추가·삭제, 새로고침처럼 자리가 좁은 곳에 쓴다. `label`이 필수라 이름 없는 버튼이 생기지 않는다.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, hideTitle = false, title, ...rest },
  ref,
) {
  return <Button ref={ref} {...rest} icon={icon} aria-label={label} title={hideTitle ? title : (title ?? label)} />;
});
