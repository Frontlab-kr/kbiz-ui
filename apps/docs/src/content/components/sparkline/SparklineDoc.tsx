import { Link } from 'react-router';
import { Sparkline } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Bar from './examples/Bar';
import barSrc from './examples/Bar.tsx?raw';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import InTable from './examples/InTable';
import inTableSrc from './examples/InTable.tsx?raw';

export default function SparklineDoc() {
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
import { Sparkline } from '@kbiz-ui/charts';`}
        />
        <p>
          숫자 배열(<code>data</code>)을 시간 순서대로 줍니다. 요약 카드·표 셀 안에서 <strong>최근 추세만 작게</strong> 보여 주는 그림이라 축·툴팁·범례가
          없습니다. 정확한 값은 곁에 글자로 함께 보여 주세요. 값을 하나하나 읽어야 하면 <Link to="/docs/line-chart">LineChart</Link>를 씁니다.
        </p>
        <p>
          너비를 주지 않으면 놓인 자리의 너비를 채웁니다. 선 아래 옅은 채움(<code>area</code>)과 마지막 점(<code>showLast</code>)이 기본으로 켜져
          있습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="card" title="요약 카드">
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="bar" title="막대">
          <p>
            <code>type="bar"</code>는 일별 건수처럼 낱낱의 값을 비교할 때 씁니다. 마지막 막대만 진하게 그립니다.
          </p>
          <Demo code={barSrc} label="막대 예제 코드">
            <Bar />
          </Demo>
        </SubSection>
        <SubSection id="table" title="표 안에 넣기">
          <p>
            표 셀에 넣을 때는 <code>width</code>·<code>height</code>를 정해 행 높이와 열 너비가 흔들리지 않게 합니다.
          </p>
          <Demo code={inTableSrc} label="표 안 예제 코드">
            <InTable />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            <code>role="img"</code> 그림이고, 화면 낭독기는 <code>aria-label</code>에 최저·최고·마지막 값을 붙여 "주문 추세: 최저 962건, 최고 1,284건,
            마지막 1,284건"처럼 읽습니다. 값 형식은 <code>valueFormat</code>으로 맞춥니다.
          </li>
          <li>포커스를 받지 않고 키보드 탐색도 없습니다. 값 하나하나가 중요하면 표나 LineChart를 함께 제공하세요.</li>
          <li>색만으로 의미(증가·감소)를 전하지 않도록 곁의 글자에 "전일 대비 +12.4%"처럼 써 줍니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Sparkline} element={null} />
      </Section>
    </>
  );
}
