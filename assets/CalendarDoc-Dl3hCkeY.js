import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./IconButton-DAHxcHt8.js";import{c as o,d as s,g as c,h as l,l as u,n as d,r as f,t as p,u as ee}from"./date-BybbysdN.js";import{t as m}from"./CodeBlock-DwlOXqPB.js";import{t as h}from"./Demo-Cm1eP0ie.js";import{n as g,r as _,t as v}from"./DocPage-CAHIGnGl.js";import{t as y}from"./PropsTable-B0MEPH69.js";import{t as b}from"./Segmented-BWacmY1r.js";var x={root:`kb-Calendar-root`,header:`kb-Calendar-header`,title:`kb-Calendar-title`,nav:`kb-Calendar-nav`,grid:`kb-Calendar-grid`,weekday:`kb-Calendar-weekday`,cell:`kb-Calendar-cell`,selected:`kb-Calendar-selected`,dayHead:`kb-Calendar-dayHead`,dayNum:`kb-Calendar-dayNum`,holiday:`kb-Calendar-holiday`,sun:`kb-Calendar-sun`,sat:`kb-Calendar-sat`,outside:`kb-Calendar-outside`,today:`kb-Calendar-today`,events:`kb-Calendar-events`,eventItem:`kb-Calendar-eventItem`,chip:`kb-Calendar-chip`,more:`kb-Calendar-more`,continuesBefore:`kb-Calendar-continuesBefore`,continuesAfter:`kb-Calendar-continuesAfter`,default:`kb-Calendar-default`,primary:`kb-Calendar-primary`,success:`kb-Calendar-success`,warning:`kb-Calendar-warning`,danger:`kb-Calendar-danger`,custom:`kb-Calendar-custom`,srOnly:`kb-Calendar-srOnly`},S=e(t(),1),C=r(),w=/^(\d{4})-(\d{2})$/,T=e=>e.slice(0,7),E=e=>!!e&&w.test(e)&&Number(e.slice(5))>=1&&Number(e.slice(5))<=12;function te(e,t){return e?e.filter(e=>e.date<=t&&t<=(e.endDate&&e.endDate>e.date?e.endDate:e.date)):[]}var D=(0,S.forwardRef)(function({value:e,defaultValue:t,onSelect:r,month:s,defaultMonth:m,onMonthChange:h,events:g,dateCellRender:_,onEventClick:v,maxEventsPerDay:y=3,onMoreClick:b,weekStartsOn:w=0,holidays:D,today:k,id:A,className:j,style:M},N){let P=k&&l(k)?k:c(),[F,I]=(0,S.useState)(t??null),L=e===void 0?F:e,[R,z]=(0,S.useState)(()=>{if(E(m))return m;let n=e??t;return n&&l(n)?T(n):T(P)}),B=E(s)?s:R,V=Number(B.slice(0,4)),H=Number(B.slice(5)),U=`${B}-01`,[W,G]=(0,S.useState)(null),K=W&&T(W)===B?W:L&&T(L)===B&&l(L)?L:T(P)===B?P:U,q=(0,S.useId)(),ne=(0,S.useId)(),J=(0,S.useRef)(null),Y=(0,S.useRef)(!1);(0,S.useEffect)(()=>{Y.current&&(Y.current=!1,J.current?.querySelector(`td[data-date="${K}"]`)?.focus())},[K]);let re=e=>{e!==B&&(E(s)||z(e),h?.(e))},X=t=>{e===void 0&&I(t),r?.(t)},Z=(e,t)=>{Y.current=t,G(e),re(T(e))},Q=(o(U)-w+7)%7,ie=d(U,-Q),ae=Math.ceil((Q+u(V,H))/7),$=[];for(let e=0;e<ae;e++){let t=[];for(let n=0;n<7;n++)t.push(d(ie,e*7+n));$.push(t)}let oe=Array.from({length:7},(e,t)=>(t+w)%7);return(0,C.jsxs)(`div`,{ref:N,id:A,className:i(x.root,j),style:M,children:[(0,C.jsxs)(`div`,{className:x.header,children:[(0,C.jsxs)(`div`,{id:q,className:x.title,"aria-live":`polite`,children:[V,`년 `,H,`월`]}),(0,C.jsxs)(`div`,{className:x.nav,children:[(0,C.jsx)(a,{size:`small`,label:`이전 달`,icon:(0,C.jsx)(O,{dir:`left`}),onClick:()=>Z(f(K,-1),!1)}),(0,C.jsx)(n,{size:`small`,onClick:()=>Z(P,!1),children:`오늘`}),(0,C.jsx)(a,{size:`small`,label:`다음 달`,icon:(0,C.jsx)(O,{dir:`right`}),onClick:()=>Z(f(K,1),!1)})]})]}),(0,C.jsxs)(`table`,{ref:J,role:`grid`,"aria-labelledby":q,className:x.grid,onKeyDown:e=>{let t=e.target.tagName===`TD`;if((e.key===`Enter`||e.key===` `)&&t){e.preventDefault(),X(K);return}let n=(o(K)-w+7)%7,r={ArrowLeft:()=>d(K,-1),ArrowRight:()=>d(K,1),ArrowUp:()=>d(K,-7),ArrowDown:()=>d(K,7),Home:()=>d(K,-n),End:()=>d(K,6-n),PageUp:()=>f(K,e.shiftKey?-12:-1),PageDown:()=>f(K,e.shiftKey?12:1)}[e.key];r&&(e.preventDefault(),Z(r(),!0))},children:[(0,C.jsx)(`thead`,{children:(0,C.jsx)(`tr`,{children:oe.map(e=>(0,C.jsx)(`th`,{scope:`col`,abbr:`${p[e]}요일`,className:i(x.weekday,e===0&&x.sun,e===6&&x.sat),children:p[e]},e))})}),(0,C.jsx)(`tbody`,{children:$.map(e=>(0,C.jsx)(`tr`,{children:e.map(e=>{let t=l(e),n=o(e),r=T(e)===B,a=D?.[e],s=te(g,e),c=s.slice(0,Math.max(0,y)),u=s.length-c.length,d=_?.(e),f=d!=null&&d!==!1,p=e===K,m=e===L,h=`${ne}-${e}-c`,S=f?h:void 0,w=ee(e).split(` `).pop();return(0,C.jsxs)(`td`,{role:`gridcell`,"data-date":e,tabIndex:p?0:-1,"aria-selected":m,"aria-current":e===P?`date`:void 0,"aria-describedby":S,className:i(x.cell,!r&&x.outside,m&&x.selected),onClick:()=>{Z(e,!0),X(e)},children:[(0,C.jsxs)(`div`,{className:x.dayHead,children:[(0,C.jsxs)(`span`,{className:i(x.dayNum,r&&(n===0||a)&&x.sun,r&&n===6&&!a&&x.sat,e===P&&x.today),children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:t.day}),(0,C.jsx)(`span`,{className:x.srOnly,children:`${t.year}년 ${t.month}월 ${t.day}일 ${w}`})]}),a&&(0,C.jsx)(`span`,{className:i(x.holiday,r&&x.sun),children:a}),s.length>0&&(0,C.jsx)(`span`,{className:x.srOnly,children:`, 일정 ${s.length}개`})]}),c.length>0&&(0,C.jsx)(`ul`,{className:x.events,children:c.map(t=>{let n=t.endDate&&t.endDate>t.date?t.endDate:t.date,r=i(x.chip,x[t.color??`primary`],t.date<e&&x.continuesBefore,n>e&&x.continuesAfter);return(0,C.jsx)(`li`,{className:x.eventItem,children:v?(0,C.jsx)(`button`,{type:`button`,className:r,tabIndex:p?0:-1,title:t.title,onClick:n=>{n.stopPropagation(),v(t,e)},children:t.title}):(0,C.jsx)(`span`,{className:r,title:t.title,children:t.title})},t.key)})}),u>0&&(b?(0,C.jsxs)(`button`,{type:`button`,className:x.more,tabIndex:p?0:-1,"aria-label":`${t.month}월 ${t.day}일 일정 ${u}개 더 보기`,onClick:t=>{t.stopPropagation(),b(e,s)},children:[`+`,u,`개`]}):(0,C.jsxs)(`span`,{className:x.more,children:[`+`,u,`개`]})),f&&(0,C.jsx)(`div`,{id:h,className:x.custom,children:d})]},e)})},e[0]))})]})]})});function O({dir:e}){return(0,C.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:(0,C.jsx)(`path`,{d:e===`left`?`M10 3.5 5.5 8l4.5 4.5`:`M6 3.5 10.5 8 6 12.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}try{D.displayName=`Calendar`,D.__docgenInfo={description:`월간 일정표. 그룹웨어 일정·휴가·배송 예정처럼 날짜별 내용을 한 달 판에 보여 준다.
입력용 작은 달력은 DatePicker를 쓴다.

