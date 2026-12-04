import { Button, Progress } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';

const stages = ['파일 읽기', '데이터 검증', '저장'];

/**
 * 엑셀 업로드를 단계별로 보여 준다. 지금 단계만 차오르고, 끝난 단계는 100%(완료), 남은 단계는 0%다.
 * 진행 막대마다 단계 이름을 aria-label로 준다.
 */
export default function Stages() {
  const [stage, setStage] = useState(-1); // -1: 시작 전
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (stage < 0 || stage >= stages.length) return;
    const t = setInterval(() => {
      setPercent((p) => {
        if (p + 25 < 100) return p + 25;
        setStage((s) => s + 1);
        return 0;
      });
    }, 250);
    return () => clearInterval(t);
  }, [stage]);

  const running = stage >= 0 && stage < stages.length;
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 400 }}>
      <ol style={{ display: 'grid', gap: 10, margin: 0, padding: 0, listStyle: 'none' }}>
        {stages.map((name, i) => {
          const value = i < stage ? 100 : i === stage ? percent : 0;
          return (
            <li key={name} style={{ display: 'grid', gridTemplateColumns: '88px 1fr', alignItems: 'center', gap: 12 }}>
              <span style={{ color: i <= stage ? 'var(--kb-color-text)' : 'var(--kb-color-text-secondary)' }}>
                {i + 1}. {name}
              </span>
              <Progress aria-label={name} percent={value} size="small" />
            </li>
          );
        })}
      </ol>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button
          size="small"
          type="primary"
          disabled={running}
          onClick={() => {
            setPercent(0);
            setStage(0);
          }}
        >
          {stage >= stages.length ? '다시 올리기' : '업로드 시작'}
        </Button>
        <span role="status">{stage >= stages.length ? '거래처 1,200건을 저장했습니다.' : running ? `${stages[stage]} 중` : ''}</span>
      </div>
    </div>
  );
}
