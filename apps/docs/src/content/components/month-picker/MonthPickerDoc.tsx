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
import Range from './examples/Range';
import rangeSrc from './examples/Range.tsx?raw';
import SearchForm from './examples/SearchForm';
import searchFormSrc from './examples/SearchForm.tsx?raw';
import Settlement from './examples/Settlement';
import settlementSrc from './examples/Settlement.tsx?raw';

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
        <SubSection id="settlement" title="정산월 선택(미래 월 막기)">
          <p>
            정산·마감처럼 지난 달까지만 고를 수 있으면 이번 달을 계산해 <code>max</code>로 줍니다. 비어 있을 때 형식을 알려 주려면{' '}
            <code>placeholder</code>를 씁니다.
          </p>
          <Demo code={settlementSrc} label="정산월 선택 예제 코드">
            <Settlement />
          </Demo>
        </SubSection>
        <SubSection id="range" title="기간(시작~종료 월)">
          <p>
            MonthPicker 두 개를 묶어 기간을 받습니다. 시작의 <code>max</code>를 종료월로, 종료의 <code>min</code>을 시작월로 서로 묶으면 거꾸로 된 기간을
            고를 수 없습니다. 두 입력은 <code>role="group"</code>으로 묶고 각자 <code>aria-label</code>로 시작·종료를 구분합니다.
          </p>
          <Demo code={rangeSrc} label="기간 예제 코드">
            <Range />
          </Demo>
        </SubSection>
        <SubSection id="search-form" title="조회조건 안에 두기·크기·상태">
          <p>
            조회조건 영역에서는 <code>size="small"</code>로 다른 입력과 높이를 맞춥니다. FormField에 <code>error</code>가 있으면 오류 상태가 되고,
            바꿀 수 없는 값은 <code>readOnly</code>로 보여 줍니다. 입력에서 Enter를 누르면 값을 확정하고 폼이 제출됩니다.
          </p>
          <Demo code={searchFormSrc} label="조회조건 예제 코드" align="start">
            <SearchForm />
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
          <li>
            라벨은 FormField로 연결하거나, 화면에 라벨이 없으면 <code>aria-label</code>을 줍니다. 기간처럼 두 개를 함께 쓰면 그룹 이름과 각 입력 이름(시작월·종료월)을
            모두 줍니다.
          </li>
          <li>
            막힌 범위는 <code>help</code>로 화면에도 적어 둡니다. 범위를 벗어난 값을 입력하면 조용히 이전 값으로 되돌리므로, 왜 되돌아갔는지 글로 알 수 있어야
            합니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={MonthPicker} element="input" />
      </Section>
    </>
  );
}
