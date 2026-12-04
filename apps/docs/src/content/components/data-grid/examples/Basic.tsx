import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(30);

export default function Basic() {
  return (
    <DataGrid
      aria-label="거래처 목록"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      height={360}
    />
  );
}
