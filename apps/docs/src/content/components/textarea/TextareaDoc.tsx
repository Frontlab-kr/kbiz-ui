import { FormField, Textarea } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Count from './examples/Count';
import countSrc from './examples/Count.tsx?raw';
import Status from './examples/Status';
import statusSrc from './examples/Status.tsx?raw';
import AutoSize from './examples/AutoSize';
import autoSizeSrc from './examples/AutoSize.tsx?raw';

const heroSrc = `<FormField label="비고" help="거래처에 전달되지 않는 내부 메모입니다.">
  <Textarea showCount maxLength={500} />
</FormField>`;

export default function TextareaDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 480 }}>
          <FormField label="비고" help="거래처에 전달되지 않는 내부 메모입니다.">
            <Textarea showCount maxLength={500} />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Textarea } from '@kbiz-ui/react';`} />
        <p>
          <code>className</code>과 <code>style</code>은 바깥 상자에, 나머지 속성과 <code>ref</code>는 <code>&lt;textarea&gt;</code>에 들어갑니다. 기본{' '}
          <code>rows</code>는 3입니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="count" title="글자 수">
          <p>
            <code>showCount</code>로 글자 수를 보여 줍니다. <code>maxLength</code>가 있으면 그 이상 입력되지 않습니다.
          </p>
          <Demo code={countSrc} label="글자 수 예제 코드">
            <Count />
          </Demo>
        </SubSection>
        <SubSection id="status" title="상태">
          <Demo code={statusSrc} label="상태 예제 코드">
            <Status />
          </Demo>
        </SubSection>
        <SubSection id="auto-size" title="높이 자동 조절">
          <p><code>autoSize</code>를 주면 내용에 맞춰 높이가 늘어납니다. <code>{"{ minRows, maxRows }"}</code>로 줄 수를 제한하고, 넘치면 스크롤됩니다. 이때 크기 조절 손잡이는 꺼집니다. <code>showCount</code>에 <code>maxLength</code>가 있으면 최대 글자 수를 설명으로 연결합니다.</p>
          <Demo code={autoSizeSrc} label="높이 자동 조절 예제 코드">
            <AutoSize />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.</li>
          <li>
            글자 수 표시는 입력할 때마다 읽히면 방해가 되므로 화면 읽기 프로그램에는 숨깁니다. 제한은 <code>maxLength</code>로 브라우저가 알려 줍니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Textarea} element="textarea" />
      </Section>
    </>
  );
}
