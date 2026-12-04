import { Divider } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Text from './examples/Text';
import textSrc from './examples/Text.tsx?raw';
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
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            글자가 없는 구분선은 <code>role="separator"</code>입니다. 세로 구분선은 <code>aria-orientation="vertical"</code>을 함께 둡니다.
          </li>
          <li>
            글자가 있으면 separator 역할을 주지 않습니다. separator의 자식은 화면 낭독기가 읽지 않으므로, 글자가 그대로 읽히도록 줄만 장식으로 그립니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Divider} element={null} />
      </Section>
    </>
  );
}
