import { Radio, RadioGroup } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Field from './examples/Field';
import fieldSrc from './examples/Field.tsx?raw';
import Vertical from './examples/Vertical';
import verticalSrc from './examples/Vertical.tsx?raw';

export default function RadioDoc() {
  return (
    <>
      <Demo code={fieldSrc} label="상세 폼 예제 코드">
        <Field />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { RadioGroup, Radio } from '@kbiz-ui/react';`} />
        <p>
          <code>RadioGroup</code>에 <code>options</code>를 주면 됩니다. 라벨을 꾸미거나 선택지마다 다른 내용을 넣으려면 <code>Radio</code>를 직접 넣습니다.{' '}
          <code>onChange</code>는 선택한 값을 받습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            조회조건의 "전체 / 사용 / 미사용"처럼 선택지가 2~5개일 때 씁니다. 더 많으면 Select가 낫습니다. "전체"는 값 <code>''</code>로 둘 수 있습니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="form-field" title="FormField와 함께">
          <p>FormField 라벨이 묶음 이름이 되고, 필수·오류 상태가 묶음에 붙습니다.</p>
          <Demo code={fieldSrc} label="FormField 예제 코드">
            <Field />
          </Demo>
        </SubSection>
        <SubSection id="vertical" title="세로 배치·직접 넣기">
          <Demo code={verticalSrc} label="세로 배치 예제 코드">
            <Vertical />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '묶음으로 들어갑니다. 선택된 라디오(없으면 첫 번째)에 포커스가 가고, 다시 Tab을 누르면 묶음을 빠져나갑니다.'],
            ['← → ↑ ↓', '이전·다음 선택지로 옮기며 바로 선택합니다.'],
            ['Space', '포커스된 선택지를 선택합니다.'],
          ]}
        />
        <ul>
          <li>
            묶음은 <code>role="radiogroup"</code>, 선택지는 <code>role="radio"</code>입니다.
          </li>
          <li>비활성 선택지는 방향키 이동에서 건너뜁니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-radio-group" title="RadioGroup">
          <PropsTable component={RadioGroup} element={null} />
        </SubSection>
        <SubSection id="api-radio" title="Radio">
          <PropsTable component={Radio} element={null} />
        </SubSection>
      </Section>
    </>
  );
}
