import { describe, expect, it } from 'vitest';
import { columnName, fromSerial, readXlsx, writeXlsx } from './xlsx';
import { crc32, readZip, writeZip } from './zip';

describe('zip', () => {
  it('crc32', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
  });

  it('쓴 파일을 다시 읽는다', async () => {
    const enc = new TextEncoder();
    const zip = await writeZip([
      { name: 'a.txt', data: enc.encode('가나다'.repeat(100)) },
      { name: '폴더/b.xml', data: enc.encode('<x/>') },
    ]);
    const files = await readZip(zip);
    expect(new TextDecoder().decode(files.get('a.txt'))).toBe('가나다'.repeat(100));
    expect(new TextDecoder().decode(files.get('폴더/b.xml'))).toBe('<x/>');
  });
});

describe('xlsx', () => {
  it('열 이름', () => {
    expect([0, 25, 26, 27, 701, 702].map(columnName)).toEqual(['A', 'Z', 'AA', 'AB', 'ZZ', 'AAA']);
  });

  it('쓰고 읽으면 값이 같다', async () => {
    const bytes = await writeXlsx({
      name: '거래처',
      header: [
        ['거래처', '거래처', '금액'],
        ['코드', '이름 <&>', '금액'],
      ],
      merges: ['A1:B1', 'C1:C2'],
      rows: [
        ['C-001', '(주)한빛', 1500000, { date: '2026-12-04' }, true],
        ['C-002', null, 12.5],
      ],
      columns: [{ width: 80 }, { width: 160 }, { precision: 0 }, { dateFormat: 'yyyy.mm.dd' }],
    });
    const rows = await readXlsx(bytes);
    expect(rows[0]).toEqual(['거래처', '거래처', '금액']);
    expect(rows[1]).toEqual(['코드', '이름 <&>', '금액']);
    expect(rows[2]?.slice(0, 3)).toEqual(['C-001', '(주)한빛', 1500000]);
    expect(fromSerial(rows[2]?.[3] as number)).toBe('2026-12-04');
    expect(rows[2]?.[4]).toBe(true);
    expect(rows[3]).toEqual(['C-002', null, 12.5]);
  });
});
