import { Button, Divider } from '@kbiz-ui/react';
import { Add, Delete, Download, Upload } from '@kbiz-ui/icons';

/** 그리드 위 도구 영역. 성격이 다른 버튼 묶음(행 편집 / 엑셀 / 저장) 사이에 세로 줄을 넣는다. */
export default function Toolbar() {
  return (
    <div role="toolbar" aria-label="거래처 목록 도구" style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
      <span style={{ marginRight: 'auto', fontVariantNumeric: 'tabular-nums' }}>
        총 <strong>128</strong>건
      </span>
      <Button size="small" icon={<Add size={16} />}>
        행 추가
      </Button>
      <Button size="small" icon={<Delete size={16} />}>
        행 삭제
      </Button>
      <Divider type="vertical" />
      <Button size="small" icon={<Upload size={16} />}>
        엑셀 업로드
      </Button>
      <Button size="small" icon={<Download size={16} />}>
        엑셀 다운로드
      </Button>
      <Divider type="vertical" />
      <Button size="small" type="primary">
        저장
      </Button>
    </div>
  );
}
