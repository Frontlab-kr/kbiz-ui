import { Progress } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Upload from './examples/Upload';
import uploadSrc from './examples/Upload.tsx?raw';
import Failure from './examples/Failure';
import failureSrc from './examples/Failure.tsx?raw';
import JobList from './examples/JobList';
import jobListSrc from './examples/JobList.tsx?raw';
import Stages from './examples/Stages';
import stagesSrc from './examples/Stages.tsx?raw';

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
        <SubSection id="stages" title="엑셀 업로드 단계별 진행">
          <p>
            읽기·검증·저장처럼 단계가 나뉘면 단계마다 작은 막대(<code>size="small"</code>)를 둡니다. 끝난 단계는 100%라 자동으로 완료가 되고, 남은 단계는
            0%로 둡니다. 막대마다 단계 이름을 <code>aria-label</code>로 줍니다.
          </p>
          <Demo code={stagesSrc} label="단계별 진행 예제 코드">
            <Stages />
          </Demo>
        </SubSection>
        <SubSection id="failure" title="실패 표시">
          <p>
            처리가 멈추면 <code>status="exception"</code>을 주고 막대는 멈춘 지점에 그대로 둡니다. 왜 멈췄는지와 무엇을 고치면 되는지는 막대 아래 글로
            적습니다. <code>format</code>을 쓰면 상태 아이콘 대신 그 글자가 보이므로 “멈춤”처럼 상태를 글자에 넣습니다.
          </p>
          <Demo code={failureSrc} label="실패 표시 예제 코드">
            <Failure />
          </Demo>
        </SubSection>
        <SubSection id="job-list" title="여러 작업 목록">
          <p>
            배치 작업 현황처럼 여러 작업을 한 목록에 둘 때는 줄마다 작은 막대를 쓰고 상태는 Tag 글자로 따로 보여 줍니다. 상태를 Tag가 알려 주므로 막대 글자는{' '}
            <code>format</code>으로 퍼센트만 남깁니다. 막대 이름에는 작업 이름을 넣어 어느 작업의 진행률인지 구분합니다.
          </p>
          <Demo code={jobListSrc} label="작업 목록 예제 코드">
            <JobList />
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
          <li>
            <code>format</code>이 문자열을 돌려주면 그 글자를 읽고, 상태가 있으면 앞에 “완료”·“오류”를 붙여 읽습니다(예: “오류 527 / 850명에서 멈춤”).
            JSX를 돌려주면 퍼센트를 읽습니다.
          </li>
          <li>
            막대는 값이 바뀔 때마다 알리지 않습니다. 시작·완료·실패처럼 중요한 순간은 <code>role="status"</code> 영역에 글로 알립니다.
          </li>
          <li>여러 막대를 함께 둘 때는 막대마다 작업·단계 이름을 따로 줘서 목록에서 구분되게 합니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Progress} element={null} />
      </Section>
    </>
  );
}
