/** 첨부 파일 목록 항목 */
export interface UploadFile {
  /** 목록 안에서 구별하는 값. 서버에 이미 있는 파일이면 파일 번호 등을 넣는다. */
  uid: string;
  /** 파일 이름 */
  name: string;
  /** 크기(바이트) */
  size?: number;
  /** 내려받기 주소. 있으면 이름이 링크가 된다(서버에 이미 올라간 파일). */
  url?: string;
  /** 이번에 고른 파일이면 브라우저 File 객체. 저장할 때 이 값을 서버로 보낸다. */
  file?: File;
}

/** 바이트를 `512 B`, `12.3 KB`, `4.5 MB`로 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${trim(bytes / 1024)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${trim(bytes / 1024 / 1024)} MB`;
  return `${trim(bytes / 1024 / 1024 / 1024)} GB`;
}

const trim = (n: number) => (n >= 100 ? String(Math.round(n)) : n.toFixed(1).replace(/\.0$/, ''));

/** `accept`(예: `.pdf,image/*`)에 맞는 파일인지 */
export function matchesAccept(file: Pick<File, 'name' | 'type'>, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return accept
    .split(',')
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean)
    .some((a) => {
      if (a.startsWith('.')) return name.endsWith(a);
      if (a.endsWith('/*')) return type.startsWith(a.slice(0, -1));
      return type === a;
    });
}

let seq = 0;
/** 새로 고른 파일의 uid */
export function nextUid(): string {
  seq += 1;
  return `kb-upload-${Date.now().toString(36)}-${seq}`;
}
