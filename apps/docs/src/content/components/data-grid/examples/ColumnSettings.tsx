import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(40);

/**
 * '열 설정'에서 열을 숨기고 순서를 바꾼다. stateKey를 주면 너비·순서·숨김을 브라우저에 저장해
 * 새로 고침해도 유지된다(화면마다 다른 이름을 쓴다).
 */
export default function ColumnSettings() {
  return (
    <DataGrid
      aria-label="거래처 목록 (열 설정)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      columnSettings
      defaultColumnVisibility={{ balance: false }}
      stateKey="docs-data-grid-column-settings"
      height={360}
    />
  );
}
