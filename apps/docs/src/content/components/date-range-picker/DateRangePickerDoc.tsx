import { DateRangePicker, FormField } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Form from './examples/Form';
import formSrc from './examples/Form.tsx?raw';
import Presets from './examples/Presets';
import presetsSrc from './examples/Presets.tsx?raw';

const heroSrc = `<FormField label="조회기간" layout="horizontal" labelWidth={72}>
  <DateRangePicker />
</FormField>`;

export default function DateRangePickerDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <FormField label="조회기간" layout="horizontal" labelWidth={72}>
          <DateRangePicker />
        </FormField>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { DateRangePicker } from '@kbiz-ui/react';`} />
        <p>
          값은 <code>[시작일, 종료일]</code>이고 각각 <code>'YYYY-MM-DD'</code> 또는 <code>null</code>입니다. 입력 방식·표시 형식·날짜 제한은{' '}
          <Link to="/docs/date-picker">DatePicker</Link>와 같습니다.
        </p>
        <p>
          시작일이 종료일보다 늦으면 자동으로 서로 바꿉니다. 조회 화면에서 "종료일이 시작일보다 빠릅니다" 같은 오류를 따로 띄우지 않아도 됩니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            달력에서는 시작일과 종료일을 차례로 누릅니다. 빠른 선택은 오늘에서 거꾸로 셉니다(1주 = 7일 전 ~ 오늘, 1개월 = 한 달 전 같은 날 ~ 오늘).
            현재 값과 같은 버튼은 눌린 상태로 보입니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="presets" title="빠른 선택 바꾸기">
          <p>
            <code>presets</code>로 버튼을 바꾸거나 <code>false</code>로 숨깁니다. 계산한 기간은 <code>min</code>·<code>max</code> 안으로 맞춥니다.
          </p>
          <Demo code={presetsSrc} label="빠른 선택 예제 코드">
            <Presets />
          </Demo>
        </SubSection>
        <SubSection id="form" title="폼 제출">
          <p>
            <code>name</code>에 두 이름을 주면 시작일·종료일이 각각 <code>YYYY-MM-DD</code>로 전송됩니다.
          </p>
          <Demo code={formSrc} label="폼 제출 예제 코드">
            <Form />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>달력 키보드 동작은 DatePicker와 같습니다.</p>
        <KeyTable
          rows={[
            ['Tab', '시작일 → 종료일 → 달력 버튼 → 빠른 선택 버튼 순서로 이동합니다.'],
            ['Alt + ↓', '입력에서 달력을 엽니다.'],
            ['Enter', '입력한 날짜를 확정합니다.'],
          ]}
        />
        <ul>
          <li>
            두 입력의 이름은 FormField 라벨과 합쳐 "조회기간 시작일", "조회기간 종료일"로 읽힙니다. FormField 없이 쓸 때는 <code>aria-label</code>을 주면 같은
            방식으로 붙습니다.
          </li>
          <li>
            달력 대화상자 이름이 "시작일 선택"에서 "종료일 선택"으로 바뀌어 지금 무엇을 고르는지 알려 줍니다.
          </li>
          <li>
            빠른 선택 버튼은 <code>aria-pressed</code>로 현재 기간과 같은지 알려 줍니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={DateRangePicker} element={null} />
      </Section>
    </>
  );
}
