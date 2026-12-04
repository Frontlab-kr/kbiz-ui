import { readZip, writeZip } from './zip';

/** 엑셀 셀 값. 날짜는 `{ date: 'YYYY-MM-DD' }`로 주면 엑셀 날짜로 저장된다. */
export type XlsxValue = string | number | boolean | null | undefined | { date: string };

export interface XlsxColumn {
  /** 너비(px) */
  width?: number;
  /** 숫자 소수 자릿수. 주면 천 단위 콤마 형식을 쓴다. */
  precision?: number;
  /** 날짜 표시 형식 */
  dateFormat?: string;
}

export interface XlsxSheet {
  name?: string;
  /** 머리글 행들(다단 헤더면 여러 줄) */
  header: string[][];
  /** 병합 범위. 예: `A1:C1` */
  merges?: string[];
  rows: XlsxValue[][];
  columns?: XlsxColumn[];
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');

export function columnName(index: number): string {
  let n = index + 1;
  let s = '';
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function columnIndex(ref: string): number {
  let n = 0;
  for (const ch of ref.replace(/\d+$/, '')) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

/** 'YYYY-MM-DD' → 엑셀 날짜 일련번호 */
function toSerial(iso: string): number | null {
  const m = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(iso);
  if (!m) return null;
  return (Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) - Date.UTC(1899, 11, 30)) / 86400000;
}

/** 엑셀 날짜 일련번호 → 'YYYY-MM-DD' */
export function fromSerial(serial: number): string {
  const d = new Date(Date.UTC(1899, 11, 30) + Math.round(serial) * 86400000);
  return d.toISOString().slice(0, 10);
}

/** 시트 하나짜리 xlsx 파일을 만든다. */
export async function writeXlsx(sheet: XlsxSheet): Promise<Uint8Array> {
  const cols = sheet.columns ?? [];
  // 스타일: 0 기본, 1 머리글, 그다음은 열 형식별
  const numFmts: string[] = [];
  const xfs: string[] = [
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>',
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>',
  ];
  const styleCache = new Map<string, number>();
  const styleFor = (format: string): number => {
    const cached = styleCache.get(format);
    if (cached !== undefined) return cached;
    let id = format === '#,##0' ? 3 : 164 + numFmts.length;
    if (id >= 164) numFmts.push(`<numFmt numFmtId="${id}" formatCode="${esc(format)}"/>`);
    xfs.push(`<xf numFmtId="${id}" fontId="0" fillId="0" borderId="0" applyNumberFormat="1"/>`);
    const index = xfs.length - 1;
    styleCache.set(format, index);
    return index;
  };
  const numberStyle = cols.map((c) =>
    c.precision === undefined ? 0 : styleFor(c.precision > 0 ? `#,##0.${'0'.repeat(c.precision)}` : '#,##0'),
  );
  const dateStyle = cols.map((c) => styleFor((c.dateFormat ?? 'yyyy-mm-dd').toLowerCase()));

  const rowsXml: string[] = [];
  let r = 0;
  for (const headerRow of sheet.header) {
    r++;
    const cells = headerRow
      .map((v, c) => `<c r="${columnName(c)}${r}" t="inlineStr" s="1"><is><t xml:space="preserve">${esc(v)}</t></is></c>`)
      .join('');
    rowsXml.push(`<row r="${r}">${cells}</row>`);
  }
  for (const row of sheet.rows) {
    r++;
    const cells: string[] = [];
    row.forEach((v, c) => {
      const ref = `${columnName(c)}${r}`;
      if (v == null || v === '') return;
      if (typeof v === 'number') {
        if (Number.isFinite(v)) cells.push(`<c r="${ref}" s="${numberStyle[c] ?? 0}"><v>${v}</v></c>`);
      } else if (typeof v === 'boolean') {
        cells.push(`<c r="${ref}" t="b"><v>${v ? 1 : 0}</v></c>`);
      } else if (typeof v === 'object') {
        const serial = toSerial(v.date);
        if (serial !== null) cells.push(`<c r="${ref}" s="${dateStyle[c] ?? 0}"><v>${serial}</v></c>`);
      } else {
        cells.push(`<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`);
      }
    });
    rowsXml.push(`<row r="${r}">${cells.join('')}</row>`);
  }

  const headerCount = sheet.header.length;
  const colsXml = cols.length
    ? `<cols>${cols
        .map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${Math.max(6, Math.round((c.width ?? 100) / 7))}" customWidth="1"/>`)
        .join('')}</cols>`
    : '';
  const pane = headerCount
    ? `<pane ySplit="${headerCount}" topLeftCell="A${headerCount + 1}" activePane="bottomLeft" state="frozen"/>`
    : '';
  const mergesXml = sheet.merges?.length
    ? `<mergeCells count="${sheet.merges.length}">${sheet.merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>`
    : '';

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0">${pane}</sheetView></sheetViews>${colsXml}<sheetData>${rowsXml.join('')}</sheetData>${mergesXml}</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${numFmts.length ? `<numFmts count="${numFmts.length}">${numFmts.join('')}</numFmts>` : ''}<fonts count="2"><font><sz val="10"/><name val="맑은 고딕"/></font><font><b/><sz val="10"/><name val="맑은 고딕"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F3F5"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"><color rgb="FFC9CED6"/></left><right style="thin"><color rgb="FFC9CED6"/></right><top style="thin"><color rgb="FFC9CED6"/></top><bottom style="thin"><color rgb="FFC9CED6"/></bottom></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs></styleSheet>`;

  const name = esc((sheet.name ?? 'Sheet1').replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
  const enc = new TextEncoder();
  return writeZip([
    {
      name: '[Content_Types].xml',
      data: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      ),
    },
    {
      name: '_rels/.rels',
      data: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      ),
    },
    {
      name: 'xl/workbook.xml',
      data: enc.encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      ),
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
      ),
    },
    { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) },
    { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
  ]);
}

