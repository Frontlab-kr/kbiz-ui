import{D as e,E as t,M as n,k as r}from"./index-DXQk-iWm.js";import{t as i}from"./CodeBlock-BH7WoZxT.js";import{t as a}from"./Demo-B2TfUjEN.js";import{n as o,r as s,t as c}from"./DocPage-BsOCh5pe.js";import{t as l}from"./PropsTable-DhWz6E_a.js";var u={root:`kb-Tag-root`,default:`kb-Tag-default`,primary:`kb-Tag-primary`,info:`kb-Tag-info`,success:`kb-Tag-success`,warning:`kb-Tag-warning`,danger:`kb-Tag-danger`,icon:`kb-Tag-icon`,close:`kb-Tag-close`},d=n(r(),1),f=t(),p=(0,d.forwardRef)(function({color:t=`default`,icon:n,closable:r=!1,onClose:i,closeLabel:a,visible:o,children:s,className:c,...l},p){let[m,h]=(0,d.useState)(!1);if(o===!1||o===void 0&&m)return null;let g=t===`error`?`danger`:t,_=a??(typeof s==`string`||typeof s==`number`?`${s} 삭제`:`삭제`);return(0,f.jsxs)(`span`,{ref:p,className:e(u.root,u[g],c),...l,children:[n!=null&&(0,f.jsx)(`span`,{className:u.icon,"aria-hidden":`true`,children:n}),s,r&&(0,f.jsx)(`button`,{type:`button`,className:u.close,"aria-label":_,onClick:e=>{i?.(e),!e.defaultPrevented&&o===void 0&&h(!0)},children:(0,f.jsx)(`svg`,{width:`8`,height:`8`,viewBox:`0 0 10 10`,"aria-hidden":`true`,focusable:`false`,children:(0,f.jsx)(`path`,{d:`m1.5 1.5 7 7m0-7-7 7`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})})})]})});try{p.displayName=`Tag`,p.__docgenInfo={description:`상태·분류를 짧게 보여 주는 꼬리표. 예: 거래 상태(정상·중지), 거래처 구분, 선택한 조건.
색만으로 뜻을 전하지 않도록 글자를 반드시 넣는다.`,displayName:`Tag`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Tag/Tag.tsx`,methods:[],props:{color:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:"색. `error`는 `danger`와 같다. 글자와 배경은 명도 대비 4.5:1 이상이다.",name:`color`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{default:`'default'`},type:{name:`enum`,raw:`TagColor`,value:[{value:`"danger"`},{value:`"default"`},{value:`"primary"`},{value:`"error"`},{value:`"warning"`},{value:`"success"`},{value:`"info"`}]}},icon:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:`글자 앞 아이콘`,name:`icon`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`ReactNode`}},closable:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:`삭제(×) 버튼을 보인다.`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:"삭제 버튼을 누를 때. `e.preventDefault()`를 부르면 태그가 사라지지 않는다.\n삭제 후 포커스는 사라지므로, 목록에서 지울 때는 다음 태그나 입력으로 포커스를 옮겨 주는 것이 좋다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`((e: MouseEvent<HTMLButtonElement, MouseEvent>) => void)`}},closeLabel:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:'삭제 버튼의 이름. 기본은 글자가 문자열이면 `"<글자> 삭제"`, 아니면 `"삭제"`.',name:`closeLabel`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`string`}},visible:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`}],description:`보임 여부(제어). 주지 않으면 삭제 버튼을 누를 때 스스로 사라진다.`,name:`visible`,parent:{fileName:`kbiz-ui/packages/react/src/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{}}}catch{}function m(){let[e,t]=(0,d.useState)([`영업1팀`,`법인`,`2026.12`]);return(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:6},children:[(0,f.jsx)(`span`,{children:`적용된 조건:`}),e.length===0&&(0,f.jsx)(`span`,{children:`없음`}),e.map(e=>(0,f.jsx)(p,{color:`primary`,closable:!0,visible:!0,onClose:()=>t(t=>t.filter(t=>t!==e)),children:e},e))]})}var h=`import { Tag } from '@kbiz-ui/react';
import { useState } from 'react';

/** 선택한 조회조건을 꼬리표로 보여 주고, × 로 하나씩 지운다. */
export default function Closable() {
  const [conditions, setConditions] = useState(['영업1팀', '법인', '2026.12']);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      <span>적용된 조건:</span>
      {conditions.length === 0 && <span>없음</span>}
      {conditions.map((c) => (
        <Tag key={c} color="primary" closable visible onClose={() => setConditions((list) => list.filter((x) => x !== c))}>
          {c}
        </Tag>
      ))}
    </div>
  );
}
`;function g(){return(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:6},children:[(0,f.jsx)(p,{children:`기본`}),(0,f.jsx)(p,{color:`primary`,children:`진행`}),(0,f.jsx)(p,{color:`info`,children:`접수`}),(0,f.jsx)(p,{color:`success`,children:`정상`}),(0,f.jsx)(p,{color:`warning`,children:`보류`}),(0,f.jsx)(p,{color:`danger`,children:`거래 중지`})]})}var _=`import { Tag } from '@kbiz-ui/react';

