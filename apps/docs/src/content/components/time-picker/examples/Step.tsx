import { FormField, TimePicker } from '@kbiz-ui/react';

export default function Step() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <FormField label="회의 시작" layout="horizontal" help="10분 단위">
        <TimePicker defaultValue="14:00" minuteStep={10} />
      </FormField>
      <FormField label="업무 시각" layout="horizontal" help="09:00 ~ 18:00만">
        <TimePicker defaultValue="09:00" minuteStep={30} disabledTime={(t) => t.hour < 9 || t.hour > 18 || (t.hour === 18 && t.minute > 0)} />
      </FormField>
    </div>
  );
}
