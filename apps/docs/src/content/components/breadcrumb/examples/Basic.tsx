import { Breadcrumb } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Breadcrumb
      items={[
        { title: '홈', href: '#' },
        { title: '영업관리', href: '#' },
        { title: '기준정보', href: '#' },
        { title: '거래처 관리' },
      ]}
    />
  );
}
