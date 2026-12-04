import { Empty } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Custom from './examples/Custom';
import customSrc from './examples/Custom.tsx?raw';

export default function EmptyDoc() {
  return (
    <>
      <Demo code={basicSrc} label="기본 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Empty } from '@kbiz-ui/react';`} />
        <p>조회 결과가 없거나 아직 등록한 항목이 없을 때 빈 영역에 둡니다. 다음에 할 일이 있으면 버튼을 함께 넣습니다.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="custom" title="글·크기·동작 바꾸기">
          <p>
            <code>description</code>으로 글을 바꾸고, <code>size="small"</code>은 그리드·목록 안처럼 좁은 곳에 씁니다. <code>image={'{null}'}</code>이면 그림을
            숨깁니다.
          </p>
          <Demo code={customSrc} label="바꾸기 예제 코드">
            <Custom />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>그림은 장식이라 화면 낭독기가 읽지 않고, 안내 글만 읽습니다.</li>
          <li>
            조회 뒤 결과가 없다는 것을 바로 알려야 하면 바깥 영역에 <code>role="status"</code>를 두거나 Toast로 알립니다(Empty 자체는 알림 영역이 아닙니다).
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Empty} element={null} />
      </Section>
    </>
  );
}
