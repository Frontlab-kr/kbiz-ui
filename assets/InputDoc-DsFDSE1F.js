import{n as e}from"./Input.module-CyAYmz7I.js";import{t}from"./Input-CYgyvSx0.js";import{a as n,c as r,l as i,s as a}from"./index-a0QvDAKb.js";import{t as o}from"./CodeBlock-BNxXb9et.js";import{n as s,t as c}from"./PropsTable-BgtXlbCp.js";import{n as l,r as u,t as d}from"./DocPage-Dk8id7RB.js";var f=n(),p=(0,f.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,f.jsx)(`circle`,{cx:`7`,cy:`7`,r:`5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,f.jsx)(`path`,{d:`m11 11 3.5 3.5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]});function m(){return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,f.jsx)(t,{"aria-label":`검색어`,prefix:p,placeholder:`검색어`}),(0,f.jsx)(t,{"aria-label":`담당자 이메일`,suffix:`@company.co.kr`}),(0,f.jsx)(t,{"aria-label":`홈페이지`,prefix:`https://`})]})}var h=`import { Input } from '@kbiz-ui/react';

const SearchIcon = (
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Affix() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="검색어" prefix={SearchIcon} placeholder="검색어" />
      <Input aria-label="담당자 이메일" suffix="@company.co.kr" />
      <Input aria-label="홈페이지" prefix="https://" />
    </div>
  );
}
`;function g(){return(0,f.jsx)(t,{"aria-label":`거래처명`,placeholder:`거래처명을 입력하세요`,style:{maxWidth:320}})}var _=`import { Input } from '@kbiz-ui/react';

export default function Basic() {
  return <Input aria-label="거래처명" placeholder="거래처명을 입력하세요" style={{ maxWidth: 320 }} />;
}
`,v=i(r(),1);function y(){let[e,n]=(0,v.useState)(`삼성전자`);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,f.jsx)(t,{"aria-label":`검색어`,allowClear:!0,value:e,onChange:e=>n(e.target.value)}),(0,f.jsxs)(`p`,{style:{margin:0},children:[`입력값: `,(0,f.jsx)(`strong`,{children:e||`(비어 있음)`})]})]})}var b=`import { Input } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Clear() {
  const [keyword, setKeyword] = useState('삼성전자');
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="검색어" allowClear value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <p style={{ margin: 0 }}>
        입력값: <strong>{keyword || '(비어 있음)'}</strong>
      </p>
    </div>
  );
}
`;function x(){return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,f.jsx)(t,{size:`small`,"aria-label":`작게`,placeholder:`small`}),(0,f.jsx)(t,{"aria-label":`기본`,placeholder:`middle (기본)`}),(0,f.jsx)(t,{size:`large`,"aria-label":`크게`,placeholder:`large`})]})}var S=`import { Input } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input size="small" aria-label="작게" placeholder="small" />
      <Input aria-label="기본" placeholder="middle (기본)" />
      <Input size="large" aria-label="크게" placeholder="large" />
    </div>
  );
}
`;function C(){return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,f.jsx)(t,{"aria-label":`오류 상태`,status:`error`,defaultValue:`오류`}),(0,f.jsx)(t,{"aria-label":`경고 상태`,status:`warning`,defaultValue:`경고`}),(0,f.jsx)(t,{"aria-label":`읽기 전용`,readOnly:!0,defaultValue:`읽기 전용`}),(0,f.jsx)(t,{"aria-label":`비활성`,disabled:!0,defaultValue:`비활성`})]})}var w=`import { Input } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input aria-label="오류 상태" status="error" defaultValue="오류" />
      <Input aria-label="경고 상태" status="warning" defaultValue="경고" />
      <Input aria-label="읽기 전용" readOnly defaultValue="읽기 전용" />
      <Input aria-label="비활성" disabled defaultValue="비활성" />
    </div>
  );
}
`,T=`<FormField label="거래처명" required>
  <Input placeholder="거래처명을 입력하세요" allowClear />
</FormField>`;function E(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{code:T,label:`대표 예제 코드`,children:(0,f.jsx)(`div`,{style:{maxWidth:360},children:(0,f.jsx)(e,{label:`거래처명`,required:!0,children:(0,f.jsx)(t,{placeholder:`거래처명을 입력하세요`,allowClear:!0})})})}),(0,f.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(o,{label:`가져오기 코드`,code:`import { Input } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`className`}),`과 `,(0,f.jsx)(`code`,{children:`style`}),`은 바깥 상자에, 나머지 속성과 `,(0,f.jsx)(`code`,{children:`ref`}),`는 안쪽 `,(0,f.jsx)(`code`,{children:`<input>`}),`에 들어갑니다. 라벨은`,` `,(0,f.jsx)(a,{to:`/docs/form-field`,children:`FormField`}),`로 붙입니다.`]})]}),(0,f.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(u,{id:`basic`,title:`기본`,children:[(0,f.jsxs)(`p`,{children:[`라벨이 화면에 따로 없으면 `,(0,f.jsx)(`code`,{children:`aria-label`}),`로 이름을 줘야 합니다.`]}),(0,f.jsx)(s,{code:_,label:`기본 예제 코드`,children:(0,f.jsx)(g,{})})]}),(0,f.jsxs)(u,{id:`sizes`,title:`크기`,children:[(0,f.jsxs)(`p`,{children:[`기본 높이는 `,(0,f.jsx)(a,{to:`/docs/density`,children:`밀도`}),`를 따릅니다(기본 32px, 촘촘하게 28px). 같은 줄의 버튼과 높이가 맞습니다.`]}),(0,f.jsx)(s,{code:S,label:`크기 예제 코드`,children:(0,f.jsx)(x,{})})]}),(0,f.jsxs)(u,{id:`affix`,title:`앞뒤 붙임`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`prefix`}),`·`,(0,f.jsx)(`code`,{children:`suffix`}),`로 아이콘이나 단위를 붙입니다. 장식용 아이콘에는 `,(0,f.jsx)(`code`,{children:`aria-hidden`}),`을 줍니다.`]}),(0,f.jsx)(s,{code:h,label:`앞뒤 붙임 예제 코드`,children:(0,f.jsx)(m,{})})]}),(0,f.jsxs)(u,{id:`clear`,title:`지우기 버튼`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`allowClear`}),`를 주면 값이 있을 때 지우기 버튼이 나타납니다. 지우면 `,(0,f.jsx)(`code`,{children:`onChange`}),`가 빈 값으로 호출되고 포커스는 입력에 남습니다.`]}),(0,f.jsx)(s,{code:b,label:`지우기 버튼 예제 코드`,children:(0,f.jsx)(y,{})})]}),(0,f.jsxs)(u,{id:`status`,title:`상태`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`status="error"`}),`는 `,(0,f.jsx)(`code`,{children:`aria-invalid`}),`도 함께 붙입니다. 오류 메시지는 FormField의 `,(0,f.jsx)(`code`,{children:`error`}),`로 보여 주는 것을 권장합니다.`]}),(0,f.jsx)(s,{code:w,label:`상태 예제 코드`,children:(0,f.jsx)(C,{})})]})]}),(0,f.jsxs)(l,{id:`accessibility`,title:`접근성`,children:[(0,f.jsx)(d,{rows:[[`Tab`,`입력으로 포커스를 옮깁니다. 지우기 버튼은 Tab 순서에서 빠집니다.`],[`Esc`,`브라우저 기본 동작을 따릅니다.`]]}),(0,f.jsxs)(`ul`,{children:[(0,f.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,f.jsx)(`li`,{children:`지우기 버튼은 마우스 사용자를 위한 보조 수단이라 Tab으로 가지 않고, 이름은 "입력 지우기"입니다. 키보드 사용자는 글자를 지워 같은 결과를 얻습니다.`}),(0,f.jsx)(`li`,{children:`포커스 표시는 테두리와 그림자를 합친 2px입니다.`})]})]}),(0,f.jsx)(l,{id:`api`,title:`API`,children:(0,f.jsx)(c,{component:t,element:`input`})})]})}export{E as default};