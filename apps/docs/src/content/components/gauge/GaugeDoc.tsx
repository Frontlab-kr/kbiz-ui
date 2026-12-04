import { Link } from 'react-router';
import { Gauge } from '@kbiz-ui/charts';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Target from './examples/Target';
import targetSrc from './examples/Target.tsx?raw';
import Thresholds from './examples/Thresholds';
import thresholdsSrc from './examples/Thresholds.tsx?raw';

export default function GaugeDoc() {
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
import { Gauge } from '@kbiz-ui/charts';`}
        />
        <p>
          <code>value</code>와 범위(<code>min</code>·<code>max</code>, 기본 0~100)를 줍니다. 월 매출 목표 달성률·예산 집행률처럼{' '}
          <strong>값 하나가 범위 안 어디쯤인지</strong> 보여 줄 때 씁니다. 가운데 글자는 기본으로 비율("72%")이고 <code>format</code>으로 바꿉니다.
        </p>
        <p>범위를 넘는 값(예: 112%)은 호를 가득 채우고 가운데 글자에는 실제 값을 씁니다. 진행 상태(업로드·처리 중)에는 <Link to="/docs/progress">Progress</Link>를 쓰세요.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="thresholds" title="구간 색">
          <p>
            <code>thresholds</code>는 값이 <code>value</code> 이상인 구간 가운데 가장 큰 것의 색을 씁니다. 아래는 70% 미만 위험, 100% 미만 주의, 100%
            이상 달성입니다. 색만으로 상태를 전하지 않도록 가운데 글자에 값이 함께 나옵니다.
          </p>
          <Demo code={thresholdsSrc} label="구간 색 예제 코드">
            <Thresholds />
          </Demo>
        </SubSection>
        <SubSection id="target" title="금액·목표 눈금">
          <p>
            <code>max</code>를 한도(5,000만 원)로 두고 <code>target</code>을 주면 호 위에 목표 눈금선을 긋고 화면 낭독기도 목표를 함께 읽습니다.
          </p>
          <Demo code={targetSrc} label="목표 눈금 예제 코드">
            <Target />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            <code>role="meter"</code>에 <code>aria-valuenow</code>·<code>aria-valuemin</code>·<code>aria-valuemax</code>를 주고,{' '}
            <code>aria-valuetext</code>로 가운데 글자(목표가 있으면 "72%, 목표 90%")를 읽게 합니다. 이름은 <code>aria-label</code>로 줍니다.
          </li>
          <li>값 호 색은 흰 바탕 위 3:1 이상인 토큰 색을 쓰세요. 기본은 <code>--kb-color-primary</code>입니다.</li>
          <li>조작하는 요소가 아니므로 포커스를 받지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Gauge} element={null} />
      </Section>
    </>
  );
}
