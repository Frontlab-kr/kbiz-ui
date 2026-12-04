import { Timeline } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Approval from './examples/Approval';
import approvalSrc from './examples/Approval.tsx?raw';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Inquiry from './examples/Inquiry';
import inquirySrc from './examples/Inquiry.tsx?raw';
import Label from './examples/Label';
import labelSrc from './examples/Label.tsx?raw';
import Pending from './examples/Pending';
import pendingSrc from './examples/Pending.tsx?raw';

export default function TimelineDoc() {
  return (
    <>
      <Demo code={approvalSrc} label="대표 예제 코드">
        <Approval />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Timeline } from '@kbiz-ui/react';`} />
        <p>
          처리 이력·결재 진행·배송 추적·변경 이력처럼 시간 순서로 일어난 일을 <code>items</code>에 순서대로 넣습니다. 정해진 단계 중 현재
          위치를 보여 줄 때는 <Link to="/docs/steps">Steps</Link>가 맞고, 실제로 일어난 기록을 쌓아 보여 줄 때는 Timeline이 맞습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>항목마다 점과 연결선이 붙습니다. 점 색은 기본 파란색입니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드" align="start">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="label" title="날짜 열">
          <p>
            항목에 <code>label</code>을 주면 왼쪽에 날짜 열이 생깁니다. 일시는 <code>YYYY.MM.DD HH:mm</code>로 적고, 숫자는 고정폭으로 맞춰
            세로로 정렬됩니다. 열 너비는 CSS 변수 <code>--kb-timeline-label-width</code>(기본 132px)로 바꿉니다.
          </p>
          <Demo code={labelSrc} label="날짜 열 예제 코드" align="start">
            <Label />
          </Demo>
        </SubSection>
        <SubSection id="approval" title="결재 진행">
          <p>
            <code>color</code>로 승인(<code>success</code>)·반려(
            <code>danger</code>)·대기(<code>warning</code>)를 구분합니다. 색만으로는 상태를 알 수 없으므로 내용에 상태 글자를 쓰거나{' '}
            <code>statusText</code>로 화면 낭독기용 상태를 함께 줍니다.
          </p>
          <Demo code={approvalSrc} label="결재 진행 예제 코드" align="start">
            <Approval />
          </Demo>
        </SubSection>
        <SubSection id="pending" title="진행 중">
          <p>
            <code>pending</code>에 문구를 주면 마지막에 진행 중 항목(속 빈 점)이 붙고, 그 앞 연결선이 점선이 됩니다.
          </p>
          <Demo code={pendingSrc} label="진행 중 예제 코드" align="start">
            <Pending />
          </Demo>
        </SubSection>
        <SubSection id="inquiry" title="문의 처리 이력(최신순)">
          <p>
            <code>reverse</code>로 최신 항목을 맨 위에 둡니다. 데이터는 시간 순서 그대로 넘기면 됩니다.
          </p>
          <Demo code={inquirySrc} label="문의 처리 이력 예제 코드" align="start">
            <Inquiry />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            순서 목록(<code>ol</code>/<code>li</code>)으로 그립니다. 화면에 제목이 없으면 <code>aria-label</code>로 목록 이름(예: "결재
            이력")을 줍니다.
          </li>
          <li>
            점과 연결선은 장식(<code>aria-hidden</code>)입니다. 상태는 <code>statusText</code>가 내용 앞에 숨은 글자로 읽힙니다. 예: "반려:
            정하준 본부장".
          </li>
          <li>진행 중 항목은 "진행 중:"이 앞에 붙어 읽힙니다.</li>
          <li>
            <code>mode="alternate"</code>는 보기에만 좌우가 바뀌고 읽는 순서는 그대로입니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-timeline" title="Timeline">
          <PropsTable component={Timeline} element={null} />
        </SubSection>
        <SubSection id="api-timelineitem" title="TimelineItem">
          <ul>
            <li>
              <code>children</code>: 내용 · <code>label</code>: 날짜·시각 열 · <code>key</code>: React key
            </li>
            <li>
              <code>color</code>: <code>'primary' | 'success' | 'warning' | 'danger' | 'gray'</code> (기본 primary)
            </li>
            <li>
              <code>statusText</code>: 화면 낭독기용 상태 문구 · <code>dot</code>: 점 대신 넣을 아이콘 · <code>pending</code>: 진행 중 항목
            </li>
          </ul>
        </SubSection>
      </Section>
    </>
  );
}
