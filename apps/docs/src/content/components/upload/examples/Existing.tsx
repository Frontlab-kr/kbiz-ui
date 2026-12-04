import { Button, FormField, Upload, type UploadFile } from '@kbiz-ui/react';
import { useState } from 'react';

/** 상세 화면: 서버에 이미 있는 첨부(url)와 새로 고른 파일(file)을 함께 다룬다 */
const saved: UploadFile[] = [
  { uid: 'F-1001', name: '사업자등록증.pdf', size: 245_760, url: '#' },
  { uid: 'F-1002', name: '통장사본.jpg', size: 1_048_576, url: '#' },
];

export default function Existing() {
  const [files, setFiles] = useState<UploadFile[]>(saved);
  const [editing, setEditing] = useState(false);

  const save = () => {
    const form = new FormData();
    // 새로 고른 파일만 올리고, 남아 있는 기존 파일 번호를 함께 보낸다.
    files.filter((f) => f.file).forEach((f) => form.append('files', f.file!));
    form.append('keepIds', files.filter((f) => !f.file).map((f) => f.uid).join(','));
    // await api.post('/customers/C-001/files', form);
    setEditing(false);
  };

  return (
    <div style={{ display: 'grid', gap: 8, width: 420 }}>
      <FormField label="첨부 파일">
        <Upload multiple readOnly={!editing} fileList={files} onChange={setFiles} />
      </FormField>
      <div>
        {editing ? (
          <Button type="primary" onClick={save}>
            저장
          </Button>
        ) : (
          <Button onClick={() => setEditing(true)}>수정</Button>
        )}
      </div>
    </div>
  );
}
