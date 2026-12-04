import { Breadcrumb } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Router from './examples/Router';
import routerSrc from './examples/Router.tsx?raw';

export default function BreadcrumbDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Breadcrumb } from '@kbiz-ui/react';`} />
        <p>
          <code>items</code>의 마지막 항목이 현재 화면입니다. 화면 제목과 버튼 영역까지 필요하면 <Link to="/docs/page-header">PageHeader</Link>를
          씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>href</code>가 있는 항목은 링크가 되고, 마지막 항목은 링크로 만들지 않습니다.
          </p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="router" title="라우터 이동·구분자">
          <p>
            <code>href</code> 없이 <code>onClick</code>만 주면 링크 모양의 버튼이 됩니다. <code>separator</code>로 구분자를 바꿉니다.
          </p>
          <Demo code={routerSrc} label="라우터 이동 예제 코드">
            <Router />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            <code>nav</code> 영역(기본 이름 "현재 위치") 안의 순서 목록입니다. 화면에 탐색 영역이 여럿이면 <code>aria-label</code>로 구분합니다.
          </li>
          <li>
            마지막 항목에 <code>aria-current="page"</code>를 줍니다. 구분자는 읽히지 않습니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Breadcrumb} element={null} />
      </Section>
    </>
  );
}
