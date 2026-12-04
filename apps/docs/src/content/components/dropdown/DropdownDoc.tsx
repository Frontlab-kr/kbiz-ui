import { Dropdown, DropdownButton } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Danger from './examples/Danger';
import dangerSrc from './examples/Danger.tsx?raw';
import Split from './examples/Split';
import splitSrc from './examples/Split.tsx?raw';

export default function DropdownDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Dropdown, DropdownButton } from '@kbiz-ui/react';`} />
        <p>
          화면 버튼 영역에 버튼이 너무 많을 때 덜 쓰는 동작을 메뉴로 묶습니다. Ant Design처럼 <code>menu={'{{ items, onClick }}'}</code>로 항목을 주고, 메뉴를
          열 버튼 하나를 감쌉니다. <code>onClick</code>은 고른 항목의 <code>key</code>를 받습니다.
        </p>
        <p>값을 고르는 용도라면 Dropdown 대신 Select를 씁니다. Dropdown은 동작(명령)을 고르는 메뉴입니다.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>disabled</code> 항목은 키보드 이동에서 건너뛰고, <code>{"{ type: 'divider' }"}</code>는 구분선입니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="split" title="분할 버튼">
          <p>
            <code>DropdownButton</code>은 자주 쓰는 동작 버튼과 메뉴 버튼(▾)을 붙입니다. 메뉴 버튼은 글자가 없으므로 "저장 메뉴 더 보기"처럼 이름을 자동으로
            붙입니다. 바꾸려면 <code>menuLabel</code>을 줍니다.
          </p>
          <Demo code={splitSrc} label="분할 버튼 예제 코드">
            <Split />
          </Demo>
        </SubSection>
        <SubSection id="danger" title="위험 항목·위치">
          <p>
            삭제처럼 되돌리기 어려운 항목은 <code>danger</code>로 표시하고 맨 아래에 구분선으로 떼어 둡니다. 오른쪽 끝 버튼은{' '}
            <code>placement="bottomRight"</code>로 메뉴를 오른쪽에 맞춥니다.
          </p>
          <Demo code={dangerSrc} label="위험 항목 예제 코드">
            <Danger />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA 메뉴 버튼 패턴을 따릅니다. 트리거에 <code>aria-haspopup="menu"</code>와 <code>aria-expanded</code>가 붙고, 메뉴는{' '}
          <code>role="menu"</code>, 항목은 <code>role="menuitem"</code>입니다.
        </p>
        <KeyTable
          rows={[
            ['Enter / Space / ↓', '메뉴를 열고 첫 항목으로 이동합니다.'],
            ['↑ ↓', '항목 사이를 이동합니다. 끝에서 처음으로 돌아갑니다.'],
            ['Enter / Space', '항목을 고르고 메뉴를 닫습니다.'],
            ['글자 입력', '그 글자로 시작하는 항목으로 이동합니다.'],
            ['Esc', '메뉴를 닫고 트리거로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>비활성 항목은 화면 낭독기에 비활성으로 읽히고 키보드 이동에서 건너뜁니다.</li>
          <li>메뉴는 대화상자 안에서 열어도 대화상자 위에 뜹니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-dropdown" title="Dropdown">
          <PropsTable component={Dropdown} element={null} />
        </SubSection>
        <SubSection id="api-dropdown-button" title="DropdownButton">
          <PropsTable component={DropdownButton} element={null} />
        </SubSection>
      </Section>
    </>
  );
}
