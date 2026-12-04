import { Drawer } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Approval from './examples/Approval';
import approvalSrc from './examples/Approval.tsx?raw';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import FormDrawer from './examples/FormDrawer';
import formDrawerSrc from './examples/FormDrawer.tsx?raw';
import Placement from './examples/Placement';
import placementSrc from './examples/Placement.tsx?raw';
import RowDetail from './examples/RowDetail';
import rowDetailSrc from './examples/RowDetail.tsx?raw';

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
        <SubSection id="row-detail" title="목록에서 상세 보기">
          <p>
            목록의 번호를 눌러 읽기 전용 상세를 엽니다. 행 전체가 아니라 번호를 버튼으로 둬야 키보드로도 열 수 있습니다. <code>description</code>은 제목
            아래 요약으로 보이고, 화면 낭독기가 제목과 함께 읽습니다. 고칠 수 있을 때만 <code>extra</code>의 수정 버튼을 살립니다.
          </p>
          <Demo code={rowDetailSrc} label="상세 보기 예제 코드" align="start">
            <RowDetail />
          </Demo>
        </SubSection>
        <SubSection id="form" title="폼 입력 서랍">
          <p>
            등록 버튼은 하단 영역(<code>footer</code>)에 있어 폼 바깥이므로 <code>form</code> 속성으로 폼과 잇습니다. 이러면 입력 칸에서 Enter를 눌러도
            등록됩니다. 오류는 FormField의 <code>error</code>로 칸 아래에 보여 주고, 저장이 끝나면 서랍을 닫고 Toast로 알립니다.
          </p>
          <Demo code={formDrawerSrc} label="폼 입력 서랍 예제 코드">
            <FormDrawer />
          </Demo>
        </SubSection>
        <SubSection id="approval" title="하단 버튼 영역 — 결재">
          <p>
            하단에는 그 서랍에서 끝내는 동작만 둡니다. 결재처럼 되돌리기 어려운 동작은 서랍 안에서 바로 결정하되, 반려처럼 사유가 필요한 동작은 입력을
            확인한 뒤 닫습니다.
          </p>
          <Demo code={approvalSrc} label="결재 서랍 예제 코드">
            <Approval />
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
          <li>
            <code>description</code>을 주면 <code>aria-describedby</code>로 이어져 제목 다음에 읽힙니다. 주지 않으면 설명 연결을 만들지 않습니다.
          </li>
          <li>
            <code>closable={'{false}'}</code>로 X 버튼을 숨기더라도 Esc로는 닫히므로, 하단에 취소·닫기 버튼을 반드시 둡니다.
          </li>
          <li>목록의 행에서 열 때는 행 안의 버튼·링크로 엽니다. 클릭만 받는 행(<code>tr onClick</code>)은 키보드로 열 수 없습니다.</li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 나오는 움직임을 보여 주지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Drawer} element={null} />
      </Section>
    </>
  );
}
