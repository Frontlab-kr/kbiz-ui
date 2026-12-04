import { Spin } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Wrapper from './examples/Wrapper';
import wrapperSrc from './examples/Wrapper.tsx?raw';

export default function SpinDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Spin } from '@kbiz-ui/react';`} />
        <p>
          혼자 쓰면 회전 아이콘만, 내용을 감싸면 내용 위에 덮어 "불러오는 중"을 표시합니다. 버튼 안 로딩은 Button의 <code>loading</code>, 그리드는
          DataGrid의 <code>loading</code>을 씁니다. 모양이 정해진 영역은 <Link to="/docs/skeleton">Skeleton</Link>이 덜 어수선합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="wrapper" title="내용 덮기">
          <p>
            <code>delay</code>(ms)보다 빨리 끝나면 표시하지 않아 빠른 응답에서 화면이 깜박이지 않습니다. 덮는 동안 아래 내용은 클릭되지 않습니다.
          </p>
          <Demo code={wrapperSrc} label="내용 덮기 예제 코드" align="start">
            <Wrapper />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            표시되는 동안 <code>role="status"</code>로 "불러오는 중"(또는 <code>tip</code>)을 알립니다. 감싼 내용에는 <code>aria-busy="true"</code>를
            답니다.
          </li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 회전을 느리게 합니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Spin} element={null} />
      </Section>
    </>
  );
}
