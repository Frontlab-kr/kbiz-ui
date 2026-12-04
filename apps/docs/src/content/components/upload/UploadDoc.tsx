import { FormField, Upload } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Drag from './examples/Drag';
import dragSrc from './examples/Drag.tsx?raw';
import Existing from './examples/Existing';
import existingSrc from './examples/Existing.tsx?raw';
import Limit from './examples/Limit';
import limitSrc from './examples/Limit.tsx?raw';

const heroSrc = `<FormField label="첨부 파일">
  <Upload multiple hint="파일당 10MB까지" maxSize={10 * 1024 * 1024} />
</FormField>`;

export default function UploadDoc() {
  return (
    <>
      <Demo code={heroSrc} label="대표 예제 코드">
        <div style={{ width: 360 }}>
          <FormField label="첨부 파일">
            <Upload multiple hint="파일당 10MB까지" maxSize={10 * 1024 * 1024} />
          </FormField>
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Upload, type UploadFile } from '@kbiz-ui/react';`} />
        <p>
          파일을 골라 목록으로 관리합니다. <strong>파일을 서버로 보내지는 않습니다.</strong> 업무 화면은 보통 저장 버튼을 누를 때 다른 입력값과 함께 올리므로, 저장할 때{' '}
          <code>fileList</code>에서 <code>file</code>(브라우저 File 객체)을 꺼내 <code>FormData</code>로 화면의 API에 보냅니다.
        </p>
        <p>
          목록 항목은 <code>{'{ uid, name, size, url, file }'}</code>입니다. 서버에 이미 있는 파일은 <code>url</code>을 주면 이름이 내려받기 링크가 되고, 새로 고른 파일은{' '}
          <code>file</code>이 있습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            <code>multiple</code>이 없으면 새로 고른 파일이 기존 파일을 바꿉니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드" align="start">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="limit" title="형식·크기·개수 제한">
          <p>
            <code>accept</code>, <code>maxSize</code>(바이트), <code>maxCount</code>를 벗어난 파일은 목록에 넣지 않고 이유를 알려 줍니다. 그 밖의 검사는{' '}
            <code>beforeUpload</code>에서 문장을 돌려주면 같은 자리에 보입니다. 브라우저의 파일 선택 창에서 <code>accept</code>를 우회할 수 있으므로 서버에서도 반드시 다시
            검사합니다.
          </p>
          <Demo code={limitSrc} label="제한 예제 코드" align="start">
            <Limit />
          </Demo>
        </SubSection>
        <SubSection id="drag" title="끌어다 놓기">
          <Demo code={dragSrc} label="끌어다 놓기 예제 코드" align="start">
            <Drag />
          </Demo>
        </SubSection>
        <SubSection id="existing" title="상세 화면 (기존 첨부 + 새 파일)">
          <p>
            조회할 때는 <code>readOnly</code>로 목록만 보여 주고, 수정할 때 추가·삭제를 켭니다.
          </p>
          <Demo code={existingSrc} label="상세 화면 예제 코드" align="start">
            <Existing />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          실제 파일 입력은 숨기고, 화면에 보이는 버튼(또는 끌어다 놓는 영역)이 파일 선택 창을 엽니다. FormField 라벨과 버튼 문구를 합쳐 “첨부 파일 파일 선택”처럼 읽고,{' '}
          <code>hint</code>는 버튼의 설명으로 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '첨부 버튼 → 내려받기 링크 → 삭제 버튼 순서로 이동합니다.'],
            ['Enter / Space', '파일 선택 창을 엽니다(끌어다 놓는 영역도 같습니다).'],
            ['Enter (삭제 버튼)', '파일을 목록에서 뺍니다. 포커스는 다음 삭제 버튼(없으면 첨부 버튼)으로 갑니다.'],
          ]}
        />
        <ul>
          <li>삭제 버튼은 “견적서.pdf 삭제”처럼 파일 이름을 함께 읽습니다.</li>
          <li>
            받지 못한 파일의 이유는 <code>role="status"</code> 영역에 나와 화면 낭독기가 읽습니다.
          </li>
          <li>끌어다 놓기는 마우스 전용 기능이라, 같은 일을 언제나 버튼으로도 할 수 있습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Upload} element={null} />
      </Section>
    </>
  );
}