날짜 표는 WAI-ARIA 그리드 패턴을 따른다: 방향키로 날짜 이동, PageUp·PageDown으로 달 이동, Enter로 선택.`,displayName:`Calendar`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"선택된 날짜 (`YYYY-MM-DD`, 제어)",name:`value`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string | null`}},defaultValue:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"처음 선택된 날짜 (`YYYY-MM-DD`, 비제어)",name:`defaultValue`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string | null`}},onSelect:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"날짜를 눌렀을 때(또는 Enter·Space). 선택한 날짜(`YYYY-MM-DD`)를 받는다.",name:`onSelect`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`((date: string) => void)`}},month:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"보이는 달 (`YYYY-MM`, 제어)",name:`month`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string`}},defaultMonth:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"처음 보이는 달 (`YYYY-MM`, 비제어). 없으면 선택 날짜의 달, 그것도 없으면 오늘이 속한 달.",name:`defaultMonth`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string`}},onMonthChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"보이는 달이 바뀔 때 (`YYYY-MM`)",name:`onMonthChange`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`((month: string) => void)`}},events:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`날짜 칸에 보여 줄 일정 목록`,name:`events`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`CalendarEvent[]`}},dateCellRender:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`날짜 칸 안을 직접 그린다(매출 숫자 등). 일정 칩 아래에 붙는다.`,name:`dateCellRender`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`((date: string) => ReactNode)`}},onEventClick:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`일정 칩을 눌렀을 때. 있으면 칩이 버튼이 된다. 두 번째 인자는 누른 칸의 날짜.`,name:`onEventClick`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`((event: CalendarEvent, date: string) => void)`}},maxEventsPerDay:{defaultValue:{value:3},declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`한 칸에 보여 줄 일정 수. 넘으면 "+N개"를 보여 준다.`,name:`maxEventsPerDay`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{default:`3`},type:{name:`number`}},onMoreClick:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`"+N개"를 눌렀을 때. 없으면 "+N개"는 글자로만 보인다. 두 번째 인자는 그날 일정 전체.`,name:`onMoreClick`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`((date: string, events: CalendarEvent[]) => void)`}},weekStartsOn:{defaultValue:{value:0},declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:`한 주의 첫 요일. 0 = 일요일, 1 = 월요일.`,name:`weekStartsOn`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{default:`0`},type:{name:`enum`,raw:`0 | 1`,value:[{value:`0`},{value:`1`}]}},holidays:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"공휴일·회사 휴일 (`{ 'YYYY-MM-DD': '이름' }`). 빨간 글자로 보이고 이름이 함께 읽힌다. 공휴일 데이터는 내장하지 않는다.",name:`holidays`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`Record<string, string>`}},today:{defaultValue:{value:`사용자 PC의 오늘`},declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:"오늘 날짜 (`YYYY-MM-DD`). 서버 기준 날짜를 쓸 때 넘긴다.",name:`today`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{default:`사용자 PC의 오늘`},type:{name:`string`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Calendar/Calendar.tsx`,name:`CalendarProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function k(){let[e,t]=(0,S.useState)(null);return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,C.jsx)(D,{value:e,onSelect:t}),(0,C.jsxs)(`p`,{style:{margin:0},children:[`선택한 날짜: `,(0,C.jsx)(`code`,{children:e?s(e):`없음`})]})]})}var A=`import { Calendar, formatDate } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [date, setDate] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Calendar value={date} onSelect={setDate} />
      <p style={{ margin: 0 }}>
        선택한 날짜: <code>{date ? formatDate(date) : '없음'}</code>
      </p>
    </div>
  );
}
`,j={"2026-11-30":231e4,"2026-12-01":1845e3,"2026-12-02":2072500,"2026-12-03":96e4,"2026-12-04":312e4,"2026-12-05":1275e3},M=e=>{let t=j[e];return t===void 0?null:(0,C.jsxs)(`div`,{style:{textAlign:`right`,fontSize:13},children:[(0,C.jsx)(`span`,{style:{color:`var(--kb-color-text-secondary)`},children:`매출 `}),(0,C.jsx)(`strong`,{children:t.toLocaleString(`ko-KR`)}),`원`]})};function N(){return(0,C.jsx)(D,{defaultMonth:`2026-12`,weekStartsOn:1,dateCellRender:M})}var P=`import { Calendar, type CalendarProps } from '@kbiz-ui/react';

