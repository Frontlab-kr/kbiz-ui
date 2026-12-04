import { Popconfirm } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Danger from './examples/Danger';
import dangerSrc from './examples/Danger.tsx?raw';
import LeaveConfirm from './examples/LeaveConfirm';
import leaveConfirmSrc from './examples/LeaveConfirm.tsx?raw';
import RowDelete from './examples/RowDelete';
import rowDeleteSrc from './examples/RowDelete.tsx?raw';
import Validate from './examples/Validate';
import validateSrc from './examples/Validate.tsx?raw';

export default function PopconfirmDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Popconfirm } from '@kbiz-ui/react';`} />
        <p>
          버튼 옆에 바로 뜨는 짧은 확인입니다. 확인 문구 한 줄과 확인·취소 버튼만 있으면 될 때 씁니다. 내용이 길거나 입력을 받아야 하면{' '}
          <Link to="/docs/dialog">Dialog</Link>를 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="danger" title="삭제 확인·서버 처리">
          <p>
            <code>okType="danger"</code>면 확인 버튼이 빨간색이 되고, 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스가 갑니다.{' '}
            <code>onConfirm</code>이 Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고, 실패(reject)하면 창을 열어 둡니다.
          </p>
          <Demo code={dangerSrc} label="삭제 확인 예제 코드">
            <Danger />
          </Demo>
        </SubSection>
        <SubSection id="row-delete" title="목록 행 삭제">
          <p>
            행마다 아이콘 삭제 버튼을 두고 확인 문구에 그 행의 이름을 넣어 무엇을 지우는지 분명히 합니다. 표 오른쪽 끝에서는{' '}
            <code>placement="left"</code>로 표 안쪽에 띄웁니다. 삭제하면 트리거가 사라지므로 포커스를 표 제목으로 옮깁니다.
          </p>
          <Demo code={rowDeleteSrc} label="행 삭제 예제 코드" align="start">
            <RowDelete />
          </Demo>
        </SubSection>
        <SubSection id="disabled" title="필요할 때만 묻기·버튼 글자">
          <p>
            고친 내용이 없으면 <code>disabled</code>로 묻지 않고 버튼의 <code>onClick</code>을 바로 실행합니다. <code>okText</code>·<code>cancelText</code>는
            “확인/취소” 대신 “나가기/계속 작성”처럼 동작 이름으로 씁니다.
          </p>
          <Demo code={leaveConfirmSrc} label="필요할 때만 묻기 예제 코드" align="start">
            <LeaveConfirm />
          </Demo>
        </SubSection>
        <SubSection id="controlled" title="열기 전 확인(제어)·비동기 처리">
          <p>
            <code>open</code>·<code>onOpenChange</code>로 열림을 직접 관리하면 열기 전에 필수 조건을 확인해 모자랄 때는 열지 않고 안내할 수 있습니다.{' '}
            <code>onConfirm</code>이 Promise를 돌려주면 끝날 때까지 확인 버튼이 처리 중으로 바뀌고 취소·Esc가 막힙니다.
          </p>
          <Demo code={validateSrc} label="열기 전 확인 예제 코드" align="start">
            <Validate />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          확인 창은 <code>role="alertdialog"</code>이고, 확인 문구가 이름(<code>aria-labelledby</code>), 설명이 설명(<code>aria-describedby</code>)으로 연결되어
          열리자마자 화면 낭독기가 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['Enter / Space', '트리거에서 확인 창을 엽니다. 창 안에서는 포커스된 버튼을 누릅니다.'],
            ['Tab', '취소·확인 버튼 사이를 이동합니다.'],
            ['Esc', '취소하고 닫습니다(`onCancel`). 트리거로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>열리면 확인 버튼(위험 동작이면 취소 버튼)에 포커스가 갑니다.</li>
          <li>처리 중에는 Esc·바깥 클릭으로 닫히지 않습니다.</li>
          <li>확인 문구는 “삭제할까요?”처럼 무엇을 하는지 묻고, 대상(행 이름·건수)을 넣습니다. 확인 버튼 글자도 “삭제”·“상신”처럼 동작 이름을 씁니다.</li>
          <li>
            아이콘만 있는 트리거에는 <code>IconButton</code>의 <code>label</code>로 “(주)한빛상사 삭제”처럼 대상까지 넣은 이름을 줍니다.
          </li>
          <li>확인한 결과(삭제했습니다 등)는 <code>role="status"</code> 영역이나 Toast로 알립니다. 확인 창은 닫히면서 사라지므로 결과를 담을 수 없습니다.</li>
          <li>삭제로 트리거가 사라지면 포커스가 갈 곳이 없어지므로, 표 제목이나 다음 행처럼 가까운 곳으로 직접 옮깁니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Popconfirm} element={null} />
      </Section>
    </>
  );
}
