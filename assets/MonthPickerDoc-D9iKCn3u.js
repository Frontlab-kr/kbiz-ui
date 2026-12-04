import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./FormField-BWWF_SX6.js";import{Ivn as n,Mvn as r,Nvn as i,Pvn as a,dvn as o}from"./index-BxVuiEI_.js";import{a as s,i as c,n as l,o as u,t as d}from"./dist-CQUaf9OA.js";import{n as f}from"./Calendar-DH4kWOx1.js";import{a as p}from"./date-BybbysdN.js";import{t as m}from"./DatePicker.module-BL4soMfk.js";import{n as h}from"./context-DQybp9iM.js";import{t as g}from"./Input.module-D_iZUgGM.js";import{t as _}from"./CodeBlock-DwlOXqPB.js";import{t as v}from"./Demo-Cm1eP0ie.js";import{n as y,r as b,t as x}from"./DocPage-CAHIGnGl.js";import{t as S}from"./PropsTable-B0MEPH69.js";import{t as C}from"./Select-e8mAPbHN.js";var w=e=>String(e).padStart(2,`0`),T=e=>e===`YYYY-MM`?`-`:`.`;function E(e,t){return`${String(e).padStart(4,`0`)}-${w(t)}`}function D(e){if(!e)return null;let t=/^(\d{4})-(\d{2})$/.exec(e);if(!t)return null;let n=Number(t[1]),r=Number(t[2]);return n<1||r<1||r>12?null:{year:n,month:r}}function O(e,t=`YYYY.MM`){let n=D(e);return n?`${String(n.year).padStart(4,`0`)}${T(t)}${w(n.month)}`:``}function ee(e){let t=e.trim(),n=/^(\d{4})(\d{2})$/.exec(t);if(n||=/^(\d{4})\s*[.\-/]\s*(\d{1,2})\.?$/.exec(t),!n)return null;let r=E(Number(n[1]),Number(n[2]));return D(r)?r:null}function te(e,t=`YYYY.MM`){let n=T(t),r=e.replace(/[^\d.\-/ ]/g,``).replace(/[.\-/ ]+/g,n),i=r.split(n);if(i.length===1||i.length===2&&i[0].length===4&&i[1].length===2){let e=i.join(``).slice(0,6),t=e.slice(0,4);return e.length>4&&(t+=n+e.slice(4,6)),r.endsWith(n)&&e.length===4&&(t+=n),t}return i.slice(0,2).map((e,t)=>e.slice(0,t===0?4:2)).join(n)}function k(e,t){let n=D(e),r=n.year*12+(n.month-1)+t;return E(Math.floor(r/12),r%12+1)}function A(){let e=new Date;return E(e.getFullYear(),e.getMonth()+1)}function j(e,t,n){return t!==void 0&&e<t?t:n!==void 0&&e>n?n:e}var M={input:`kb-MonthPicker-input`,panel:`kb-MonthPicker-panel`,grid:`kb-MonthPicker-grid`,month:`kb-MonthPicker-month`,current:`kb-MonthPicker-current`,selected:`kb-MonthPicker-selected`,disabled:`kb-MonthPicker-disabled`},N=e(n(),1),P=i(),F=3,I=Array.from({length:12},(e,t)=>t+1);function L({selected:e,initialFocus:t,min:n,max:r,disabledMonth:i,onSelect:o}){let[s,c]=(0,N.useState)(t),l=(0,N.useId)(),u=(0,N.useRef)(null),d=(0,N.useRef)(!0),f=A(),p=D(s).year;(0,N.useEffect)(()=>{d.current&&(d.current=!1,u.current?.querySelector(`[data-month="${s}"]`)?.focus())},[s]);let h=e=>n!==void 0&&e<n||r!==void 0&&e>r||(i?.(e)??!1),g=(e,t=!0)=>{d.current=t,c(j(e,n,r))},_=e=>{let t=(D(s).month-1)%F,n={ArrowLeft:()=>k(s,-1),ArrowRight:()=>k(s,1),ArrowUp:()=>k(s,-3),ArrowDown:()=>k(s,F),Home:()=>k(s,-t),End:()=>k(s,2-t),PageUp:()=>k(s,-12),PageDown:()=>k(s,12)}[e.key];n&&(e.preventDefault(),g(n()))},v=[0,1,2,3].map(e=>I.slice(e*F,e*F+F));return(0,P.jsxs)(`div`,{className:M.panel,children:[(0,P.jsxs)(`div`,{className:m.header,children:[(0,P.jsx)(`button`,{type:`button`,className:m.nav,"aria-label":`이전 해`,onClick:()=>g(k(s,-12),!1),children:(0,P.jsx)(R,{dir:`left`})}),(0,P.jsxs)(`div`,{id:l,className:m.title,"aria-live":`polite`,children:[p,`년`]}),(0,P.jsx)(`button`,{type:`button`,className:m.nav,"aria-label":`다음 해`,onClick:()=>g(k(s,12),!1),children:(0,P.jsx)(R,{dir:`right`})})]}),(0,P.jsx)(`table`,{ref:u,role:`grid`,"aria-labelledby":l,className:M.grid,onKeyDown:_,children:(0,P.jsx)(`tbody`,{children:v.map(t=>(0,P.jsx)(`tr`,{children:t.map(t=>{let n=E(p,t),r=n===e,i=h(n);return(0,P.jsx)(`td`,{"aria-selected":r||void 0,children:(0,P.jsxs)(`button`,{type:`button`,"data-month":n,tabIndex:n===s?0:-1,"aria-current":n===f?`date`:void 0,"aria-disabled":i||void 0,className:a(M.month,n===f&&M.current,r&&M.selected,i&&M.disabled),onClick:()=>{i||(c(n),o(n))},children:[t,`월`]})},n)})},t[0]))})})]})}function R({dir:e}){return(0,P.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,focusable:`false`,children:(0,P.jsx)(`path`,{d:e===`left`?`M9 3 5 7l4 4`:`M5 3l4 4-4 4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})})}try{L.displayName=`MonthGrid`,L.__docgenInfo={description:`월 선택 표(4행 3열). WAI-ARIA grid 패턴의 키보드 동작을 따른다. 내부용.`,displayName:`MonthGrid`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,methods:[],props:{selected:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`selected`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!1,tags:{},type:{name:`string | null`}},initialFocus:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`initialFocus`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!0,tags:{},type:{name:`string`}},min:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`min`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!1,tags:{},type:{name:`string`}},max:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`max`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!1,tags:{},type:{name:`string`}},disabledMonth:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`disabledMonth`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!1,tags:{},type:{name:`((month: string) => boolean)`}},onSelect:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`}],description:``,name:`onSelect`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthGrid.tsx`,name:`MonthGridProps`},required:!0,tags:{},type:{name:`(month: string) => void`}}},tags:{}}}catch{}function ne(e,t,n,r){return t!==void 0&&e<t||n!==void 0&&e>n?!1:!(r?.(e)??!1)}var z=(0,N.forwardRef)(function({value:e,defaultValue:t,onChange:n,format:r=`YYYY.MM`,min:i,max:o,disabledMonth:_,size:v=`middle`,status:y,className:b,style:x,disabled:S,readOnly:C,name:w,placeholder:T,onBlur:E,onKeyDown:D,...k},F){let I=e!==void 0,[R,z]=(0,N.useState)(t??null),B=I?e:R,[V,H]=(0,N.useState)(()=>O(B,r)),[U,W]=(0,N.useState)(!1),G=(0,N.useRef)(!1),K=(0,N.useRef)(null),q=(0,N.useRef)(null);(0,N.useImperativeHandle)(F,()=>K.current);let J=h({...k,disabled:S,invalid:y===`error`}),Y=J.disabled??!1,X=J.invalid?`error`:y;(0,N.useEffect)(()=>{I&&H(O(e,r))},[I,e,r]),(0,N.useLayoutEffect)(()=>{let e=K.current;q.current!==null&&e&&(document.activeElement===e&&e.setSelectionRange(q.current,q.current),q.current=null)},[V]);let Z=e=>{let t=e.target.value,n=e.target.selectionStart??t.length,i=te(t,r);q.current=p(t.slice(0,n),i),H(i)},Q=e=>{H(O(e,r)),I||z(e),e!==B&&n?.(e)},$=()=>{if(V.trim()===``)return Q(null);let e=ee(V);e&&ne(e,i,o,_)?Q(e):H(O(B,r))},re=e=>{e.key===`Enter`&&$(),e.key===`ArrowDown`&&e.altKey&&!C&&!Y&&(e.preventDefault(),W(!0)),D?.(e)},ie=j(B??A(),i,o);return(0,P.jsxs)(d,{open:U,onOpenChange:e=>{e&&(G.current=!1),W(e)},children:[(0,P.jsx)(l,{asChild:!0,children:(0,P.jsxs)(`span`,{className:a(g.root,X&&g[X],v!==`middle`&&g[v],C&&g.readOnly,Y&&g.disabled,b),style:x,children:[(0,P.jsx)(`input`,{...k,ref:K,type:`text`,inputMode:`numeric`,autoComplete:`off`,className:a(g.input,M.input),id:J.id,"aria-describedby":J[`aria-describedby`],"aria-invalid":J[`aria-invalid`],"aria-required":J[`aria-required`],disabled:Y,readOnly:C,placeholder:T??r,value:V,onChange:Z,onBlur:e=>{$(),E?.(e)},onKeyDown:re}),(0,P.jsx)(u,{asChild:!0,children:(0,P.jsx)(`button`,{type:`button`,className:m.trigger,"aria-label":`월 선택 열기`,disabled:Y||C,children:(0,P.jsx)(f,{})})}),w&&(0,P.jsx)(`input`,{type:`hidden`,name:w,value:B??``})]})}),(0,P.jsx)(s,{children:(0,P.jsx)(c,{className:m.popup,align:`start`,sideOffset:4,"aria-label":`월 선택`,onOpenAutoFocus:e=>e.preventDefault(),onInteractOutside:()=>{G.current=!0},onCloseAutoFocus:e=>{e.preventDefault(),G.current||K.current?.focus()},children:(0,P.jsx)(L,{selected:B,initialFocus:ie,min:i,max:o,disabledMonth:_,onSelect:e=>{Q(e),W(!1)}})})})]})});try{z.displayName=`MonthPicker`,z.__docgenInfo={description:"연월 입력(정산월·기준월 등). `202612`처럼 숫자만 쳐도 되고, 월 표에서 골라도 된다.\n\n잘못된 월이나 범위를 벗어난 월을 입력하고 나가면 마지막 올바른 값으로 되돌린다.\n`className`·`style`은 바깥 상자에, 나머지 속성과 `ref`는 `<input>`에 들어간다.",displayName:`MonthPicker`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"값(제어). `'YYYY-MM'` 문자열, 비어 있으면 `null`.",name:`value`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`string | null`}},defaultValue:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"처음 값(비제어). `'YYYY-MM'`",name:`defaultValue`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`string | null`}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"월이 확정될 때(표에서 고르거나, 입력 후 포커스를 잃거나 Enter). 값은 `'YYYY-MM'` 또는 `null`.",name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`((value: string | null) => void)`}},format:{defaultValue:{value:`YYYY.MM`},declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"화면 표시 형식. 값 형식(`YYYY-MM`)과는 별개다.",name:`format`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{default:`'YYYY.MM'`},type:{name:`enum`,raw:`MonthFormat`,value:[{value:`"YYYY.MM"`},{value:`"YYYY-MM"`}]}},min:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"고를 수 있는 가장 이른 월 `'YYYY-MM'`",name:`min`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`string`}},max:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"고를 수 있는 가장 늦은 월 `'YYYY-MM'`",name:`max`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`string`}},disabledMonth:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"고를 수 없는 월. `true`를 돌려주면 막는다(예: 마감된 월).",name:`disabledMonth`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`((month: string) => boolean)`}},size:{defaultValue:{value:`middle`},declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:`크기. 기본 크기는 화면 밀도를 따른다.`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`InputSize`,value:[{value:`"small"`},{value:`"middle"`},{value:`"large"`}]}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`}],description:"검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/MonthPicker/MonthPicker.tsx`,name:`MonthPickerProps`},required:!1,tags:{},type:{name:`enum`,raw:`InputStatus`,value:[{value:`"error"`},{value:`"warning"`}]}}},tags:{}}}catch{}function B(){let[e,t]=(0,N.useState)(`2026-12`);return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:180},children:[(0,P.jsx)(z,{"aria-label":`정산월`,value:e,onChange:t}),(0,P.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,P.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var V=`import { MonthPicker } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [month, setMonth] = useState<string | null>('2026-12');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 180 }}>
      <MonthPicker aria-label="정산월" value={month} onChange={setMonth} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(month)}</code>
      </p>
    </div>
  );
}
`,H=new Set([`2026-10`,`2026-11`]);function U(){return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:360},children:[(0,P.jsx)(t,{label:`기준월`,layout:`horizontal`,help:`2026년 1월 ~ 2026년 12월`,children:(0,P.jsx)(z,{min:`2026-01`,max:`2026-12`})}),(0,P.jsx)(t,{label:`정산월`,layout:`horizontal`,help:`10·11월은 마감되어 고를 수 없습니다.`,children:(0,P.jsx)(z,{format:`YYYY-MM`,disabledMonth:e=>H.has(e)})})]})}var W=`import { FormField, MonthPicker } from '@kbiz-ui/react';

