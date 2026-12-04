import { Button, Progress } from '@kbiz-ui/react';
import { useEffect, useId, useState } from 'react';

const TOTAL = 1200;

/** 일괄 처리 진행률. format으로 건수를 보여 주고, 문자열이면 화면 낭독기도 그 글자를 읽는다. */
export default function Upload() {
  const labelId = useId();
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setDone((d) => {
        const next = Math.min(TOTAL, d + 150);
        if (next >= TOTAL) setRunning(false);
        return next;
      });
    }, 300);
    return () => clearInterval(t);
  }, [running]);

  const percent = (done / TOTAL) * 100;
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <span id={labelId}>거래처 엑셀 업로드</span>
      <Progress aria-labelledby={labelId} percent={percent} format={() => `${done.toLocaleString()} / ${TOTAL.toLocaleString()}건`} />
      <div>
        <Button
          size="small"
          disabled={running}
          onClick={() => {
            setDone(0);
            setRunning(true);
          }}
        >
          업로드 시작
        </Button>
      </div>
    </div>
  );
}
