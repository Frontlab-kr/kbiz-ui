import { PageHeader } from '@kbiz-ui/patterns';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Description from './examples/Description';
import descriptionSrc from './examples/Description.tsx?raw';

export default function PageHeaderDoc() {
  return (
    <>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { PageHeader } from '@kbiz-ui/patterns';`} />
        <p>
          화면 맨 위에 둡니다. 현재 위치(<code>breadcrumb</code>), 화면 제목, 화면 버튼 영역(<code>extra</code>)을 한 줄로 정리합니다. 저장·삭제·엑셀처럼 화면
          전체에 걸리는 버튼은 여기에 모읍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            주 동작(저장)은 오른쪽 끝에 <code>primary</code>로 둡니다. 현재 위치 항목에 <code>href</code>를 주면 링크가 되고, 마지막 항목은 현재 화면이라
            링크가 되지 않습니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="description" title="설명">
          <p>
            <code>description</code>으로 화면 안내 문구를 제목 아래에 둡니다. 현재 위치가 필요 없는 팝업 화면에서는 <code>breadcrumb</code>를 생략합니다.
          </p>
          <Demo code={descriptionSrc} label="설명 예제 코드">
            <Description />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            현재 위치는 <code>&lt;nav aria-label="현재 위치"&gt;</code> 안의 목록이고, 마지막 항목에 <code>aria-current="page"</code>를 붙입니다. 구분 기호
            ›는 읽지 않습니다.
          </li>
          <li>
            화면 제목은 기본 <code>h1</code>입니다. 공통 레이아웃에 h1이 이미 있으면 <code>level={'{2}'}</code>를 줍니다(이 문서의 예제처럼).
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={PageHeader} element={null} />
      </Section>
    </>
  );
}
