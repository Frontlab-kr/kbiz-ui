import { Result } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Failure from './examples/Failure';
import failureSrc from './examples/Failure.tsx?raw';
import Forbidden from './examples/Forbidden';
import forbiddenSrc from './examples/Forbidden.tsx?raw';
import NotFound from './examples/NotFound';
import notFoundSrc from './examples/NotFound.tsx?raw';
import ServerError from './examples/ServerError';
import serverErrorSrc from './examples/ServerError.tsx?raw';
import Success from './examples/Success';
import successSrc from './examples/Success.tsx?raw';

export default function ResultDoc() {
  return (
    <>
      <Demo code={successSrc} label="대표 예제 코드">
        <Success />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Result } from '@kbiz-ui/react';`} />
        <p>
          저장 완료·처리 실패·권한 없음처럼 화면 하나 또는 큰 영역을 결과 안내로 채울 때 씁니다. <code>status</code>로 아이콘을 고르고, 제목·설명·버튼을
          넣습니다. 잠깐 보였다 사라지는 알림은 Toast, 화면 안에 고정으로 두는 안내는 Alert를 씁니다.
        </p>
        <p>
          <code>403</code>·<code>404</code>·<code>500</code>은 큰 숫자를 보이고, <code>title</code>을 주지 않으면 기본 문구(접근 권한이 없습니다 등)를
          씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="success" title="저장 완료">
          <Demo code={successSrc} label="저장 완료 예제 코드">
            <Success />
          </Demo>
        </SubSection>
        <SubSection id="failure" title="처리 실패(오류 코드와 다시 시도)">
          <p>
            오류 코드·발생 시각처럼 문의할 때 필요한 정보는 children으로 넣으면 회색 상자 안에 보입니다. 동작 뒤에 나타나는 결과이므로{' '}
            <code>role="alert"</code>를 줍니다.
          </p>
          <Demo code={failureSrc} label="처리 실패 예제 코드">
            <Failure />
          </Demo>
        </SubSection>
        <SubSection id="403" title="권한 없음(403)">
          <Demo code={forbiddenSrc} label="권한 없음 예제 코드">
            <Forbidden />
          </Demo>
        </SubSection>
        <SubSection id="404" title="페이지 없음(404)">
          <Demo code={notFoundSrc} label="페이지 없음 예제 코드">
            <NotFound />
          </Demo>
        </SubSection>
        <SubSection id="500" title="서버 오류(500)">
          <p>
            <code>title</code>을 주면 기본 문구 대신 씁니다.
          </p>
          <Demo code={serverErrorSrc} label="서버 오류 예제 코드">
            <ServerError />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            제목은 heading입니다(기본 <code>h2</code>). 결과가 페이지 전체라면 <code>headingLevel={'{1}'}</code>처럼 화면 구조에 맞춥니다.
          </li>
          <li>상태 아이콘과 큰 숫자는 장식(aria-hidden)입니다. 뜻은 제목 글자로 전합니다.</li>
          <li>
            저장 버튼을 누른 뒤처럼 결과가 화면 안에 새로 나타날 때는 <code>role="status"</code>(성공·안내) 또는 <code>role="alert"</code>(오류)를 주어
            화면 낭독기가 바로 읽게 합니다. 페이지 전체가 결과 화면(404 등)이면 주지 않습니다.
          </li>
          <li>버튼은 다음 할 일(다시 시도, 목록으로)을 분명히 적고, 주요 동작 하나만 primary로 둡니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Result} element="div" />
      </Section>
    </>
  );
}
