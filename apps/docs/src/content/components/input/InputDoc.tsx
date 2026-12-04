import { FormField, Input, PasswordInput, SearchInput } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Affix from './examples/Affix';
import affixSrc from './examples/Affix.tsx?raw';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Clear from './examples/Clear';
import clearSrc from './examples/Clear.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';
import Status from './examples/Status';
import statusSrc from './examples/Status.tsx?raw';
import Count from './examples/Count';
import countSrc from './examples/Count.tsx?raw';
import Password from './examples/Password';
import passwordSrc from './examples/Password.tsx?raw';
import Search from './examples/Search';
import searchSrc from './examples/Search.tsx?raw';

const heroSrc = `<FormField label="거래처명" required>
  <Input placeholder="거래처명을 입력하세요" allowClear />
</FormField>`;

export default function InputDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ maxWidth: 360 }}>
          <FormField label="거래처명" required>
            <Input placeholder="거래처명을 입력하세요" allowClear />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Input } from '@kbiz-ui/react';`} />
        <p>
          <code>className</code>과 <code>style</code>은 바깥 상자에, 나머지 속성과 <code>ref</code>는 안쪽 <code>&lt;input&gt;</code>에 들어갑니다. 라벨은{' '}
          <Link to="/docs/form-field">FormField</Link>로 붙입니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>라벨이 화면에 따로 없으면 <code>aria-label</code>로 이름을 줘야 합니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기">
          <p>
            기본 높이는 <Link to="/docs/density">밀도</Link>를 따릅니다(기본 32px, 촘촘하게 28px). 같은 줄의 버튼과 높이가 맞습니다.
          </p>
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
        <SubSection id="affix" title="앞뒤 붙임">
          <p>
            <code>prefix</code>·<code>suffix</code>로 아이콘이나 단위를 붙입니다. 장식용 아이콘에는 <code>aria-hidden</code>을 줍니다.
          </p>
          <Demo code={affixSrc} label="앞뒤 붙임 예제 코드">
            <Affix />
          </Demo>
        </SubSection>
        <SubSection id="clear" title="지우기 버튼">
          <p>
            <code>allowClear</code>를 주면 값이 있을 때 지우기 버튼이 나타납니다. 지우면 <code>onChange</code>가 빈 값으로 호출되고 포커스는 입력에 남습니다.
          </p>
          <Demo code={clearSrc} label="지우기 버튼 예제 코드">
            <Clear />
          </Demo>
        </SubSection>
        <SubSection id="status" title="상태">
          <p>
            <code>status="error"</code>는 <code>aria-invalid</code>도 함께 붙입니다. 오류 메시지는 FormField의 <code>error</code>로 보여 주는 것을 권장합니다.
          </p>
          <Demo code={statusSrc} label="상태 예제 코드">
            <Status />
          </Demo>
        </SubSection>
        <SubSection id="count" title="글자 수">
          <p><code>showCount</code>로 글자 수를 보여 줍니다. <code>maxLength</code>가 있으면 "최대 20자"를 입력의 설명으로 연결해 화면 낭독기도 알 수 있습니다.</p>
          <Demo code={countSrc} label="글자 수 예제 코드">
            <Count />
          </Demo>
        </SubSection>
        <SubSection id="search" title="검색 입력">
          <p><code>SearchInput</code>은 Enter나 돋보기 버튼으로 <code>onSearch</code>를 부릅니다. 한글을 조합하는 중의 Enter(글자 확정)는 검색으로 보지 않습니다. <code>enterButton</code>을 주면 오른쪽에 조회 버튼이 붙습니다. 조건이 여럿이면 <Link to="/docs/search-panel">SearchPanel</Link>을 씁니다.</p>
          <Demo code={searchSrc} label="검색 입력 예제 코드">
            <Search />
          </Demo>
        </SubSection>
        <SubSection id="password" title="비밀번호">
          <p><code>PasswordInput</code>의 보기 버튼은 <code>aria-pressed</code>로 상태를 알립니다. 자동 완성은 <code>autoComplete</code>로 정합니다.</p>
          <Demo code={passwordSrc} label="비밀번호 예제 코드">
            <Password />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '입력으로 포커스를 옮깁니다. 지우기 버튼은 Tab 순서에서 빠집니다. 검색·비밀번호 보기 버튼은 Tab으로 갑니다.'],
            ['Enter', 'SearchInput에서 검색합니다(한글 조합 중에는 글자만 확정).'],
            ['Esc', '브라우저 기본 동작을 따릅니다.'],
          ]}
        />
        <ul>
          <li>FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.</li>
          <li>
            지우기 버튼은 마우스 사용자를 위한 보조 수단이라 Tab으로 가지 않고, 이름은 "입력 지우기"입니다. 키보드 사용자는 글자를 지워 같은 결과를
            얻습니다.
          </li>
          <li>포커스 표시는 테두리와 그림자를 합친 2px입니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-input" title="Input">
          <PropsTable component={Input} element="input" />
        </SubSection>
        <SubSection id="api-search-input" title="SearchInput">
          <PropsTable component={SearchInput} element="input" />
        </SubSection>
        <SubSection id="api-password-input" title="PasswordInput">
          <PropsTable component={PasswordInput} element="input" />
        </SubSection>
      </Section>
    </>
  );
}
