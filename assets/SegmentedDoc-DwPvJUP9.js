import{D as e,E as t,M as n,i as r,k as i}from"./index-DXQk-iWm.js";import{t as a}from"./useGroupLabel-BzwiG7Ds.js";import{n as o}from"./context-XxozgHYZ.js";import{t as s}from"./CodeBlock-BH7WoZxT.js";import{t as c}from"./Demo-B2TfUjEN.js";import{n as l,r as u,t as d}from"./DocPage-BsOCh5pe.js";import{t as f}from"./PropsTable-DhWz6E_a.js";import{t as p}from"./FormField-BJ82M1Ky.js";var m={root:`kb-Segmented-root`,small:`kb-Segmented-small`,large:`kb-Segmented-large`,block:`kb-Segmented-block`,item:`kb-Segmented-item`,selected:`kb-Segmented-selected`,icon:`kb-Segmented-icon`,label:`kb-Segmented-label`},h=n(i(),1),g=t(),_=e=>typeof e==`string`?{label:e,value:e}:e,v=[`ArrowRight`,`ArrowDown`],y=[`ArrowLeft`,`ArrowUp`],b=(0,h.forwardRef)(function({options:t,value:n,defaultValue:r,onChange:i,size:s=`middle`,block:c=!1,disabled:l,name:u,className:d,style:f,...p},b){let x=t.map(_),S=o({...p,disabled:l}),C=(0,h.useId)(),w=S.id??`kb-segmented-${C}`,T=a(p[`aria-label`]?void 0:S.id,p[`aria-labelledby`]),E=S.disabled??!1,D=(0,h.useRef)([]),[O,k]=(0,h.useState)(r??x.find(e=>!e.disabled)?.value),A=n===void 0?O:n,j=e=>{n===void 0&&k(e),e!==A&&i?.(e)},M=e=>!E&&!x[e].disabled,N=x.findIndex(e=>e.value===A),P=N!==-1&&M(N)?N:x.findIndex((e,t)=>M(t)),F=(e,t)=>{let n=0;if(v.includes(e.key))n=1;else if(y.includes(e.key))n=-1;else if(e.key!==`Home`&&e.key!==`End`)return;e.preventDefault();let r=x.length,i=e.key===`Home`?-1:e.key===`End`?r:t,a=e.key===`Home`?1:e.key===`End`?-1:n;for(let t=0;t<r;t++){if(i=e.key===`Home`||e.key===`End`?i+a:(i+a+r)%r,i<0||i>=r)return;if(M(i))break}M(i)&&(D.current[i]?.focus(),j(x[i].value))};return(0,g.jsxs)(`div`,{ref:b,role:`radiogroup`,id:w,className:e(m.root,s!==`middle`&&m[s],c&&m.block,E&&m.disabled,d),style:f,"aria-label":p[`aria-label`],"aria-labelledby":T,"aria-describedby":S[`aria-describedby`],"aria-disabled":E||void 0,children:[x.map((t,n)=>{let r=t.value===A;return(0,g.jsxs)(`button`,{ref:e=>{D.current[n]=e},type:`button`,role:`radio`,"aria-checked":r,"aria-label":t[`aria-label`],tabIndex:n===P?0:-1,disabled:!M(n),className:e(m.item,r&&m.selected),onClick:()=>j(t.value),onKeyDown:e=>F(e,n),children:[t.icon!=null&&(0,g.jsx)(`span`,{className:m.icon,children:t.icon}),t.label!=null&&t.label!==``&&(0,g.jsx)(`span`,{className:m.label,children:t.label})]},t.value)}),u&&A!==void 0&&(0,g.jsx)(`input`,{type:`hidden`,name:u,value:A})]})});try{b.displayName=`Segmented`,b.__docgenInfo={description:`몇 개 안 되는 선택지 중 하나를 버튼 묶음 모양으로 고른다. 조회 단위(일·주·월)나 보기 방식 전환에 쓴다.

라디오 묶음과 같은 의미(\`role="radiogroup"\`)이며, 방향키로 고르고 Tab은 묶음을 한 번에 지나간다.`,displayName:`Segmented`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,methods:[],props:{options:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`선택지. 문자열 배열이면 이름과 값이 같다.`,name:`options`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!0,tags:{},type:{name:`(string | SegmentedOption)[]`}},value:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`선택된 값(제어)`,name:`value`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},defaultValue:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`처음 선택된 값(비제어). 없으면 첫 번째 선택지.`,name:`defaultValue`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`선택이 바뀔 때. 이벤트가 아니라 값을 받는다.`,name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`((value: string) => void)`}},size:{defaultValue:{value:`middle`},declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`크기. 기본 크기는 화면 밀도를 따른다.`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`"small" | "middle" | "large"`,value:[{value:`"small"`},{value:`"middle"`},{value:`"large"`}]}},block:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`부모 너비를 꽉 채우고 칸을 같은 너비로 나눈다.`,name:`block`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`boolean`}},disabled:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`모두 비활성`,name:`disabled`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`boolean`}},name:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`폼 제출 시 이름. 선택된 값이 전송된다.`,name:`name`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`CSSProperties`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:`묶음 이름. FormField 안에서는 라벨이 자동으로 이름이 된다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}},"aria-describedby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`}],description:``,name:`aria-describedby`,parent:{fileName:`kbiz-ui/packages/react/src/Segmented/Segmented.tsx`,name:`SegmentedProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}function x(){let[e,t]=(0,h.useState)(`월`);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,justifyItems:`start`},children:[(0,g.jsx)(b,{"aria-label":`조회 단위`,options:[`일`,`주`,`월`,`분기`,`연`],value:e,onChange:t}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,g.jsx)(`code`,{children:e})]})]})}var S=`import { Segmented } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [unit, setUnit] = useState('월');
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <Segmented aria-label="조회 단위" options={['일', '주', '월', '분기', '연']} value={unit} onChange={setUnit} />
      <p style={{ margin: 0 }}>
        값: <code>{unit}</code>
      </p>
    </div>
  );
}
`,C=()=>(0,g.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,focusable:`false`,children:(0,g.jsx)(`path`,{d:`M2 3.5h10M2 7h10M2 10.5h10`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})}),w=()=>(0,g.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,focusable:`false`,children:[(0,g.jsx)(`rect`,{x:`2`,y:`2`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,g.jsx)(`rect`,{x:`8`,y:`2`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,g.jsx)(`rect`,{x:`2`,y:`8`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,g.jsx)(`rect`,{x:`8`,y:`8`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`})]});function T(){return(0,g.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`,flexWrap:`wrap`},children:[(0,g.jsx)(b,{"aria-label":`보기 방식`,options:[{value:`list`,label:`목록`,icon:(0,g.jsx)(C,{})},{value:`card`,label:`카드`,icon:(0,g.jsx)(w,{})}]}),(0,g.jsx)(b,{"aria-label":`보기 방식`,options:[{value:`list`,label:``,icon:(0,g.jsx)(C,{}),"aria-label":`목록 보기`},{value:`card`,label:``,icon:(0,g.jsx)(w,{}),"aria-label":`카드 보기`}]})]})}var E=`import { Segmented } from '@kbiz-ui/react';

const ListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <path d="M2 3.5h10M2 7h10M2 10.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const CardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="2" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export default function Icons() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '목록', icon: <ListIcon /> },
          { value: 'card', label: '카드', icon: <CardIcon /> },
        ]}
      />
      {/* 아이콘만 쓸 때는 선택지마다 aria-label을 준다 */}
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '', icon: <ListIcon />, 'aria-label': '목록 보기' },
          { value: 'card', label: '', icon: <CardIcon />, 'aria-label': '카드 보기' },
        ]}
      />
    </div>
  );
}
`,D=[`전체`,`진행`,`완료`,{label:`보류`,value:`보류`,disabled:!0}];function O(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,g.jsx)(b,{"aria-label":`작게`,size:`small`,options:D}),(0,g.jsx)(b,{"aria-label":`기본`,options:D}),(0,g.jsx)(b,{"aria-label":`크게`,size:`large`,options:D}),(0,g.jsx)(p,{label:`처리 상태 (block)`,children:(0,g.jsx)(b,{block:!0,options:D,defaultValue:`진행`})}),(0,g.jsx)(b,{"aria-label":`비활성`,options:D,disabled:!0})]})}var k=`import { FormField, Segmented } from '@kbiz-ui/react';

