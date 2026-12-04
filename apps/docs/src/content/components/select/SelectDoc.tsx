import { FormField, Select } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Clear from './examples/Clear';
import clearSrc from './examples/Clear.tsx?raw';
import Disabled from './examples/Disabled';
import disabledSrc from './examples/Disabled.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';

const heroOptions = [
  { value: 'buy', label: '매입처' },
  { value: 'sell', label: '매출처' },
  { value: 'both', label: '매입·매출' },
];

const heroSrc = `<FormField label="거래처 구분" required>
  <Select options={options} placeholder="선택" allowClear />
</FormField>`;

export default function SelectDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ width: 280 }}>
          <FormField label="거래처 구분" required>
            <Select options={heroOptions} placeholder="선택" allowClear />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Select } from '@kbiz-ui/react';`} />
        <p>
          <code>options</code>에 <code>{'{ value, label }'}</code> 목록을 넘깁니다. 값은 문자열이고, 고르지 않았으면 <code>null</code>입니다.{' '}
          <code>onChange</code>는 이벤트가 아니라 값을 받습니다.
        </p>
        <p>
          항목이 20개를 넘거나 이름으로 찾아야 하면 <Link to="/docs/combobox">Combobox</Link>를 쓰세요. 생김새는 <Link to="/docs/input">Input</Link>과 같습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="clear" title="지우기">
          <p>
            <code>allowClear</code>를 주면 값을 비울 수 있습니다. 조회조건처럼 "전체"를 뜻하는 빈 값이 필요할 때 씁니다.
          </p>
          <Demo code={clearSrc} label="지우기 예제 코드">
            <Clear />
          </Demo>
        </SubSection>
        <SubSection id="disabled" title="비활성">
          <p>
            항목 하나만 막으려면 <code>disabled: true</code>를, 전체를 막으려면 <code>disabled</code> prop을 줍니다.
          </p>
          <Demo code={disabledSrc} label="비활성 예제 코드">
            <Disabled />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기">
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          Radix UI Select를 바탕으로 WAI-ARIA 선택 상자 패턴을 따릅니다. 여는 버튼은 <code>combobox</code>, 목록은 <code>listbox</code> 역할입니다.
        </p>
        <KeyTable
          rows={[
            ['Enter / Space / ↓', '목록을 엽니다.'],
            ['↑ / ↓', '항목 사이를 이동합니다.'],
            ['Home / End', '첫 항목·마지막 항목으로 이동합니다.'],
            ['Enter / Space', '항목을 고르고 닫습니다.'],
            ['Esc', '고르지 않고 닫습니다.'],
            ['글자 입력', '그 글자로 시작하는 항목으로 이동합니다.'],
          ]}
        />
        <ul>
          <li>FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.</li>
          <li>지우기 버튼은 Tab 순서에서 빠지고 이름은 "선택 지우기"입니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Select} element={null} />
      </Section>
    </>
  );
}
