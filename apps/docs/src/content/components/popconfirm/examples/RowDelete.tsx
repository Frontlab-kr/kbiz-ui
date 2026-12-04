import { Delete } from '@kbiz-ui/icons';
import { IconButton, Popconfirm } from '@kbiz-ui/react';
import { useRef, useState } from 'react';

const initial = [
  { code: 'C-1021', name: '(주)한빛상사', manager: '김민준' },
  { code: 'C-1034', name: '대성물산(주)', manager: '이서연' },
  { code: 'C-1047', name: '우리유통', manager: '박지훈' },
];

const cell = { padding: '8px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)', textAlign: 'left' as const };

/**
 * 행마다 삭제 버튼을 두고 그 행 이름을 넣어 묻는다.
 * 삭제하면 트리거가 사라지므로 포커스를 표 제목으로 옮겨 길을 잃지 않게 한다.
 */
export default function RowDelete() {
  const [rows, setRows] = useState(initial);
  const [message, setMessage] = useState('');
  const captionRef = useRef<HTMLTableCaptionElement>(null);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <caption ref={captionRef} tabIndex={-1} style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>
          거래처 목록 {rows.length}건
        </caption>
        <thead>
          <tr style={{ background: 'var(--kb-color-bg-muted)' }}>
            <th scope="col" style={cell}>코드</th>
            <th scope="col" style={cell}>거래처명</th>
            <th scope="col" style={cell}>담당자</th>
            <th scope="col" style={{ ...cell, width: 48 }}>
              <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>삭제</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.code}>
              <td style={cell}>{row.code}</td>
              <td style={cell}>{row.name}</td>
              <td style={cell}>{row.manager}</td>
              <td style={cell}>
                <Popconfirm
                  title={`${row.name}을(를) 삭제할까요?`}
                  description="거래 내역은 남고 거래처만 목록에서 빠집니다."
                  okText="삭제"
                  okType="danger"
                  placement="left"
                  onConfirm={() => {
                    setRows((prev) => prev.filter((r) => r.code !== row.code));
                    setMessage(`${row.name}을(를) 삭제했습니다.`);
                    // 트리거(행)가 사라진 뒤 포커스를 표 제목으로 옮긴다.
                    requestAnimationFrame(() => captionRef.current?.focus());
                  }}
                >
                  <IconButton size="small" type="text" danger icon={<Delete size={16} />} label={`${row.name} 삭제`} />
                </Popconfirm>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <span role="status">{message}</span>
    </div>
  );
}
