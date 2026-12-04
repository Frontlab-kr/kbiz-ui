import { ListDetail } from '@kbiz-ui/patterns';

const box = { padding: 16, border: '1px dashed var(--kb-color-border)', borderRadius: 4 } as const;

export default function Vertical() {
  return (
    <ListDetail
      layout="vertical"
      listTitle="공지 목록"
      list={<div style={box}>목록 영역</div>}
      detailTitle="공지 내용"
      detail={<div style={box}>상세 영역</div>}
    />
  );
}
