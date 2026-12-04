import{D as e,E as t,M as n,T as r,k as i}from"./index-cDs8Bd_N.js";import{t as a}from"./CodeBlock-Cou2sLg2.js";import{t as o}from"./Demo-B-jSWmGw.js";import{n as s,r as c}from"./DocPage-Bk6Ypg_Y.js";import{t as l}from"./PropsTable-TFjqyjjH.js";var u={root:`kb-Progress-root`,small:`kb-Progress-small`,success:`kb-Progress-success`,exception:`kb-Progress-exception`,track:`kb-Progress-track`,bar:`kb-Progress-bar`,info:`kb-Progress-info`,icon:`kb-Progress-icon`},d=n(i(),1),f=t(),p=e=>Number.isFinite(e)?Math.min(100,Math.max(0,e)):0,m={normal:``,success:`완료`,exception:`오류`},h=(0,d.forwardRef)(function({percent:t=0,status:n,showInfo:r=!0,format:i,size:a=`default`,id:o,className:s,style:c,...l},d){let h=Math.round(p(t)*10)/10,_=n??(h>=100?`success`:`normal`),v=m[_],y=i?.(h),b=typeof y==`string`||typeof y==`number`?String(y):`${h}%`,x=v?`${v} ${b}`:b;return(0,f.jsxs)(`div`,{ref:d,id:o,role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":h,"aria-valuetext":x,"aria-label":l[`aria-label`],"aria-labelledby":l[`aria-labelledby`],className:e(u.root,a===`small`&&u.small,_===`success`&&u.success,_===`exception`&&u.exception,s),style:c,children:[(0,f.jsx)(`div`,{className:u.track,children:(0,f.jsx)(`div`,{className:u.bar,style:{width:`${h}%`}})}),r&&(0,f.jsx)(`span`,{className:u.info,"aria-hidden":`true`,children:i?y:_===`normal`?`${h}%`:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(g,{status:_}),v]})})]})});function g({status:e}){return(0,f.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,className:u.icon,children:e===`success`?(0,f.jsx)(`path`,{d:`m2.5 6.2 2.3 2.3 4.7-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`}):(0,f.jsx)(`path`,{d:`M3 3l6 6M9 3 3 9`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})})}try{h.displayName=`Progress`,h.__docgenInfo={description:'진행 막대. 엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 보여 준다.\n\n`role="progressbar"`와 `aria-valuenow`로 진행률을 알리고, 완료·오류는 색과 함께 글자·아이콘으로도 보여 준다.',displayName:`Progress`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Progress/Progress.tsx`,methods:[],props:{percent:{defaultValue:{value:0},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`진행률(0~100). 범위를 벗어나면 맞춘다.`,name:`percent`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`0`},type:{name:`number`}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:"상태. 주지 않으면 100%일 때 `success`, 그 밖에는 `normal`.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`enum`,raw:`ProgressStatus`,value:[{value:`"normal"`},{value:`"success"`},{value:`"exception"`}]}},showInfo:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`오른쪽 진행률 글자 표시`,name:`showInfo`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},format:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:"진행률 글자 바꾸기. 문자열을 돌려주면 화면 낭독기도 그 글자를 읽는다. 예: `(p) => \\`${p}건 / 100건\\``",name:`format`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`((percent: number) => ReactNode)`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`크기`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`'default'`},type:{name:`enum`,raw:`"default" | "small"`,value:[{value:`"default"`},{value:`"small"`}]}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:'진행 막대 이름(예: "엑셀 업로드"). 화면에 라벨이 있으면 `aria-labelledby`를 쓴다.',name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function _(){return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:12,width:`100%`,maxWidth:360},children:[(0,f.jsx)(h,{"aria-label":`진행 중`,percent:45}),(0,f.jsx)(h,{"aria-label":`완료`,percent:100}),(0,f.jsx)(h,{"aria-label":`오류`,percent:70,status:`exception`}),(0,f.jsx)(h,{"aria-label":`작게`,percent:30,size:`small`})]})}var v=`import { Progress } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Progress aria-label="진행 중" percent={45} />
      <Progress aria-label="완료" percent={100} />
      <Progress aria-label="오류" percent={70} status="exception" />
      <Progress aria-label="작게" percent={30} size="small" />
    </div>
  );
}
`,y=1200;function b(){let e=(0,d.useId)(),[t,n]=(0,d.useState)(0),[i,a]=(0,d.useState)(!1);(0,d.useEffect)(()=>{if(!i)return;let e=setInterval(()=>{n(e=>{let t=Math.min(y,e+150);return t>=y&&a(!1),t})},300);return()=>clearInterval(e)},[i]);let o=t/y*100;return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:360},children:[(0,f.jsx)(`span`,{id:e,children:`거래처 엑셀 업로드`}),(0,f.jsx)(h,{"aria-labelledby":e,percent:o,format:()=>`${t.toLocaleString()} / ${y.toLocaleString()}건`}),(0,f.jsx)(`div`,{children:(0,f.jsx)(r,{size:`small`,disabled:i,onClick:()=>{n(0),a(!0)},children:`업로드 시작`})})]})}var x=`import { Button, Progress } from '@kbiz-ui/react';
import { useEffect, useId, useState } from 'react';

const TOTAL = 1200;

/** 일괄 처리 진행률. format으로 건수를 보여 주고, 문자열이면 화면 낭독기도 그 글자를 읽는다. */
export default function Upload() {
  const labelId = useId();
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setDone((d) => {
        const next = Math.min(TOTAL, d + 150);
        if (next >= TOTAL) setRunning(false);
        return next;
      });
    }, 300);
    return () => clearInterval(t);
  }, [running]);

  const percent = (done / TOTAL) * 100;
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <span id={labelId}>거래처 엑셀 업로드</span>
      <Progress aria-labelledby={labelId} percent={percent} format={() => \`\${done.toLocaleString()} / \${TOTAL.toLocaleString()}건\`} />
      <div>
        <Button
          size="small"
          disabled={running}
          onClick={() => {
            setDone(0);
            setRunning(true);
          }}
        >
          업로드 시작
        </Button>
      </div>
    </div>
  );
}
`;function S(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:v,label:`대표 예제 코드`,children:(0,f.jsx)(_,{})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Progress } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 0~100으로 보여 줍니다. `,(0,f.jsx)(`code`,{children:`status`}),`를 주지 않으면 100%일 때 자동으로 완료가 됩니다. 실패하면 `,(0,f.jsx)(`code`,{children:`status="exception"`}),`을 줍니다.`]})]}),(0,f.jsx)(s,{id:`examples`,title:`예제`,children:(0,f.jsxs)(c,{id:`format`,title:`건수로 보여 주기`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`format`}),`으로 오른쪽 글자를 바꿉니다. 화면에 라벨이 있으면 `,(0,f.jsx)(`code`,{children:`aria-labelledby`}),`로 이름을 연결합니다.`]}),(0,f.jsx)(o,{code:x,label:`건수 표시 예제 코드`,children:(0,f.jsx)(b,{})})]})}),(0,f.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`role="progressbar"`}),`에 `,(0,f.jsx)(`code`,{children:`aria-valuenow`}),`와 `,(0,f.jsx)(`code`,{children:`aria-valuetext`}),`(예: "45%", "완료 100%")로 진행률을 알립니다. 이름은 `,(0,f.jsx)(`code`,{children:`aria-label`}),`이나 `,(0,f.jsx)(`code`,{children:`aria-labelledby`}),`로 꼭 줍니다.`]}),(0,f.jsx)(`li`,{children:`완료·오류는 색만이 아니라 아이콘과 "완료"·"오류" 글자로도 구분합니다.`})]})}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(l,{component:h,element:null})})]})}export{S as default};