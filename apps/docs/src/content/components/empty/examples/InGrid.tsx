import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { Button, Empty } from '@kbiz-ui/react';
import { Add } from '@kbiz-ui/icons';

interface Attachment {
  name: string;
  size: number;
  uploadedAt: string;
}

const columns: GridColumn<Attachment>[] = [
  { key: 'name', title: '파일명', width: 220 },
  { key: 'size', title: '크기(KB)', type: 'number', width: 100 },
  { key: 'uploadedAt', title: '등록일', type: 'date', width: 120 },
];

/**
 * 그리드 안 빈 상태. emptyText에 작은 Empty를 넣는다.
 * 버튼은 그리드 칸 안이 아니라 위 도구 영역에 둔다(그리드 안은 방향키로 칸을 옮기는 영역이다).
 */
export default function InGrid() {
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong>첨부 파일</strong>
        <Button size="small" icon={<Add size={16} />}>
          파일 추가
        </Button>
      </div>
      <DataGrid
        aria-label="첨부 파일"
        columns={columns}
        data={[]}
        rowKey="name"
        height={200}
        emptyText={<Empty size="small" description="등록한 첨부 파일이 없습니다. 위의 ‘파일 추가’로 올리세요." />}
      />
    </div>
  );
}
