import { LineChart } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Daily from './examples/Daily';
import dailySrc from './examples/Daily.tsx?raw';
import Gaps from './examples/Gaps';
import gapsSrc from './examples/Gaps.tsx?raw';

export default function LineChartDoc() {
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
import { LineChart } from '@kbiz-ui/charts';`}
        />
        <p>
          일별 접속자·월별 추이처럼 시간에 따른 변화를 볼 때 씁니다. 행 배열(<code>data</code>)과 x축 항목 필드(<code>xKey</code>), 값 계열(
          <code>series</code>)을 주는 방식은 <code>BarChart</code>와 같습니다. 항목이 많아 x축 글자가 겹치면 몇 개씩 건너뛰어 쓰고, 툴팁과 표에는
          모든 항목이 나옵니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="multi" title="여러 계열">
          <p>올해·작년처럼 같은 단위의 값을 겹쳐 비교합니다. 범례 항목을 누르면 그 계열을 숨기거나 다시 보입니다.</p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="smooth" title="부드러운 곡선·0 제외">
          <p>
            <code>curve="smooth"</code>는 점 사이를 곡선으로 잇습니다. 값이 없는 곳으로 튀어 오르지 않는 보간을 써서 최고·최저를 넘지 않습니다.
            변화폭이 작은 값은 <code>includeZero={'{false}'}</code>로 축을 값 범위에 맞추면 흐름이 잘 보입니다. 이때 축이 0에서 시작하지 않는다는
            점이 드러나도록 눈금 글자를 지우지 마세요. 항목이 24개를 넘으면 점은 고른 항목에만 찍습니다(<code>showDots</code>로 바꿀 수 있습니다).
          </p>
          <Demo code={dailySrc} label="일별 접속자 예제 코드">
            <Daily />
          </Demo>
        </SubSection>
        <SubSection id="gaps" title="빈 값">
          <p>
            값이 <code>null</code>·<code>undefined</code>인 항목에서는 선을 끊습니다. 0으로 잇지 않으므로 "집계 없음"과 "0"이 구분됩니다. 툴팁·표·화면 낭독기에는{' '}
            <code>-</code>로 나옵니다.
          </p>
          <Demo code={gapsSrc} label="빈 값 예제 코드">
            <Gaps />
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
        <PropsTable component={LineChart} element={null} />
      </Section>
    </>
  );
}
