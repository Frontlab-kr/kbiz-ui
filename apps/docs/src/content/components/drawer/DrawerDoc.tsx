import { Drawer } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Placement from './examples/Placement';
import placementSrc from './examples/Placement.tsx?raw';

export default function DrawerDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Drawer } from '@kbiz-ui/react';`} />
        <p>
          화면 옆에서 나오는 패널입니다. 목록에서 한 건을 골라 상세를 보거나 고칠 때, 화면 이동 없이 씁니다. 쓰는 법은{' '}
          <Link to="/docs/dialog">Dialog</Link>와 같습니다. <code>open</code>으로 열고, Esc·바깥 클릭·X 버튼은 <code>onClose</code>를 부릅니다.
        </p>
        <p>
          Dialog와 달리 하단 버튼이 기본으로 없습니다. 필요하면 <code>footer</code>에 넣습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="상세 패널">
          <p>
            안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜨고 그대로 고를 수 있습니다. 입력 중인 폼은 <code>maskClosable={'{false}'}</code>로
            바깥 클릭 닫기를 끕니다.
          </p>
          <Demo code={basicSrc} label="상세 패널 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="placement" title="위치·제목 옆 버튼">
          <p>
            <code>placement="left"</code>면 왼쪽에서 나옵니다. <code>extra</code>로 제목 오른쪽에 버튼을 둡니다.
          </p>
          <Demo code={placementSrc} label="위치 예제 코드">
            <Placement />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          모달 대화상자입니다. <code>role="dialog"</code>와 <code>aria-modal</code>을 가지며 제목이 이름이 됩니다.
        </p>
        <KeyTable
          rows={[
            ['Tab / Shift + Tab', '패널 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.'],
            ['Esc', '패널을 닫습니다(`onClose`).'],
          ]}
        />
        <ul>
          <li>열리면 패널 안 첫 요소로 포커스가 이동하고, 닫히면 연 요소로 돌아갑니다.</li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 나오는 움직임을 보여 주지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Drawer} element={null} />
      </Section>
    </>
  );
}
