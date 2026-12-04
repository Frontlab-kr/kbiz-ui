import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";var d={root:`kb-Steps-root`,step:`kb-Steps-step`,finish:`kb-Steps-finish`,static:`kb-Steps-static`,button:`kb-Steps-button`,title:`kb-Steps-title`,icon:`kb-Steps-icon`,text:`kb-Steps-text`,description:`kb-Steps-description`,wait:`kb-Steps-wait`,process:`kb-Steps-process`,error:`kb-Steps-error`,vertical:`kb-Steps-vertical`,small:`kb-Steps-small`,visuallyHidden:`kb-Steps-visuallyHidden`},f=r(),p={wait:`대기`,process:`진행 중`,finish:`완료`,error:`오류`};function m({items:e,current:t=0,status:n=`process`,direction:r=`horizontal`,size:a=`default`,onChange:o,"aria-label":s=`진행 단계`,className:c,style:l}){return(0,f.jsx)(`ol`,{className:i(d.root,r===`vertical`&&d.vertical,a===`small`&&d.small,c),style:l,"aria-label":s,children:e.map((e,r)=>{let a=e.status??(r<t?`finish`:r===t?n:`wait`),s=r===t,c=(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{className:d.icon,"aria-hidden":`true`,children:a===`finish`?(0,f.jsx)(h,{}):a===`error`?(0,f.jsx)(g,{}):r+1}),(0,f.jsxs)(`span`,{className:d.text,children:[(0,f.jsxs)(`span`,{className:d.title,children:[e.title,(0,f.jsx)(`span`,{className:d.visuallyHidden,children:` (${p[a]})`})]}),e.description!=null&&(0,f.jsx)(`span`,{className:d.description,children:e.description})]})]});return(0,f.jsx)(`li`,{className:i(d.step,d[a]),"aria-current":s?`step`:void 0,children:o?(0,f.jsx)(`button`,{type:`button`,className:d.button,disabled:e.disabled,onClick:()=>!s&&o(r),children:c}):(0,f.jsx)(`div`,{className:d.static,children:c})},r)})})}function h(){return(0,f.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,focusable:`false`,children:(0,f.jsx)(`path`,{d:`M2.5 6.2 5 8.5l4.5-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}function g(){return(0,f.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,focusable:`false`,children:(0,f.jsx)(`path`,{d:`M3.5 3.5l5 5m0-5-5 5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})})}try{m.displayName=`Steps`,m.__docgenInfo={description:`단계 표시. 결재·신청처럼 정해진 순서로 진행되는 업무의 현재 위치를 보여 준다(등록 → 승인 → 완료).

각 단계의 상태(완료·진행 중·대기·오류)는 색만이 아니라 아이콘과 숨은 글자로도 전달한다.`,displayName:`Steps`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Steps/Steps.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`단계 목록`,name:`items`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!0,tags:{},type:{name:`StepItem[]`}},current:{defaultValue:{value:0},declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`현재 단계(0부터).`,name:`current`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{default:`0`},type:{name:`number`}},status:{defaultValue:{value:`process`},declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:"현재 단계의 상태. 반려·오류면 `error`.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{default:`'process'`},type:{name:`enum`,raw:`StepStatus`,value:[{value:`"error"`},{value:`"wait"`},{value:`"process"`},{value:`"finish"`}]}},direction:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`배치.`,name:`direction`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`크기.`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{default:`'default'`},type:{name:`enum`,raw:`"small" | "default"`,value:[{value:`"small"`},{value:`"default"`}]}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`주면 단계를 눌러 이동할 수 있다(단계별 입력 화면). 누른 단계 번호를 받는다.`,name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{},type:{name:`((current: number) => void)`}},"aria-label":{defaultValue:{value:`진행 단계`},declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:`목록의 접근성 이름`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{default:`'진행 단계'`},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Steps/Steps.tsx`,name:`StepsProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function _(){return(0,f.jsx)(m,{current:1,items:[{title:`기안`,description:`김민준 · 12.01 09:12`},{title:`팀장 승인`,description:`이서연`},{title:`재무 검토`},{title:`완료`}]})}var v=`import { Steps } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Steps
      current={1}
      items={[
        { title: '기안', description: '김민준 · 12.01 09:12' },
        { title: '팀장 승인', description: '이서연' },
        { title: '재무 검토' },
        { title: '완료' },
      ]}
    />
  );
}
`,y=e(t(),1),b=[`기본 정보`,`거래 조건`,`담당자`,`확인`];function x(){let[e,t]=(0,y.useState)(0);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,f.jsx)(m,{current:e,onChange:t,"aria-label":`거래처 등록 단계`,items:b.map((t,n)=>({title:t,disabled:n>e}))}),(0,f.jsxs)(`p`,{style:{margin:0},children:[e+1,`단계: `,b[e],` 입력`]}),(0,f.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,f.jsx)(n,{disabled:e===0,onClick:()=>t(e-1),children:`이전`}),(0,f.jsx)(n,{type:`primary`,disabled:e===b.length-1,onClick:()=>t(e+1),children:`다음`})]})]})}var S=`import { Button, Steps } from '@kbiz-ui/react';
import { useState } from 'react';