// 날짜별 매출(원). 실제로는 조회 API 결과다. 마감되지 않은 날은 값이 없다.
const sales: Record<string, number> = {
  '2026-11-30': 2_310_000,
  '2026-12-01': 1_845_000,
  '2026-12-02': 2_072_500,
  '2026-12-03': 960_000,
  '2026-12-04': 3_120_000,
  '2026-12-05': 1_275_000,
};

const renderCell: CalendarProps['dateCellRender'] = (date) => {
  const amount = sales[date];
  if (amount === undefined) return null;
  return (
    <div style={{ textAlign: 'right', fontSize: 13 }}>
      <span style={{ color: 'var(--kb-color-text-secondary)' }}>매출 </span>
      <strong>{amount.toLocaleString('ko-KR')}</strong>원
    </div>
  );
};

export default function CellRender() {
  return <Calendar defaultMonth="2026-12" weekStartsOn={1} dateCellRender={renderCell} />;
}
`,F=[{key:`o-1021`,date:`2026-11-27`,title:`(주)한빛상사 12박스`},{key:`o-1035`,date:`2026-12-03`,title:`대성물산 4박스`},{key:`o-1040`,date:`2026-12-03`,title:`서울유통 20박스`},{key:`o-1052`,date:`2026-12-18`,title:`미래테크 2박스`},{key:`o-1060`,date:`2027-01-08`,title:`(주)한빛상사 8박스`}],I=[`2026-11`,`2026-12`,`2027-01`];function L(){let[e,t]=(0,S.useState)(`2026-12`),n=F.filter(t=>t.date.startsWith(e)).length;return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,flexWrap:`wrap`},children:[(0,C.jsx)(b,{"aria-label":`조회 월`,options:I.map(e=>({value:e,label:`${Number(e.slice(5))}월`})),value:I.includes(e)?e:``,onChange:t}),(0,C.jsxs)(`span`,{children:[e.replace(`-`,`.`),` 배송 예정 `,(0,C.jsx)(`strong`,{children:n}),`건`]})]}),(0,C.jsx)(D,{month:e,onMonthChange:t,events:F})]})}var R=`import { Calendar, Segmented, type CalendarEvent } from '@kbiz-ui/react';
import { useState } from 'react';

