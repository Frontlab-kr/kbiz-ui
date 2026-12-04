import { Toast as RadixToast } from 'radix-ui';
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Toast.module.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  /** 종류. 색과 아이콘, 읽어 주는 방식이 달라진다. @default 'info' */
  type?: ToastType;
  /** 제목 아래 보조 설명 */
  description?: ReactNode;
  /**
   * 자동으로 닫히기까지의 시간(ms). 마우스를 올리거나 포커스가 있으면 멈춘다. 오류는 기본 6초.
   * `0`이면 사용자가 닫을 때까지 남는다(실행 취소처럼 꼭 봐야 하는 알림).
   * @default 3000
   */
  duration?: number;
  /** 같은 key로 다시 띄우면 새로 쌓지 않고 내용을 바꾼다. `toast.dismiss(key)`로 닫을 수 있다. */
  key?: string;
  /**
   * 알림 안의 실행 버튼. 예: `{ label: '실행 취소', onClick: undo }`. 누르면 알림이 닫힌다.
   * 알림은 잠시 뒤 사라지므로 같은 일을 화면의 다른 곳에서도 할 수 있어야 한다. `altText`는 그 방법을 알려 준다.
   */
  action?: ToastAction;
  /** 알림이 닫힐 때(시간이 지나거나, 닫기·실행 버튼을 누르거나, `dismiss`) */
  onClose?: () => void;
}

export interface ToastAction {
  /** 버튼 글자 */
  label: string;
  onClick: () => void;
  /** 화면 낭독기에 알릴 대체 방법. 예: '화면의 되돌리기 버튼으로도 할 수 있습니다' @default label */
  altText?: string;
}

interface ToastItem extends Required<Pick<ToastOptions, 'type' | 'duration'>> {
  id: string;
  message: ReactNode;
  description?: ReactNode;
  action?: ToastAction;
  onClose?: () => void;
  open: boolean;
}

/** 알림을 띄우는 함수. `toast('메시지')` 또는 `toast.success('저장했습니다.')` */
export interface ToastApi {
  (message: ReactNode, options?: ToastOptions): string;
  success: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  error: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  warning: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  info: (message: ReactNode, options?: Omit<ToastOptions, 'type'>) => string;
  /** 알림 닫기. id가 없으면 모두 닫는다. */
  dismiss: (id?: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const typeLabel: Record<ToastType, string> = { success: '완료', error: '오류', warning: '경고', info: '알림' };

function StatusIcon({ type }: { type: ToastType }) {
  const paths: Record<ToastType, ReactNode> = {
    success: <path d="m4.5 8.2 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
    error: <path d="m5.5 5.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />,
    warning: <path d="M8 4.5v4.2M8 11.2v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
    info: <path d="M8 7.3v4.2M8 4.8v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
  };
  return (
    <svg className={styles.icon} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.14" />
      {paths[type]}
    </svg>
  );
}

export interface ToastProviderProps {
  children?: ReactNode;
  /** 동시에 보여 줄 최대 개수. 넘치면 오래된 것부터 닫는다. @default 5 */
  maxCount?: number;
  /** 알림 영역의 접근성 이름. 단축키(F8)로 이동할 수 있다. @default '알림' */
  label?: string;
}

let seq = 0;

/**
 * 알림(토스트) 영역. 앱 최상위에 한 번 둔다. 안쪽에서 `useToast()`로 알림을 띄운다.
 *
 * 알림은 화면 위쪽 가운데에 쌓인다. 업무 화면 오른쪽 아래에는 그리드 합계·페이지 이동이 있어 가리지 않도록 했다.
 */
export function ToastProvider(props: ToastProviderProps) {
  // 이미 바깥에 ToastProvider가 있으면 그것을 쓴다(알림 영역이 둘 생기지 않게).
  const parent = useContext(ToastContext);
  if (parent) return <>{props.children}</>;
  return <ToastRoot {...props} />;
}

function ToastRoot({ children, maxCount = 5, label = '알림' }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const maxRef = useRef(maxCount);
  maxRef.current = maxCount;

  const show = useCallback((message: ReactNode, options: ToastOptions = {}) => {
    const type = options.type ?? 'info';
    const id = options.key ?? `kb-toast-${++seq}`;
    const item: ToastItem = {
      id,
      message,
      description: options.description,
      action: options.action,
      onClose: options.onClose,
      type,
      duration: options.duration === 0 ? Infinity : (options.duration ?? (type === 'error' ? 6000 : 3000)),
      open: true,
    };
    setItems((prev) => {
      const exists = prev.some((t) => t.id === id);
      const next = exists ? prev.map((t) => (t.id === id ? item : t)) : [...prev, item];
      const open = next.filter((t) => t.open);
      if (open.length <= maxRef.current) return next;
      const drop = new Set(open.slice(0, open.length - maxRef.current).map((t) => t.id));
      return next.filter((t) => !drop.has(t.id));
    });
    return id;
  }, []);

  // 닫힘 애니메이션이 끝난 뒤 목록에서 지운다.
  const dismiss = useCallback((id?: string) => {
    const match = (t: ToastItem) => id === undefined || t.id === id;
    for (const t of itemsRef.current) if (t.open && match(t)) t.onClose?.();
    setItems((prev) => prev.map((t) => (match(t) ? { ...t, open: false } : t)));
    setTimeout(() => setItems((prev) => prev.filter((t) => t.open || !match(t))), 400);
  }, []);

  const api = useMemo<ToastApi>(() => {
    const fn = ((message, options) => show(message, options)) as ToastApi;
    fn.success = (m, o) => show(m, { ...o, type: 'success' });
    fn.error = (m, o) => show(m, { ...o, type: 'error' });
    fn.warning = (m, o) => show(m, { ...o, type: 'warning' });
    fn.info = (m, o) => show(m, { ...o, type: 'info' });
    fn.dismiss = dismiss;
    return fn;
  }, [show, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      <RadixToast.Provider label={label} swipeDirection="up">
        {children}
        {items.map((t) => (
          <RadixToast.Root
            key={t.id}
            className={cx(styles.toast, styles[t.type])}
            open={t.open}
            duration={t.duration}
            type={t.type === 'error' ? 'foreground' : 'background'}
            onOpenChange={(open) => {
              if (!open) dismiss(t.id);
            }}
          >
            <StatusIcon type={t.type} />
            <div className={styles.text}>
              <RadixToast.Title className={styles.title}>
                <span className={styles.srOnly}>{typeLabel[t.type]}: </span>
                {t.message}
              </RadixToast.Title>
              {t.description != null && <RadixToast.Description className={styles.description}>{t.description}</RadixToast.Description>}
            </div>
            {t.action && (
              <RadixToast.Action className={styles.action} altText={t.action.altText ?? t.action.label} onClick={t.action.onClick}>
                {t.action.label}
              </RadixToast.Action>
            )}
            <RadixToast.Close className={styles.close} aria-label="알림 닫기">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
                <path d="m1.5 1.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </RadixToast.Close>
          </RadixToast.Root>
        ))}
        <RadixToast.Viewport className={styles.viewport} label={`${label} ({hotkey})`} />
      </RadixToast.Provider>
    </ToastContext.Provider>
  );
}

/** 알림을 띄우는 함수를 가져온다. `ToastProvider` 안에서만 쓸 수 있다. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast는 ToastProvider 안에서 써야 합니다.');
  return api;
}
