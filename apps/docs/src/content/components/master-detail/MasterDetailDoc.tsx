import { MasterDetail } from '@kbiz-ui/patterns';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import NoSelection from './examples/NoSelection';
import noSelectionSrc from './examples/NoSelection.tsx?raw';
import SaveFlow from './examples/SaveFlow';
import saveFlowSrc from './examples/SaveFlow.tsx?raw';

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
        <SubSection id="save-flow" title="디테일 행 추가 · 저장">
          <p>
            디테일 그리드의 ref로 <code>addRow()</code>·<code>deleteRows()</code>를 부르고, 저장할 때는 <code>validate()</code>로 검사한 뒤{' '}
            <code>getChanges()</code>로 신규·수정·삭제 행만 서버에 보냅니다. 저장이 끝나면 <code>commit()</code>으로 상태 표시를 지우고, 취소는{' '}
            <code>revert()</code>입니다.
          </p>
          <p>
            마스터 행을 바꾸면 디테일 <code>data</code>가 바뀌어 저장하지 않은 변경이 사라집니다. <code>onRowsChange</code>로 변경 건수를 세어 두고, 실제
            화면에서는 이동 전에 Dialog로 확인합니다(예제는 Toast로 알리기만 합니다).
          </p>
          <Demo code={saveFlowSrc} label="디테일 저장 예제 코드">
            <SaveFlow />
          </Demo>
        </SubSection>
        <SubSection id="no-selection" title="마스터 선택이 없을 때">
          <p>
            조회 전이거나 조회 결과가 0건이면 고른 마스터 행이 없습니다(<code>onActiveRowChange</code>가 <code>null</code>을 줍니다). 디테일 그리드의{' '}
            <code>emptyText</code>에 무엇을 하면 되는지 안내하고, 행 추가 같은 편집 버튼은 막습니다. "고른 행이 없음"과 "고른 행의 하위 데이터가 0건"은
            글을 다르게 씁니다.
          </p>
          <Demo code={noSelectionSrc} label="마스터 선택 없음 예제 코드">
            <NoSelection />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            두 구역은 제목(<code>h2</code>)으로 이름 붙인 <code>&lt;section&gt;</code>입니다. 그리드에도 같은 이름을 <code>aria-label</code>로 줍니다.
          </li>
          <li>마스터 행이 바뀌어도 포커스는 마스터 그리드에 남습니다. Tab으로 디테일 그리드로 넘어갑니다.</li>
          <li>
            디테일 제목에 고른 마스터를 넣으면(예: "입고 품목 (GR-2612-0101)") 디테일 영역으로 옮겨 갔을 때 어떤 행의 하위 데이터인지 바로 들립니다.
          </li>
          <li>
            저장 결과·검사 오류는 Toast로 알립니다. 검사 오류가 있으면 <code>validate()</code>가 첫 오류 칸으로 포커스를 옮깁니다.
          </li>
          <li>
            마스터 행이 없을 때 막은 버튼은 <code>disabled</code>로 두어 Tab 순서에서 빠지고, 빈 상태 안내 글로 이유를 알립니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={MasterDetail} element={null} />
      </Section>
    </>
  );
}
