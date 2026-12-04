import { color, fontSize, radius, shadow, space, status, varName } from '@kbiz-ui/tokens';
import { CodeBlock } from '../../doc/CodeBlock';
import { Section } from '../../doc/DocPage';

const colorGroups: Array<[string, string[]]> = [
  ['주 색', ['primary', 'primaryHover', 'primaryActive', 'primarySubtle', 'onPrimary']],
  ['위험', ['danger', 'dangerHover', 'dangerActive', 'dangerSubtle', 'onDanger']],
  ['글자', ['text', 'textSecondary', 'textPlaceholder', 'textDisabled', 'textLink']],
  ['배경', ['bg', 'bgSubtle', 'bgMuted', 'bgHover', 'bgDisabled']],
  ['테두리', ['border', 'borderStrong', 'borderSubtle', 'focus']],
];

function Swatch({ name, group, value }: { name: string; group: string; value: string }) {
  const v = varName(group, name);
  return (
    <li className="token-swatch">
      <span className="token-chip" style={{ background: `var(${v})` }} aria-hidden="true" />
      <code>{v}</code>
      <span className="token-value">{value}</span>
    </li>
  );
}

export default function Tokens() {
  return (
    <>
      <Section id="overview" title="개요">
        <p>
          모든 토큰은 <code>--kb-</code>로 시작하는 CSS 변수입니다. 컴포넌트는 <strong>의미 색</strong>(예: <code>--kb-color-primary</code>)만
          참조하므로, 변수를 덮어쓰면 화면 전체 색이 바뀝니다.
        </p>
        <CodeBlock
          language="ts"
          label="JS에서 토큰 쓰기 코드"
          code={`import { vars } from '@kbiz-ui/tokens';

<div style={{ padding: vars.space.md, color: vars.color.textSecondary }} />
// → padding: var(--kb-space-md); color: var(--kb-color-text-secondary)`}
        />
      </Section>
      <Section id="color" title="색">
        {colorGroups.map(([title, keys]) => (
          <div key={title} className="token-group">
            <h3 className="token-group-title">{title}</h3>
            <ul className="token-swatches">
              {keys.map((k) => (
                <Swatch key={k} group="color" name={k} value={color[k as keyof typeof color]} />
              ))}
            </ul>
          </div>
        ))}
      </Section>
      <Section id="status" title="행 상태 색">
        <p>그리드에서 신규(I)·수정(U)·삭제(D) 행과 오류·경고를 표시합니다. 글자와 배경의 명도 대비는 모두 4.5:1 이상입니다.</p>
        <ul className="status-samples">
          {(
            [
              ['new', '신규 (I)'],
              ['update', '수정 (U)'],
              ['delete', '삭제 (D)'],
              ['error', '오류'],
              ['warning', '경고'],
            ] as const
          ).map(([k, label]) => (
            <li
              key={k}
              style={{ color: `var(${varName('status', `${k}Text`)})`, background: `var(${varName('status', `${k}Bg`)})` }}
            >
              <strong>{label}</strong>
              <code>{varName('status', `${k}Text`)}</code>
              <span>
                {status[`${k}Text` as keyof typeof status]} / {status[`${k}Bg` as keyof typeof status]}
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="space" title="간격">
        <ul className="space-samples">
          {Object.entries(space).map(([k, v]) => (
            <li key={k}>
              <code>{varName('space', k)}</code>
              <span className="space-bar" style={{ width: v }} aria-hidden="true" />
              <span className="token-value">{v}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="typography" title="글자 크기">
        <p>업무 화면 본문은 13px(<code>--kb-font-size-md</code>), 촘촘하게 밀도에서 입력 글자는 12px입니다.</p>
        <ul className="type-samples">
          {Object.entries(fontSize).map(([k, v]) => (
            <li key={k}>
              <code>{varName('fontSize', k)}</code>
              <span style={{ fontSize: v }}>거래처 관리 1,234,500원</span>
              <span className="token-value">{v}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="radius-shadow" title="모서리·그림자">
        <ul className="box-samples">
          {Object.entries(radius)
            .filter(([k]) => k !== 'full')
            .map(([k, v]) => (
              <li key={k}>
                <span className="box" style={{ borderRadius: v }} aria-hidden="true" />
                <code>{varName('radius', k)}</code>
                <span className="token-value">{v}</span>
              </li>
            ))}
          {Object.keys(shadow).map((k) => (
            <li key={k}>
              <span className="box" style={{ boxShadow: `var(${varName('shadow', k)})` }} aria-hidden="true" />
              <code>{varName('shadow', k)}</code>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
