import { FormField, TimePicker } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Format from './examples/Format';
import formatSrc from './examples/Format.tsx?raw';
import Step from './examples/Step';
import stepSrc from './examples/Step.tsx?raw';

const heroSrc = `<FormField label="출근 시각">
  <TimePicker defaultValue="09:00" />
</FormField>`;

export default function TimePickerDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 160 }}>
          <FormField label="출근 시각">
            <TimePicker defaultValue="09:00" />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { TimePicker } from '@kbiz-ui/react';`} />
        <p>
          값은 24시간 <code>'HH:mm'</code>(초까지면 <code>'HH:mm:ss'</code>) 문자열이고 비어 있으면 <code>null</code>입니다. 오전·오후로 보여 줘도 값은
          24시간이라 서버에 그대로 보냅니다.
        </p>
        <p>입력하는 방법이 세 가지입니다. 업무 사용자는 대부분 숫자를 바로 칩니다.</p>
        <ul>
          <li>
            숫자 입력: <code>0930</code>, <code>930</code>, <code>9:30</code>, <code>오후 2:30</code>을 모두 받습니다.
          </li>
          <li>↑↓: 커서가 있는 부분(시·분·초, 오전·오후)을 바꿉니다. 분은 <code>minuteStep</code> 간격으로 움직입니다.</li>
          <li>목록: 시계 버튼(또는 Alt+↓)으로 시·분 목록을 열어 고르고 확인합니다.</li>
        </ul>
        <p>
          크기·상태·되돌리기 규칙은 <Link to="/docs/date-picker">DatePicker</Link>와 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="step" title="간격·제한">
          <p>
            <code>minuteStep</code>은 목록의 분 칸과 ↑↓ 간격입니다. 직접 입력한 07분 같은 값은 그대로 받습니다. <code>disabledTime</code>으로 고를 수 없는 시각을
            막으면 입력은 되돌리고 목록의 확인 버튼은 비활성이 됩니다.
          </p>
          <Demo code={stepSrc} label="간격·제한 예제 코드">
            <Step />
          </Demo>
        </SubSection>
        <SubSection id="format" title="초·오전/오후">
          <Demo code={formatSrc} label="초·오전/오후 예제 코드">
            <Format />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          입력은 일반 텍스트 상자입니다. 목록은 시·분·초마다 <code>role="listbox"</code>이고 Tab으로 열 사이를 옮깁니다. 목록에서 움직인 값은 확인(또는 Enter) 전까지
          입력에 반영하지 않습니다.
        </p>
        <KeyTable
          rows={[
            ['↑ / ↓ (입력)', '커서가 있는 부분을 하나(또는 간격만큼) 올리고 내립니다. 바로 값이 바뀝니다.'],
            ['Alt + ↓', '목록을 엽니다.'],
            ['Enter (입력)', '입력한 시각을 확정합니다.'],
            ['↑ / ↓ (목록)', '이전·다음 칸으로 이동합니다.'],
            ['Home / End, PageUp / PageDown', '처음·끝으로, 다섯 칸씩 이동합니다.'],
            ['Tab', '다음 열(시 → 분 → 초 → 지금 → 확인)로 이동합니다.'],
            ['Enter (목록)', '고른 시각을 확정하고 닫습니다.'],
            ['Esc', '바꾸지 않고 닫고 입력으로 돌아갑니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={TimePicker} element="input" />
      </Section>
    </>
  );
}
