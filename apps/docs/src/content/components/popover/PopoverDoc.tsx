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
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Popover} element={null} />
      </Section>
    </>
  );
}
