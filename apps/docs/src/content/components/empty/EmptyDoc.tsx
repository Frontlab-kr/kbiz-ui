import { Empty } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Custom from './examples/Custom';
import InGrid from './examples/InGrid';
import inGridSrc from './examples/InGrid.tsx?raw';
import NoPermission from './examples/NoPermission';
import noPermissionSrc from './examples/NoPermission.tsx?raw';
import NoResult from './examples/NoResult';
import noResultSrc from './examples/NoResult.tsx?raw';
import customSrc from './examples/Custom.tsx?raw';

export default function EmptyDoc() {
  return (
    <>
      <Demo code={basicSrc} label="기본 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Empty } from '@kbiz-ui/react';`} />
        <p>조회 결과가 없거나 아직 등록한 항목이 없을 때 빈 영역에 둡니다. 다음에 할 일이 있으면 버튼을 함께 넣습니다.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="custom" title="글·크기·동작 바꾸기">
          <p>
            <code>description</code>으로 글을 바꾸고, <code>size="small"</code>은 그리드·목록 안처럼 좁은 곳에 씁니다. <code>image={'{null}'}</code>이면 그림을
            숨깁니다.
          </p>
          <Demo code={customSrc} label="바꾸기 예제 코드">
            <Custom />
          </Demo>
        </SubSection>
        <SubSection id="no-result" title="조회 결과 없음 · 조건 초기화">
          <p>
            어떤 조건으로 찾았는지 글에 함께 보여 주고, <code>children</code>에 조건 초기화 버튼을 둬 바로 다시 조회하게 합니다. 건수 글은{' '}
            <code>role="status"</code>로 두어 조회 뒤 결과를 화면 낭독기에 알립니다.
          </p>
          <Demo code={noResultSrc} label="조회 결과 없음 예제 코드" align="start">
            <NoResult />
          </Demo>
        </SubSection>
        <SubSection id="in-grid" title="그리드 안 빈 상태">
          <p>
            DataGrid의 <code>emptyText</code>에 <code>size="small"</code> Empty를 넣습니다. 그리드 칸 안은 방향키로 옮기는 영역이라 버튼을 넣지 않고, 다음
            할 일 버튼은 그리드 위 도구 영역에 둡니다.
          </p>
          <Demo code={inGridSrc} label="그리드 빈 상태 예제 코드" align="start">
            <InGrid />
          </Demo>
        </SubSection>
        <SubSection id="no-permission" title="권한 없음">
          <p>
            <code>image</code>로 그림을 바꿉니다(아이콘은 장식이라 읽히지 않습니다). 왜 볼 수 없는지와 누구에게 무엇을 요청하면 되는지를 함께 씁니다.
          </p>
          <Demo code={noPermissionSrc} label="권한 없음 예제 코드">
            <NoPermission />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            그림은 장식이라 화면 낭독기가 읽지 않고, 안내 글만 읽습니다. <code>image</code>로 바꾼 그림도 <code>aria-hidden</code>이거나 이름 없는 장식
            그림이어야 합니다(<code>@kbiz-ui/icons</code> 아이콘은 <code>title</code>을 주지 않으면 읽히지 않습니다).
          </li>
          <li>"데이터가 없습니다"만 쓰기보다 왜 비었는지(조건·권한·미등록)와 다음에 할 일을 글로 씁니다. 그림만으로 뜻을 전하지 않습니다.</li>
          <li>
            조회 뒤 결과가 없다는 것을 바로 알려야 하면 바깥 영역에 <code>role="status"</code>를 두거나 Toast로 알립니다(Empty 자체는 알림 영역이 아닙니다).
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Empty} element={null} />
      </Section>
    </>
  );
}
