import { Switch } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Field from './examples/Field';
import fieldSrc from './examples/Field.tsx?raw';
import Sizes from './examples/Sizes';
import sizesSrc from './examples/Sizes.tsx?raw';

export default function SwitchDoc() {
  return (
    <>
      <Demo code={fieldSrc} label="설정 폼 예제 코드">
        <Field />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Switch } from '@kbiz-ui/react';`} />
        <p>
          누르는 즉시 적용되는 설정에 씁니다. 저장 버튼을 눌러야 반영되는 폼 항목은 <Link to="/docs/checkbox">Checkbox</Link>가 더 알맞습니다.{' '}
          <code>onChange</code>는 켜짐 여부(<code>boolean</code>)를 받습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="sizes" title="크기·상태">
          <Demo code={sizesSrc} label="크기 예제 코드">
            <Sizes />
          </Demo>
        </SubSection>
        <SubSection id="form-field" title="FormField와 함께">
          <p>라벨 없이 FormField 안에 두면 FormField 라벨이 스위치 이름이 됩니다.</p>
          <Demo code={fieldSrc} label="FormField 예제 코드">
            <Field />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '스위치로 포커스를 옮깁니다.'],
            ['Space / Enter', '켜고 끕니다.'],
          ]}
        />
        <ul>
          <li>
            역할은 <code>switch</code>이고 상태는 <code>aria-checked</code>로 알립니다. 색만이 아니라 손잡이 위치로도 상태를 구분합니다.
          </li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 손잡이 이동 애니메이션을 끕니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Switch} element={null} />
      </Section>
    </>
  );
}
