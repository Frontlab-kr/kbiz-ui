import { parseDate } from './format';
import type { GridColumn } from './types';

/** 엑셀과 같은 규칙으로 탭·줄바꿈·따옴표가 든 칸을 따옴표로 감싼다. */
function quote(text: string): string {
  return /["\t\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** 표(2차원 배열)를 TSV 글자로 만든다. 엑셀에 붙여 넣을 수 있다. */
export function toTSV(lines: string[][]): string {
  return lines.map((cells) => cells.map(quote).join('\t')).join('\r\n');
}

/** 엑셀·구글 시트에서 복사한 TSV를 표로 읽는다. 따옴표로 감싼 칸 안의 탭·줄바꿈을 지킨다. */
export function parseTSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let i = 0;
  let quoted = false;
  let atCellStart = true;
  while (i < text.length) {
    const ch = text[i]!;
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        quoted = false;
        i++;
        continue;
      }
      cell += ch;
      i++;
      continue;
    }
    if (ch === '"' && atCellStart) {
      quoted = true;
      atCellStart = false;
      i++;
      continue;
    }
    if (ch === '\t') {
      row.push(cell);
      cell = '';
      atCellStart = true;
      i++;
      continue;
    }
    if (ch === '\r' || ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      atCellStart = true;
      i += ch === '\r' && text[i + 1] === '\n' ? 2 : 1;
      continue;
    }
    cell += ch;
    atCellStart = false;
    i++;
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

/** 복사할 때 칸 값을 글자로. 숫자는 콤마 없이, 날짜는 `YYYY-MM-DD`(엑셀이 날짜로 알아본다), 선택은 이름, 체크는 Y/N. */
export function toClipboardText<T>(col: GridColumn<T>, value: unknown): string {
  if (value == null) return '';
  switch (col.type) {
    case 'number':
      return typeof value === 'number' ? String(value) : String(value).replace(/,/g, '');
    case 'date':
      return parseDate(String(value)) ?? String(value);
    case 'select':
      return col.options?.find((o) => o.value === value)?.label ?? String(value);
    case 'checkbox':
      return value ? 'Y' : 'N';
    default:
      return String(value);
  }
}

/** 붙여 넣은 글자를 열 종류에 맞는 값으로. 맞지 않으면 `{ ok: false }`. */
export function fromClipboardText<T>(col: GridColumn<T>, text: string): { ok: true; value: unknown } | { ok: false } {
  const t = text.trim();
  switch (col.type) {
    case 'number': {
      if (t === '') return { ok: true, value: null };
      const n = Number(t.replace(/[,\s₩원]/g, ''));
      return Number.isFinite(n) ? { ok: true, value: n } : { ok: false };
    }
    case 'date': {
      if (t === '') return { ok: true, value: null };
      const d = parseDate(t);
      return d ? { ok: true, value: d } : { ok: false };
    }
    case 'select': {
      if (t === '') return { ok: true, value: null };
      const o = col.options?.find((x) => x.label === t || x.value === t);
      return o ? { ok: true, value: o.value } : { ok: false };
    }
    case 'checkbox': {
      const v = t.toUpperCase();
      if (['Y', 'TRUE', '1', '예', 'O'].includes(v)) return { ok: true, value: true };
      if (['N', 'FALSE', '0', '아니요', 'X', ''].includes(v)) return { ok: true, value: false };
      return { ok: false };
    }
    default:
      return { ok: true, value: text };
  }
}
