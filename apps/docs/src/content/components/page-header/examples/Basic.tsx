import { Button } from '@kbiz-ui/react';
import { PageHeader } from '@kbiz-ui/patterns';

export default function Basic() {
  return (
    <PageHeader
      title="거래처 관리"
      level={2}
      breadcrumb={[{ label: '영업관리', href: '#' }, { label: '기준정보', href: '#' }, '거래처 관리']}
      extra={
        <>
          <Button>엑셀 다운로드</Button>
          <Button danger>삭제</Button>
          <Button type="primary">저장</Button>
        </>
      }
    />
  );
}
