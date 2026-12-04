import { useId, useRef, useState, type CSSProperties, type DragEvent, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { useGroupLabel } from '../Checkbox/useGroupLabel';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import { formatFileSize, matchesAccept, nextUid, type UploadFile } from './uploadFile';
import styles from './Upload.module.css';

export interface UploadProps {
  /** 첨부 목록(제어). 서버에 이미 있는 파일은 `{ uid, name, size, url }`로 넣는다. */
  fileList?: UploadFile[];
  /** 처음 첨부 목록(비제어) */
  defaultFileList?: UploadFile[];
  /** 목록이 바뀔 때(추가·삭제). 새로 고른 파일은 `file`에 File 객체가 들어 있다. */
  onChange?: (fileList: UploadFile[]) => void;
  /** 받을 형식. `<input accept>`와 같다(예: `.pdf,.xlsx,image/*`). 맞지 않는 파일은 오류로 알린다. */
  accept?: string;
  /** 여러 개를 한 번에 고를 수 있다. 끄면 새로 고른 파일이 기존 파일을 바꾼다. @default false */
  multiple?: boolean;
  /** 첨부할 수 있는 최대 개수 */
  maxCount?: number;
  /** 파일 하나의 최대 크기(바이트). 예: `10 * 1024 * 1024`(10MB) */
  maxSize?: number;
  /**
   * 목록에 넣기 전 검사. `false`면 조용히 빼고, 문자열을 돌려주면 그 문장을 오류로 보여 준다.
   * 파일을 실제로 서버에 올리는 일은 이 컴포넌트가 하지 않는다(화면의 저장 API에서 `file`을 보낸다).
   */
  beforeUpload?: (file: File, fileList: UploadFile[]) => boolean | string | void | Promise<boolean | string | void>;
  /** 받지 못한 파일이 있을 때 오류 문장들 */
  onReject?: (messages: string[]) => void;
  /** 끌어다 놓는 영역으로 보여 준다. @default false */
  drag?: boolean;
  /** 버튼(또는 끌어다 놓는 영역) 문구 */
  buttonText?: ReactNode;
  /** 안내 문구(형식·크기 제한 등). 버튼의 설명으로 읽힌다. */
  hint?: ReactNode;
  /** 비활성 */
  disabled?: boolean;
  /** 읽기 전용(상세 조회 화면). 목록만 보이고 추가·삭제는 못 한다. */
  readOnly?: boolean;
  /** FormField 밖에서 쓸 때 이름 */
  'aria-label'?: string;
  /** 목록의 이름 @default '첨부 파일' */
  listLabel?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * 파일 첨부. 파일을 골라 목록으로 관리한다(보이기·삭제·형식·크기·개수 검사).
 *
 * 전송은 하지 않는다. 저장할 때 `fileList`의 `file`을 `FormData`에 담아 화면의 API로 보낸다.
 */
export function Upload({
  fileList,
  defaultFileList,
  onChange,
  accept,
  multiple = false,
  maxCount,
  maxSize,
  beforeUpload,
  onReject,
  drag = false,
  buttonText,
  hint,
  disabled,
  readOnly = false,
  listLabel = '첨부 파일',
  className,
  style,
  ...rest
}: UploadProps) {
  const isControlled = fileList !== undefined;
  const [inner, setInner] = useState<UploadFile[]>(defaultFileList ?? []);
  const files = isControlled ? fileList : inner;
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const autoId = useId();
  const textId = `${autoId}-text`;
  const hintId = `${autoId}-hint`;
  const errorId = `${autoId}-error`;

  const field = useFieldProps({ id: rest.id, disabled });
  const isDisabled = field.disabled ?? false;
  const inputId = field.id ?? `kb-upload-${autoId}`;
  const groupLabel = useGroupLabel(rest['aria-label'] ? undefined : field.id, undefined);
  const labelledBy = groupLabel ? `${groupLabel} ${textId}` : undefined;
  const describedBy = [hint ? hintId : null, errors.length ? errorId : null, field['aria-describedby']].filter(Boolean).join(' ') || undefined;
  const locked = isDisabled || readOnly;

  const update = (next: UploadFile[]) => {
    if (!isControlled) setInner(next);
    onChange?.(next);
  };

  const addFiles = async (picked: File[]) => {
    if (locked || picked.length === 0) return;
    const messages: string[] = [];
    let next = multiple ? [...files] : [];
    const candidates = multiple ? picked : picked.slice(0, 1);
    let countReported = false;
    for (const file of candidates) {
      if (!matchesAccept(file, accept)) {
        messages.push(`'${file.name}'은(는) 첨부할 수 없는 형식입니다.`);
        continue;
      }
      if (maxSize !== undefined && file.size > maxSize) {
        messages.push(`'${file.name}'은(는) ${formatFileSize(maxSize)}를 넘어 첨부할 수 없습니다.`);
        continue;
      }
      if (maxCount !== undefined && next.length >= maxCount) {
        if (!countReported) messages.push(`파일은 최대 ${maxCount}개까지 첨부할 수 있습니다.`);
        countReported = true;
        continue;
      }
      if (beforeUpload) {
        const result = await beforeUpload(file, next);
        if (result === false) continue;
        if (typeof result === 'string') {
          messages.push(result);
          continue;
        }
      }
      next.push({ uid: nextUid(), name: file.name, size: file.size, file });
    }
    setErrors(messages);
    if (messages.length) onReject?.(messages);
    if (next.length !== files.length || next.some((f, i) => f !== files[i])) update(next);
  };

  const open = () => {
    if (!locked) inputRef.current?.click();
  };

  const remove = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    update(next);
    setErrors([]);
    // 지운 자리의 다음(없으면 앞) 삭제 버튼으로, 목록이 비면 첨부 버튼으로 포커스를 옮긴다.
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('button');
      const target = buttons?.[Math.min(index, (buttons?.length ?? 0) - 1)];
      (target ?? triggerRef.current)?.focus();
    });
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    void addFiles(Array.from(e.dataTransfer.files));
  };

  const onZoneKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  };

  const text = buttonText ?? (drag ? '파일을 끌어다 놓거나 눌러서 고르세요' : '파일 선택');

  return (
    <div className={cx(styles.root, className)} style={style}>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        hidden
        tabIndex={-1}
        accept={accept}
        multiple={multiple}
        disabled={locked}
        onChange={(e) => {
          void addFiles(Array.from(e.target.files ?? []));
          e.target.value = ''; // 같은 파일을 다시 고를 수 있게
        }}
      />
      {!readOnly &&
        (drag ? (
          <>
            <div
              ref={triggerRef as RefObject<HTMLDivElement>}
              role="button"
              tabIndex={isDisabled ? -1 : 0}
              aria-disabled={isDisabled || undefined}
              // 이름은 안의 글자로 정한다(화면 글자와 이름이 같게, WCAG 2.5.3). FormField 라벨이나 aria-label은 앞에 숨은 글자로 붙인다.
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
              className={cx(styles.zone, dragging && styles.dragging, isDisabled && styles.zoneDisabled)}
              onClick={open}
              onKeyDown={onZoneKeyDown}
              onDragOver={(e) => {
                e.preventDefault();
                if (!locked) setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <UploadIcon large />
              {!labelledBy && rest['aria-label'] && <span className={styles.visuallyHidden}>{rest['aria-label']} </span>}
              <span id={textId}>{text}</span>
            </div>
            {/* 안내 글자는 영역 밖에 둔다. 안에 두면 버튼 이름과 화면 글자가 어긋난다(WCAG 2.5.3). 설명으로 연결해 읽는다. */}
            {hint && (
              <span id={hintId} className={cx(styles.hint, styles.zoneHint)}>
                {hint}
              </span>
            )}
          </>
        ) : (
          <div className={styles.buttonRow}>
            <Button
              ref={triggerRef as RefObject<HTMLButtonElement>}
              icon={<UploadIcon />}
              disabled={isDisabled}
              aria-label={labelledBy ? undefined : rest['aria-label'] ? `${rest['aria-label']} ${typeof text === 'string' ? text : ''}`.trim() : undefined}
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
              onClick={open}
            >
              <span id={textId}>{text}</span>
            </Button>
            {hint && (
              <span id={hintId} className={styles.hint}>
                {hint}
              </span>
            )}
          </div>
        ))}
      <div id={errorId} className={styles.errors} role="status">
        {errors.map((m) => (
          <div key={m}>{m}</div>
        ))}
      </div>
      {files.length > 0 && (
        <ul ref={listRef} className={styles.list} aria-label={listLabel}>
          {files.map((f, i) => (
            <li key={f.uid} className={styles.item}>
              <FileIcon />
              {f.url ? (
                <a className={styles.name} href={f.url} download={f.name}>
                  {f.name}
                </a>
              ) : (
                <span className={styles.name}>{f.name}</span>
              )}
              {f.size !== undefined && <span className={styles.size}>{formatFileSize(f.size)}</span>}
              {!locked && (
                <button type="button" className={styles.remove} aria-label={`${f.name} 삭제`} onClick={() => remove(i)}>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {readOnly && files.length === 0 && <span className={styles.empty}>첨부 파일 없음</span>}
    </div>
  );
}

function UploadIcon({ large = false }: { large?: boolean }) {
  const s = large ? 24 : 14;
  return (
    <svg width={s} height={s} viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={large ? styles.zoneIcon : undefined}>
      <path
        d="M8 10.5V2.5M4.5 6 8 2.5 11.5 6M2.5 10.5v2a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={styles.fileIcon}>
      <path
        d="M4 1.5h5L12.5 5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z M9 1.5V5h3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
