import { Button, Collapse } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Collapse
      defaultActiveKey={['base']}
      items={[
        { key: 'base', label: '기본 정보', children: <p style={{ margin: 0 }}>거래처 코드 C-0001 · (주)한빛상사 · 법인</p> },
        {
          key: 'history',
          label: '변경 이력 (3)',
          extra: <Button size="small">엑셀 다운로드</Button>,
          children: <p style={{ margin: 0 }}>2026.12.03 김민준 — 여신 한도 변경</p>,
        },
        { key: 'file', label: '첨부 파일', children: <p style={{ margin: 0 }}>사업자등록증.pdf</p> },
        { key: 'audit', label: '감사 기록 (권한 없음)', disabled: true },
      ]}
    />
  );
}