function parseXml(bytes: Uint8Array | undefined): Document | null {
  if (!bytes) return null;
  return new DOMParser().parseFromString(new TextDecoder().decode(bytes), 'application/xml');
}

const byTag = (node: Document | Element, tag: string) => Array.from(node.getElementsByTagNameNS('*', tag));

function textOf(el: Element): string {
  return byTag(el, 't')
    .map((t) => t.textContent ?? '')
    .join('');
}

/** xlsx 파일의 첫 시트를 2차원 배열로 읽는다. 날짜는 일련번호(숫자)로 온다. */
export async function readXlsx(data: Uint8Array | ArrayBuffer): Promise<Array<Array<string | number | boolean | null>>> {
  const files = await readZip(data instanceof Uint8Array ? data : new Uint8Array(data));
  const workbook = parseXml(files.get('xl/workbook.xml'));
  if (!workbook) throw new Error('엑셀(xlsx) 파일이 아닙니다.');

  const firstSheet = byTag(workbook, 'sheet')[0];
  const relId = firstSheet?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') ?? firstSheet?.getAttribute('r:id');
  const rels = parseXml(files.get('xl/_rels/workbook.xml.rels'));
  let target = 'worksheets/sheet1.xml';
  if (rels && relId) {
    const rel = byTag(rels, 'Relationship').find((r) => r.getAttribute('Id') === relId);
    if (rel?.getAttribute('Target')) target = rel.getAttribute('Target')!;
  }
  const path = target.startsWith('/') ? target.slice(1) : `xl/${target}`;
  const sheet = parseXml(files.get(path));
  if (!sheet) throw new Error('시트를 찾지 못했습니다.');

  const shared = parseXml(files.get('xl/sharedStrings.xml'));
  const strings = shared ? byTag(shared, 'si').map(textOf) : [];

  const out: Array<Array<string | number | boolean | null>> = [];
  let rowCursor = 0;
  for (const rowEl of byTag(sheet, 'row')) {
    const rowIndex = rowEl.getAttribute('r') ? Number(rowEl.getAttribute('r')) - 1 : rowCursor;
    rowCursor = rowIndex + 1;
    const row: Array<string | number | boolean | null> = [];
    let colCursor = 0;
    for (const c of byTag(rowEl, 'c')) {
      const ref = c.getAttribute('r');
      const col = ref ? columnIndex(ref) : colCursor;
      colCursor = col + 1;
      const t = c.getAttribute('t');
      const v = byTag(c, 'v')[0]?.textContent ?? null;
      let value: string | number | boolean | null;
      if (t === 's') value = v === null ? null : (strings[Number(v)] ?? null);
      else if (t === 'inlineStr') value = textOf(c);
      else if (t === 'str') value = v;
      else if (t === 'b') value = v === '1';
      else if (t === 'e') value = null;
      else value = v === null ? null : Number(v);
      while (row.length < col) row.push(null);
      row[col] = value;
    }
    while (out.length < rowIndex) out.push([]);
    out[rowIndex] = row;
  }
  return out;
}

/** 브라우저에서 파일로 내려받는다. */
export function downloadBytes(bytes: Uint8Array, fileName: string): void {
  const blob = new Blob([bytes as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName.endsWith('.xlsx') ? fileName : `${fileName}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
