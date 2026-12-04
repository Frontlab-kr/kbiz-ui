import { Button, Empty } from '@kbiz-ui/react';

export default function Custom() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%' }}>
      <Empty description="조회 조건에 맞는 거래처가 없습니다. 조건을 바꿔 다시 조회하세요.">
        <Button type="primary">거래처 등록</Button>
      </Empty>
      <div style={{ border: '1px solid var(--kb-color-border-subtle)', borderRadius: 4 }}>
        <Empty size="small" description="첨부 파일이 없습니다." />
      </div>
      <Empty image={null} size="small" description="검색 결과가 없습니다." />
    </div>
  );
}