const titles = ['기본 정보', '거래 조건', '담당자', '확인'];

export default function Clickable() {
  const [current, setCurrent] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Steps
        current={current}
        onChange={setCurrent}
        aria-label="거래처 등록 단계"
        // 아직 지나지 않은 단계로는 건너뛸 수 없게 막는다.
        items={titles.map((title, i) => ({ title, disabled: i > current }))}
      />
      <p style={{ margin: 0 }}>
        {current + 1}단계: {titles[current]} 입력
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          이전
        </Button>
        <Button type="primary" disabled={current === titles.length - 1} onClick={() => setCurrent(current + 1)}>
          다음
        </Button>
      </div>
    </div>
  );
}
`;function C(){return(0,f.jsx)(m,{current:1,status:`error`,"aria-label":`결재 진행 단계`,items:[{title:`기안`,description:`김민준`},{title:`팀장 승인`,description:`반려 — 증빙 누락`},{title:`완료`}]})}var w=`import { Steps } from '@kbiz-ui/react';

export default function Status() {
  return (
    <Steps
      current={1}
      status="error"
      aria-label="결재 진행 단계"
      items={[
        { title: '기안', description: '김민준' },
        { title: '팀장 승인', description: '반려 — 증빙 누락' },
        { title: '완료' },
      ]}
    />
  );
}
`;function T(){return(0,f.jsx)(m,{direction:`vertical`,size:`small`,current:2,"aria-label":`출고 이력`,items:[{title:`주문 접수`,description:`2026.12.01 09:12`},{title:`출고 지시`,description:`2026.12.01 14:30`},{title:`배송 중`,description:`한빛물류 · 운송장 1234-5678`},{title:`배송 완료`}]})}var E=`import { Steps } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <Steps
      direction="vertical"
      size="small"
      current={2}
      aria-label="출고 이력"
      items={[
        { title: '주문 접수', description: '2026.12.01 09:12' },
        { title: '출고 지시', description: '2026.12.01 14:30' },
        { title: '배송 중', description: '한빛물류 · 운송장 1234-5678' },
        { title: '배송 완료' },
      ]}
    />
  );
}
`,D={width:`100%`,maxWidth:640};function O(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:v,label:`대표 예제 코드`,children:(0,f.jsx)(`div`,{style:D,children:(0,f.jsx)(_,{})})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Steps } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`items`}),`로 단계를, `,(0,f.jsx)(`code`,{children:`current`}),`(0부터)로 현재 단계를 정합니다. 앞 단계는 완료, 현재 단계는 진행 중, 뒤 단계는 대기로 표시됩니다. 항목마다 `,(0,f.jsx)(`code`,{children:`status`}),`를 주면 그 값이 우선합니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,f.jsx)(`p`,{children:`결재·신청처럼 순서가 정해진 업무의 현재 위치를 보여 줍니다.`}),(0,f.jsx)(o,{code:v,label:`기본 예제 코드`,children:(0,f.jsx)(`div`,{style:D,children:(0,f.jsx)(_,{})})})]}),(0,f.jsxs)(c,{id:`status`,title:`반려·오류`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`status="error"`}),`면 현재 단계를 오류로 표시합니다. 색만이 아니라 아이콘(×)과 화면 낭독기용 글자로도 알립니다.`]}),(0,f.jsx)(o,{code:w,label:`오류 예제 코드`,children:(0,f.jsx)(`div`,{style:D,children:(0,f.jsx)(C,{})})})]}),(0,f.jsxs)(c,{id:`vertical`,title:`세로 배치`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`direction="vertical"`}),`은 처리 이력처럼 설명이 긴 경우에 씁니다.`]}),(0,f.jsx)(o,{code:E,label:`세로 배치 예제 코드`,align:`start`,children:(0,f.jsx)(T,{})})]}),(0,f.jsxs)(c,{id:`clickable`,title:`단계 이동(단계별 입력)`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`onChange`}),`를 주면 각 단계가 버튼이 되어 눌러서 이동합니다. 아직 갈 수 없는 단계는 `,(0,f.jsx)(`code`,{children:`disabled`}),`로 막습니다.`]}),(0,f.jsx)(o,{code:S,label:`단계 이동 예제 코드`,children:(0,f.jsx)(`div`,{style:D,children:(0,f.jsx)(x,{})})})]})]}),(0,f.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`순서 목록(`,(0,f.jsx)(`code`,{children:`ol`}),`)이고 현재 단계에 `,(0,f.jsx)(`code`,{children:`aria-current="step"`}),`을 줍니다. 목록 이름은 기본 "진행 단계"이며`,` `,(0,f.jsx)(`code`,{children:`aria-label`}),`로 바꿉니다.`]}),(0,f.jsx)(`li`,{children:`각 단계의 상태(완료·진행 중·대기·오류)를 숨은 글자로 함께 읽습니다. 예: "팀장 승인 (진행 중)".`}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`onChange`}),`가 있을 때만 단계가 버튼이 됩니다.`]})]}),(0,f.jsx)(l,{rows:[[`Tab`,`단계 버튼 사이를 이동합니다(onChange가 있을 때).`],[`Enter / Space`,`그 단계로 이동합니다.`]]})]}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(u,{component:m,element:null})})]})}export{O as default};