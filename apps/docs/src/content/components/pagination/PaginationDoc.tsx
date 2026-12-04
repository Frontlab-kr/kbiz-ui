import { Pagination } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Full from './examples/Full';
import fullSrc from './examples/Full.tsx?raw';
import Variants from './examples/Variants';
import variantsSrc from './examples/Variants.tsx?raw';

export default function PaginationDoc() {
  return (
    <>
      <Demo code={fullSrc} label="목록 화면 페이지 예제 코드">
        <Full />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Pagination } from '@kbiz-ui/react';`} />
        <p>
          서버에서 한 페이지씩 조회하는 목록 아래에 둡니다. <code>onChange</code>는 페이지와 페이지당 건수를 받으므로 그 값으로 다시 조회합니다. 그리드와
          함께 쓸 때는 <Link to="/docs/data-grid">DataGrid</Link>의 <code>pagination</code>을 쓰면 그리드 아래에 자동으로 붙습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>처음·끝 페이지는 늘 보이고, 현재 페이지 앞뒤 2쪽씩 보입니다. 사이가 비면 줄임표(…)로 줄입니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="full" title="전체 건수·페이지당 건수·바로 가기">
          <p>
            <code>showTotal</code>은 "총 1,234건"을, <code>showSizeChanger</code>는 페이지당 건수 선택을, <code>showQuickJumper</code>는 페이지 번호를
            입력하고 Enter로 이동하는 칸을 보여 줍니다. 페이지당 건수를 바꾸면 보던 첫 행이 들어 있는 페이지로 갑니다.
          </p>
          <p>맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.</p>
        </SubSection>
        <SubSection id="variants" title="간단 모드·크기·비활성">
          <p>
            <code>simple</code>은 좁은 영역용으로 페이지 번호 입력과 이전·다음만 보여 줍니다. <code>showTotal</code>에 함수를 주면 보이는 범위를 받아 직접
            그립니다.
          </p>
          <Demo code={variantsSrc} label="간단 모드 예제 코드">
            <Variants />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '버튼과 입력 칸을 차례로 지나갑니다.'],
            ['Enter / Space', '포커스된 페이지로 이동합니다.'],
            ['Enter (입력 칸)', '입력한 페이지로 이동합니다. 범위를 넘으면 처음·마지막 페이지로 맞춥니다.'],
          ]}
        />
        <ul>
          <li>
            전체는 <code>&lt;nav aria-label="페이지 이동"&gt;</code>이고, 페이지 버튼은 "3페이지", 화살표는 "다음 페이지"처럼 읽힙니다.
          </li>
          <li>
            현재 페이지는 <code>aria-current="page"</code>로 알리고, 색과 함께 테두리·굵기로도 구분합니다.
          </li>
          <li>줄임표는 화면 읽기 프로그램에서 읽지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Pagination} element={null} />
      </Section>
    </>
  );
}
