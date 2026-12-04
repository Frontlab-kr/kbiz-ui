import { Tooltip } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Help from './examples/Help';
import helpSrc from './examples/Help.tsx?raw';
import Placement from './examples/Placement';
import placementSrc from './examples/Placement.tsx?raw';

export default function TooltipDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Tooltip } from '@kbiz-ui/react';`} />
        <p>
          말풍선을 띄울 요소 하나를 감싸고 <code>title</code>에 내용을 줍니다. 감싸는 요소는 포커스를 받을 수 있어야 합니다(버튼·링크). 그래야 키보드
          사용자도 말풍선을 볼 수 있습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>마우스를 올리거나 Tab으로 포커스해 보세요.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="placement" title="위치">
          <p>
            <code>placement</code>로 위치를 정합니다. 화면 끝이라 공간이 없으면 반대쪽으로 바뀝니다.
          </p>
          <Demo code={placementSrc} label="위치 예제 코드">
            <Placement />
          </Demo>
        </SubSection>
        <SubSection id="help" title="입력 항목 설명">
          <p>라벨 옆 도움말 버튼에 씁니다. 버튼에는 무엇을 설명하는지 이름을 줍니다.</p>
          <Demo code={helpSrc} label="입력 항목 설명 예제 코드">
            <Help />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          말풍선 내용은 <code>role="tooltip"</code>이며 트리거의 설명(<code>aria-describedby</code>)으로 연결됩니다. 트리거의 이름을 대신하지 않으므로 아이콘만
          있는 버튼에는 <code>aria-label</code>을 따로 줍니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '트리거에 포커스하면 말풍선이 뜹니다.'],
            ['Esc', '말풍선을 닫습니다.'],
          ]}
        />
        <ul>
          <li>터치 기기에서는 말풍선이 보이지 않으므로 꼭 필요한 정보는 화면에 직접 씁니다.</li>
          <li>마우스를 말풍선 위로 옮겨도 닫히지 않아 확대 사용자도 읽을 수 있습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Tooltip} element={null} />
      </Section>
    </>
  );
}
