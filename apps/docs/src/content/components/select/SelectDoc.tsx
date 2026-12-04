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
import Multiple from './examples/Multiple';
import multipleSrc from './examples/Multiple.tsx?raw';
import Search from './examples/Search';
import searchSrc from './examples/Search.tsx?raw';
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
          여러 개를 고르려면 <code>mode="multiple"</code>을 주고(값은 배열), 항목이 많으면 <code>showSearch</code>로 글자를 쳐서 거릅니다. 거래처·사원처럼
          수백 개 이상이거나 서버에서 찾아야 하면 <Link to="/docs/combobox">Combobox</Link>를 쓰세요. 생김새는 <Link to="/docs/input">Input</Link>과 같습니다.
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
        <SubSection id="multiple" title="여러 개 고르기">
          <p>
            <code>mode="multiple"</code>이면 값이 <code>string[]</code>이고 고른 항목은 상자 안에 태그로 보입니다. 목록은 고른 뒤에도 열려 있고, 같은 항목을
            다시 고르면 뺍니다. 값은 고른 순서가 아니라 선택지 순서대로 정렬됩니다. 태그가 많아 상자가 커지는 게 싫으면 <code>maxTagCount</code>로 개수를 정하면
            나머지는 <code>+N</code>으로 줄어듭니다.
          </p>
          <Demo code={multipleSrc} label="여러 개 고르기 예제 코드">
            <Multiple />
          </Demo>
        </SubSection>
        <SubSection id="search" title="검색">
          <p>
            <code>showSearch</code>를 주면 입력 칸에 글자를 쳐서 목록을 거릅니다. 대소문자·띄어쓰기를 무시하고 이름에 들어 있는지 봅니다. 한글을 조합하는 동안에는
            Enter·방향키를 가로채지 않습니다. 고르지 않고 나가면 이전 값으로 돌아갑니다. 서버에서 목록을 받으려면 <code>filterOption={'{false}'}</code>와{' '}
            <code>onSearch</code>를 씁니다.
          </p>
          <Demo code={searchSrc} label="검색 예제 코드">
            <Search />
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
        <p>
          <code>mode="multiple"</code>·<code>showSearch</code>에서는 입력 칸(<code>combobox</code>)과 목록(<code>listbox</code>)으로 된 WAI-ARIA 콤보박스
          패턴을 따릅니다. 포커스는 입력 칸에 머물고 <code>aria-activedescendant</code>로 현재 항목을 알립니다. 여러 개 고르기에서는 목록이{' '}
          <code>aria-multiselectable</code>이고, 고른 항목은 "2개 선택: 김민준, 이서연"처럼 입력 칸 설명으로 읽힙니다.
        </p>
        <KeyTable
          rows={[
            ['↓ / ↑', '목록을 열고 항목 사이를 이동합니다(비활성 항목은 건너뜀). Alt+↓는 열기, Alt+↑는 닫기입니다.'],
            ['Enter', '항목을 고릅니다. 여러 개 고르기에서는 넣고 빼며 목록은 열린 채로 둡니다.'],
            ['Space', '검색이 없으면 Enter와 같습니다. 검색 칸에서는 공백을 입력합니다.'],
            ['Backspace', '여러 개 고르기에서 검색어가 비어 있으면 마지막 태그를 뺍니다.'],
            ['Esc', '목록을 닫습니다. 닫혀 있으면 검색어를 지웁니다.'],
            ['글자 입력', '검색(showSearch)일 때 목록을 거릅니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Select} element={null} />
      </Section>
    </>
  );
}
