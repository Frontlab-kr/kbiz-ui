import { Dialog } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Confirm from './examples/Confirm';
import confirmSrc from './examples/Confirm.tsx?raw';
import Draggable from './examples/Draggable';
import draggableSrc from './examples/Draggable.tsx?raw';
import Footer from './examples/Footer';
import footerSrc from './examples/Footer.tsx?raw';
import Form from './examples/Form';
import formSrc from './examples/Form.tsx?raw';

export default function DialogDoc() {
  return (
    <>
      <Demo code={formSrc} label="대표 예제 코드">
        <Form />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Dialog } from '@kbiz-ui/react';`} />
        <p>
          Ant Design의 Modal처럼 <code>open</code>으로 열고 닫습니다. Esc·바깥 클릭·X 버튼·취소 버튼은 모두 <code>onClose</code>를 부르므로, 그 안에서{' '}
          <code>open</code>을 <code>false</code>로 바꿉니다. 확인 버튼은 <code>onOk</code>를 부르며 자동으로 닫지 않습니다(검증 실패 시 열어 두기 위해).
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="confirm" title="삭제 확인">
          <p>
            짧은 확인 문구는 <code>description</code>으로 주면 화면 읽기 프로그램이 제목과 함께 읽습니다. 되돌릴 수 없는 동작은 <code>okDanger</code>를 씁니다.
          </p>
          <Demo code={confirmSrc} label="삭제 확인 예제 코드">
            <Confirm />
          </Demo>
        </SubSection>
        <SubSection id="form" title="등록 폼">
          <p>
            입력 중인 내용을 실수로 잃지 않도록 <code>maskClosable={'{false}'}</code>로 바깥 클릭 닫기를 끕니다. 저장 중에는 <code>confirmLoading</code>을
            줍니다. 빈 칸으로 저장을 눌러 보세요.
          </p>
          <Demo code={formSrc} label="등록 폼 예제 코드">
            <Form />
          </Demo>
        </SubSection>
        <SubSection id="footer" title="하단 버튼 바꾸기">
          <p>
            <code>footer</code>에 버튼을 직접 넣습니다. <code>footer={'{null}'}</code>이면 하단 영역을 숨깁니다.
          </p>
          <Demo code={footerSrc} label="하단 버튼 예제 코드">
            <Footer />
          </Demo>
        </SubSection>
        <SubSection id="draggable" title="끌어 옮기기">
          <p>
            <code>draggable</code>이면 제목 영역을 끌어 대화상자를 옮길 수 있습니다. 뒤쪽 목록을 보면서 입력할 때 씁니다. 화면 밖으로는 나가지 않고, 다시 열면
            가운데로 돌아옵니다.
          </p>
          <Demo code={draggableSrc} label="끌어 옮기기 예제 코드">
            <Draggable />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA 모달 대화상자 패턴을 따릅니다. <code>role="dialog"</code>와 <code>aria-modal</code>을 가지며 제목이 이름이 됩니다.
        </p>
        <KeyTable
          rows={[
            ['Tab / Shift + Tab', '대화상자 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.'],
            ['Esc', '대화상자를 닫습니다(`onClose`).'],
          ]}
        />
        <ul>
          <li>열리면 대화상자 안 첫 요소로 포커스가 이동하고, 닫히면 연 버튼으로 돌아갑니다.</li>
          <li>열려 있는 동안 뒤쪽 화면은 스크롤되지 않고 화면 읽기 프로그램에서도 숨겨집니다.</li>
          <li>닫기(X) 버튼의 이름은 "닫기"입니다.</li>
          <li>끌어 옮기기는 마우스·터치 전용 보조 기능입니다. 옮기지 않아도 모든 내용을 쓸 수 있습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Dialog} element={null} />
      </Section>
    </>
  );
}
