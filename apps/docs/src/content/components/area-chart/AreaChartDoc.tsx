import { AreaChart } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Stacked from './examples/Stacked';
import stackedSrc from './examples/Stacked.tsx?raw';

export default function AreaChartDoc() {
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
import { AreaChart } from '@kbiz-ui/charts';`}
        />
        <p>
          누적 가입자처럼 추이와 함께 양을 강조할 때 씁니다. 영역은 0부터 채우므로 값 축은 늘 0을 포함합니다. 변화폭만 보려면{' '}
          <code>LineChart</code>를 쓰세요. 데이터 형식과 props는 <code>LineChart</code>와 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="single" title="한 계열">
          <p>계열이 하나면 범례 없이 그립니다. 맨 위 예제가 이 구성입니다.</p>
        </SubSection>
        <SubSection id="stacked" title="쌓은 영역">
          <p>
            <code>stacked</code>는 계열을 차례로 쌓아 맨 위 선이 합계가 됩니다. 채널별 매출처럼 구성과 전체 추이를 함께 볼 때 씁니다. 툴팁과 표에는
            쌓기 전의 계열별 값이 나옵니다. 계열이 많으면 아래쪽 계열의 변화가 잘 보이지 않으니 4개 이하를 권합니다.
          </p>
          <Demo code={stackedSrc} label="쌓은 영역 예제 코드">
            <Stacked />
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
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={AreaChart} element={null} />
      </Section>
    </>
  );
}
