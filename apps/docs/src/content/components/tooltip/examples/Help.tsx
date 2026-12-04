import { FormField, NumberInput, Tooltip } from '@kbiz-ui/react';

export default function Help() {
  return (
    <div style={{ maxWidth: 320 }}>
      <FormField
        label={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            여신 한도
            <Tooltip title="거래처에 외상으로 줄 수 있는 최대 금액입니다. 0이면 한도가 없습니다.">
              <button
                type="button"
                aria-label="여신 한도 설명"
                style={{ width: 18, height: 18, padding: 0, border: '1px solid currentColor', borderRadius: '50%', background: 'none', color: 'inherit', font: 'inherit', fontSize: 11, lineHeight: 1, cursor: 'help' }}
              >
                ?
              </button>
            </Tooltip>
          </span>
        }
      >
        <NumberInput min={0} suffix="원" />
      </FormField>
    </div>
  );
}
