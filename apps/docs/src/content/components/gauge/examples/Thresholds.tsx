import { Gauge } from '@kbiz-ui/charts';

const thresholds = [
  { value: 0, color: 'var(--kb-color-danger)' },
  { value: 70, color: 'var(--kb-color-warning)' },
  { value: 100, color: 'var(--kb-color-success)' },
];

const teams = [
  { name: '영업1팀', rate: 58 },
  { name: '영업2팀', rate: 84 },
  { name: '영업3팀', rate: 106 },
];

export default function Thresholds() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {teams.map((t) => (
        <Gauge key={t.name} aria-label={`${t.name} 매출 목표 달성률`} value={t.rate} label={t.name} size={150} thresholds={thresholds} />
      ))}
    </div>
  );
}
