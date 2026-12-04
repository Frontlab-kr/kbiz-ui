import { Combobox, FormField } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import { depts } from './examples/data';
import Server from './examples/Server';
import serverSrc from './examples/Server.tsx?raw';
import Status from './examples/Status';
import statusSrc from './examples/Status.tsx?raw';

const heroSrc = `<FormField label="담당 부서" required help="부서명 일부로 검색합니다.">
  <Combobox options={depts} allowClear />
</FormField>`;

export default function ComboboxDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ width: 300 }}>
          <FormField label="담당 부서" required help="부서명 일부로 검색합니다.">
            <Combobox options={depts} allowClear />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Combobox } from '@kbiz-ui/react';`} />
        <p>
          입력한 글자로 목록을 걸러 고릅니다. 값은 목록에 있는 항목의 <code>value</code>만 될 수 있고, 고르지 않고 나가면 이전 값으로 돌아갑니다(자유 입력은
          받지 않습니다). 고르지 않았으면 <code>null</code>입니다.
        </p>
        <p>
          검색은 이름에 검색어가 들어 있는지 보며 대소문자와 띄어쓰기를 무시합니다("영업 1" → "영업1팀"). 항목이 적으면 <Link to="/docs/select">Select</Link>가
          더 간단합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="server" title="서버 검색">
          <p>
            <code>filterOption={'{false}'}</code>로 걸러 내기를 끄고 <code>onSearch</code>로 받은 검색어로 목록을 새로 불러옵니다. 불러오는 동안은{' '}
            <code>notFoundContent</code>로 상태를 보여 줍니다.
          </p>
          <Demo code={serverSrc} label="서버 검색 예제 코드">
            <Server />
          </Demo>
        </SubSection>
        <SubSection id="status" title="상태와 크기">
          <Demo code={statusSrc} label="상태 예제 코드">
            <Status />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA 콤보박스 패턴(목록 자동완성)을 따릅니다. 입력은 <code>combobox</code>, 목록은 <code>listbox</code> 역할이고 포커스는 입력에 둔 채{' '}
          <code>aria-activedescendant</code>로 현재 항목을 알립니다.
        </p>
        <KeyTable
          rows={[
            ['↓', '목록을 열거나 다음 항목으로 이동합니다(비활성 항목은 건너뜁니다).'],
            ['↑', '이전 항목으로 이동합니다.'],
            ['Alt + ↓ / Alt + ↑', '목록을 열고 닫습니다.'],
            ['Enter', '현재 항목을 고르고 닫습니다.'],
            ['Esc', '목록을 닫고 검색어를 되돌립니다.'],
            ['Home / End', '입력 칸 안에서 커서를 처음·끝으로 옮깁니다.'],
            ['Tab', '고르지 않고 다음 칸으로 이동합니다.'],
          ]}
        />
        <ul>
          <li>한글 조합 중에는 Enter·화살표를 입력기(IME)에 맡겨 글자가 깨지거나 엉뚱한 항목이 골라지지 않습니다.</li>
          <li>FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결되고, 목록 이름도 라벨을 따릅니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Combobox} element={null} />
      </Section>
    </>
  );
}
