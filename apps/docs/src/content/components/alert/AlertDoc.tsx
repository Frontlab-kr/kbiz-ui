import { Alert } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Description from './examples/Description';
import descriptionSrc from './examples/Description.tsx?raw';
import Live from './examples/Live';
import liveSrc from './examples/Live.tsx?raw';
import Types from './examples/Types';
import typesSrc from './examples/Types.tsx?raw';

export default function AlertDoc() {
  return (
    <>
      <Demo code={typesSrc} label="종류 예제 코드" align="start">
        <Types />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Alert } from '@kbiz-ui/react';`} />
        <p>
          화면 안에 계속 보이는 안내입니다. 마감 안내, 입력 주의 사항, 저장 실패 사유처럼 사용자가 읽고 나서도 남아 있어야 하는 내용에 씁니다. 잠깐 떴다
          사라지는 처리 결과는 <Link to="/docs/toast">Toast</Link>를 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="types" title="종류">
          <p>
            <code>type</code>은 <code>info</code>(기본)·<code>success</code>·<code>warning</code>·<code>error</code>입니다.
          </p>
          <Demo code={typesSrc} label="종류 예제 코드" align="start">
            <Types />
          </Demo>
        </SubSection>
        <SubSection id="description" title="설명·닫기·동작">
          <p>
            <code>description</code>으로 자세한 설명을, <code>action</code>으로 오른쪽 버튼을 넣습니다. <code>closable</code>이면 닫기 버튼이 생깁니다.
          </p>
          <Demo code={descriptionSrc} label="설명 예제 코드" align="start">
            <Description />
          </Demo>
        </SubSection>
        <SubSection id="live" title="동작 결과로 나타나는 안내">
          <p>
            저장 실패처럼 버튼을 누른 뒤 나타나는 안내는 <code>live</code>를 켜서 화면 낭독기가 바로 읽게 합니다.
          </p>
          <Demo code={liveSrc} label="live 예제 코드" align="start">
            <Live />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable rows={[['Tab', '동작 버튼·닫기 버튼으로 포커스를 옮깁니다.']]} />
        <ul>
          <li>
            기본은 역할(<code>role</code>)이 없습니다. 처음부터 화면에 있던 안내를 페이지를 열자마자 읽으면 방해가 되기 때문입니다.
          </li>
          <li>
            <code>live</code>를 켜면 <code>error</code>·<code>warning</code>은 <code>role="alert"</code>로 즉시, <code>info</code>·<code>success</code>는{' '}
            <code>role="status"</code>로 하던 말을 마친 뒤 읽습니다. 알림 영역은 내용이 나타날 때 읽히므로 <code>live</code> 안내는 조건부로 렌더링합니다.
          </li>
          <li>
            아이콘에는 종류 이름(안내·완료·주의·오류)을 숨긴 글자로 붙여, 색만으로 종류를 구분하지 않습니다. 제목 글자와 배경은 명도 대비 4.5:1 이상입니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Alert} element="div" />
      </Section>
    </>
  );
}
