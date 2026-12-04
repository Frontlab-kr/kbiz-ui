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
import Cards from './examples/Cards';
import cardsSrc from './examples/Cards.tsx?raw';
import DetailForm from './examples/DetailForm';
import detailFormSrc from './examples/DetailForm.tsx?raw';
import List from './examples/List';
import listSrc from './examples/List.tsx?raw';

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
        <SubSection id="list" title="목록 자리표시">
          <p>
            목록은 <code>title=&#123;false&#125;</code>로 제목 막대를 빼고 <code>rows</code>를 한 페이지 건수와 비슷하게 맞춥니다. 다 불러온 뒤 높이가 크게
            바뀌지 않아 화면이 덜 튑니다. 목록 전체를 Skeleton 하나로 감싸 “불러오는 중”이 한 번만 읽히게 합니다.
          </p>
          <Demo code={listSrc} label="목록 자리표시 예제 코드" align="start">
            <List />
          </Demo>
        </SubSection>
        <SubSection id="cards" title="요약 카드 자리표시">
          <p>
            카드 틀은 그대로 두고 안쪽만 Skeleton으로 바꿉니다. <code>rows=&#123;1&#125;</code>이면 제목 막대 하나와 본문 막대 하나가 그려져 “이름 + 숫자” 모양과
            맞습니다. 막대가 <code>--kb-color-bg-muted</code> 색이므로 카드 면은 더 밝은 <code>--kb-color-bg-subtle</code>이나 흰 바탕을 씁니다.
          </p>
          <Demo code={cardsSrc} label="카드 자리표시 예제 코드" align="start">
            <Cards />
          </Demo>
        </SubSection>
        <SubSection id="detail-form" title="상세 폼 자리표시">
          <p>
            항목 이름은 미리 알고 있으므로 그대로 보여 주고 값 자리만 막대로 잡습니다. 오래 머무는 상세 화면은 <code>active=&#123;false&#125;</code>로 반짝임을
            꺼서 덜 어수선하게 합니다.
          </p>
          <Demo code={detailFormSrc} label="상세 폼 자리표시 예제 코드" align="start">
            <DetailForm />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            막대는 화면 낭독기에서 숨기고, <code>role="status"</code>로 "불러오는 중"만 읽어 줍니다. 영역에는 <code>aria-busy="true"</code>를 답니다.
          </li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 반짝이는 애니메이션을 끕니다.</li>
          <li>
            Skeleton마다 “불러오는 중”을 한 번씩 읽으므로, 한 번에 불러오는 영역은 Skeleton 하나로 감쌉니다. 값 칸마다 따로 두면 항목 수만큼 반복해 읽힙니다.
          </li>
          <li>
            다 불러온 뒤에는 <code>children</code>이 그대로 그려질 뿐 따로 알리지 않습니다. 사용자가 직접 조회한 결과라면 “32건을 불러왔습니다”처럼{' '}
            <code>role="status"</code> 영역에 알립니다.
          </li>
          <li>Skeleton은 자리만 잡을 뿐 내용이 없으므로, 불러오는 동안 포커스를 그 안으로 옮기지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Skeleton} element={null} />
      </Section>
    </>
  );
}