const deliveries: CalendarEvent[] = [
  { key: 'o-1021', date: '2026-11-27', title: '(주)한빛상사 12박스' },
  { key: 'o-1035', date: '2026-12-03', title: '대성물산 4박스' },
  { key: 'o-1040', date: '2026-12-03', title: '서울유통 20박스' },
  { key: 'o-1052', date: '2026-12-18', title: '미래테크 2박스' },
  { key: 'o-1060', date: '2027-01-08', title: '(주)한빛상사 8박스' },
];

const months = ['2026-11', '2026-12', '2027-01'];

export default function ControlledMonth() {
  const [month, setMonth] = useState('2026-12');
  const count = deliveries.filter((d) => d.date.startsWith(month)).length;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Segmented
          aria-label="조회 월"
          options={months.map((m) => ({ value: m, label: \`\${Number(m.slice(5))}월\` }))}
          value={months.includes(month) ? month : ''}
          onChange={setMonth}
        />
        <span>
          {month.replace('-', '.')} 배송 예정 <strong>{count}</strong>건
        </span>
      </div>
      <Calendar month={month} onMonthChange={setMonth} events={deliveries} />
    </div>
  );
}
`,z=[{key:`w1`,date:`2026-12-07`,title:`주간 업무 회의`,color:`default`},{key:`w2`,date:`2026-12-14`,title:`주간 업무 회의`,color:`default`},{key:`w3`,date:`2026-12-21`,title:`주간 업무 회의`,color:`default`},{key:`v1`,date:`2026-12-09`,endDate:`2026-12-11`,title:`김민준 연차`,color:`success`},{key:`v2`,date:`2026-12-28`,endDate:`2026-12-31`,title:`이서연 연차`,color:`success`},{key:`r1`,date:`2026-12-15`,title:`4분기 실적 보고`,color:`primary`},{key:`d1`,date:`2026-12-15`,title:`협력사 계약 마감`,color:`danger`},{key:`e1`,date:`2026-12-15`,title:`보안 교육(온라인)`,color:`warning`},{key:`e2`,date:`2026-12-15`,title:`팀 회식`,color:`default`},{key:`s1`,date:`2026-12-24`,title:`시스템 정기 점검 22:00`,color:`warning`}];function B(){let[e,t]=(0,S.useState)(`일정이나 "+N개"를 눌러 보세요.`);return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,C.jsx)(D,{defaultMonth:`2026-12`,events:z,maxEventsPerDay:3,onEventClick:(e,n)=>t(`${n} · ${e.title} 상세 열기`),onMoreClick:(e,n)=>t(`${e} 일정 ${n.length}건 목록 열기`)}),(0,C.jsx)(`p`,{style:{margin:0},"aria-live":`polite`,children:e})]})}var V=`import { Calendar, type CalendarEvent } from '@kbiz-ui/react';
import { useState } from 'react';

const events: CalendarEvent[] = [
  { key: 'w1', date: '2026-12-07', title: '주간 업무 회의', color: 'default' },
  { key: 'w2', date: '2026-12-14', title: '주간 업무 회의', color: 'default' },
  { key: 'w3', date: '2026-12-21', title: '주간 업무 회의', color: 'default' },
  { key: 'v1', date: '2026-12-09', endDate: '2026-12-11', title: '김민준 연차', color: 'success' },
  { key: 'v2', date: '2026-12-28', endDate: '2026-12-31', title: '이서연 연차', color: 'success' },
  { key: 'r1', date: '2026-12-15', title: '4분기 실적 보고', color: 'primary' },
  { key: 'd1', date: '2026-12-15', title: '협력사 계약 마감', color: 'danger' },
  { key: 'e1', date: '2026-12-15', title: '보안 교육(온라인)', color: 'warning' },
  { key: 'e2', date: '2026-12-15', title: '팀 회식', color: 'default' },
  { key: 's1', date: '2026-12-24', title: '시스템 정기 점검 22:00', color: 'warning' },
];

export default function Events() {
  const [message, setMessage] = useState('일정이나 "+N개"를 눌러 보세요.');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Calendar
        defaultMonth="2026-12"
        events={events}
        maxEventsPerDay={3}
        onEventClick={(event, date) => setMessage(\`\${date} · \${event.title} 상세 열기\`)}
        onMoreClick={(date, list) => setMessage(\`\${date} 일정 \${list.length}건 목록 열기\`)}
      />
      <p style={{ margin: 0 }} aria-live="polite">
        {message}
      </p>
    </div>
  );
}
`,H={"2026-12-25":`성탄절`,"2026-12-31":`창립기념일`,"2027-01-01":`신정`,"2027-02-06":`설날 연휴`,"2027-02-07":`설날`,"2027-02-08":`설날 연휴`,"2027-02-09":`대체공휴일`};function U(){return(0,C.jsx)(D,{defaultMonth:`2026-12`,holidays:H})}var W=`import { Calendar } from '@kbiz-ui/react';

// 공휴일 데이터는 내장하지 않는다. 회사 휴일 API나 공공데이터에서 받아 넘긴다.
const holidays: Record<string, string> = {
  '2026-12-25': '성탄절',
  '2026-12-31': '창립기념일',
  '2027-01-01': '신정',
  '2027-02-06': '설날 연휴',
  '2027-02-07': '설날',
  '2027-02-08': '설날 연휴',
  '2027-02-09': '대체공휴일',
};

export default function Holidays() {
  return <Calendar defaultMonth="2026-12" holidays={holidays} />;
}
`,G={width:`100%`,maxWidth:960};function K(){return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(h,{code:V,label:`대표 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(B,{})})}),(0,C.jsxs)(g,{id:`usage`,title:`사용법`,children:[(0,C.jsx)(m,{label:`가져오기 코드`,code:`import { Calendar } from '@kbiz-ui/react';`}),(0,C.jsxs)(`p`,{children:[`그룹웨어 일정·휴가·배송 예정처럼 날짜별 내용을 한 달 판에 보여 주는 월간 일정표입니다. 입력란 옆에서 날짜 하나를 고르는 작은 달력은`,` `,(0,C.jsx)(`code`,{children:`DatePicker`}),`를 씁니다.`]}),(0,C.jsxs)(`p`,{children:[`날짜는 `,(0,C.jsx)(`code`,{children:`'YYYY-MM-DD'`}),`, 달은 `,(0,C.jsx)(`code`,{children:`'YYYY-MM'`}),` 문자열입니다. 일정은 `,(0,C.jsx)(`code`,{children:`events`}),`로 넘기고, 칸 안을 직접 그리려면`,` `,(0,C.jsx)(`code`,{children:`dateCellRender`}),`를 씁니다. 공휴일 데이터는 내장하지 않으므로 `,(0,C.jsx)(`code`,{children:`holidays`}),`로 넘깁니다.`]})]}),(0,C.jsxs)(g,{id:`examples`,title:`예제`,children:[(0,C.jsxs)(_,{id:`basic`,title:`기본`,children:[(0,C.jsxs)(`p`,{children:[`날짜를 누르거나 Enter를 치면 `,(0,C.jsx)(`code`,{children:`onSelect`}),`가 불립니다. 오늘은 파란 동그라미로, 일요일·공휴일은 빨강, 토요일은 파랑으로 표시합니다.`]}),(0,C.jsx)(h,{code:A,label:`기본 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(k,{})})})]}),(0,C.jsxs)(_,{id:`events`,title:`일정 표시`,children:[(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`code`,{children:`events`}),`의 각 일정은 `,(0,C.jsx)(`code`,{children:`date`}),`(시작)와 선택 `,(0,C.jsx)(`code`,{children:`endDate`}),`(끝)를 가집니다. 여러 날에 걸친 일정은 날마다 칩으로 반복됩니다. 한 칸에 `,(0,C.jsx)(`code`,{children:`maxEventsPerDay`}),`(기본 3)개를 넘으면 "+N개"가 보이고, `,(0,C.jsx)(`code`,{children:`onMoreClick`}),`으로 그날 목록을 엽니다.`,` `,(0,C.jsx)(`code`,{children:`onEventClick`}),`을 주면 칩이 버튼이 됩니다.`]}),(0,C.jsx)(h,{code:V,label:`일정 표시 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(B,{})})})]}),(0,C.jsxs)(_,{id:`holidays`,title:`공휴일 넘기기`,children:[(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`code`,{children:`{ 'YYYY-MM-DD': '이름' }`}),` 꼴로 넘기면 날짜가 빨간 글자가 되고 이름이 칸에 보이며 화면 낭독기에도 함께 읽힙니다. 회사 창립기념일 같은 사내 휴일도 같은 방법으로 넣습니다.`]}),(0,C.jsx)(h,{code:W,label:`공휴일 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(U,{})})})]}),(0,C.jsxs)(_,{id:`cell-render`,title:`날짜 칸 직접 그리기`,children:[(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`code`,{children:`dateCellRender`}),`로 일별 매출·출근 인원 같은 숫자를 칸에 넣습니다. 넣은 내용은 그 칸의 설명(`,(0,C.jsx)(`code`,{children:`aria-describedby`}),`)으로 연결돼 함께 읽힙니다. 이 예제는 `,(0,C.jsxs)(`code`,{children:[`weekStartsOn=`,`{1}`]}),`로 월요일부터 시작합니다.`]}),(0,C.jsx)(h,{code:P,label:`날짜 칸 직접 그리기 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(N,{})})})]}),(0,C.jsxs)(_,{id:`controlled-month`,title:`제어형 월 이동`,children:[(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`code`,{children:`month`}),`와 `,(0,C.jsx)(`code`,{children:`onMonthChange`}),`로 보이는 달을 바깥 상태와 맞춥니다. 조회 조건의 월 선택과 달력을 함께 움직이거나, 달이 바뀔 때 그달 일정을 다시 조회할 때 씁니다.`]}),(0,C.jsx)(h,{code:R,label:`제어형 월 이동 예제 코드`,children:(0,C.jsx)(`div`,{style:G,children:(0,C.jsx)(L,{})})})]})]}),(0,C.jsxs)(g,{id:`accessibility`,title:`접근성`,children:[(0,C.jsxs)(`ul`,{children:[(0,C.jsxs)(`li`,{children:[`날짜 표는 `,(0,C.jsx)(`code`,{children:`role="grid"`}),`이고 제목("2026년 12월")이 표 이름입니다. 제목은 `,(0,C.jsx)(`code`,{children:`aria-live`}),`라 달이 바뀌면 알려 줍니다.`]}),(0,C.jsx)(`li`,{children:`Tab 진입점은 날짜 칸 하나뿐이며(roving tabindex) 방향키로 이동합니다. 처음에는 선택 날짜, 없으면 오늘, 없으면 1일에 놓입니다.`}),(0,C.jsxs)(`li`,{children:[`각 칸은 "2026년 12월 4일 금요일, 일정 2개"처럼 읽힙니다. 공휴일 이름도 함께 읽고, 오늘은 `,(0,C.jsx)(`code`,{children:`aria-current="date"`}),`, 선택 날짜는`,` `,(0,C.jsx)(`code`,{children:`aria-selected="true"`}),`입니다. 일정 제목과 `,(0,C.jsx)(`code`,{children:`dateCellRender`}),` 내용은 칸 설명으로 이어 읽습니다.`]}),(0,C.jsxs)(`li`,{children:[`일정 칩(`,(0,C.jsx)(`code`,{children:`onEventClick`}),`이 있을 때)과 "+N개" 버튼은 포커스가 있는 칸의 것만 Tab으로 닿습니다. 다른 칸의 칩은 방향키로 그 칸에 간 뒤 Tab으로 갑니다.`]}),(0,C.jsx)(`li`,{children:`요일 색(일요일·공휴일 빨강, 토요일 파랑)은 흰 바탕에서 4.5:1 이상이며, 색 외에도 요일 머리와 읽기 이름으로 구분됩니다.`})]}),(0,C.jsx)(v,{rows:[[`← / →`,`하루 앞·뒤로 이동합니다. 달 경계를 넘으면 달이 바뀝니다.`],[`↑ / ↓`,`한 주 앞·뒤로 이동합니다.`],[`Home / End`,`그 주의 첫날·마지막 날로 이동합니다.`],[`PageUp / PageDown`,`이전·다음 달 같은 날로 이동합니다. Shift를 함께 누르면 한 해씩 이동합니다.`],[`Enter / Space`,`포커스한 날짜를 선택합니다.`],[`Tab`,`포커스한 칸의 일정 칩·"+N개" 버튼으로 이동합니다.`]]})]}),(0,C.jsxs)(g,{id:`api`,title:`API`,children:[(0,C.jsx)(y,{component:D,element:null}),(0,C.jsx)(`h3`,{children:`CalendarEvent`}),(0,C.jsx)(m,{label:`CalendarEvent 타입`,code:`interface CalendarEvent {
  key: string | number;
  date: string;        // 시작 'YYYY-MM-DD'
  endDate?: string;    // 끝 'YYYY-MM-DD' (여러 날 일정)
  title: string;
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger'; // 기본 'primary'
}`})]})]})}export{K as default};