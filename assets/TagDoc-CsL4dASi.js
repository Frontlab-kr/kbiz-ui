import{t as e}from"./Tag-Aoe2IPnm.js";import{t}from"./CodeBlock-CrxrL3MF.js";import{t as n}from"./Demo-PulKizTY.js";import{n as r,r as i,t as a}from"./DocPage-E8MsE_ky.js";import{t as o}from"./PropsTable-2yc8M57F.js";import{E as s,M as c,k as l}from"./index-BAQopseW.js";var u=c(l(),1),d=s();function f(){let[t,n]=(0,u.useState)([`영업1팀`,`법인`,`2026.12`]);return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:6},children:[(0,d.jsx)(`span`,{children:`적용된 조건:`}),t.length===0&&(0,d.jsx)(`span`,{children:`없음`}),t.map(t=>(0,d.jsx)(e,{color:`primary`,closable:!0,visible:!0,onClose:()=>n(e=>e.filter(e=>e!==t)),children:t},t))]})}var p=`import { Tag } from '@kbiz-ui/react';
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
`;function m(){return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:6},children:[(0,d.jsx)(e,{children:`기본`}),(0,d.jsx)(e,{color:`primary`,children:`진행`}),(0,d.jsx)(e,{color:`info`,children:`접수`}),(0,d.jsx)(e,{color:`success`,children:`정상`}),(0,d.jsx)(e,{color:`warning`,children:`보류`}),(0,d.jsx)(e,{color:`danger`,children:`거래 중지`})]})}var h=`import { Tag } from '@kbiz-ui/react';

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
`,g=(0,d.jsx)(`svg`,{viewBox:`0 0 16 16`,children:(0,d.jsx)(`path`,{d:`m3.5 8.5 3 3 6-6.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})});function _(){return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:6},children:[(0,d.jsx)(e,{color:`success`,icon:g,children:`승인`}),(0,d.jsx)(e,{color:`error`,children:`반려`})]})}var v=`import { Tag } from '@kbiz-ui/react';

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
`;function y(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{code:h,label:`색 예제 코드`,children:(0,d.jsx)(m,{})}),(0,d.jsxs)(r,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(t,{label:`가져오기 코드`,code:`import { Tag } from '@kbiz-ui/react';`}),(0,d.jsx)(`p`,{children:`거래 상태, 구분, 선택한 조회조건처럼 짧은 값을 꼬리표로 보여 줍니다. 그리드의 신규·수정·삭제 표시는 DataGrid가 따로 그리므로 Tag를 쓰지 않아도 됩니다.`})]}),(0,d.jsxs)(r,{id:`examples`,title:`예제`,children:[(0,d.jsxs)(i,{id:`colors`,title:`색`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`color`}),`는 `,(0,d.jsx)(`code`,{children:`default`}),`·`,(0,d.jsx)(`code`,{children:`primary`}),`·`,(0,d.jsx)(`code`,{children:`info`}),`·`,(0,d.jsx)(`code`,{children:`success`}),`·`,(0,d.jsx)(`code`,{children:`warning`}),`·`,(0,d.jsx)(`code`,{children:`danger`}),`(`,(0,d.jsx)(`code`,{children:`error`}),`와 같음) 중에서 고릅니다.`]}),(0,d.jsx)(n,{code:h,label:`색 예제 코드`,children:(0,d.jsx)(m,{})})]}),(0,d.jsxs)(i,{id:`closable`,title:`삭제할 수 있는 꼬리표`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`closable`}),`이면 × 버튼이 생깁니다. 목록 상태로 관리할 때는 `,(0,d.jsx)(`code`,{children:`visible`}),`을 주고 `,(0,d.jsx)(`code`,{children:`onClose`}),`에서 목록을 고칩니다.`]}),(0,d.jsx)(n,{code:p,label:`삭제 예제 코드`,children:(0,d.jsx)(f,{})})]}),(0,d.jsx)(i,{id:`icon`,title:`아이콘`,children:(0,d.jsx)(n,{code:v,label:`아이콘 예제 코드`,children:(0,d.jsx)(_,{})})})]}),(0,d.jsxs)(r,{id:`accessibility`,title:`접근성`,children:[(0,d.jsx)(a,{rows:[[`Tab`,`삭제 버튼으로 포커스를 옮깁니다.`],[`Enter / Space`,`꼬리표를 지웁니다.`]]}),(0,d.jsxs)(`ul`,{children:[(0,d.jsx)(`li`,{children:`색만으로 뜻을 전하지 않도록 글자를 꼭 넣습니다. 글자와 배경은 명도 대비 4.5:1 이상입니다.`}),(0,d.jsxs)(`li`,{children:[`삭제 버튼 이름은 `,(0,d.jsx)(`code`,{children:`"영업1팀 삭제"`}),`처럼 글자를 포함합니다. 글자가 문자열이 아니면 `,(0,d.jsx)(`code`,{children:`closeLabel`}),`로 이름을 줍니다.`]}),(0,d.jsx)(`li`,{children:`지운 뒤에는 포커스가 사라지므로, 목록에서 지울 때는 다음 꼬리표나 입력으로 포커스를 옮겨 주는 것이 좋습니다.`})]})]}),(0,d.jsx)(r,{id:`api`,title:`API`,children:(0,d.jsx)(o,{component:e,element:`span`})})]})}export{y as default};