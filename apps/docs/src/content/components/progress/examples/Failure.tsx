import { Button, Progress } from '@kbiz-ui/react';
import { useId, useState } from 'react';

const TOTAL = 850;

/**
 * 중간에 멈춘 일괄 처리. status="exception"으로 오류를 표시하고, format으로 멈춘 지점을 글자로 보여 준다.
 * format을 쓰면 오른쪽의 상태 아이콘·글자 대신 format 글자가 보이므로, 색만으로 구분되지 않게 "멈춤"처럼 글자로 상태를 넣는다.
 * 화면 낭독기는 앞에 상태("오류", "완료")를 붙여 읽는다.
 */
export default function Failure() {
  const labelId = useId();
  const [failed, setFailed] = useState(true);
  const done = failed ? 527 : TOTAL;

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 400 }}>
      <span id={labelId}>12월 급여 이체 파일 생성</span>
      <Progress
        aria-labelledby={labelId}
        percent={(done / TOTAL) * 100}
        status={failed ? 'exception' : undefined}
        format={() => `${done.toLocaleString()} / ${TOTAL.toLocaleString()}명${failed ? '에서 멈춤' : ''}`}
      />
      {failed && (
        <p style={{ margin: 0, color: 'var(--kb-color-text-secondary)' }}>
          528번째 직원(사번 20231187)의 계좌번호가 비어 있어 멈췄습니다. 인사 정보를 고친 뒤 다시 시도하세요.
        </p>
      )}
      <div>
        <Button size="small" onClick={() => setFailed((v) => !v)}>
          {failed ? '다시 시도' : '실패 상태 보기'}
        </Button>
      </div>
    </div>
  );
}
