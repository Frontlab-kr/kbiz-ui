import { Skeleton } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Loaded from './examples/Loaded';
import loadedSrc from './examples/Loaded.tsx?raw';

export default function SkeletonDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Skeleton } from '@kbiz-ui/react';`} />
        <p>
          처음 불러오는 동안 내용 자리를 회색 막대로 잡아 둡니다. 다시 조회처럼 이미 내용이 있을 때는 <Link to="/docs/spin">Spin</Link>으로 덮는 편이
          낫습니다. <code>loading</code>이 <code>false</code>가 되면 <code>children</code>을 그립니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="loaded" title="불러온 뒤 내용 보이기">
          <Demo code={loadedSrc} label="불러온 뒤 예제 코드" align="start">
            <Loaded />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            막대는 화면 낭독기에서 숨기고, <code>role="status"</code>로 "불러오는 중"만 읽어 줍니다. 영역에는 <code>aria-busy="true"</code>를 답니다.
          </li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 반짝이는 애니메이션을 끕니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Skeleton} element={null} />
      </Section>
    </>
  );
}
