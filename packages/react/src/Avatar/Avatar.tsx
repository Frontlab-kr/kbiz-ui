import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 'small' | 'default' | 'large' | number;
export type AvatarShape = 'circle' | 'square';
export type AvatarColor = 'auto' | 'gray' | 'blue' | 'green' | 'orange' | 'red';

const SIZE_PX = { small: 24, default: 32, large: 40 } as const;
const AUTO_COLORS: Array<Exclude<AvatarColor, 'auto'>> = ['blue', 'green', 'orange', 'red', 'gray'];

interface GroupContextValue {
  size?: AvatarSize;
  shape?: AvatarShape;
}
const GroupContext = createContext<GroupContextValue | null>(null);

const HANGUL = /^[ㄱ-ㆎ가-힣]/;

/**
 * 이름에서 글자를 뽑는다. 한글 이름이면 첫 글자(성) 한 글자, 영문이면 단어 첫 글자 1~2자(대문자).
 * 예: `홍길동` → `홍`, `John Smith` → `JS`, `kim` → `K`.
 */
export function getAvatarInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '';
  if (HANGUL.test(trimmed)) return trimmed.charAt(0);
  const words = trimmed.split(/[\s._-]+/).filter(Boolean);
  const first = words[0]?.charAt(0) ?? '';
  const last = words.length > 1 ? words[words.length - 1]!.charAt(0) : '';
  return (first + last).toUpperCase();
}

/** 이름 해시로 배경 색을 고른다. 같은 이름은 늘 같은 색이다. */
function pickColor(seed: string): Exclude<AvatarColor, 'auto'> {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return AUTO_COLORS[Math.abs(h) % AUTO_COLORS.length]!;
}

function sizeStyle(size: AvatarSize): { className?: string; style?: CSSProperties } {
  if (typeof size === 'number') {
    return { style: { '--_size': `${size}px`, '--_font': `${Math.max(10, Math.round(size * 0.42))}px` } as CSSProperties };
  }
  return { className: styles[size] };
}

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'children'> {
  /** 사진 주소. 망분리 환경에서는 사내 서버 주소나 data URI를 쓴다. 불러오지 못하면 `name` 글자(없으면 `icon`)로 바뀐다. */
  src?: string;
  /**
   * 사진·글자의 대체 텍스트. 주지 않으면 `name`을 쓴다.
   * 바로 옆에 이름이 글자로 보이면(담당자 셀처럼) `""`로 두어 장식으로 처리한다(이름을 두 번 읽지 않게).
   */
  alt?: string;
  /** 사람 이름. 사진이 없을 때 한글은 첫 글자(성), 영문은 이니셜 1~2자를 보이고, 배경 색도 이름으로 정한다. */
  name?: string;
  /** 크기. `small` 24px, `default` 32px, `large` 40px, 숫자면 px. Avatar.Group 안에서는 그룹 값을 따른다. @default 'default' */
  size?: AvatarSize;
  /** 모양. 사람은 `circle`, 부서·시스템 계정은 `square`를 권한다. @default 'circle' */
  shape?: AvatarShape;
  /** 글자·아이콘일 때 배경 색. `auto`는 이름 해시로 옅은 색 중 하나를 고른다(글자 대비 4.5:1 이상). @default 'auto' */
  color?: AvatarColor;
  /** 사진·이름이 없을 때 보일 아이콘. 없으면 기본 사람 아이콘. */
  icon?: ReactNode;
}

const AvatarBase = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, name, size, shape, color = 'auto', icon, className, style, ...rest },
  ref,
) {
  const group = useContext(GroupContext);
  const finalSize = size ?? group?.size ?? 'default';
  const finalShape = shape ?? group?.shape ?? 'circle';
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = !!src && failedSrc !== src;

  const label = alt ?? name ?? '';
  const initials = name ? getAvatarInitials(name) : '';
  const tone = color === 'auto' ? (initials ? pickColor(name!) : 'gray') : color;
  const sized = sizeStyle(finalSize);

  const rootClass = cx(styles.root, sized.className, finalShape === 'square' && styles.square, !showImage && styles[tone], className);
  const rootStyle = { ...sized.style, ...style };

  if (showImage) {
    return (
      <span ref={ref} className={rootClass} style={rootStyle} {...rest}>
        <img className={styles.image} src={src} alt={label} onError={() => setFailedSrc(src)} draggable={false} />
      </span>
    );
  }

  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const };
  return (
    <span ref={ref} className={rootClass} style={rootStyle} {...a11y} {...rest}>
      {initials ? (
        <span className={styles.text} aria-hidden="true">
          {initials}
        </span>
      ) : (
        <span className={styles.icon} aria-hidden="true">
          {icon ?? <PersonIcon />}
        </span>
      )}
    </span>
  );
});

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" focusable="false">
      <circle cx="12" cy="8.5" r="4" fill="currentColor" />
      <path d="M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="currentColor" />
    </svg>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** 보일 최대 개수. 넘는 사람은 `+N`으로 묶는다(마우스를 올리면 이름 목록). */
  max?: number;
  /** 모든 아바타의 크기. @default 'default' */
  size?: AvatarSize;
  /** 모든 아바타의 모양. @default 'circle' */
  shape?: AvatarShape;
  /**
   * 화면 낭독기가 읽을 이름. 기본은 `max`로 가려진 사람까지 포함해 각 Avatar의 `alt`·`name`을 쉼표로 이은 목록이다.
   * 앞에 설명을 붙이려면 `aria-label`로 바꾼다(예: `"결재선: 김민준, 이서연"`).
   */
  'aria-label'?: string;
  /** Avatar 목록 */
  children?: ReactNode;
}

/** 여러 사람을 겹쳐 보인다. 예: 결재선 참여자, 공동 담당자. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { max, size = 'default', shape = 'circle', children, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  const items = Children.toArray(children).filter(isValidElement);
  const names = items.map((el) => {
    const p = el.props as Partial<AvatarProps>;
    return p.alt || p.name || '';
  });
  const limit = max !== undefined && max >= 0 && items.length > max ? max : items.length;
  const shown = items.slice(0, limit);
  const hiddenNames = names.slice(limit).filter(Boolean);
  const restCount = items.length - limit;
  const label = ariaLabel ?? names.filter(Boolean).join(', ');
  const sized = sizeStyle(size);

  return (
    <GroupContext.Provider value={{ size, shape }}>
      <div ref={ref} className={cx(styles.group, className)} role="img" aria-label={label || undefined} {...rest}>
        {shown}
        {restCount > 0 && (
          <span
            className={cx(styles.root, styles.more, sized.className, shape === 'square' && styles.square)}
            style={sized.style}
            title={hiddenNames.length ? hiddenNames.join(', ') : undefined}
            aria-hidden="true"
          >
            <span className={styles.text}>+{restCount}</span>
          </span>
        )}
      </div>
    </GroupContext.Provider>
  );
});

type AvatarComponent = typeof AvatarBase & {
  /** 여러 사람을 겹쳐 보이는 묶음. `max`를 넘는 사람은 `+N`. */
  Group: typeof AvatarGroup;
};

/**
 * 담당자·작성자·결재자를 사진이나 이름 글자로 보여 준다.
 * 사진이 없거나 불러오지 못하면 이름 글자(한글은 성), 이름도 없으면 사람 아이콘을 보인다.
 */
export const Avatar = AvatarBase as AvatarComponent;
Avatar.Group = AvatarGroup;