const options = ['전체', '진행', '완료', { label: '보류', value: '보류', disabled: true }];

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 360 }}>
      <Segmented aria-label="작게" size="small" options={options} />
      <Segmented aria-label="기본" options={options} />
      <Segmented aria-label="크게" size="large" options={options} />
      <FormField label="처리 상태 (block)">
        <Segmented block options={options} defaultValue="진행" />
      </FormField>
      <Segmented aria-label="비활성" options={options} disabled />
    </div>
  );
}
`;function A(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(c,{code:S,label:`대표 예제 코드`,children:(0,g.jsx)(x,{})}),(0,g.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(s,{label:`가져오기 코드`,code:`import { Segmented } from '@kbiz-ui/react';`}),(0,g.jsxs)(`p`,{children:[`선택지 2~5개 중 하나를 버튼 묶음 모양으로 고릅니다. 조회 단위(일·주·월), 보기 방식(목록·카드), 그리드 위 상태 필터처럼 누르는 즉시 화면이 바뀌는 전환에 씁니다. 폼에서 값을 입력받는 용도라면 `,(0,g.jsx)(r,{to:`/docs/radio`,children:`Radio`}),`가 더 익숙합니다.`]}),(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`options`}),`는 문자열 배열이나 `,(0,g.jsx)(`code`,{children:`{ label, value, disabled, icon }`}),` 목록입니다. 값을 주지 않으면 첫 번째 선택지가 선택됩니다. `,(0,g.jsx)(`code`,{children:`onChange`}),`는 값을 받습니다.`]})]}),(0,g.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,g.jsx)(u,{id:`basic`,title:`기본`,children:(0,g.jsx)(c,{code:S,label:`기본 예제 코드`,children:(0,g.jsx)(x,{})})}),(0,g.jsxs)(u,{id:`icons`,title:`아이콘`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`icon`}),`을 주면 이름 앞에 붙습니다. 아이콘만 쓸 때는 선택지마다 `,(0,g.jsx)(`code`,{children:`aria-label`}),`로 이름을 줘야 합니다.`]}),(0,g.jsx)(c,{code:E,label:`아이콘 예제 코드`,children:(0,g.jsx)(T,{})})]}),(0,g.jsxs)(u,{id:`sizes`,title:`크기·꽉 채우기·비활성`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`block`}),`을 주면 부모 너비를 채우고 칸을 같은 너비로 나눕니다. FormField 안에서는 라벨이 묶음 이름이 됩니다.`]}),(0,g.jsx)(c,{code:k,label:`크기 예제 코드`,children:(0,g.jsx)(O,{})})]})]}),(0,g.jsxs)(l,{id:`accessibility`,title:`접근성`,children:[(0,g.jsxs)(`p`,{children:[`라디오 묶음과 같은 의미입니다. 묶음은 `,(0,g.jsx)(`code`,{children:`role="radiogroup"`}),`, 칸은 `,(0,g.jsx)(`code`,{children:`role="radio"`}),`와 `,(0,g.jsx)(`code`,{children:`aria-checked`}),`로 선택 여부를 알립니다.`]}),(0,g.jsx)(d,{rows:[[`Tab`,`묶음으로 들어갑니다. 선택된 칸에 포커스가 가고, 다시 Tab을 누르면 묶음을 빠져나갑니다.`],[`← → ↑ ↓`,`이전·다음 칸으로 옮기며 바로 선택합니다. 끝에서는 처음으로 돌아갑니다.`],[`Home / End`,`첫 칸·마지막 칸을 선택합니다.`],[`Space / Enter`,`포커스된 칸을 선택합니다.`]]}),(0,g.jsxs)(`ul`,{children:[(0,g.jsx)(`li`,{children:`비활성 칸은 방향키 이동에서 건너뜁니다.`}),(0,g.jsx)(`li`,{children:`선택된 칸은 흰 바탕·굵은 글씨로 구분하고, 글자색 대비는 4.5:1 이상입니다.`})]})]}),(0,g.jsx)(l,{id:`api`,title:`API`,children:(0,g.jsx)(f,{component:b,element:null})})]})}export{A as default};