/** 마감된 월(예: 서버에서 받은 마감 목록)은 고를 수 없다 */
const closed = new Set(['2026-10', '2026-11']);

export default function Limit() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <FormField label="기준월" layout="horizontal" help="2026년 1월 ~ 2026년 12월">
        <MonthPicker min="2026-01" max="2026-12" />
      </FormField>
      <FormField label="정산월" layout="horizontal" help="10·11월은 마감되어 고를 수 없습니다.">
        <MonthPicker format="YYYY-MM" disabledMonth={(m) => closed.has(m)} />
      </FormField>
    </div>
  );
}
`;function G(e,t){let n=e=>Number(e.slice(0,4))*12+Number(e.slice(5,7));return n(t)-n(e)+1}function K(){let e=(0,N.useId)(),[t,n]=(0,N.useState)(`2026-01`),[r,i]=(0,N.useState)(`2026-06`);return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,P.jsx)(`span`,{id:e,style:{fontWeight:700},children:`매출 집계 기간`}),(0,P.jsxs)(`div`,{role:`group`,"aria-labelledby":e,style:{display:`flex`,alignItems:`center`,gap:8},children:[(0,P.jsx)(z,{"aria-label":`시작월`,value:t,onChange:n,max:r??void 0,style:{width:130}}),(0,P.jsx)(`span`,{"aria-hidden":`true`,children:`~`}),(0,P.jsx)(z,{"aria-label":`종료월`,value:r,onChange:i,min:t??void 0,style:{width:130}})]}),(0,P.jsx)(`p`,{style:{margin:0},role:`status`,children:t&&r?`${G(t,r)}개월`:`기간을 모두 고르세요.`})]})}var q=`import { MonthPicker } from '@kbiz-ui/react';
import { useId, useState } from 'react';

