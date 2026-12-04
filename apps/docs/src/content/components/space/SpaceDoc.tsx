import { Button, Space } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';
import Split from './examples/Split';
import splitSrc from './examples/Split.tsx?raw';
import Toolbar from './examples/Toolbar';
import toolbarSrc from './examples/Toolbar.tsx?raw';

const heroSrc = `<Space>
  <Button type="primary">저장</Button>
  <Button>취소</Button>
</Space>`;

export default function SpaceDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <Space>
          <Button type="primary">저장</Button>
          <Button>취소</Button>
        </Space>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Space } from '@kbiz-ui/react';`} />
        <p>
          버튼·입력을 같은 간격으로 늘어놓습니다. 그리드 위 툴바, 폼 아래 버튼 줄처럼 간격을 매번 CSS로 주던 곳에 씁니다. <code>null</code>·
          <code>false</code> 항목은 건너뛰므로 권한에 따라 버튼을 빼도 간격이 어긋나지 않습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="toolbar" title="목록 툴바">
          <p>
            <code>block</code>과 <code>justify="between"</code>으로 제목은 왼쪽, 버튼은 오른쪽에 둡니다. 좁아지면 <code>wrap</code>으로 다음 줄로 넘깁니다.
          </p>
          <Demo code={toolbarSrc} label="목록 툴바 예제 코드" align="start">
            <Toolbar />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="간격·방향">
          <p>
            <code>size</code>는 <code>small</code>(4px)·<code>middle</code>(6px)·<code>large</code>(12px) 또는 px 숫자입니다. <code>direction="vertical"</code>은 세로로 쌓습니다.
          </p>
          <Demo code={sizesSrc} label="간격 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
        <SubSection id="split" title="구분 기호">
          <p>
            <code>split</code>은 항목 사이에만 들어가고, 장식이라 화면 낭독기는 읽지 않습니다.
          </p>
          <Demo code={splitSrc} label="구분 기호 예제 코드">
            <Split />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>역할이 없는 <code>div</code>로 그립니다. 관련 버튼 묶음에 이름을 붙이려면 <code>role="group"</code>과 <code>aria-label</code>을 줍니다.</li>
          <li>화면에 보이는 순서와 Tab 순서가 같도록 <code>flex-direction</code>을 뒤집지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Space} element="div" />
      </Section>
    </>
  );
}
