import { FormField, Upload } from '@kbiz-ui/react';

export default function Limit() {
  return (
    <div style={{ width: 420 }}>
      <FormField label="증빙 서류" required>
        <Upload
          multiple
          accept=".pdf,.jpg,.png"
          maxSize={10 * 1024 * 1024}
          maxCount={3}
          hint="PDF·JPG·PNG, 파일당 10MB, 3개까지"
          beforeUpload={(file) => (file.name.includes('주민') ? '주민등록번호가 담긴 서류는 올릴 수 없습니다.' : true)}
        />
      </FormField>
    </div>
  );
}