/** 두 월 사이의 개월 수(양 끝 포함) */
function monthsBetween(start: string, end: string) {
  const toIndex = (m: string) => Number(m.slice(0, 4)) * 12 + Number(m.slice(5, 7));
  return toIndex(end) - toIndex(start) + 1;
}

/**
 * 시작~종료 월. 시작의 max는 종료, 종료의 min은 시작으로 묶어 거꾸로 된 기간을 막는다.
 * 기간은 최대 12개월로 제한한다.
 */
export default function Range() {
  const labelId = useId();
  const [start, setStart] = useState<string | null>('2026-01');
  const [end, setEnd] = useState<string | null>('2026-06');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <span id={labelId} style={{ fontWeight: 700 }}>
        매출 집계 기간
      </span>
      <div role="group" aria-labelledby={labelId} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <MonthPicker aria-label="시작월" value={start} onChange={setStart} max={end ?? undefined} style={{ width: 130 }} />
        <span aria-hidden="true">~</span>
        <MonthPicker aria-label="종료월" value={end} onChange={setEnd} min={start ?? undefined} style={{ width: 130 }} />
      </div>
      <p style={{ margin: 0 }} role="status">
        {start && end ? \`\${monthsBetween(start, end)}개월\` : '기간을 모두 고르세요.'}
      </p>
    </div>
  );
}
`,J=[{value:`all`,label:`전체`},{value:`sales`,label:`영업1팀`},{value:`support`,label:`경영지원팀`}];function Y(){let[e,n]=(0,N.useState)(`2026-11`),[i,a]=(0,N.useState)(``);return(0,P.jsxs)(`form`,{onSubmit:t=>{t.preventDefault(),a(e?`${e} 급여 대장을 조회했습니다.`:`급여월을 입력하세요.`)},"aria-label":`급여 대장 조회조건`,style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:12,padding:16,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-muted)`},children:[(0,P.jsx)(t,{label:`회계연도 시작`,children:(0,P.jsx)(z,{size:`small`,value:`2026-01`,readOnly:!0,style:{width:120}})}),(0,P.jsx)(t,{label:`급여월`,required:!0,error:e?void 0:`급여월을 입력하세요.`,children:(0,P.jsx)(z,{size:`small`,value:e,onChange:n,min:`2026-01`,max:`2026-12`,style:{width:120}})}),(0,P.jsx)(t,{label:`부서`,children:(0,P.jsx)(C,{size:`small`,options:J,defaultValue:`all`,style:{width:140}})}),(0,P.jsx)(r,{size:`small`,type:`primary`,htmlType:`submit`,children:`조회`}),(0,P.jsx)(`span`,{role:`status`,style:{flexBasis:`100%`},children:i})]})}var X=`import { Button, FormField, MonthPicker, Select } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

const depts = [
  { value: 'all', label: '전체' },
  { value: 'sales', label: '영업1팀' },
  { value: 'support', label: '경영지원팀' },
];

/**
 * 조회조건 영역. 고밀도 화면에서는 size="small"로 다른 입력과 높이를 맞춘다.
 * 마감된 회계연도는 readOnly로 보여 주기만 한다. Enter로 바로 조회된다.
 */
export default function SearchForm() {
  const [month, setMonth] = useState<string | null>('2026-11');
  const [result, setResult] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setResult(month ? \`\${month} 급여 대장을 조회했습니다.\` : '급여월을 입력하세요.');
  };
  return (
    <form
      onSubmit={submit}
      aria-label="급여 대장 조회조건"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: 12,
        padding: 16,
        borderRadius: 'var(--kb-radius-lg)',
        background: 'var(--kb-color-bg-muted)',
      }}
    >
      <FormField label="회계연도 시작">
        <MonthPicker size="small" value="2026-01" readOnly style={{ width: 120 }} />
      </FormField>
      <FormField label="급여월" required error={month ? undefined : '급여월을 입력하세요.'}>
        <MonthPicker size="small" value={month} onChange={setMonth} min="2026-01" max="2026-12" style={{ width: 120 }} />
      </FormField>
      <FormField label="부서">
        <Select size="small" options={depts} defaultValue="all" style={{ width: 140 }} />
      </FormField>
      <Button size="small" type="primary" htmlType="submit">
        조회
      </Button>
      <span role="status" style={{ flexBasis: '100%' }}>
        {result}
      </span>
    </form>
  );
}
`;function Z(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}`}function Q(){let e=Z(),[n,r]=(0,N.useState)(null);return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:360},children:[(0,P.jsx)(t,{label:`정산월`,required:!0,help:`이번 달 이후는 고를 수 없습니다.`,children:(0,P.jsx)(z,{value:n,onChange:r,max:e,placeholder:`YYYY.MM`})}),(0,P.jsx)(`p`,{style:{margin:0},children:n?`${n.replace(`-`,`년 `)}월 정산 내역을 불러옵니다.`:`정산월을 고르세요.`})]})}var $=`import { FormField, MonthPicker } from '@kbiz-ui/react';
import { useState } from 'react';

/** 이번 달 'YYYY-MM' */
function thisMonth() {
  const d = new Date();
  return \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}\`;
}

/** 정산은 지난 달까지만 가능하다. 이번 달을 기준으로 max를 잡아 미래 월을 막는다. */
export default function Settlement() {
  const max = thisMonth();
  const [month, setMonth] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <FormField label="정산월" required help="이번 달 이후는 고를 수 없습니다.">
        <MonthPicker value={month} onChange={setMonth} max={max} placeholder="YYYY.MM" />
      </FormField>
      <p style={{ margin: 0 }}>
        {month ? \`\${month.replace('-', '년 ')}월 정산 내역을 불러옵니다.\` : '정산월을 고르세요.'}
      </p>
    </div>
  );
}
`,re=`<FormField label="정산월" required>
  <MonthPicker defaultValue="2026-12" />
</FormField>`;function ie(){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(v,{code:re,label:`대표 예제 코드`,children:(0,P.jsx)(`div`,{style:{maxWidth:180},children:(0,P.jsx)(t,{label:`정산월`,required:!0,children:(0,P.jsx)(z,{defaultValue:`2026-12`})})})}),(0,P.jsxs)(y,{id:`usage`,title:`사용법`,children:[(0,P.jsx)(_,{label:`가져오기 코드`,code:`import { MonthPicker } from '@kbiz-ui/react';`}),(0,P.jsxs)(`p`,{children:[`정산월·기준월·급여월처럼 일 없이 연월만 받을 때 씁니다. 값은 `,(0,P.jsx)(`code`,{children:`'YYYY-MM'`}),` 문자열이고 비어 있으면 `,(0,P.jsx)(`code`,{children:`null`}),`입니다. 화면 표시는`,` `,(0,P.jsx)(`code`,{children:`2026.12`}),`입니다.`]}),(0,P.jsxs)(`p`,{children:[`입력 방식과 되돌리기 규칙, 크기·상태는 `,(0,P.jsx)(o,{to:`/docs/date-picker`,children:`DatePicker`}),`와 같습니다.`]})]}),(0,P.jsxs)(y,{id:`examples`,title:`예제`,children:[(0,P.jsxs)(b,{id:`basic`,title:`기본`,children:[(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`code`,{children:`202612`}),`처럼 숫자만 쳐도 구분자가 들어갑니다. `,(0,P.jsx)(`code`,{children:`2026.3`}),`처럼 한 자리로 쳐도 포커스를 잃을 때 `,(0,P.jsx)(`code`,{children:`2026.03`}),`으로 맞춥니다.`]}),(0,P.jsx)(v,{code:V,label:`기본 예제 코드`,children:(0,P.jsx)(B,{})})]}),(0,P.jsxs)(b,{id:`limit`,title:`고를 수 있는 월 제한·표시 형식`,children:[(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`code`,{children:`min`}),`·`,(0,P.jsx)(`code`,{children:`max`}),`로 범위를, `,(0,P.jsx)(`code`,{children:`disabledMonth`}),`로 특정 월(마감된 월 등)을 막습니다. 막힌 월을 직접 입력하면 이전 값으로 되돌립니다.`,` `,(0,P.jsx)(`code`,{children:`format="YYYY-MM"`}),`으로 표시 구분자를 바꿀 수 있습니다.`]}),(0,P.jsx)(v,{code:W,label:`월 제한 예제 코드`,children:(0,P.jsx)(U,{})})]}),(0,P.jsxs)(b,{id:`settlement`,title:`정산월 선택(미래 월 막기)`,children:[(0,P.jsxs)(`p`,{children:[`정산·마감처럼 지난 달까지만 고를 수 있으면 이번 달을 계산해 `,(0,P.jsx)(`code`,{children:`max`}),`로 줍니다. 비어 있을 때 형식을 알려 주려면`,` `,(0,P.jsx)(`code`,{children:`placeholder`}),`를 씁니다.`]}),(0,P.jsx)(v,{code:$,label:`정산월 선택 예제 코드`,children:(0,P.jsx)(Q,{})})]}),(0,P.jsxs)(b,{id:`range`,title:`기간(시작~종료 월)`,children:[(0,P.jsxs)(`p`,{children:[`MonthPicker 두 개를 묶어 기간을 받습니다. 시작의 `,(0,P.jsx)(`code`,{children:`max`}),`를 종료월로, 종료의 `,(0,P.jsx)(`code`,{children:`min`}),`을 시작월로 서로 묶으면 거꾸로 된 기간을 고를 수 없습니다. 두 입력은 `,(0,P.jsx)(`code`,{children:`role="group"`}),`으로 묶고 각자 `,(0,P.jsx)(`code`,{children:`aria-label`}),`로 시작·종료를 구분합니다.`]}),(0,P.jsx)(v,{code:q,label:`기간 예제 코드`,children:(0,P.jsx)(K,{})})]}),(0,P.jsxs)(b,{id:`search-form`,title:`조회조건 안에 두기·크기·상태`,children:[(0,P.jsxs)(`p`,{children:[`조회조건 영역에서는 `,(0,P.jsx)(`code`,{children:`size="small"`}),`로 다른 입력과 높이를 맞춥니다. FormField에 `,(0,P.jsx)(`code`,{children:`error`}),`가 있으면 오류 상태가 되고, 바꿀 수 없는 값은 `,(0,P.jsx)(`code`,{children:`readOnly`}),`로 보여 줍니다. 입력에서 Enter를 누르면 값을 확정하고 폼이 제출됩니다.`]}),(0,P.jsx)(v,{code:X,label:`조회조건 예제 코드`,align:`start`,children:(0,P.jsx)(Y,{})})]})]}),(0,P.jsxs)(y,{id:`accessibility`,title:`접근성`,children:[(0,P.jsx)(`p`,{children:`월 표는 WAI-ARIA 그리드 패턴을 따릅니다. 열리면 선택된 월(없으면 이번 달)에 포커스가 가고, 닫히면 입력으로 돌아옵니다.`}),(0,P.jsx)(x,{rows:[[`Alt + ↓`,`입력에서 월 표를 엽니다.`],[`Enter`,`입력에서는 값을 확정하고, 표에서는 월을 고릅니다.`],[`← / →`,`한 달 전·후로 이동합니다.`],[`↑ / ↓`,`석 달 전·후(위·아래 줄)로 이동합니다.`],[`Home / End`,`그 줄의 처음·끝으로 이동합니다.`],[`PageUp / PageDown`,`이전·다음 해로 이동합니다.`],[`Esc`,`표를 닫고 입력으로 돌아갑니다.`]]}),(0,P.jsxs)(`ul`,{children:[(0,P.jsxs)(`li`,{children:[`표 제목(“2026년”)이 표의 이름이라 월 버튼은 “12월”처럼 화면 글자 그대로 읽습니다. 이번 달은 `,(0,P.jsx)(`code`,{children:`aria-current`}),`로 알립니다.`]}),(0,P.jsxs)(`li`,{children:[`고를 수 없는 월은 `,(0,P.jsx)(`code`,{children:`aria-disabled`}),`라 키보드로 지나갈 수 있지만 선택되지 않습니다.`]}),(0,P.jsxs)(`li`,{children:[`라벨은 FormField로 연결하거나, 화면에 라벨이 없으면 `,(0,P.jsx)(`code`,{children:`aria-label`}),`을 줍니다. 기간처럼 두 개를 함께 쓰면 그룹 이름과 각 입력 이름(시작월·종료월)을 모두 줍니다.`]}),(0,P.jsxs)(`li`,{children:[`막힌 범위는 `,(0,P.jsx)(`code`,{children:`help`}),`로 화면에도 적어 둡니다. 범위를 벗어난 값을 입력하면 조용히 이전 값으로 되돌리므로, 왜 되돌아갔는지 글로 알 수 있어야 합니다.`]})]})]}),(0,P.jsx)(y,{id:`api`,title:`API`,children:(0,P.jsx)(S,{component:z,element:`input`})})]})}export{ie as default};