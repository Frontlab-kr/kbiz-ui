import { Tree } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import ControlledExpand from './examples/ControlledExpand';
import controlledExpandSrc from './examples/ControlledExpand.tsx?raw';
import MenuPermission from './examples/MenuPermission';
import menuPermissionSrc from './examples/MenuPermission.tsx?raw';
import Organization from './examples/Organization';
import organizationSrc from './examples/Organization.tsx?raw';

export default function TreeDoc() {
  return (
    <>
      <Demo code={menuPermissionSrc} label="대표 예제 코드">
        <MenuPermission />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Tree } from '@kbiz-ui/react';`} />
        <p>
          계층이 있는 목록을 보여 주고 고르게 합니다. 메뉴 권한 트리, 부서 조직도, 품목·계정과목 같은 코드 분류 트리에 씁니다. 데이터는{' '}
          <code>{'{ key, title, children, disabled, isLeaf }'}</code> 목록인 <code>treeData</code>로 줍니다.
        </p>
        <p>
          <code>checkable</code>을 주면 체크 상자가 생기고 부모와 자식 체크가 서로 연동됩니다. 하위 일부만 체크된 부모는 –로 보이며,{' '}
          <code>onCheck</code>의 <code>info.halfCheckedKeys</code>로 받을 수 있습니다. 펼침·선택·체크는 각각 제어형(<code>expandedKeys</code>,{' '}
          <code>selectedKeys</code>, <code>checkedKeys</code>)과 비제어형(<code>default…</code>)을 모두 지원합니다.
        </p>
        <p>
          <code>height</code>를 주면 그 높이 안에서 스크롤되고, 없으면 내용만큼 늘어납니다. 노드가 수천 개를 넘는 트리는 펼칠 때 하위를 불러오는
          방식으로 나누는 것을 권합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            노드를 누르면 선택되고, 다시 누르면 선택이 풀립니다. <code>disabled</code> 노드는 고를 수 없지만 키보드 포커스는 받습니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="menu-permission" title="메뉴 권한 체크 트리">
          <p>
            권한 그룹에 메뉴를 부여하는 화면입니다. 상위 메뉴를 체크하면 하위가 모두 체크되고, 비활성 메뉴는 연동에서 빠집니다.{' '}
            <code>selectable={'{false}'}</code>면 행을 눌러도, Enter를 눌러도 체크가 바뀝니다. <code>showLine</code>으로 단계 안내선을 그립니다.
          </p>
          <Demo code={menuPermissionSrc} label="메뉴 권한 예제 코드">
            <MenuPermission />
          </Demo>
        </SubSection>
        <SubSection id="organization" title="부서 조직도 선택">
          <p>
            노드마다 <code>icon</code>을 붙이고 <code>height</code>로 높이를 고정했습니다. 목록-상세 화면의 왼쪽 부서 트리처럼 씁니다.
          </p>
          <Demo code={organizationSrc} label="부서 조직도 예제 코드">
            <Organization />
          </Demo>
        </SubSection>
        <SubSection id="controlled-expand" title="제어형 펼치기">
          <p>
            <code>expandedKeys</code>와 <code>onExpand</code>로 펼침을 직접 관리하면 모두 펼치기·접기 버튼을 둘 수 있습니다.
          </p>
          <Demo code={controlledExpandSrc} label="제어형 펼치기 예제 코드">
            <ControlledExpand />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA tree 패턴을 따릅니다. 목록은 <code>role="tree"</code>, 노드는 <code>role="treeitem"</code>, 하위 묶음은{' '}
          <code>role="group"</code>이고, 노드마다 <code>aria-expanded</code>(펼침), <code>aria-selected</code>(선택),{' '}
          <code>aria-checked</code>(체크형, 일부 선택은 <code>mixed</code>), <code>aria-level</code>(단계)로 상태를 알립니다. 트리 이름은{' '}
          <code>aria-label</code>로 꼭 주세요.
        </p>
        <KeyTable
          rows={[
            ['Tab', '트리로 들어갑니다. 마지막에 머문 노드(없으면 선택된 노드나 첫 노드)에 포커스가 가고, 다시 Tab을 누르면 트리를 빠져나갑니다.'],
            ['↓ / ↑', '보이는 다음·이전 노드로 옮깁니다.'],
            ['→', '접힌 노드는 펼치고, 펼친 노드는 첫 하위로 옮깁니다.'],
            ['←', '펼친 노드는 접고, 아니면 상위 노드로 옮깁니다.'],
            ['Home / End', '첫 노드·마지막으로 보이는 노드로 옮깁니다.'],
            ['Enter', '노드를 선택합니다. 선택이 꺼진(selectable=false) 체크 트리에서는 체크를 바꿉니다.'],
            ['Space', '체크 트리에서는 체크를 바꾸고, 아니면 선택합니다.'],
            ['*', '같은 단계의 노드를 모두 펼칩니다.'],
            ['글자 입력', '그 글자로 시작하는 다음 노드로 옮깁니다. 빠르게 이어 치면 이어진 글자로 찾습니다.'],
          ]}
        />
        <ul>
          <li>체크 상자와 펼침 표시는 마우스용 장식이고, 상태는 노드의 ARIA 속성으로 전달됩니다.</li>
          <li>비활성 노드도 포커스를 받아 존재를 알 수 있고, 고르거나 체크할 수는 없습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Tree} element={null} />
      </Section>
    </>
  );
}
