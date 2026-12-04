import { Segmented } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Icons from './examples/Icons';
import iconsSrc from './examples/Icons.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';

export default function SegmentedDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Segmented } from '@kbiz-ui/react';`} />
        <p>
          선택지 2~5개 중 하나를 버튼 묶음 모양으로 고릅니다. 조회 단위(일·주·월), 보기 방식(목록·카드), 그리드 위 상태 필터처럼 누르는 즉시 화면이 바뀌는
          전환에 씁니다. 폼에서 값을 입력받는 용도라면 <Link to="/docs/radio">Radio</Link>가 더 익숙합니다.
        </p>
        <p>
          <code>options</code>는 문자열 배열이나 <code>{'{ label, value, disabled, icon }'}</code> 목록입니다. 값을 주지 않으면 첫 번째 선택지가
          선택됩니다. <code>onChange</code>는 값을 받습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="icons" title="아이콘">
          <p>
            <code>icon</code>을 주면 이름 앞에 붙습니다. 아이콘만 쓸 때는 선택지마다 <code>aria-label</code>로 이름을 줘야 합니다.
          </p>
          <Demo code={iconsSrc} label="아이콘 예제 코드">
            <Icons />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기·꽉 채우기·비활성">
          <p>
            <code>block</code>을 주면 부모 너비를 채우고 칸을 같은 너비로 나눕니다. FormField 안에서는 라벨이 묶음 이름이 됩니다.
          </p>
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          라디오 묶음과 같은 의미입니다. 묶음은 <code>role="radiogroup"</code>, 칸은 <code>role="radio"</code>와 <code>aria-checked</code>로 선택 여부를
          알립니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '묶음으로 들어갑니다. 선택된 칸에 포커스가 가고, 다시 Tab을 누르면 묶음을 빠져나갑니다.'],
            ['← → ↑ ↓', '이전·다음 칸으로 옮기며 바로 선택합니다. 끝에서는 처음으로 돌아갑니다.'],
            ['Home / End', '첫 칸·마지막 칸을 선택합니다.'],
            ['Space / Enter', '포커스된 칸을 선택합니다.'],
          ]}
        />
        <ul>
          <li>비활성 칸은 방향키 이동에서 건너뜁니다.</li>
          <li>선택된 칸은 흰 바탕·굵은 글씨로 구분하고, 글자색 대비는 4.5:1 이상입니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Segmented} element={null} />
      </Section>
    </>
  );
}
