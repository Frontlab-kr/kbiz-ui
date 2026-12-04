import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(50_000);

export default function Virtual() {
  return <DataGrid aria-label="거래처 5만 건" columns={customerColumns} data={rows} rowKey="code" rowNumber summary height={360} />;
}
