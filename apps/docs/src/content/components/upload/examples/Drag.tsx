import { FormField, Upload } from '@kbiz-ui/react';

export default function Drag() {
  return (
    <div style={{ width: 420 }}>
      <FormField label="거래명세서">
        <Upload drag multiple accept=".xlsx,.pdf" hint="엑셀·PDF 파일" />
      </FormField>
    </div>
  );
}