export default function Colors() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      <Tag>기본</Tag>
      <Tag color="primary">진행</Tag>
      <Tag color="info">접수</Tag>
      <Tag color="success">정상</Tag>
      <Tag color="warning">보류</Tag>
      <Tag color="danger">거래 중지</Tag>
    </div>
  );
}
`,v=(0,f.jsx)(`svg`,{viewBox:`0 0 16 16`,children:(0,f.jsx)(`path`,{d:`m3.5 8.5 3 3 6-6.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})});function y(){return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:6},children:[(0,f.jsx)(p,{color:`success`,icon:v,children:`승인`}),(0,f.jsx)(p,{color:`error`,children:`반려`})]})}var b=`import { Tag } from '@kbiz-ui/react';

const Check = (
  <svg viewBox="0 0 16 16">
    <path d="m3.5 8.5 3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Icon() {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <Tag color="success" icon={Check}>
        승인
      </Tag>
      <Tag color="error">반려</Tag>
    </div>
  );
}
`;function x(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(a,{code:_,label:`색 예제 코드`,children:(0,f.jsx)(g,{})}),(0,f.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(i,{label:`가져오기 코드`,code:`import { Tag } from '@kbiz-ui/react';`}),(0,f.jsx)(`p`,{children:`거래 상태, 구분, 선택한 조회조건처럼 짧은 값을 꼬리표로 보여 줍니다. 그리드의 신규·수정·삭제 표시는 DataGrid가 따로 그리므로 Tag를 쓰지 않아도 됩니다.`})]}),(0,f.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(s,{id:`colors`,title:`색`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`color`}),`는 `,(0,f.jsx)(`code`,{children:`default`}),`·`,(0,f.jsx)(`code`,{children:`primary`}),`·`,(0,f.jsx)(`code`,{children:`info`}),`·`,(0,f.jsx)(`code`,{children:`success`}),`·`,(0,f.jsx)(`code`,{children:`warning`}),`·`,(0,f.jsx)(`code`,{children:`danger`}),`(`,(0,f.jsx)(`code`,{children:`error`}),`와 같음) 중에서 고릅니다.`]}),(0,f.jsx)(a,{code:_,label:`색 예제 코드`,children:(0,f.jsx)(g,{})})]}),(0,f.jsxs)(s,{id:`closable`,title:`삭제할 수 있는 꼬리표`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`closable`}),`이면 × 버튼이 생깁니다. 목록 상태로 관리할 때는 `,(0,f.jsx)(`code`,{children:`visible`}),`을 주고 `,(0,f.jsx)(`code`,{children:`onClose`}),`에서 목록을 고칩니다.`]}),(0,f.jsx)(a,{code:h,label:`삭제 예제 코드`,children:(0,f.jsx)(m,{})})]}),(0,f.jsx)(s,{id:`icon`,title:`아이콘`,children:(0,f.jsx)(a,{code:b,label:`아이콘 예제 코드`,children:(0,f.jsx)(y,{})})})]}),(0,f.jsxs)(o,{id:`accessibility`,title:`접근성`,children:[(0,f.jsx)(c,{rows:[[`Tab`,`삭제 버튼으로 포커스를 옮깁니다.`],[`Enter / Space`,`꼬리표를 지웁니다.`]]}),(0,f.jsxs)(`ul`,{children:[(0,f.jsx)(`li`,{children:`색만으로 뜻을 전하지 않도록 글자를 꼭 넣습니다. 글자와 배경은 명도 대비 4.5:1 이상입니다.`}),(0,f.jsxs)(`li`,{children:[`삭제 버튼 이름은 `,(0,f.jsx)(`code`,{children:`"영업1팀 삭제"`}),`처럼 글자를 포함합니다. 글자가 문자열이 아니면 `,(0,f.jsx)(`code`,{children:`closeLabel`}),`로 이름을 줍니다.`]}),(0,f.jsx)(`li`,{children:`지운 뒤에는 포커스가 사라지므로, 목록에서 지울 때는 다음 꼬리표나 입력으로 포커스를 옮겨 주는 것이 좋습니다.`})]})]}),(0,f.jsx)(o,{id:`api`,title:`API`,children:(0,f.jsx)(l,{component:p,element:`span`})})]})}export{x as default};