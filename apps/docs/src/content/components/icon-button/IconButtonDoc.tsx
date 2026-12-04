import { IconButton } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';
import Types from './examples/Types';
import typesSrc from './examples/Types.tsx?raw';

export default function IconButtonDoc() {
  return (
    <>
      <Demo code={basicSrc} label="그리드 툴바 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { IconButton } from '@kbiz-ui/react';`} />
        <p>
          <code>label</code>은 필수입니다. 화면 읽기 프로그램이 읽는 이름(<code>aria-label</code>)이 되고, 마우스를 올리면 <code>title</code>로도 보입니다.
          나머지 props는 <Link to="/docs/button">Button</Link>과 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>그리드 위 행 추가·삭제처럼 자리가 좁고 의미가 익숙한 동작에 씁니다. 의미가 낯선 동작은 글자가 있는 버튼이 낫습니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="types" title="종류">
          <Demo code={typesSrc} label="종류 예제 코드">
            <Types />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기">
          <p>정사각형이며 한 변이 같은 크기의 입력·버튼 높이와 같습니다.</p>
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '버튼으로 포커스를 옮깁니다.'],
            ['Enter / Space', '버튼을 누릅니다.'],
          ]}
        />
        <ul>
          <li>
            <code>label</code>이 타입에서 필수라 이름 없는 아이콘 버튼을 만들 수 없습니다.
          </li>
          <li>
            아이콘 SVG에는 <code>aria-hidden="true"</code>를 줍니다. 이름은 <code>label</code> 하나로 충분합니다.
          </li>
          <li>
            Tooltip으로 이름을 따로 보여 줄 때는 <code>hideTitle</code>로 브라우저 기본 말풍선을 끕니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={IconButton} />
      </Section>
    </>
  );
}
