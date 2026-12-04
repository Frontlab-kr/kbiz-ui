import { Calendar } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import CellRender from './examples/CellRender';
import cellRenderSrc from './examples/CellRender.tsx?raw';
import ControlledMonth from './examples/ControlledMonth';
import controlledMonthSrc from './examples/ControlledMonth.tsx?raw';
import Events from './examples/Events';
import eventsSrc from './examples/Events.tsx?raw';
import Holidays from './examples/Holidays';
import holidaysSrc from './examples/Holidays.tsx?raw';

const wide = { width: '100%', maxWidth: 960 };

export default function CalendarDoc() {
  return (
    <>
      <Demo code={eventsSrc} label="대표 예제 코드">
        <div style={wide}>
          <Events />
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Calendar } from '@kbiz-ui/react';`} />
        <p>
          그룹웨어 일정·휴가·배송 예정처럼 날짜별 내용을 한 달 판에 보여 주는 월간 일정표입니다. 입력란 옆에서 날짜 하나를 고르는 작은 달력은{' '}
          <code>DatePicker</code>를 씁니다.
        </p>
        <p>
          날짜는 <code>'YYYY-MM-DD'</code>, 달은 <code>'YYYY-MM'</code> 문자열입니다. 일정은 <code>events</code>로 넘기고, 칸 안을 직접 그리려면{' '}
          <code>dateCellRender</code>를 씁니다. 공휴일 데이터는 내장하지 않으므로 <code>holidays</code>로 넘깁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>
            날짜를 누르거나 Enter를 치면 <code>onSelect</code>가 불립니다. 오늘은 파란 동그라미로, 일요일·공휴일은 빨강, 토요일은 파랑으로
            표시합니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <div style={wide}>
              <Basic />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="events" title="일정 표시">
          <p>
            <code>events</code>의 각 일정은 <code>date</code>(시작)와 선택 <code>endDate</code>(끝)를 가집니다. 여러 날에 걸친 일정은 날마다 칩으로
            반복됩니다. 한 칸에 <code>maxEventsPerDay</code>(기본 3)개를 넘으면 "+N개"가 보이고, <code>onMoreClick</code>으로 그날 목록을 엽니다.{' '}
            <code>onEventClick</code>을 주면 칩이 버튼이 됩니다.
          </p>
          <Demo code={eventsSrc} label="일정 표시 예제 코드">
            <div style={wide}>
              <Events />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="holidays" title="공휴일 넘기기">
          <p>
            <code>{`{ 'YYYY-MM-DD': '이름' }`}</code> 꼴로 넘기면 날짜가 빨간 글자가 되고 이름이 칸에 보이며 화면 낭독기에도 함께 읽힙니다. 회사
            창립기념일 같은 사내 휴일도 같은 방법으로 넣습니다.
          </p>
          <Demo code={holidaysSrc} label="공휴일 예제 코드">
            <div style={wide}>
              <Holidays />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="cell-render" title="날짜 칸 직접 그리기">
          <p>
            <code>dateCellRender</code>로 일별 매출·출근 인원 같은 숫자를 칸에 넣습니다. 넣은 내용은 그 칸의 설명(<code>aria-describedby</code>)으로
            연결돼 함께 읽힙니다. 이 예제는 <code>weekStartsOn={'{1}'}</code>로 월요일부터 시작합니다.
          </p>
          <Demo code={cellRenderSrc} label="날짜 칸 직접 그리기 예제 코드">
            <div style={wide}>
              <CellRender />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="controlled-month" title="제어형 월 이동">
          <p>
            <code>month</code>와 <code>onMonthChange</code>로 보이는 달을 바깥 상태와 맞춥니다. 조회 조건의 월 선택과 달력을 함께 움직이거나, 달이
            바뀔 때 그달 일정을 다시 조회할 때 씁니다.
          </p>
          <Demo code={controlledMonthSrc} label="제어형 월 이동 예제 코드">
            <div style={wide}>
              <ControlledMonth />
            </div>
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            날짜 표는 <code>role="grid"</code>이고 제목("2026년 12월")이 표 이름입니다. 제목은 <code>aria-live</code>라 달이 바뀌면 알려 줍니다.
          </li>
          <li>
            Tab 진입점은 날짜 칸 하나뿐이며(roving tabindex) 방향키로 이동합니다. 처음에는 선택 날짜, 없으면 오늘, 없으면 1일에 놓입니다.
          </li>
          <li>
            각 칸은 "2026년 12월 4일 금요일, 일정 2개"처럼 읽힙니다. 공휴일 이름도 함께 읽고, 오늘은 <code>aria-current="date"</code>, 선택 날짜는{' '}
            <code>aria-selected="true"</code>입니다. 일정 제목과 <code>dateCellRender</code> 내용은 칸 설명으로 이어 읽습니다.
          </li>
          <li>
            일정 칩(<code>onEventClick</code>이 있을 때)과 "+N개" 버튼은 포커스가 있는 칸의 것만 Tab으로 닿습니다. 다른 칸의 칩은 방향키로 그 칸에 간
            뒤 Tab으로 갑니다.
          </li>
          <li>요일 색(일요일·공휴일 빨강, 토요일 파랑)은 흰 바탕에서 4.5:1 이상이며, 색 외에도 요일 머리와 읽기 이름으로 구분됩니다.</li>
        </ul>
        <KeyTable
          rows={[
            ['← / →', '하루 앞·뒤로 이동합니다. 달 경계를 넘으면 달이 바뀝니다.'],
            ['↑ / ↓', '한 주 앞·뒤로 이동합니다.'],
            ['Home / End', '그 주의 첫날·마지막 날로 이동합니다.'],
            ['PageUp / PageDown', '이전·다음 달 같은 날로 이동합니다. Shift를 함께 누르면 한 해씩 이동합니다.'],
            ['Enter / Space', '포커스한 날짜를 선택합니다.'],
            ['Tab', '포커스한 칸의 일정 칩·"+N개" 버튼으로 이동합니다.'],
          ]}
        />
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Calendar} element={null} />
        <h3>CalendarEvent</h3>
        <CodeBlock
          label="CalendarEvent 타입"
          code={`interface CalendarEvent {
  key: string | number;
  date: string;        // 시작 'YYYY-MM-DD'
  endDate?: string;    // 끝 'YYYY-MM-DD' (여러 날 일정)
  title: string;
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger'; // 기본 'primary'
}`}
        />
      </Section>
    </>
  );
}
