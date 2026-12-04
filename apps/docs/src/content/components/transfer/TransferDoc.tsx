import { Transfer } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Controlled from './examples/Controlled';
import controlledSrc from './examples/Controlled.tsx?raw';
import Permission from './examples/Permission';
import permissionSrc from './examples/Permission.tsx?raw';
import Search from './examples/Search';
import searchSrc from './examples/Search.tsx?raw';

export default function TransferDoc() {
  return (
    <>
      <Demo code={permissionSrc} label="대표 예제 코드">
        <Permission />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Transfer } from '@kbiz-ui/react';`} />
        <p>
          왼쪽 목록에서 체크한 항목을 가운데 버튼으로 오른쪽 목록에 옮겨 고릅니다. 권한 부여, 사용자 그룹 배정, 내려받을 컬럼 고르기처럼 고른 결과를
          한눈에 보여 줘야 할 때 씁니다. 고를 항목이 몇 개 안 되면 <Link to="/docs/checkbox">Checkbox</Link> 묶음이 더 간단합니다.
        </p>
        <p>
          항목은 <code>{'{ key, title, description, disabled }'}</code> 목록인 <code>dataSource</code>로 주고, 오른쪽에 있는 키는{' '}
          <code>targetKeys</code>(제어) 또는 <code>defaultTargetKeys</code>(비제어)로 줍니다. 옮길 때마다{' '}
          <code>onChange(targetKeys, direction, moveKeys)</code>가 불립니다. 오른쪽 목록은 <code>targetKeys</code> 순서대로 보입니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>titles</code>로 두 목록의 제목을 바꿉니다. 머리줄의 전체 선택 체크 상자는 보이는 항목 중 옮길 수 있는 것만 고릅니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="search" title="검색">
          <p>
            <code>showSearch</code>를 주면 목록마다 검색 입력이 생기고 이름과 설명에서 찾습니다. 검색 조건은 <code>filterOption</code>으로,
            항목 모양은 <code>render</code>로 바꿀 수 있습니다.
          </p>
          <Demo code={searchSrc} label="검색 예제 코드">
            <Search />
          </Demo>
        </SubSection>
        <SubSection id="permission" title="관리자 권한 부여(설명 표시)">
          <p>
            <code>description</code>이 이름 아래에 보입니다. <code>disabled</code> 항목은 어느 쪽에 있든 옮길 수 없습니다(예: 결재가 필요한
            권한).
          </p>
          <Demo code={permissionSrc} label="권한 부여 예제 코드">
            <Permission />
          </Demo>
        </SubSection>
        <SubSection id="controlled" title="제어형">
          <p>
            <code>targetKeys</code>와 <code>onChange</code>로 값을 직접 관리합니다. 바깥 버튼으로 한 번에 바꾸는 것도 가능합니다.
          </p>
          <Demo code={controlledSrc} label="제어형 예제 코드">
            <Controlled />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          두 목록은 각각 제목을 이름으로 가진 <code>role="group"</code>이고, 항목과 전체 선택은 <Link to="/docs/checkbox">Checkbox</Link>를
          그대로 써서 체크 상태(<code>aria-checked</code>, 일부 선택은 <code>mixed</code>)를 알립니다. 머리줄의 개수는 “전체 8개, 2개
          선택됨”처럼 읽힙니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '전체 선택 → 검색 → 항목 → 이동 버튼 → 오른쪽 목록 순서로 옮깁니다.'],
            ['Space', '포커스된 체크 상자를 바꿉니다.'],
            ['Enter / Space', '이동 버튼으로 체크한 항목을 옮깁니다.'],
          ]}
        />
        <ul>
          <li>
            이동 버튼의 이름은 “선택한 항목을 오른쪽으로 이동”, “선택한 항목을 왼쪽으로 이동”이고, 옮길 항목이 없으면 비활성입니다.
          </li>
          <li>옮긴 뒤에는 “3개를 선택됨으로 옮겼습니다”처럼 결과를 화면 낭독기에 알립니다(aria-live).</li>
          <li>누른 버튼이 비활성이 되므로, 포커스는 원래 목록의 전체 선택으로 옮겨 이어서 고를 수 있게 합니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Transfer} element={null} />
      </Section>
    </>
  );
}
