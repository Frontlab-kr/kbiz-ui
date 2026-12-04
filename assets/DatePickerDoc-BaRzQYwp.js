import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./DatePicker-C-N-BBj-.js";import{t as n}from"./FormField-BWWF_SX6.js";import{Ivn as r,Nvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l,t as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";import{g as f}from"./date-BybbysdN.js";var p=e(r(),1),m=i();function h(){let[e,n]=(0,p.useState)(`2026-12-04`);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:200},children:[(0,m.jsx)(t,{"aria-label":`등록일`,value:e,onChange:n}),(0,m.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,m.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var g=`import { DatePicker } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [date, setDate] = useState<string | null>('2026-12-04');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="등록일" value={date} onChange={setDate} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(date)}</code>
      </p>
    </div>
  );
}
`;function _(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:200},children:[(0,m.jsx)(t,{"aria-label":`점 구분`,defaultValue:`2026-12-04`}),(0,m.jsx)(t,{"aria-label":`하이픈 구분`,format:`YYYY-MM-DD`,defaultValue:`2026-12-04`})]})}var v=`import { DatePicker } from '@kbiz-ui/react';

export default function Format() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="점 구분" defaultValue="2026-12-04" />
      <DatePicker aria-label="하이픈 구분" format="YYYY-MM-DD" defaultValue="2026-12-04" />
    </div>
  );
}
`,y={"2026-12-25":`성탄절`,"2027-01-01":`신정`};function b(){return(0,m.jsx)(`div`,{style:{width:200},children:(0,m.jsx)(n,{label:`출고 예정일`,children:(0,m.jsx)(t,{defaultValue:`2026-12-21`,holidays:y})})})}var x=`import { DatePicker, FormField } from '@kbiz-ui/react';

// 공휴일 목록은 보통 서버(공통코드·휴일 테이블)에서 받아 온다.
const holidays = {
  '2026-12-25': '성탄절',
  '2027-01-01': '신정',
};

export default function Holidays() {
  return (
    <div style={{ width: 200 }}>
      <FormField label="출고 예정일">
        <DatePicker defaultValue="2026-12-21" holidays={holidays} />
      </FormField>
    </div>
  );
}
`,S=e=>{let t=new Date(`${e}T00:00:00`).getDay();return t===0||t===6};function C(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:200},children:[(0,m.jsx)(t,{"aria-label":`납기일 (오늘 이후)`,min:f(),placeholder:`오늘 이후`}),(0,m.jsx)(t,{"aria-label":`출근일 (평일만)`,disabledDate:S,placeholder:`평일만`})]})}var w=`import { DatePicker, todayISO } from '@kbiz-ui/react';

/** 주말은 고를 수 없게 막는다 */
const isWeekend = (date: string) => {
  const day = new Date(\`\${date}T00:00:00\`).getDay();
  return day === 0 || day === 6;
};

export default function Limit() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="납기일 (오늘 이후)" min={todayISO()} placeholder="오늘 이후" />
      <DatePicker aria-label="출근일 (평일만)" disabledDate={isWeekend} placeholder="평일만" />
    </div>
  );
}
`;function T(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:200},children:[(0,m.jsx)(t,{"aria-label":`작게`,size:`small`,defaultValue:`2026-12-04`}),(0,m.jsx)(t,{"aria-label":`오류`,status:`error`}),(0,m.jsx)(t,{"aria-label":`읽기 전용`,readOnly:!0,defaultValue:`2026-12-04`}),(0,m.jsx)(t,{"aria-label":`비활성`,disabled:!0,defaultValue:`2026-12-04`})]})}var E=`import { DatePicker } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 200 }}>
      <DatePicker aria-label="작게" size="small" defaultValue="2026-12-04" />
      <DatePicker aria-label="오류" status="error" />
      <DatePicker aria-label="읽기 전용" readOnly defaultValue="2026-12-04" />
      <DatePicker aria-label="비활성" disabled defaultValue="2026-12-04" />
    </div>
  );
}
`,D=`<FormField label="등록일" required>
  <DatePicker defaultValue="2026-12-04" />
</FormField>`;function O(){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{code:D,label:`대표 예제 코드`,children:(0,m.jsx)(`div`,{style:{maxWidth:200},children:(0,m.jsx)(n,{label:`등록일`,required:!0,children:(0,m.jsx)(t,{defaultValue:`2026-12-04`})})})}),(0,m.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,m.jsx)(o,{label:`가져오기 코드`,code:`import { DatePicker } from '@kbiz-ui/react';`}),(0,m.jsxs)(`p`,{children:[`값은 `,(0,m.jsx)(`code`,{children:`'YYYY-MM-DD'`}),` 문자열이고, 비어 있으면 `,(0,m.jsx)(`code`,{children:`null`}),`입니다. 화면 표시는 `,(0,m.jsx)(`code`,{children:`2026.12.04`}),`이지만 서버에 보내는 값은 형식이 하나라 변환할 필요가 없습니다. `,(0,m.jsx)(`code`,{children:`onChange`}),`는 이벤트가 아니라 값을 받습니다.`]}),(0,m.jsxs)(`p`,{children:[`날짜 라이브러리 없이 동작합니다. 스타일과 크기는 `,(0,m.jsx)(a,{to:`/docs/input`,children:`Input`}),`과 같습니다. 기간은`,` `,(0,m.jsx)(a,{to:`/docs/date-range-picker`,children:`DateRangePicker`}),`를 씁니다.`]})]}),(0,m.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,m.jsxs)(l,{id:`basic`,title:`기본`,children:[(0,m.jsxs)(`p`,{children:[`달력을 열지 않고 `,(0,m.jsx)(`code`,{children:`20261204`}),`처럼 숫자만 쳐도 구분자가 들어갑니다. `,(0,m.jsx)(`code`,{children:`2026.1.5`}),`처럼 한 자리로 쳐도 포커스를 잃을 때 맞춰 줍니다. 값은 Enter를 누르거나 포커스를 잃을 때 확정됩니다.`]}),(0,m.jsx)(s,{code:g,label:`기본 예제 코드`,children:(0,m.jsx)(h,{})})]}),(0,m.jsxs)(l,{id:`format`,title:`표시 형식`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`format`}),`으로 `,(0,m.jsx)(`code`,{children:`YYYY.MM.DD`}),`(기본)와 `,(0,m.jsx)(`code`,{children:`YYYY-MM-DD`}),` 중에서 고릅니다. 값 형식은 바뀌지 않습니다.`]}),(0,m.jsx)(s,{code:v,label:`표시 형식 예제 코드`,children:(0,m.jsx)(_,{})})]}),(0,m.jsxs)(l,{id:`limit`,title:`고를 수 있는 날짜 제한`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`min`}),`·`,(0,m.jsx)(`code`,{children:`max`}),`로 범위를, `,(0,m.jsx)(`code`,{children:`disabledDate`}),`로 특정 날짜를 막습니다. 막힌 날짜를 직접 입력하면 이전 값으로 되돌립니다.`]}),(0,m.jsx)(s,{code:w,label:`날짜 제한 예제 코드`,children:(0,m.jsx)(C,{})})]}),(0,m.jsxs)(l,{id:`holidays`,title:`공휴일 표시`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`holidays`}),`에 날짜와 이름을 넘기면 달력에 일요일과 같은 색으로 표시하고, 마우스를 올리거나 화면 낭독기로 읽을 때 이름을 알려 줍니다. 공휴일 데이터는 들어 있지 않으므로 서버에서 받아 넘깁니다. 고르지 못하게 하려면 `,(0,m.jsx)(`code`,{children:`disabledDate`}),`를 함께 씁니다.`]}),(0,m.jsx)(s,{code:x,label:`공휴일 표시 예제 코드`,children:(0,m.jsx)(b,{})})]}),(0,m.jsx)(l,{id:`status`,title:`크기·상태`,children:(0,m.jsx)(s,{code:E,label:`크기·상태 예제 코드`,children:(0,m.jsx)(T,{})})})]}),(0,m.jsxs)(c,{id:`accessibility`,title:`접근성`,children:[(0,m.jsx)(`p`,{children:`달력은 WAI-ARIA 날짜 선택 대화상자 패턴을 따릅니다. 열리면 선택된 날짜(없으면 오늘)에 포커스가 가고, 닫히면 입력으로 돌아옵니다.`}),(0,m.jsx)(u,{rows:[[`Alt + ↓`,`입력에서 달력을 엽니다.`],[`Enter`,`입력에서는 값을 확정하고, 달력에서는 날짜를 고릅니다.`],[`← / →`,`하루 전·후로 이동합니다.`],[`↑ / ↓`,`한 주 전·후로 이동합니다.`],[`Home / End`,`그 주의 일요일·토요일로 이동합니다.`],[`PageUp / PageDown`,`이전·다음 달로 이동합니다.`],[`Shift + PageUp / PageDown`,`이전·다음 해로 이동합니다.`],[`Esc`,`달력을 닫고 입력으로 돌아갑니다.`]]}),(0,m.jsxs)(`ul`,{children:[(0,m.jsxs)(`li`,{children:[`날짜 버튼은 화면 글자로 시작해 "4일 2026년 12월 금요일"처럼 요일까지 읽고(음성 명령으로 "4"를 불러도 찾을 수 있게), 오늘은 `,(0,m.jsx)(`code`,{children:`aria-current="date"`}),`로 알립니다.`]}),(0,m.jsxs)(`li`,{children:[`고를 수 없는 날짜는 `,(0,m.jsx)(`code`,{children:`aria-disabled`}),`라 키보드로 지나갈 수 있지만 선택되지 않습니다.`]}),(0,m.jsxs)(`li`,{children:[`일요일은 빨강, 토요일은 파랑이며 둘 다 명도 대비 4.5:1 이상입니다. 공휴일은 `,(0,m.jsx)(`code`,{children:`holidays`}),`로 넘기면 일요일 색으로 표시하고 이름을 함께 읽습니다.`]}),(0,m.jsxs)(`li`,{children:[`모바일에서는 `,(0,m.jsx)(`code`,{children:`inputmode="numeric"`}),`으로 숫자 키패드가 뜹니다.`]})]})]}),(0,m.jsx)(c,{id:`api`,title:`API`,children:(0,m.jsx)(d,{component:t,element:`input`})})]})}export{O as default};