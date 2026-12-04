import { Descriptions } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Borderless from './examples/Borderless';
import borderlessSrc from './examples/Borderless.tsx?raw';
import Columns from './examples/Columns';
import columnsSrc from './examples/Columns.tsx?raw';

export default function DescriptionsDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드" align="start">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Descriptions } from '@kbiz-ui/react';`} />
        <p>
          조회 화면의 상세 정보처럼 고칠 수 없는 "라벨 | 값"을 표로 보여 줍니다. <code>items</code>에 <code>{'{ label, children, span }'}</code>을
          넘기고, <code>column</code>으로 한 줄에 놓을 쌍의 수를 정합니다. 줄의 마지막 항목은 남은 칸을 모두 차지합니다.
        </p>
        <p>
          고칠 수 있는 상세 폼은 <Link to="/docs/form-field">FormField</Link>를 씁니다. 값이 비면 <code>emptyText</code>(기본 <code>-</code>)를
          보여 줍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="columns" title="한 줄 항목 수">
          <Demo code={columnsSrc} label="한 줄 항목 수 예제 코드" align="start">
            <Columns />
          </Demo>
        </SubSection>
        <SubSection id="borderless" title="테두리 없음">
          <Demo code={borderlessSrc} label="테두리 없음 예제 코드" align="start">
            <Borderless />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            표(<code>table</code>)로 그리고 라벨은 <code>{'<th scope="row">'}</code>, 값은 <code>{'<td>'}</code>입니다. 화면 낭독기가 값을 읽을 때 라벨을
            함께 알려 줍니다.
          </li>
          <li>
            <code>title</code>이 표의 이름이 됩니다. 제목이 없으면 <code>aria-label</code>로 이름을 줍니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Descriptions} element={null} />
        <p>
          <code>items</code> 항목: <code>label</code>(이름), <code>children</code>(값), <code>span</code>(차지하는 칸 수, 기본 1), <code>key</code>.
        </p>
      </Section>
    </>
  );
}
