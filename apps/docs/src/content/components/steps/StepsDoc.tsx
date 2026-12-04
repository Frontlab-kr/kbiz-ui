import { Steps } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Clickable from './examples/Clickable';
import clickableSrc from './examples/Clickable.tsx?raw';
import Status from './examples/Status';
import statusSrc from './examples/Status.tsx?raw';
import Vertical from './examples/Vertical';
import verticalSrc from './examples/Vertical.tsx?raw';

const wide = { width: '100%', maxWidth: 640 };

export default function StepsDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <div style={wide}>
          <Basic />
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Steps } from '@kbiz-ui/react';`} />
        <p>
          <code>items</code>로 단계를, <code>current</code>(0부터)로 현재 단계를 정합니다. 앞 단계는 완료, 현재 단계는 진행 중, 뒤 단계는 대기로
          표시됩니다. 항목마다 <code>status</code>를 주면 그 값이 우선합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>결재·신청처럼 순서가 정해진 업무의 현재 위치를 보여 줍니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <div style={wide}>
              <Basic />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="status" title="반려·오류">
          <p>
            <code>status="error"</code>면 현재 단계를 오류로 표시합니다. 색만이 아니라 아이콘(×)과 화면 낭독기용 글자로도 알립니다.
          </p>
          <Demo code={statusSrc} label="오류 예제 코드">
            <div style={wide}>
              <Status />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="vertical" title="세로 배치">
          <p>
            <code>direction="vertical"</code>은 처리 이력처럼 설명이 긴 경우에 씁니다.
          </p>
          <Demo code={verticalSrc} label="세로 배치 예제 코드" align="start">
            <Vertical />
          </Demo>
        </SubSection>
        <SubSection id="clickable" title="단계 이동(단계별 입력)">
          <p>
            <code>onChange</code>를 주면 각 단계가 버튼이 되어 눌러서 이동합니다. 아직 갈 수 없는 단계는 <code>disabled</code>로 막습니다.
          </p>
          <Demo code={clickableSrc} label="단계 이동 예제 코드">
            <div style={wide}>
              <Clickable />
            </div>
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            순서 목록(<code>ol</code>)이고 현재 단계에 <code>aria-current="step"</code>을 줍니다. 목록 이름은 기본 "진행 단계"이며{' '}
            <code>aria-label</code>로 바꿉니다.
          </li>
          <li>각 단계의 상태(완료·진행 중·대기·오류)를 숨은 글자로 함께 읽습니다. 예: "팀장 승인 (진행 중)".</li>
          <li>
            <code>onChange</code>가 있을 때만 단계가 버튼이 됩니다.
          </li>
        </ul>
        <KeyTable
          rows={[
            ['Tab', '단계 버튼 사이를 이동합니다(onChange가 있을 때).'],
            ['Enter / Space', '그 단계로 이동합니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Steps} element={null} />
      </Section>
    </>
  );
}
