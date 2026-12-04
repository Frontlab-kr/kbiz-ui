import { ComboChart } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Target from './examples/Target';
import targetSrc from './examples/Target.tsx?raw';

export default function ComboChartDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock
          label="가져오기 코드"
          code={`pnpm add @kbiz-ui/charts

import '@kbiz-ui/charts/styles.css';
import { ComboChart } from '@kbiz-ui/charts';`}
        />
        <p>
          막대와 선을 한 차트에 섞습니다. 계열마다 <code>type</code>(<code>'bar'</code>·<code>'line'</code>·<code>'area'</code>, 기본은 막대)을 고르고,
          단위가 다른 값은 <code>axis: 'right'</code>로 오른쪽 축에 둡니다. 오른쪽 축 눈금은 <code>rightAxisFormat</code>, 툴팁·표의 값은 계열의{' '}
          <code>format</code>으로 형식을 정합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="right-axis" title="오른쪽 축">
          <p>
            월 매출(원, 막대)과 전년 대비 증감률(%, 선)처럼 단위가 다른 두 값을 함께 봅니다. 두 축은 눈금 수를 맞춰 가로 눈금선을 함께 씁니다.
            맨 위 예제가 이 구성입니다.
          </p>
        </SubSection>
        <SubSection id="target" title="목표와 실적">
          <p>같은 단위의 목표(선)와 실적(막대)을 겹쳐 목표 달성 여부를 한눈에 봅니다. 이때는 한 축만 씁니다.</p>
          <Demo code={targetSrc} label="목표와 실적 예제 코드">
            <Target />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '차트로 포커스를 옮깁니다. 화면 낭독기는 차트 이름과 요약(항목 수, 계열별 최저·최고)을 읽습니다.'],
            ['← → / ↑ ↓', '항목을 옮기며 툴팁을 보여 주고 값을 읽어 줍니다.'],
            ['Home / End', '처음·마지막 항목'],
            ['Enter', '항목을 고릅니다(onItemClick).'],
            ['Esc', '툴팁을 닫습니다.'],
          ]}
        />
        <ul>
          <li>색만으로 계열을 구분하지 않도록 범례·툴팁·표에 이름을 함께 보여 줍니다. 계열 색은 흰 바탕 위 3:1 이상 대비(WCAG 1.4.11)입니다.</li>
          <li>
            "표로 보기"를 펼치면 같은 값을 표(<code>th scope</code> 포함)로 읽을 수 있습니다. 끄려면 <code>showTable={'{false}'}</code>를 주되, 그때는
            같은 값을 화면 다른 곳에 글이나 표로 제공하세요.
          </li>
          <li>범례 버튼은 <code>aria-pressed</code>로 보임 상태를 알립니다. 마지막 하나 남은 계열은 끌 수 없습니다.</li>
          <li>두 축을 쓸 때는 계열 이름에 단위가 드러나게 하거나(예: 전년 대비 %) 차트 설명(<code>description</code>)에 적어, 어느 축을 읽어야 하는지 알 수 있게 하세요.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={ComboChart} element={null} />
      </Section>
    </>
  );
}
