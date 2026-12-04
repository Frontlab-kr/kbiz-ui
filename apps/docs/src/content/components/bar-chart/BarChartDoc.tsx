import { BarChart } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Horizontal from './examples/Horizontal';
import horizontalSrc from './examples/Horizontal.tsx?raw';
import Stacked from './examples/Stacked';
import stackedSrc from './examples/Stacked.tsx?raw';

export default function BarChartDoc() {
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
import { BarChart } from '@kbiz-ui/charts';`}
        />
        <p>
          행 배열(<code>data</code>)과 x축 항목 필드(<code>xKey</code>), 값 계열(<code>series</code>)을 줍니다. 외부 차트 라이브러리 없이 SVG로 그려
          망분리 환경에서도 그대로 동작합니다. 축 눈금은 1,250만·3.4억처럼 한국식으로 줄여 쓰고, 툴팁과 표에는 <code>unit</code>을 붙인 전체 값을
          보여 줍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="여러 계열">
          <p>계열이 둘 이상이면 나란히 그리고 범례가 생깁니다. 범례 항목을 누르면 그 계열을 숨기거나 다시 보입니다.</p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="stacked" title="쌓은 막대·값 표시">
          <p>
            <code>stacked</code>는 모든 계열을 쌓아 합계와 구성을 함께 보여 줍니다. 일부만 쌓으려면 계열마다 <code>stack</code>에 같은 이름을 줍니다.{' '}
            <code>showValues</code>는 막대 위에 합계를 씁니다.
          </p>
          <Demo code={stackedSrc} label="쌓은 막대 예제 코드">
            <Stacked />
          </Demo>
        </SubSection>
        <SubSection id="horizontal" title="가로 막대">
          <p>부서·상품명처럼 항목 이름이 길거나 순위를 보일 때 씁니다. 긴 이름은 말줄임표로 줄이고 표로 보기에는 전체 이름이 나옵니다.</p>
          <Demo code={horizontalSrc} label="가로 막대 예제 코드">
            <Horizontal />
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
          <li>범례 버튼은 <code>aria-pressed</code>로 보임 상태를 알립니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={BarChart} element={null} />
      </Section>
    </>
  );
}
