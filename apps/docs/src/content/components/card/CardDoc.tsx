import { Card } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Flush from './examples/Flush';
import flushSrc from './examples/Flush.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';

export default function CardDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Card } from '@kbiz-ui/react';`} />
        <p>
          화면 안에서 내용을 구역으로 나눌 때 씁니다. 제목 오른쪽 <code>extra</code>에 그 구역의 버튼을 둡니다. 라벨-값 상세 정보는{' '}
          <Link to="/docs/descriptions">Descriptions</Link>와 함께 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="sizes" title="크기·테두리">
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
        <SubSection id="flush" title="표 꽉 채우기">
          <p>
            그리드나 표를 넣을 때는 <code>bodyPadding={'{false}'}</code>로 본문 여백을 없앱니다.
          </p>
          <Demo code={flushSrc} label="표 꽉 채우기 예제 코드">
            <Flush />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            제목이 있으면 <code>{'<section aria-labelledby>'}</code>로 그려 화면 낭독기의 영역 목록에 제목으로 나옵니다. 제목이 없으면 그냥 상자입니다.
          </li>
          <li>
            제목은 기본 <code>h3</code>입니다. 화면의 제목 구조에 맞게 <code>headingLevel</code>로 바꿉니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Card} element={null} />
      </Section>
    </>
  );
}
