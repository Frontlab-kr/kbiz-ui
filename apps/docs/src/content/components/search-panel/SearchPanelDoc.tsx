import { SearchPanel } from '@kbiz-ui/patterns';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Collapsible from './examples/Collapsible';
import collapsibleSrc from './examples/Collapsible.tsx?raw';

export default function SearchPanelDoc() {
  return (
    <>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { SearchPanel } from '@kbiz-ui/patterns';`} />
        <p>
          조회조건 입력을 격자로 놓고 오른쪽에 조회·초기화 버튼을 붙입니다. 입력은 <code>FormField layout="horizontal"</code>로 감싸 넣습니다. 기간처럼 넓은
          칸은 <code>SearchPanel.Item span={'{2}'}</code>로 감쌉니다.
        </p>
        <p>
          조회조건 값은 쓰는 쪽 상태로 갖고 있습니다. <code>onSearch</code>에서 그 값으로 조회하고, <code>onReset</code>에서 처음 값으로 되돌립니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>어느 입력에서든 Enter를 누르면 조회됩니다. 값을 넣고 Enter를 눌러 보세요.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="collapsible" title="접기·펼치기">
          <p>
            조건이 많으면 <code>collapsible</code>을 줍니다. 접으면 첫 줄만 보이고, 숨긴 칸의 값은 그대로 남아 조회에 쓰입니다.
          </p>
          <Demo code={collapsibleSrc} label="접기·펼치기 예제 코드">
            <Collapsible />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          <code>&lt;form role="search"&gt;</code>라 화면 읽기 프로그램에서 검색 영역으로 바로 이동할 수 있습니다. 영역 이름은 <code>aria-label</code>로 줍니다(기본
          "조회조건").
        </p>
        <KeyTable
          rows={[
            ['Enter', '입력 중 어디서든 조회합니다.'],
            ['Tab', '조건 입력 → 펼치기 → 초기화 → 조회 순서로 이동합니다.'],
          ]}
        />
        <ul>
          <li>
            펼치기 버튼은 <code>aria-expanded</code>와 <code>aria-controls</code>로 상태와 대상을 알려 줍니다.
          </li>
          <li>조회 중(<code>loading</code>)에는 조회 버튼이 처리 중 상태가 되고 Enter를 눌러도 다시 조회하지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={SearchPanel} element={null} />
      </Section>
    </>
  );
}
