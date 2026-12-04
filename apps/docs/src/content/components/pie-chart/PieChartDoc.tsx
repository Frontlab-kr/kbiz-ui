import { Link } from 'react-router';
import { PieChart } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Compact from './examples/Compact';
import compactSrc from './examples/Compact.tsx?raw';
import Pie from './examples/Pie';
import pieSrc from './examples/Pie.tsx?raw';

export default function PieChartDoc() {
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
import { PieChart } from '@kbiz-ui/charts';`}
        />
        <p>
          행 배열(<code>data</code>)과 이름 필드(<code>nameKey</code>), 값 필드(<code>valueKey</code>)를 줍니다. 주문 상태·결제수단처럼{' '}
          <strong>전체에서 각 항목이 차지하는 비율</strong>을 볼 때 씁니다. 값이 0 이하인 행은 그리지 않습니다.
        </p>
        <p>
          항목이 6개를 넘거나 비율이 비슷하면 조각끼리 비교가 어렵습니다. 그때는 작은 항목을 "기타"로 묶거나 <Link to="/docs/bar-chart">BarChart</Link>(가로
          막대)를 쓰세요.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="donut" title="도넛·가운데 합계">
          <p>
            <code>innerRadius</code>(바깥 반지름 대비 0~0.9)를 주면 도넛이 되고 가운데에 보이는 조각의 합계를 씁니다. 글자는{' '}
            <code>centerLabel</code>·<code>centerValue</code>로 바꿉니다. 범례 항목을 누르면 조각을 숨기고 남은 조각끼리 비율과 합계를 다시
            계산합니다.
          </p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="pie" title="원 차트·값 순 정렬">
          <p>
            <code>sort</code>는 값이 큰 순서로 12시 방향부터 그립니다. 조각 바깥에 비율을 쓰고, 3% 미만 조각은 겹치지 않게 라벨을 생략합니다(범례·툴팁·표에는
            나옵니다).
          </p>
          <Demo code={pieSrc} label="원 차트 예제 코드">
            <Pie />
          </Demo>
        </SubSection>
        <SubSection id="compact" title="좁은 자리·항목 누르기">
          <p>
            대시보드 카드처럼 폭이 좁으면 <code>legendPosition="bottom"</code>과 작은 <code>height</code>를 씁니다. <code>onItemClick</code>을 주면
            조각을 누르거나 키보드로 고르고 Enter를 눌러 상세 목록으로 이동할 수 있습니다.
          </p>
          <Demo code={compactSrc} label="좁은 자리 예제 코드">
            <Compact />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '차트로 포커스를 옮깁니다. 화면 낭독기는 차트 이름과 요약(항목 수, 전체, 가장 큰 항목과 비율)을 읽습니다.'],
            ['← → / ↑ ↓', '조각을 옮기며 툴팁을 보여 주고 이름·값·비율을 읽어 줍니다.'],
            ['Home / End', '처음·마지막 조각'],
            ['Enter', '조각을 고릅니다(onItemClick).'],
            ['Esc', '툴팁을 닫습니다.'],
          ]}
        />
        <ul>
          <li>색만으로 조각을 구분하지 않도록 범례·툴팁·표에 이름과 비율을 함께 보여 줍니다. 조각 사이에는 흰 테두리를 둬 이웃 색이 붙어 보이지 않게 합니다.</li>
          <li>
            "표로 보기"를 펼치면 항목별 값과 비율을 표로 읽을 수 있습니다. 끄려면 <code>showTable={'{false}'}</code>를 주되, 그때는 같은 값을 화면
            다른 곳에 글이나 표로 제공하세요.
          </li>
          <li>범례 버튼은 <code>aria-pressed</code>로 보임 상태를 알립니다. 마지막 남은 조각은 숨길 수 없습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={PieChart} element={null} />
      </Section>
    </>
  );
}
