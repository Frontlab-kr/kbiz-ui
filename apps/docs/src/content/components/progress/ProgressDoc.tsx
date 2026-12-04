import { Progress } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Upload from './examples/Upload';
import uploadSrc from './examples/Upload.tsx?raw';

export default function ProgressDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Progress } from '@kbiz-ui/react';`} />
        <p>
          엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 0~100으로 보여 줍니다. <code>status</code>를 주지 않으면 100%일 때 자동으로 완료가
          됩니다. 실패하면 <code>status="exception"</code>을 줍니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="format" title="건수로 보여 주기">
          <p>
            <code>format</code>으로 오른쪽 글자를 바꿉니다. 화면에 라벨이 있으면 <code>aria-labelledby</code>로 이름을 연결합니다.
          </p>
          <Demo code={uploadSrc} label="건수 표시 예제 코드">
            <Upload />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            <code>role="progressbar"</code>에 <code>aria-valuenow</code>와 <code>aria-valuetext</code>(예: "45%", "완료 100%")로 진행률을 알립니다.
            이름은 <code>aria-label</code>이나 <code>aria-labelledby</code>로 꼭 줍니다.
          </li>
          <li>완료·오류는 색만이 아니라 아이콘과 "완료"·"오류" 글자로도 구분합니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Progress} element={null} />
      </Section>
    </>
  );
}
