import { DatePicker, FormField } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Format from './examples/Format';
import formatSrc from './examples/Format.tsx?raw';
import Holidays from './examples/Holidays';
import holidaysSrc from './examples/Holidays.tsx?raw';
import Limit from './examples/Limit';
import limitSrc from './examples/Limit.tsx?raw';
import Status from './examples/Status';
import statusSrc from './examples/Status.tsx?raw';

const heroSrc = `<FormField label="등록일" required>
  <DatePicker defaultValue="2026-12-04" />
</FormField>`;

export default function DatePickerDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 200 }}>
          <FormField label="등록일" required>
            <DatePicker defaultValue="2026-12-04" />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { DatePicker } from '@kbiz-ui/react';`} />
        <p>
          값은 <code>'YYYY-MM-DD'</code> 문자열이고, 비어 있으면 <code>null</code>입니다. 화면 표시는 <code>2026.12.04</code>이지만 서버에 보내는 값은 형식이 하나라
          변환할 필요가 없습니다. <code>onChange</code>는 이벤트가 아니라 값을 받습니다.
        </p>
        <p>
          날짜 라이브러리 없이 동작합니다. 스타일과 크기는 <Link to="/docs/input">Input</Link>과 같습니다. 기간은{' '}
          <Link to="/docs/date-range-picker">DateRangePicker</Link>를 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            달력을 열지 않고 <code>20261204</code>처럼 숫자만 쳐도 구분자가 들어갑니다. <code>2026.1.5</code>처럼 한 자리로 쳐도 포커스를 잃을 때 맞춰
            줍니다. 값은 Enter를 누르거나 포커스를 잃을 때 확정됩니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="format" title="표시 형식">
          <p>
            <code>format</code>으로 <code>YYYY.MM.DD</code>(기본)와 <code>YYYY-MM-DD</code> 중에서 고릅니다. 값 형식은 바뀌지 않습니다.
          </p>
          <Demo code={formatSrc} label="표시 형식 예제 코드">
            <Format />
          </Demo>
        </SubSection>
        <SubSection id="limit" title="고를 수 있는 날짜 제한">
          <p>
            <code>min</code>·<code>max</code>로 범위를, <code>disabledDate</code>로 특정 날짜를 막습니다. 막힌 날짜를 직접 입력하면 이전 값으로 되돌립니다.
          </p>
          <Demo code={limitSrc} label="날짜 제한 예제 코드">
            <Limit />
          </Demo>
        </SubSection>
        <SubSection id="holidays" title="공휴일 표시">
          <p>
            <code>holidays</code>에 날짜와 이름을 넘기면 달력에 일요일과 같은 색으로 표시하고, 마우스를 올리거나 화면 낭독기로 읽을 때 이름을 알려 줍니다.
            공휴일 데이터는 들어 있지 않으므로 서버에서 받아 넘깁니다. 고르지 못하게 하려면 <code>disabledDate</code>를 함께 씁니다.
          </p>
          <Demo code={holidaysSrc} label="공휴일 표시 예제 코드">
            <Holidays />
          </Demo>
        </SubSection>
        <SubSection id="status" title="크기·상태">
          <Demo code={statusSrc} label="크기·상태 예제 코드">
            <Status />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          달력은 WAI-ARIA 날짜 선택 대화상자 패턴을 따릅니다. 열리면 선택된 날짜(없으면 오늘)에 포커스가 가고, 닫히면 입력으로 돌아옵니다.
        </p>
        <KeyTable
          rows={[
            ['Alt + ↓', '입력에서 달력을 엽니다.'],
            ['Enter', '입력에서는 값을 확정하고, 달력에서는 날짜를 고릅니다.'],
            ['← / →', '하루 전·후로 이동합니다.'],
            ['↑ / ↓', '한 주 전·후로 이동합니다.'],
            ['Home / End', '그 주의 일요일·토요일로 이동합니다.'],
            ['PageUp / PageDown', '이전·다음 달로 이동합니다.'],
            ['Shift + PageUp / PageDown', '이전·다음 해로 이동합니다.'],
            ['Esc', '달력을 닫고 입력으로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>
            날짜 버튼은 화면 글자로 시작해 "4일 2026년 12월 금요일"처럼 요일까지 읽고(음성 명령으로 "4"를 불러도 찾을 수 있게), 오늘은 <code>aria-current="date"</code>로 알립니다.
          </li>
          <li>
            고를 수 없는 날짜는 <code>aria-disabled</code>라 키보드로 지나갈 수 있지만 선택되지 않습니다.
          </li>
          <li>일요일은 빨강, 토요일은 파랑이며 둘 다 명도 대비 4.5:1 이상입니다. 공휴일은 <code>holidays</code>로 넘기면 일요일 색으로 표시하고 이름을 함께 읽습니다.</li>
          <li>
            모바일에서는 <code>inputmode="numeric"</code>으로 숫자 키패드가 뜹니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={DatePicker} element="input" />
      </Section>
    </>
  );
}
