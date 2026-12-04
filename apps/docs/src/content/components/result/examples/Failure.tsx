import { Button, Result } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Failure() {
  const [tries, setTries] = useState(1);
  return (
    <Result
      status="error"
      // 저장 버튼을 누른 뒤 이 영역이 새로 나타나면 화면 낭독기가 바로 읽도록 role="alert"를 준다.
      role="alert"
      title="전표를 저장하지 못했습니다"
      subTitle="ERP 연계 서버가 응답하지 않습니다. 잠시 후 다시 시도해 주세요. 계속 실패하면 오류 코드를 정보시스템팀에 알려 주세요."
      extra={
        <>
          <Button>입력 화면으로</Button>
          <Button type="primary" onClick={() => setTries((n) => n + 1)}>
            다시 시도
          </Button>
        </>
      }
    >
      <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 16px', margin: 0 }}>
        <dt>오류 코드</dt>
        <dd style={{ margin: 0, fontFamily: 'var(--kb-font-mono)', color: 'var(--kb-color-text)' }}>ERP-TIMEOUT-504</dd>
        <dt>발생 시각</dt>
        <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>2026.12.05 14:32:08</dd>
        <dt>시도 횟수</dt>
        <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>{tries}회</dd>
      </dl>
    </Result>
  );
}
