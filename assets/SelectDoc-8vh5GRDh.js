import{t as e}from"./FormField-DA4NFJMi.js";import{t}from"./Select-BFxeJT3P.js";import{D as n,i as r,k as i,w as a}from"./index-ChPfsWow.js";import{t as o}from"./CodeBlock-ClsOJKUk.js";import{n as s,t as c}from"./PropsTable-CrTzBior.js";import{n as l,r as u,t as d}from"./DocPage-D1rRlwbM.js";var f=i(n(),1),p=a(),m=[{value:`buy`,label:`매입처`},{value:`sell`,label:`매출처`},{value:`both`,label:`매입·매출`}];function h(){let[e,n]=(0,f.useState)(null);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(t,{"aria-label":`거래처 구분`,options:m,value:e,onChange:n}),(0,p.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,p.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var g=`import { Select } from '@kbiz-ui/react';
import { useState } from 'react';

const options = [
  { value: 'buy', label: '매입처' },
  { value: 'sell', label: '매출처' },
  { value: 'both', label: '매입·매출' },
];

export default function Basic() {
  const [type, setType] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select aria-label="거래처 구분" options={options} value={type} onChange={setType} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(type)}</code>
      </p>
    </div>
  );
}
`,_=[{value:`cash`,label:`현금`},{value:`bill30`,label:`어음 30일`},{value:`bill60`,label:`어음 60일`},{value:`card`,label:`카드`}];function v(){return(0,p.jsx)(t,{"aria-label":`결제 조건`,options:_,defaultValue:`bill30`,allowClear:!0,style:{width:240}})}var y=`import { Select } from '@kbiz-ui/react';

const options = [
  { value: 'cash', label: '현금' },
  { value: 'bill30', label: '어음 30일' },
  { value: 'bill60', label: '어음 60일' },
  { value: 'card', label: '카드' },
];

export default function Clear() {
  return <Select aria-label="결제 조건" options={options} defaultValue="bill30" allowClear style={{ width: 240 }} />;
}
`,b=[{value:`active`,label:`거래 중`},{value:`hold`,label:`거래 보류`},{value:`stop`,label:`거래 중지 (권한 없음)`,disabled:!0}];function x(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(t,{"aria-label":`거래 상태`,options:b,defaultValue:`active`}),(0,p.jsx)(t,{"aria-label":`거래 상태 (비활성)`,options:b,defaultValue:`hold`,disabled:!0})]})}var S=`import { Select } from '@kbiz-ui/react';

const options = [
  { value: 'active', label: '거래 중' },
  { value: 'hold', label: '거래 보류' },
  { value: 'stop', label: '거래 중지 (권한 없음)', disabled: true },
];

export default function Disabled() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select aria-label="거래 상태" options={options} defaultValue="active" />
      <Select aria-label="거래 상태 (비활성)" options={options} defaultValue="hold" disabled />
    </div>
  );
}
`,C=[{value:`10`,label:`10개씩`},{value:`50`,label:`50개씩`},{value:`100`,label:`100개씩`}];function w(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(t,{size:`small`,"aria-label":`작게`,options:C,defaultValue:`10`}),(0,p.jsx)(t,{"aria-label":`기본`,options:C,defaultValue:`50`}),(0,p.jsx)(t,{size:`large`,"aria-label":`크게`,options:C,defaultValue:`100`})]})}var T=`import { Select } from '@kbiz-ui/react';

const options = [
  { value: '10', label: '10개씩' },
  { value: '50', label: '50개씩' },
  { value: '100', label: '100개씩' },
];

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 240 }}>
      <Select size="small" aria-label="작게" options={options} defaultValue="10" />
      <Select aria-label="기본" options={options} defaultValue="50" />
      <Select size="large" aria-label="크게" options={options} defaultValue="100" />
    </div>
  );
}
`,E=[{value:`buy`,label:`매입처`},{value:`sell`,label:`매출처`},{value:`both`,label:`매입·매출`}],D=`<FormField label="거래처 구분" required>
  <Select options={options} placeholder="선택" allowClear />
</FormField>`;function O(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{code:D,label:`대표 예제 코드`,children:(0,p.jsx)(`div`,{style:{width:280},children:(0,p.jsx)(e,{label:`거래처 구분`,required:!0,children:(0,p.jsx)(t,{options:E,placeholder:`선택`,allowClear:!0})})})}),(0,p.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(o,{label:`가져오기 코드`,code:`import { Select } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`options`}),`에 `,(0,p.jsx)(`code`,{children:`{ value, label }`}),` 목록을 넘깁니다. 값은 문자열이고, 고르지 않았으면 `,(0,p.jsx)(`code`,{children:`null`}),`입니다.`,` `,(0,p.jsx)(`code`,{children:`onChange`}),`는 이벤트가 아니라 값을 받습니다.`]}),(0,p.jsxs)(`p`,{children:[`항목이 20개를 넘거나 이름으로 찾아야 하면 `,(0,p.jsx)(r,{to:`/docs/combobox`,children:`Combobox`}),`를 쓰세요. 생김새는 `,(0,p.jsx)(r,{to:`/docs/input`,children:`Input`}),`과 같습니다.`]})]}),(0,p.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,p.jsx)(u,{id:`basic`,title:`기본`,children:(0,p.jsx)(s,{code:g,label:`기본 예제 코드`,children:(0,p.jsx)(h,{})})}),(0,p.jsxs)(u,{id:`clear`,title:`지우기`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`allowClear`}),`를 주면 값을 비울 수 있습니다. 조회조건처럼 "전체"를 뜻하는 빈 값이 필요할 때 씁니다.`]}),(0,p.jsx)(s,{code:y,label:`지우기 예제 코드`,children:(0,p.jsx)(v,{})})]}),(0,p.jsxs)(u,{id:`disabled`,title:`비활성`,children:[(0,p.jsxs)(`p`,{children:[`항목 하나만 막으려면 `,(0,p.jsx)(`code`,{children:`disabled: true`}),`를, 전체를 막으려면 `,(0,p.jsx)(`code`,{children:`disabled`}),` prop을 줍니다.`]}),(0,p.jsx)(s,{code:S,label:`비활성 예제 코드`,children:(0,p.jsx)(x,{})})]}),(0,p.jsx)(u,{id:`sizes`,title:`크기`,children:(0,p.jsx)(s,{code:T,label:`크기 예제 코드`,children:(0,p.jsx)(w,{})})})]}),(0,p.jsxs)(l,{id:`accessibility`,title:`접근성`,children:[(0,p.jsxs)(`p`,{children:[`Radix UI Select를 바탕으로 WAI-ARIA 선택 상자 패턴을 따릅니다. 여는 버튼은 `,(0,p.jsx)(`code`,{children:`combobox`}),`, 목록은 `,(0,p.jsx)(`code`,{children:`listbox`}),` 역할입니다.`]}),(0,p.jsx)(d,{rows:[[`Enter / Space / ↓`,`목록을 엽니다.`],[`↑ / ↓`,`항목 사이를 이동합니다.`],[`Home / End`,`첫 항목·마지막 항목으로 이동합니다.`],[`Enter / Space`,`항목을 고르고 닫습니다.`],[`Esc`,`고르지 않고 닫습니다.`],[`글자 입력`,`그 글자로 시작하는 항목으로 이동합니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,p.jsx)(`li`,{children:`지우기 버튼은 Tab 순서에서 빠지고 이름은 "선택 지우기"입니다.`})]})]}),(0,p.jsx)(l,{id:`api`,title:`API`,children:(0,p.jsx)(c,{component:t,element:null})})]})}export{O as default};