import { MasterDetail } from '@kbiz-ui/patterns';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';

export default function MasterDetailDoc() {
  return (
    <>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { MasterDetail } from '@kbiz-ui/patterns';`} />
        <p>
          위에 마스터 그리드, 아래에 디테일 그리드를 둡니다. 마스터 그리드의 <code>onActiveRowChange</code>에서 하위 데이터를 조회해 디테일 그리드의{' '}
          <code>data</code>를 바꿉니다. 새 <code>data</code>가 들어가면 디테일 그리드의 변경 상태는 처음부터 다시 시작합니다.
        </p>
        <p>
          높이는 보통 각 그리드의 <code>height</code>로 정합니다. 화면 높이를 꽉 채우려면 <code>height</code>와 <code>ratio</code>를 주고 두 그리드에{' '}
          <code>height="100%"</code>를 줍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="주문 · 주문 품목">
          <p>주문을 고르면 아래에 품목이 바뀝니다. 키보드로 위 그리드에서 ↑↓를 눌러도 같습니다.</p>
          <Demo code={basicSrc} label="주문 · 주문 품목 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            두 구역은 제목(<code>h2</code>)으로 이름 붙인 <code>&lt;section&gt;</code>입니다. 그리드에도 같은 이름을 <code>aria-label</code>로 줍니다.
          </li>
          <li>마스터 행이 바뀌어도 포커스는 마스터 그리드에 남습니다. Tab으로 디테일 그리드로 넘어갑니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={MasterDetail} element={null} />
      </Section>
    </>
  );
}
