import { Divider } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Meta from './examples/Meta';
import metaSrc from './examples/Meta.tsx?raw';
import Summary from './examples/Summary';
import summarySrc from './examples/Summary.tsx?raw';
import Text from './examples/Text';
import textSrc from './examples/Text.tsx?raw';
import Toolbar from './examples/Toolbar';
import toolbarSrc from './examples/Toolbar.tsx?raw';
import Vertical from './examples/Vertical';
import verticalSrc from './examples/Vertical.tsx?raw';

export default function DividerDoc() {
  return (
    <>
      <Demo code={textSrc} label="글자 구분선 예제 코드">
        <Text />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Divider } from '@kbiz-ui/react';`} />
        <p>폼 영역을 나누거나, 링크·버튼 사이에 세로 줄을 넣습니다.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="text" title="글자가 있는 구분선">
          <p>
            <code>children</code>으로 글자를 넣고 <code>orientation="left"</code>로 왼쪽에 붙입니다. 영역 제목이면 제목 요소(<code>h3</code> 등)를 넣습니다.
          </p>
          <Demo code={textSrc} label="글자 구분선 예제 코드">
            <Text />
          </Demo>
        </SubSection>
        <SubSection id="vertical" title="세로 구분선">
          <Demo code={verticalSrc} label="세로 구분선 예제 코드">
            <Vertical />
          </Demo>
        </SubSection>
        <SubSection id="toolbar" title="그리드 도구 영역">
          <p>
            성격이 다른 버튼 묶음(행 편집 · 엑셀 · 저장) 사이에 세로 구분선을 넣어 묶음을 나눕니다. 버튼 묶음은 <code>role="toolbar"</code>와 이름을
            줍니다.
          </p>
          <Demo code={toolbarSrc} label="도구 영역 예제 코드" align="start">
            <Toolbar />
          </Demo>
        </SubSection>
        <SubSection id="meta" title="작성 정보">
          <p>작성자 · 작성일 · 조회수처럼 짧은 정보를 한 줄에 늘어놓을 때 세로 줄로 나눕니다.</p>
          <Demo code={metaSrc} label="작성 정보 예제 코드" align="start">
            <Meta />
          </Demo>
        </SubSection>
        <SubSection id="summary" title="금액 요약 점선">
          <p>
            <code>dashed</code>는 합계처럼 같은 영역 안을 가볍게 나눌 때 씁니다. <code>dl</code> 안에는 구분선을 넣을 수 없으므로 목록을 둘로 나눠 그
            사이에 둡니다.
          </p>
          <Demo code={summarySrc} label="금액 요약 예제 코드" align="start">
            <Summary />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            글자가 없는 구분선은 <code>role="separator"</code>입니다. 세로 구분선은 <code>aria-orientation="vertical"</code>을 함께 둡니다.
          </li>
          <li>
            글자가 있으면 separator 역할을 주지 않습니다. separator의 자식은 화면 낭독기가 읽지 않으므로, 글자가 그대로 읽히도록 줄만 장식으로 그립니다.
          </li>
          <li>
            구분선은 포커스를 받지 않습니다. 툴바 안에 넣어도 Tab 순서에 영향이 없습니다.
          </li>
          <li>
            <code>ul</code>·<code>ol</code>·<code>dl</code>·<code>table</code>의 바로 안에는 넣지 않습니다. 목록 구조가 깨지므로 목록을 나누거나 목록
            바깥에 둡니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Divider} element={null} />
      </Section>
    </>
  );
}
