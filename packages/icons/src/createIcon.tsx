import { forwardRef, type ForwardRefExoticComponent, type RefAttributes, type SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'children'> {
  /** 크기(px 숫자 또는 CSS 길이). 글자 크기를 따르려면 `'1em'`. @default 20 */
  size?: number | string;
  /** 색. 기본은 둘레 글자색을 따른다. @default 'currentColor' */
  color?: string;
  /**
   * 화면 낭독기가 읽을 이름. 아이콘만 있는 버튼처럼 아이콘이 뜻을 전할 때만 준다.
   * 주지 않으면 꾸밈으로 보고 읽지 않는다(`aria-hidden`). 버튼에 넣을 때는 버튼의 `aria-label`에 이름을 주는 편이 낫다.
   */
  title?: string;
}

export type IconComponent = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;

/** SVG 경로 하나로 아이콘 컴포넌트를 만든다. 직접 만든 아이콘도 같은 모양으로 쓸 수 있다. */
export function createIcon(name: string, path: string, viewBox = '0 -960 960 960'): IconComponent {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon({ size = 20, color = 'currentColor', title, style, ...rest }, ref) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        width={size}
        height={size}
        fill={color}
        focusable="false"
        aria-hidden={title ? undefined : true}
        role={title ? 'img' : undefined}
        style={{ flex: 'none', verticalAlign: 'middle', ...style }}
        data-icon={name}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        <path d={path} />
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}
