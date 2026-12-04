import { FormField, NumberInput } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Form from './examples/Form';
import formSrc from './examples/Form.tsx?raw';
import Precision from './examples/Precision';
import precisionSrc from './examples/Precision.tsx?raw';
import Range from './examples/Range';
import rangeSrc from './examples/Range.tsx?raw';
import Controls from './examples/Controls';
import controlsSrc from './examples/Controls.tsx?raw';

const heroSrc = `<FormField label="공급가액" required>
  <NumberInput defaultValue={1500000} min={0} suffix="원" />
</FormField>`;

export default function NumberInputDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 280 }}>
          <FormField label="공급가액" required>
            <NumberInput defaultValue={1500000} min={0} suffix="원" />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { NumberInput } from '@kbiz-ui/react';`} />
        <p>
          화면에는 <code>1,500,000</code>, 값은 숫자 <code>1500000</code>입니다. 비어 있으면 <code>null</code>입니다. <code>onChange</code>는 이벤트가 아니라
          값을 받습니다.
        </p>
        <p>
          브라우저의 <code>type="number"</code>는 콤마를 넣을 수 없고 마우스 휠로 값이 바뀌는 문제가 있어, 텍스트 입력 위에 숫자 동작을 직접 구현했습니다.
          스타일과 다른 props는 <Link to="/docs/input">Input</Link>과 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>입력하는 동안 콤마가 들어가고, 숫자 중간을 고쳐도 커서가 제자리에 있습니다. "₩1,000원"처럼 붙여 넣어도 숫자만 남습니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="precision" title="소수 자릿수">
          <p>
            <code>precision</code>은 소수점 아래 자릿수입니다. 입력 중에는 그 이상 받지 않고, 포커스를 잃으면 자릿수를 채웁니다(<code>1,385.5</code> →{' '}
            <code>1,385.50</code>).
          </p>
          <Demo code={precisionSrc} label="소수 자릿수 예제 코드">
            <Precision />
          </Demo>
        </SubSection>
        <SubSection id="range" title="범위와 음수">
          <p>
            <code>min</code>·<code>max</code>를 벗어난 값은 포커스를 잃을 때 범위 안으로 맞춥니다. <code>min</code>이 0 이상이면 음수 기호를 받지 않습니다.
          </p>
          <Demo code={rangeSrc} label="범위 예제 코드">
            <Range />
          </Demo>
        </SubSection>
        <SubSection id="form" title="폼 제출">
          <p>
            <code>name</code>을 주면 숨은 입력으로 콤마 없는 값이 전송됩니다.
          </p>
          <Demo code={formSrc} label="폼 제출 예제 코드">
            <Form />
          </Demo>
        </SubSection>
        <SubSection id="controls" title="늘리기·줄이기 버튼">
          <p><code>controls</code>를 주면 오른쪽에 ▲▼ 버튼이 생깁니다. 키보드는 ↑↓(Shift와 함께 10배)로 같은 일을 하므로 버튼은 Tab 순서에서 빠집니다. 범위 끝에서는 해당 버튼이 막힙니다.</p>
          <Demo code={controlsSrc} label="늘리기·줄이기 예제 코드">
            <Controls />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          역할은 <code>spinbutton</code>이고 현재 값(<code>aria-valuenow</code>)과 범위(<code>aria-valuemin</code>, <code>aria-valuemax</code>)를 알려 줍니다.
          화면 읽기 프로그램은 콤마가 들어간 표시 값을 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['↑ / ↓', '값을 step만큼 늘리거나 줄입니다.'],
            ['Shift + ↑ / ↓', 'step의 10배만큼 바꿉니다.'],
          ]}
        />
        <ul>
          <li>
            모바일에서는 <code>inputmode</code>로 숫자 키패드가 뜹니다(소수가 있으면 소수점 포함).
          </li>
          <li>금액·수량은 오른쪽 정렬, 고정폭 숫자로 자릿수가 세로로 맞습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={NumberInput} element="input" />
      </Section>
    </>
  );
}
