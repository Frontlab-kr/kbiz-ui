import { FormField, MonthPicker } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Limit from './examples/Limit';
import limitSrc from './examples/Limit.tsx?raw';

const heroSrc = `<FormField label="정산월" required>
  <MonthPicker defaultValue="2026-12" />
</FormField>`;

export default function MonthPickerDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 180 }}>
          <FormField label="정산월" required>
            <MonthPicker defaultValue="2026-12" />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { MonthPicker } from '@kbiz-ui/react';`} />
        <p>
          정산월·기준월·급여월처럼 일 없이 연월만 받을 때 씁니다. 값은 <code>'YYYY-MM'</code> 문자열이고 비어 있으면 <code>null</code>입니다. 화면 표시는{' '}
          <code>2026.12</code>입니다.
        </p>
        <p>
          입력 방식과 되돌리기 규칙, 크기·상태는 <Link to="/docs/date-picker">DatePicker</Link>와 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>202612</code>처럼 숫자만 쳐도 구분자가 들어갑니다. <code>2026.3</code>처럼 한 자리로 쳐도 포커스를 잃을 때 <code>2026.03</code>으로 맞춥니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="limit" title="고를 수 있는 월 제한·표시 형식">
          <p>
            <code>min</code>·<code>max</code>로 범위를, <code>disabledMonth</code>로 특정 월(마감된 월 등)을 막습니다. 막힌 월을 직접 입력하면 이전 값으로 되돌립니다.{' '}
            <code>format="YYYY-MM"</code>으로 표시 구분자를 바꿀 수 있습니다.
          </p>
          <Demo code={limitSrc} label="월 제한 예제 코드">
            <Limit />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>월 표는 WAI-ARIA 그리드 패턴을 따릅니다. 열리면 선택된 월(없으면 이번 달)에 포커스가 가고, 닫히면 입력으로 돌아옵니다.</p>
        <KeyTable
          rows={[
            ['Alt + ↓', '입력에서 월 표를 엽니다.'],
            ['Enter', '입력에서는 값을 확정하고, 표에서는 월을 고릅니다.'],
            ['← / →', '한 달 전·후로 이동합니다.'],
            ['↑ / ↓', '석 달 전·후(위·아래 줄)로 이동합니다.'],
            ['Home / End', '그 줄의 처음·끝으로 이동합니다.'],
            ['PageUp / PageDown', '이전·다음 해로 이동합니다.'],
            ['Esc', '표를 닫고 입력으로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>
            표 제목(“2026년”)이 표의 이름이라 월 버튼은 “12월”처럼 화면 글자 그대로 읽습니다. 이번 달은 <code>aria-current</code>로 알립니다.
          </li>
          <li>
            고를 수 없는 월은 <code>aria-disabled</code>라 키보드로 지나갈 수 있지만 선택되지 않습니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={MonthPicker} element="input" />
      </Section>
    </>
  );
}
