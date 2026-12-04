import{a as e,i as t,o as n,r,t as i}from"./dist-Dw5swx9x.js";import{D as a,E as o,M as s,T as c,i as l,k as u}from"./index-DXQk-iWm.js";import{t as d}from"./Popover.module-Oe3J1pdk.js";import{t as f}from"./CodeBlock-BH7WoZxT.js";import{t as p}from"./Demo-B2TfUjEN.js";import{n as m,r as h,t as g}from"./DocPage-BsOCh5pe.js";import{t as _}from"./PropsTable-DhWz6E_a.js";var v={content:`kb-Popconfirm-content`,message:`kb-Popconfirm-message`,icon:`kb-Popconfirm-icon`,title:`kb-Popconfirm-title`,description:`kb-Popconfirm-description`,buttons:`kb-Popconfirm-buttons`},y=s(u(),1),b=o();function x({title:o,description:s,onConfirm:l,onCancel:u,okText:f=`확인`,cancelText:p=`취소`,okType:m=`primary`,children:h,placement:g=`top`,disabled:_=!1,open:x,onOpenChange:S,className:C}){let[w,T]=(0,y.useState)(!1),[E,D]=(0,y.useState)(!1),O=x??w,k=(0,y.useId)(),A=(0,y.useId)(),j=(0,y.useRef)(null),M=(0,y.useRef)(null),N=e=>{x===void 0&&T(e),S?.(e)};return(0,b.jsxs)(i,{open:O,onOpenChange:e=>{e&&_||(e||!E)&&(e||u?.(),N(e))},children:[(0,b.jsx)(n,{asChild:!0,children:h}),(0,b.jsx)(e,{children:(0,b.jsxs)(t,{role:`alertdialog`,side:g,sideOffset:6,collisionPadding:8,className:a(d.content,v.content,C),"aria-labelledby":k,"aria-describedby":s?A:void 0,onOpenAutoFocus:e=>{e.preventDefault(),(m===`danger`?M:j).current?.focus()},children:[(0,b.jsxs)(`div`,{className:v.message,children:[(0,b.jsxs)(`svg`,{className:v.icon,width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,b.jsx)(`circle`,{cx:`8`,cy:`8`,r:`7`,fill:`currentColor`}),(0,b.jsx)(`path`,{d:`M8 4.5v4.2`,stroke:`var(--kb-color-bg)`,strokeWidth:`1.6`,strokeLinecap:`round`}),(0,b.jsx)(`circle`,{cx:`8`,cy:`11.3`,r:`0.9`,fill:`var(--kb-color-bg)`})]}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`div`,{id:k,className:v.title,children:o}),s&&(0,b.jsx)(`div`,{id:A,className:v.description,children:s})]})]}),(0,b.jsxs)(`div`,{className:v.buttons,children:[(0,b.jsx)(c,{ref:M,size:`small`,disabled:E,onClick:()=>{u?.(),N(!1)},children:p}),(0,b.jsx)(c,{ref:j,size:`small`,type:`primary`,danger:m===`danger`,loading:E,onClick:async()=>{let e=l?.();if(e&&typeof e.then==`function`){D(!0);try{await e,N(!1)}catch{}finally{D(!1)}}else N(!1)},children:f})]}),(0,b.jsx)(r,{className:d.arrow,width:12,height:6})]})})]})}try{x.displayName=`Popconfirm`,x.__docgenInfo={description:`버튼 옆에 바로 뜨는 짧은 확인. 대화상자를 띄울 만큼은 아닌 삭제·초기화 확인에 쓴다.

\`role="alertdialog"\`로 문구를 읽어 주고, 열리면 포커스가 버튼으로 들어간다.
위험 동작(\`okType="danger"\`)이면 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스를 둔다.
닫히면 트리거로 돌아간다.`,displayName:`Popconfirm`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:"확인 문구. 예: `'선택한 2건을 삭제할까요?'`",name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`보충 설명`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`ReactNode`}},onConfirm:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인 버튼을 누를 때. Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고,
성공하면 닫고 실패하면 열어 둔다.`,name:`onConfirm`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`(() => void | Promise<unknown>)`}},onCancel:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`취소(취소 버튼, Esc, 바깥 클릭)`,name:`onCancel`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`(() => void)`}},okText:{defaultValue:{value:`확인`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인 버튼 글자`,name:`okText`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'확인'`},type:{name:`ReactNode`}},cancelText:{defaultValue:{value:`취소`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`취소 버튼 글자`,name:`cancelText`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'취소'`},type:{name:`ReactNode`}},okType:{defaultValue:{value:`primary`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:"확인 버튼 종류. 삭제처럼 되돌리기 어려운 동작은 `'danger'`.",name:`okType`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'primary'`},type:{name:`enum`,raw:`"danger" | "primary"`,value:[{value:`"danger"`},{value:`"primary"`}]}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인을 묻는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!0,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>>`}},placement:{defaultValue:{value:`top`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`위치`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'top'`},type:{name:`enum`,raw:`PopconfirmPlacement`,value:[{value:`"left"`},{value:`"right"`},{value:`"top"`},{value:`"bottom"`}]}},disabled:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`묻지 않게 막기(트리거를 눌러도 열리지 않는다)`,name:`disabled`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`boolean`}},open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`열림 여부(제어)`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`boolean`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`열림이 바뀔 때`,name:`onOpenChange`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`((open: boolean) => void)`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}function S(){let[e,t]=(0,y.useState)(``);return(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,b.jsx)(x,{title:`조회조건을 초기화할까요?`,description:`입력한 조건이 모두 지워집니다.`,onConfirm:()=>t(`초기화했습니다.`),onCancel:()=>t(`취소했습니다.`),children:(0,b.jsx)(c,{children:`초기화`})}),(0,b.jsx)(`span`,{role:`status`,children:e})]})}var C=`import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="조회조건을 초기화할까요?"
        description="입력한 조건이 모두 지워집니다."
        onConfirm={() => setMessage('초기화했습니다.')}
        onCancel={() => setMessage('취소했습니다.')}
      >
        <Button>초기화</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
`,w=0,T=()=>new Promise((e,t)=>setTimeout(()=>++w%2?e():t(Error(`fail`)),800));function E(){let[e,t]=(0,y.useState)(``);return(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,b.jsx)(x,{title:`선택한 2건을 삭제할까요?`,description:`삭제한 뒤에는 되돌릴 수 없습니다.`,okText:`삭제`,okType:`danger`,placement:`bottom`,onConfirm:async()=>{t(``);try{await T(),t(`2건을 삭제했습니다.`)}catch(e){throw t(`삭제하지 못했습니다. 다시 시도하세요.`),e}},children:(0,b.jsx)(c,{danger:!0,children:`삭제`})}),(0,b.jsx)(`span`,{role:`status`,children:e})]})}var D=`import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

/** 서버 요청을 흉내 낸다. 두 번에 한 번 실패한다. */
let count = 0;
const deleteRows = () =>
  new Promise<void>((resolve, reject) => setTimeout(() => (++count % 2 ? resolve() : reject(new Error('fail'))), 800));

export default function Danger() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="선택한 2건을 삭제할까요?"
        description="삭제한 뒤에는 되돌릴 수 없습니다."
        okText="삭제"
        okType="danger"
        placement="bottom"
        onConfirm={async () => {
          setMessage('');
          try {
            await deleteRows();
            setMessage('2건을 삭제했습니다.');
          } catch (e) {
            setMessage('삭제하지 못했습니다. 다시 시도하세요.');
            throw e; // 다시 던지면 확인 창이 열린 채로 남는다.
          }
        }}
      >
        <Button danger>삭제</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
`;function O(){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{code:C,label:`대표 예제 코드`,children:(0,b.jsx)(S,{})}),(0,b.jsxs)(m,{id:`usage`,title:`사용법`,children:[(0,b.jsx)(f,{label:`가져오기 코드`,code:`import { Popconfirm } from '@kbiz-ui/react';`}),(0,b.jsxs)(`p`,{children:[`버튼 옆에 바로 뜨는 짧은 확인입니다. 확인 문구 한 줄과 확인·취소 버튼만 있으면 될 때 씁니다. 내용이 길거나 입력을 받아야 하면`,` `,(0,b.jsx)(l,{to:`/docs/dialog`,children:`Dialog`}),`를 씁니다.`]})]}),(0,b.jsxs)(m,{id:`examples`,title:`예제`,children:[(0,b.jsx)(h,{id:`basic`,title:`기본`,children:(0,b.jsx)(p,{code:C,label:`기본 예제 코드`,children:(0,b.jsx)(S,{})})}),(0,b.jsxs)(h,{id:`danger`,title:`삭제 확인·서버 처리`,children:[(0,b.jsxs)(`p`,{children:[(0,b.jsx)(`code`,{children:`okType="danger"`}),`면 확인 버튼이 빨간색이 되고, 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스가 갑니다.`,` `,(0,b.jsx)(`code`,{children:`onConfirm`}),`이 Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고, 실패(reject)하면 창을 열어 둡니다.`]}),(0,b.jsx)(p,{code:D,label:`삭제 확인 예제 코드`,children:(0,b.jsx)(E,{})})]})]}),(0,b.jsxs)(m,{id:`accessibility`,title:`접근성`,children:[(0,b.jsxs)(`p`,{children:[`확인 창은 `,(0,b.jsx)(`code`,{children:`role="alertdialog"`}),`이고, 확인 문구가 이름(`,(0,b.jsx)(`code`,{children:`aria-labelledby`}),`), 설명이 설명(`,(0,b.jsx)(`code`,{children:`aria-describedby`}),`)으로 연결되어 열리자마자 화면 낭독기가 읽습니다.`]}),(0,b.jsx)(g,{rows:[[`Enter / Space`,`트리거에서 확인 창을 엽니다. 창 안에서는 포커스된 버튼을 누릅니다.`],[`Tab`,`취소·확인 버튼 사이를 이동합니다.`],[`Esc`,"취소하고 닫습니다(`onCancel`). 트리거로 돌아갑니다."]]}),(0,b.jsxs)(`ul`,{children:[(0,b.jsx)(`li`,{children:`열리면 확인 버튼(위험 동작이면 취소 버튼)에 포커스가 갑니다.`}),(0,b.jsx)(`li`,{children:`처리 중에는 Esc·바깥 클릭으로 닫히지 않습니다.`})]})]}),(0,b.jsx)(m,{id:`api`,title:`API`,children:(0,b.jsx)(_,{component:x,element:null})})]})}export{O as default};