import { Collapse } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Accordion from './examples/Accordion';
import accordionSrc from './examples/Accordion.tsx?raw';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Variants from './examples/Variants';
import variantsSrc from './examples/Variants.tsx?raw';

const wide = { width: '100%', maxWidth: 560 };

export default function CollapseDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <div style={wide}>
          <Basic />
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Collapse } from '@kbiz-ui/react';`} />
        <p>
          Ant Design처럼 <code>items</code>로 패널을 정의합니다. 각 항목은 <code>key</code>, <code>label</code>, <code>children</code>,{' '}
          <code>extra</code>, <code>disabled</code>를 가집니다. <code>onChange</code>는 펼쳐진 패널의 <code>key</code> 배열을 받습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본·제목 줄 버튼">
          <p>
            상세 화면의 부가 정보(이력·첨부)를 접어 둘 때 씁니다. <code>extra</code>는 제목 줄 오른쪽에 놓이고, 눌러도 패널이 접히거나 펼쳐지지 않습니다.
          </p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="accordion" title="아코디언">
          <p>
            <code>accordion</code>이면 한 번에 하나만 펼칩니다. 펼친 패널을 다시 누르면 모두 접힙니다.
          </p>
          <Demo code={accordionSrc} label="아코디언 예제 코드">
            <div style={wide}>
              <Accordion />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="variants" title="테두리 없음·작은 크기">
          <p>
            <code>ghost</code>는 배경과 테두리를 없애 조회조건의 상세 항목처럼 화면에 녹아들게 합니다. <code>size="small"</code>은 촘촘한 화면에 씁니다.
          </p>
          <Demo code={variantsSrc} label="모양 예제 코드">
            <div style={wide}>
              <Variants />
            </div>
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA 아코디언 패턴을 따릅니다. 제목은 제목 요소(기본 <code>h3</code>) 안의 버튼이고 <code>aria-expanded</code>로 상태를 알립니다. 문서
          구조에 맞게 <code>headingLevel</code>로 제목 수준을 바꿉니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '제목 버튼과 extra 사이를 이동합니다.'],
            ['Enter / Space', '패널을 펼치거나 접습니다.'],
            ['↑ / ↓', '이전·다음 제목으로 이동합니다(비활성 제목은 건너뜀).'],
            ['Home / End', '첫·마지막 제목으로 이동합니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Collapse} element={null} />
      </Section>
    </>
  );
}
