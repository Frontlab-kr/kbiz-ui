import { Popover } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Controlled from './examples/Controlled';
import controlledSrc from './examples/Controlled.tsx?raw';
import CellPreview from './examples/CellPreview';
import cellPreviewSrc from './examples/CellPreview.tsx?raw';
import HelpExample from './examples/Help';
import helpSrc from './examples/Help.tsx?raw';
import Memo from './examples/Memo';
import memoSrc from './examples/Memo.tsx?raw';

export default function PopoverDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Popover } from '@kbiz-ui/react';`} />
        <p>
          버튼을 누르면 옆에 뜨는 말풍선입니다. <Link to="/docs/tooltip">Tooltip</Link>은 마우스를 올리면 뜨는 짧은 글자이고, Popover는 눌러야 뜨며 표·체크박스·버튼
          같은 내용을 담을 수 있습니다. 확인 한 번만 받을 때는 <Link to="/docs/popconfirm">Popconfirm</Link>을 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>title</code>이 말풍선의 이름이 됩니다. 제목이 없으면 <code>aria-label</code>로 이름을 줍니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="controlled" title="안에서 닫기(제어)">
          <p>
            <code>open</code>·<code>onOpenChange</code>로 열림을 직접 관리하면 안쪽 버튼(적용)으로 닫을 수 있습니다.
          </p>
          <Demo code={controlledSrc} label="제어 예제 코드">
            <Controlled />
          </Demo>
        </SubSection>
        <SubSection id="cell-preview" title="목록 셀 상세 미리보기">
          <p>
            목록에서 상세 화면으로 가지 않고 내용만 확인할 때 씁니다. <code>placement="right"</code>·<code>align="start"</code>로 셀 오른쪽 위에 맞추고{' '}
            <code>width</code>로 너비를 고정해 표가 가려지는 범위를 줄입니다.
          </p>
          <Demo code={cellPreviewSrc} label="셀 미리보기 예제 코드" align="start">
            <CellPreview />
          </Demo>
        </SubSection>
        <SubSection id="help" title="도움말 안내">
          <p>
            항목 이름 옆에 도움말 아이콘 버튼을 둡니다. 제목이 없으므로 <code>aria-label</code>로 말풍선 이름을 줍니다. 마우스를 올리면 뜨는 Tooltip과 달리
            눌러야 열리므로 키보드·터치 사용자도 긴 안내를 끝까지 읽을 수 있습니다.
          </p>
          <Demo code={helpSrc} label="도움말 예제 코드">
            <HelpExample />
          </Demo>
        </SubSection>
        <SubSection id="memo" title="작은 입력 폼(메모)">
          <p>
            화면을 바꾸지 않고 메모 한 줄처럼 짧게 입력받을 때 씁니다. 열릴 때 입력값을 저장된 값으로 되돌리고, 저장·취소 버튼으로 닫습니다. 입력이 여러 개거나
            검증이 복잡하면 <Link to="/docs/dialog">Dialog</Link>를 씁니다.
          </p>
          <Demo code={memoSrc} label="메모 입력 예제 코드" align="start">
            <Memo />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          말풍선은 <code>role="dialog"</code>(모달 아님)이고, 트리거에 <code>aria-expanded</code>와 <code>aria-controls</code>가 붙습니다.
        </p>
        <KeyTable
          rows={[
            ['Enter / Space', '트리거에서 말풍선을 열고 닫습니다.'],
            ['Tab', '말풍선 안 요소로 이동합니다. 바깥으로 나가면 말풍선이 닫힙니다.'],
            ['Esc', '말풍선을 닫고 트리거로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>열리면 포커스가 말풍선으로 들어갑니다.</li>
          <li>대화상자 안에서 열어도 대화상자 위에 뜹니다.</li>
          <li>
            말풍선에는 이름이 있어야 합니다. <code>title</code>이 없으면 <code>aria-label</code>을 줍니다. 아이콘만 있는 트리거에는{' '}
            <code>IconButton</code>의 <code>label</code>로 버튼 이름을 줍니다.
          </li>
          <li>
            모달이 아니라서 Tab으로 바깥으로 나갈 수 있습니다. 입력 폼을 담으면 저장·취소 버튼을 두어 키보드로 끝낼 수 있게 하고, 닫히면 포커스가 트리거로 돌아갑니다.
          </li>
          <li>도움말 버튼은 입력의 <code>&lt;label&gt;</code> 안에 넣지 않습니다. 버튼 이름이 입력 이름에 섞여 읽힙니다.</li>
          <li>마우스를 올렸을 때만 보여야 하는 짧은 이름표는 Popover가 아니라 Tooltip을 씁니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Popover} element={null} />
      </Section>
    </>
  );
}
