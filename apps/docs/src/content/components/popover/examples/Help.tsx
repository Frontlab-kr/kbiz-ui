import { Help } from '@kbiz-ui/icons';
import { IconButton, Popover } from '@kbiz-ui/react';

const box = { display: 'grid', gap: 4, padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-muted)' };

/**
 * 항목 이름 옆 도움말. 제목 없이 짧은 안내만 담을 때는 aria-label로 말풍선 이름을 준다.
 * Tooltip과 달리 눌러야 열리므로 키보드·터치 사용자도 끝까지 읽을 수 있다.
 * 도움말 버튼은 <label> 안에 넣지 않는다(입력 이름에 버튼 이름이 섞인다).
 */
export default function HelpExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, width: '100%', maxWidth: 420 }}>
      <div style={box}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--kb-color-text-secondary)' }}>
          여신 한도
          <Popover
            aria-label="여신 한도 도움말"
            placement="top"
            width={260}
            content={
              <p style={{ margin: 0 }}>
                미수금과 출고 대기 금액의 합이 한도를 넘으면 수주를 등록할 수 없습니다. 한도 변경은 재무팀 승인이 필요합니다.
              </p>
            }
          >
            <IconButton size="small" type="text" icon={<Help size={16} />} label="여신 한도 도움말" />
          </Popover>
        </div>
        <strong style={{ fontSize: 'var(--kb-font-size-lg)', fontVariantNumeric: 'tabular-nums' }}>15,000,000원</strong>
      </div>
      <div style={box}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--kb-color-text-secondary)' }}>
          가용 한도
          <Popover
            aria-label="가용 한도 도움말"
            placement="top"
            width={260}
            content={<p style={{ margin: 0 }}>여신 한도 − 미수금 − 출고 대기 금액입니다. 매일 오전 6시에 다시 계산합니다.</p>}
          >
            <IconButton size="small" type="text" icon={<Help size={16} />} label="가용 한도 도움말" />
          </Popover>
        </div>
        <strong style={{ fontSize: 'var(--kb-font-size-lg)', fontVariantNumeric: 'tabular-nums' }}>8,450,000원</strong>
      </div>
    </div>
  );
}
