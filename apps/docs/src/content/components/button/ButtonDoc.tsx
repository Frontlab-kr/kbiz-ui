import { Button } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Danger from './examples/Danger';
import dangerSrc from './examples/Danger.tsx?raw';
import Icons from './examples/Icons';
import iconsSrc from './examples/Icons.tsx?raw';
import Loading from './examples/Loading';
import loadingSrc from './examples/Loading.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';
import Submit from './examples/Submit';
import submitSrc from './examples/Submit.tsx?raw';
import Toolbar from './examples/Toolbar';
import toolbarSrc from './examples/Toolbar.tsx?raw';
import Types from './examples/Types';
import typesSrc from './examples/Types.tsx?raw';
import LinkButton from './examples/LinkButton';
import linkButtonSrc from './examples/LinkButton.tsx?raw';

export default function ButtonDoc() {
  return (
    <>
      <Demo code={toolbarSrc} label="화면 버튼 영역 예제 코드">
        <Toolbar />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Button } from '@kbiz-ui/react';`} />
        <p>
          props 이름은 Ant Design과 같습니다(<code>type</code>, <code>danger</code>, <code>size</code>, <code>loading</code>, <code>icon</code>,{' '}
          <code>htmlType</code>). 기존 화면을 옮길 때 그대로 쓸 수 있습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>텍스트 하나로 동작을 나타냅니다. 업무 화면에서는 "저장", "조회"처럼 짧은 동사를 씁니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="types" title="종류">
          <p>
            <code>primary</code>는 화면의 주 동작에 씁니다. 한 화면에 하나만 두는 것을 권장합니다. <code>text</code>와 <code>link</code>는 덜 중요한
            동작에 씁니다.
          </p>
          <Demo code={typesSrc} label="종류 예제 코드">
            <Types />
          </Demo>
        </SubSection>
        <SubSection id="danger" title="위험">
          <p>삭제처럼 되돌리기 어려운 동작에는 <code>danger</code>를 씁니다.</p>
          <Demo code={dangerSrc} label="위험 예제 코드">
            <Danger />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기">
          <p>
            기본 높이는 <Link to="/docs/density">밀도</Link>를 따릅니다(기본 32px, 촘촘하게 28px). <code>size</code>로 한 단계 작게·크게 할 수 있습니다.
          </p>
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
        <SubSection id="icons" title="아이콘">
          <p>
            <code>icon</code>은 글자 앞에 붙습니다. 아이콘만 있는 버튼은 <code>aria-label</code>로 이름을 꼭 줘야 합니다.
          </p>
          <Demo code={iconsSrc} label="아이콘 예제 코드">
            <Icons />
          </Demo>
        </SubSection>
        <SubSection id="loading" title="처리 중·비활성">
          <p>
            <code>loading</code> 중에는 다시 누를 수 없지만 포커스는 그대로 남아 키보드 사용자가 위치를 잃지 않습니다. 버튼을 눌러 보세요.
          </p>
          <Demo code={loadingSrc} label="처리 중 예제 코드">
            <Loading />
          </Demo>
        </SubSection>
        <SubSection id="submit" title="폼 제출">
          <p>
            HTML 버튼의 기본값은 제출이지만, 이 버튼은 <code>type="button"</code>이 기본입니다. 조회조건 폼에서 "초기화"를 눌렀는데 조회가 되는
            실수를 막기 위해서입니다. 제출 버튼은 <code>htmlType="submit"</code>을 씁니다.
          </p>
          <Demo code={submitSrc} label="폼 제출 예제 코드">
            <Submit />
          </Demo>
        </SubSection>
        <SubSection id="link" title="링크 버튼">
          <p><code>href</code>를 주면 <code>&lt;a&gt;</code>로 그립니다. 화면 이동은 링크, 동작 실행은 버튼으로 구분해야 화면 낭독기 사용자가 결과를 예상할 수 있습니다. 새 창(<code>target="_blank"</code>)이면 <code>rel="noopener noreferrer"</code>가 붙고, 비활성이면 링크를 없애고 <code>aria-disabled</code>를 붙입니다. 버튼을 늘어놓을 때는 <Link to="/docs/space">Space</Link>를 씁니다.</p>
          <Demo code={linkButtonSrc} label="링크 버튼 예제 코드">
            <LinkButton />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          네이티브 <code>&lt;button&gt;</code>을 그대로 쓰므로 역할과 키보드 동작이 기본으로 맞습니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '버튼으로 포커스를 옮깁니다.'],
            ['Enter', '버튼을 누릅니다.'],
            ['Space', '버튼을 누릅니다.'],
          ]}
        />
        <ul>
          <li>
            처리 중에는 <code>aria-busy="true"</code>와 <code>aria-disabled="true"</code>를 붙입니다. <code>disabled</code>를 쓰지 않아 포커스가 빠지지
            않습니다.
          </li>
          <li>아이콘만 있는 버튼에 이름이 없으면 자동 접근성 테스트가 실패합니다.</li>
          <li>모든 종류의 글자·배경 명도 대비가 4.5:1 이상입니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Button} />
      </Section>
    </>
  );
}
