import { Breadcrumb } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Collapsed from './examples/Collapsed';
import collapsedSrc from './examples/Collapsed.tsx?raw';
import Router from './examples/Router';
import routerSrc from './examples/Router.tsx?raw';
import Siblings from './examples/Siblings';
import siblingsSrc from './examples/Siblings.tsx?raw';
import WithTitle from './examples/WithTitle';
import withTitleSrc from './examples/WithTitle.tsx?raw';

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
        <SubSection id="collapsed" title="긴 경로 줄이기">
          <p>
            메뉴 단계가 깊으면 처음과 마지막 두 단계만 보이고 가운데는 "…" 메뉴로 접습니다. <code>title</code>은 ReactNode라서{' '}
            <Link to="/docs/dropdown">Dropdown</Link>을 그대로 넣을 수 있습니다. 아이콘 버튼 이름에 숨긴 단계 수를 넣습니다.
          </p>
          <Demo code={collapsedSrc} label="긴 경로 줄이기 예제 코드" align="start">
            <Collapsed />
          </Demo>
        </SubSection>
        <SubSection id="siblings" title="같은 메뉴의 다른 화면으로 옮기기">
          <p>중간 단계를 메뉴 버튼으로 만들면, 상위 메뉴로 돌아가지 않고 같은 메뉴의 다른 화면으로 바로 옮길 수 있습니다.</p>
          <Demo code={siblingsSrc} label="드롭다운 경로 예제 코드" align="start">
            <Siblings />
          </Demo>
        </SubSection>
        <SubSection id="with-title" title="화면 제목과 함께">
          <p>
            경로 이름이 길면 줄을 바꿔 모두 보여 줍니다. 화면 제목은 Breadcrumb 안에 넣지 않고 제목 요소로 따로 둡니다. 버튼 영역까지 필요하면
            PageHeader를 씁니다.
          </p>
          <Demo code={withTitleSrc} label="화면 제목 예제 코드" align="start">
            <WithTitle />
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
          <li>
            <code>href</code> 항목은 링크, <code>onClick</code>만 준 항목은 버튼입니다. 둘 다 Tab으로 가고 Enter로 엽니다(버튼은 Space도).
          </li>
          <li>
            경로를 접을 때 "…" 버튼에는 숨긴 단계를 알 수 있는 이름(예: "숨긴 경로 3단계 보기")을 줍니다. 메뉴는 ↑↓로 옮기고 Enter로 고르며 Esc로
            닫습니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Breadcrumb} element={null} />
      </Section>
    </>
  );
}
