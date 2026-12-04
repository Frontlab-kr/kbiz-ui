import { ListDetail } from '@kbiz-ui/patterns';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Vertical from './examples/Vertical';
import verticalSrc from './examples/Vertical.tsx?raw';

export default function ListDetailDoc() {
  return (
    <>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { ListDetail } from '@kbiz-ui/patterns';`} />
        <p>
          목록(<code>list</code>)과 상세(<code>detail</code>) 두 구역의 배치와 제목만 맡습니다. 둘을 잇는 일은 쓰는 쪽에서 합니다. 보통 DataGrid의{' '}
          <code>onActiveRowChange</code>로 고른 행을 상세 폼에 넣고, 폼을 고치면 <code>ref.updateRow()</code>로 그리드 행을 고칩니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="목록 + 상세 폼">
          <p>목록에서 행을 고르고 상세를 고쳐 보세요. 그리드의 상태 열에 "수정"이 표시되고, 저장할 때 변경 행만 꺼낼 수 있습니다.</p>
          <Demo code={basicSrc} label="목록 + 상세 폼 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="vertical" title="위아래 배치">
          <p>
            <code>layout="vertical"</code>은 목록 아래에 상세를 둡니다. 가로 배치도 좁은 화면(960px 이하)에서는 위아래로 바뀝니다.
          </p>
          <Demo code={verticalSrc} label="위아래 배치 예제 코드">
            <Vertical />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            두 구역은 제목(<code>h2</code>)으로 이름 붙인 <code>&lt;section&gt;</code>이라 제목·영역 단위로 이동할 수 있습니다. 화면 구조에 맞게{' '}
            <code>headingLevel</code>을 바꿉니다.
          </li>
          <li>건수("총 N건")는 제목 옆 글자로 보여 줍니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={ListDetail} element={null} />
      </Section>
    </>
  );
}
