import { Slider } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Disabled from './examples/Disabled';
import disabledSrc from './examples/Disabled.tsx?raw';
import Marks from './examples/Marks';
import marksSrc from './examples/Marks.tsx?raw';
import Range from './examples/Range';
import rangeSrc from './examples/Range.tsx?raw';

export default function SliderDoc() {
  return (
    <>
      <Demo code={rangeSrc} label="대표 예제 코드">
        <Range />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Slider } from '@kbiz-ui/react';`} />
        <p>
          <code>min</code>·<code>max</code>·<code>step</code> 안에서 값을 끌어 고릅니다. <code>range</code>를 주면 손잡이가 두 개가 되고 값은{' '}
          <code>[시작, 끝]</code>입니다. 정확한 숫자를 쳐야 하는 업무 화면에서는 <code>NumberInput</code>을 옆에 함께 두는 것이 좋습니다.
        </p>
        <p>
          손잡이에는 이름이 꼭 있어야 하므로 <code>aria-label</code>이나 보이는 라벨을 가리키는 <code>aria-labelledby</code>를 줍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>value</code>·<code>onChange</code>로 제어합니다. 손잡이에 마우스를 올리거나 포커스하면 값 말풍선이 보입니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="range" title="범위 (가격 범위 + NumberInput)">
          <p>
            상품 조회 조건의 판매가 범위처럼 두 값을 함께 고릅니다. 슬라이더와 숫자 입력이 같은 상태를 써서 어느 쪽으로 바꿔도 맞춰집니다. 손잡이는
            "판매가 범위 (만원) 최소"·"… 최대"로 읽힙니다.
          </p>
          <Demo code={rangeSrc} label="범위 예제 코드">
            <Range />
          </Demo>
        </SubSection>
        <SubSection id="marks" title="눈금">
          <p>
            <code>marks</code>로 트랙 아래에 눈금 라벨을 붙입니다. <code>step</code>을 눈금 간격과 같게 하면 눈금 위치에만 멈춥니다.
          </p>
          <Demo code={marksSrc} label="눈금 예제 코드">
            <Marks />
          </Demo>
        </SubSection>
        <SubSection id="disabled" title="비활성">
          <p>권한이 없거나 잠긴 설정은 <code>disabled</code>로 보여 주기만 합니다.</p>
          <Demo code={disabledSrc} label="비활성 예제 코드">
            <Disabled />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            WAI-ARIA 슬라이더 패턴을 따르는 Radix Slider를 씁니다. 손잡이는 <code>role="slider"</code>이고 <code>aria-valuemin</code>·
            <code>aria-valuemax</code>·<code>aria-valuenow</code>를 가집니다.
          </li>
          <li>
            <code>tooltip.formatter</code>가 문자열을 돌려주면 그 값이 <code>aria-valuetext</code>가 되어 "120만원"처럼 단위와 함께 읽힙니다.
          </li>
          <li>
            <code>range</code>면 손잡이 이름 뒤에 "최소"·"최대"가 붙습니다(<code>aria-label="가격"</code> → "가격 최소"·"가격 최대").
          </li>
          <li>눈금 라벨과 말풍선은 장식(aria-hidden)이고 값은 손잡이가 알려 줍니다.</li>
          <li>FormField 안에 두면 도움말·오류 메시지가 손잡이 설명으로 연결되고 비활성이 함께 적용됩니다.</li>
        </ul>
        <KeyTable
          rows={[
            ['← / ↓', 'step만큼 줄입니다.'],
            ['→ / ↑', 'step만큼 늘립니다.'],
            ['PageDown / PageUp', '10 step씩 줄이거나 늘립니다.'],
            ['Home / End', '최솟값·최댓값으로 갑니다.'],
            ['Tab', '다음 손잡이(범위의 최대 손잡이)로 이동합니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Slider} element={null} />
      </Section>
    </>
  );
}
