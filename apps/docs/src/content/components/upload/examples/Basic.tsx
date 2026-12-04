import { Upload, type UploadFile } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <div style={{ width: 360 }}>
      <Upload aria-label="첨부" multiple fileList={files} onChange={setFiles} />
    </div>
  );
}
