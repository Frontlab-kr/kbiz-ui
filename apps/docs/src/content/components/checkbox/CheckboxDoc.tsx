import { Checkbox, CheckboxGroup } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import CheckAll from './examples/CheckAll';
import checkAllSrc from './examples/CheckAll.tsx?raw';
import Group from './examples/Group';
import groupSrc from './examples/Group.tsx?raw';
import SelectAll from './examples/SelectAll';
import selectAllSrc from './examples/SelectAll.tsx?raw';
import States from './examples/States';
import statesSrc from './examples/States.tsx?raw';

export default function CheckboxDoc() {
  return (
    <>
      <Demo code={groupSrc} label="체크박스 묶음 예제 코드">
        <Group />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Checkbox, CheckboxGroup } from '@kbiz-ui/react';`} />
        <p>
          <code>onChange</code>는 이벤트가 아니라 선택 여부(<code>boolean</code>)를 받습니다. 묶음은 <code>CheckboxGroup</code>에 <code>options</code>를 주고 값
          배열(<code>string[]</code>)로 다룹니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>라벨 글자를 눌러도 선택됩니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="group" title="묶음">
          <p>
            FormField 안에 두면 라벨이 묶음 이름이 됩니다. 값은 선택지 순서대로 정렬됩니다. 문자열 배열을 주면 라벨과 값이 같습니다.
          </p>
          <Demo code={groupSrc} label="묶음 예제 코드">
            <Group />
          </Demo>
        </SubSection>
        <SubSection id="select-all" title="전체 선택">
          <p>
            CheckboxGroup에 <code>checkAll</code>을 주면 맨 앞에 "전체" 체크박스가 붙습니다(문자열을 주면 그 글자가 라벨). 일부만 고르면 "일부 선택"(–)으로
            보이고, 누르면 비활성이 아닌 선택지를 모두 고르거나 모두 풉니다.
          </p>
          <Demo code={checkAllSrc} label="checkAll 예제 코드">
            <CheckAll />
          </Demo>
          <p>
            전체 선택을 묶음과 떨어진 곳에 두려면 Checkbox의 <code>indeterminate</code>로 직접 만듭니다.
          </p>
          <Demo code={selectAllSrc} label="전체 선택 예제 코드">
            <SelectAll />
          </Demo>
        </SubSection>
        <SubSection id="states" title="상태">
          <Demo code={statesSrc} label="상태 예제 코드">
            <States />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <KeyTable
          rows={[
            ['Tab', '다음 체크박스로 이동합니다.'],
            ['Space', '선택을 바꿉니다.'],
          ]}
        />
        <ul>
          <li>
            역할은 <code>checkbox</code>이고 일부 선택은 <code>aria-checked="mixed"</code>로 알립니다.
          </li>
          <li>
            묶음은 <code>role="group"</code>이며 FormField 라벨이나 <code>aria-label</code>이 묶음 이름이 됩니다.
          </li>
          <li>체크 상자 테두리는 배경과 3:1 이상 대비가 나도록 진한 회색을 씁니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-checkbox" title="Checkbox">
          <PropsTable component={Checkbox} element={null} />
        </SubSection>
        <SubSection id="api-checkbox-group" title="CheckboxGroup">
          <PropsTable component={CheckboxGroup} element={null} />
        </SubSection>
      </Section>
    </>
  );
}
