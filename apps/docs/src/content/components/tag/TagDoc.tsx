import { Tag } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Closable from './examples/Closable';
import closableSrc from './examples/Closable.tsx?raw';
import Colors from './examples/Colors';
import colorsSrc from './examples/Colors.tsx?raw';
import Icon from './examples/Icon';
import iconSrc from './examples/Icon.tsx?raw';

export default function TagDoc() {
  return (
    <>
      <Demo code={colorsSrc} label="색 예제 코드">
        <Colors />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Tag } from '@kbiz-ui/react';`} />
        <p>
          거래 상태, 구분, 선택한 조회조건처럼 짧은 값을 꼬리표로 보여 줍니다. 그리드의 신규·수정·삭제 표시는 DataGrid가 따로 그리므로 Tag를 쓰지 않아도
          됩니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="colors" title="색">
          <p>
            <code>color</code>는 <code>default</code>·<code>primary</code>·<code>info</code>·<code>success</code>·<code>warning</code>·<code>danger</code>(
            <code>error</code>와 같음) 중에서 고릅니다.
          </p>
          <Demo code={colorsSrc} label="색 예제 코드">
            <Colors />
          </Demo>
        </SubSection>
        <SubSection id="closable" title="삭제할 수 있는 꼬리표">
          <p>
            <code>closable</code>이면 × 버튼이 생깁니다. 목록 상태로 관리할 때는 <code>visible</code>을 주고 <code>onClose</code>에서 목록을 고칩니다.
          </p>
          <Demo code={closableSrc} label="삭제 예제 코드">
            <Closable />
          </Demo>
        </SubSection>
        <SubSection id="icon" title="아이콘">
          <Demo code={iconSrc} label="아이콘 예제 코드">
            <Icon />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '삭제 버튼으로 포커스를 옮깁니다.'],
            ['Enter / Space', '꼬리표를 지웁니다.'],
          ]}
        />
        <ul>
          <li>색만으로 뜻을 전하지 않도록 글자를 꼭 넣습니다. 글자와 배경은 명도 대비 4.5:1 이상입니다.</li>
          <li>
            삭제 버튼 이름은 <code>"영업1팀 삭제"</code>처럼 글자를 포함합니다. 글자가 문자열이 아니면 <code>closeLabel</code>로 이름을 줍니다.
          </li>
          <li>지운 뒤에는 포커스가 사라지므로, 목록에서 지울 때는 다음 꼬리표나 입력으로 포커스를 옮겨 주는 것이 좋습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Tag} element="span" />
      </Section>
    </>
  );
}
