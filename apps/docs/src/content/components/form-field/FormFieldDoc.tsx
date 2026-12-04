import { FormField } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Disabled from './examples/Disabled';
import disabledSrc from './examples/Disabled.tsx?raw';
import Horizontal from './examples/Horizontal';
import horizontalSrc from './examples/Horizontal.tsx?raw';
import Validation from './examples/Validation';
import validationSrc from './examples/Validation.tsx?raw';
import Vertical from './examples/Vertical';
import verticalSrc from './examples/Vertical.tsx?raw';
import LabelAlign from './examples/LabelAlign';
import labelAlignSrc from './examples/LabelAlign.tsx?raw';

const customSrc = `import { useFormField } from '@kbiz-ui/react';

function MyInput() {
  const field = useFormField();
  return (
    <input
      id={field?.id}
      aria-describedby={field?.describedBy}
      aria-invalid={field?.invalid || undefined}
      aria-required={field?.required || undefined}
      disabled={field?.disabled}
    />
  );
}`;

export default function FormFieldDoc() {
  return (
    <>
      <Demo code={horizontalSrc} label="상세 폼 예제 코드">
        <Horizontal />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { FormField } from '@kbiz-ui/react';`} />
        <p>
          입력 요소 하나를 감싸면 라벨(<code>htmlFor</code>), 필수(<code>aria-required</code>), 오류(<code>aria-invalid</code>), 도움말·오류 메시지(
          <code>aria-describedby</code>)를 자동으로 연결합니다. id를 직접 만들 필요가 없습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="vertical" title="세로 배치">
          <p>기본 배치입니다. 등록 화면이나 팝업 폼에 씁니다.</p>
          <Demo code={verticalSrc} label="세로 배치 예제 코드">
            <Vertical />
          </Demo>
        </SubSection>
        <SubSection id="horizontal" title="가로 배치">
          <p>
            조회조건·상세 폼처럼 라벨이 왼쪽에 오는 화면은 <code>layout="horizontal"</code>을 씁니다. <code>labelWidth</code>를 같게 주면 입력 칸이 세로로 맞습니다.
            좁은 화면에서는 세로 배치로 바뀝니다.
          </p>
          <Demo code={horizontalSrc} label="가로 배치 예제 코드">
            <Horizontal />
          </Demo>
        </SubSection>
        <SubSection id="validation" title="검증 오류">
          <p>
            <code>error</code>에 메시지를 주면 입력이 오류 상태가 되고 메시지가 연결됩니다. 빈 칸으로 "확인"을 눌러 보세요.
          </p>
          <Demo code={validationSrc} label="검증 오류 예제 코드">
            <Validation />
          </Demo>
        </SubSection>
        <SubSection id="disabled" title="비활성">
          <Demo code={disabledSrc} label="비활성 예제 코드">
            <Disabled />
          </Demo>
        </SubSection>
        <SubSection id="custom" title="직접 만든 입력 연결">
          <p>
            <code>useFormField</code>로 연결 정보를 받아 이 시스템에 없는 입력 요소도 FormField에 넣을 수 있습니다.
          </p>
          <CodeBlock label="직접 만든 입력 연결 코드" code={customSrc} />
        </SubSection>
        <SubSection id="label-align" title="라벨 정렬·도움말 아이콘">
          <p>가로 배치에서 <code>labelAlign="right"</code>는 라벨 끝을 입력 상자에 붙이고, <code>colon</code>은 쌍점을 붙입니다. <code>tooltip</code>을 주면 라벨 옆에 도움말 아이콘이 생기고 마우스를 올리거나 포커스하면 설명이 뜹니다. 꼭 알아야 하는 내용은 <code>help</code>로 화면에 보입니다.</p>
          <Demo code={labelAlignSrc} label="라벨 정렬 예제 코드">
            <LabelAlign />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            필수 표시 <code>*</code>는 화면 읽기 프로그램에 숨기고, 대신 입력 요소의 <code>aria-required</code>로 "필수"를 알립니다.
          </li>
          <li>오류 메시지는 색만이 아니라 글자로 보여 줍니다.</li>
          <li>입력 요소에 포커스하면 라벨, 필수 여부, 오류·도움말 순서로 읽힙니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={FormField} element={null} />
      </Section>
    </>
  );
}
