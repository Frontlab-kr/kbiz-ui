import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./FormField-BWWF_SX6.js";import{t as n}from"./Select-e8mAPbHN.js";import{Ivn as r,Nvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l,t as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";var f=e(r(),1),p=i(),m=[{value:`buy`,label:`매입처`},{value:`sell`,label:`매출처`},{value:`both`,label:`매입·매출`}];function h(){let[e,t]=(0,f.useState)(null);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(n,{"aria-label":`거래처 구분`,options:m,value:e,onChange:t}),(0,p.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,p.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var g=`import { Select } from '@kbiz-ui/react';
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
`,_=[{value:`cash`,label:`현금`},{value:`bill30`,label:`어음 30일`},{value:`bill60`,label:`어음 60일`},{value:`card`,label:`카드`}];function v(){return(0,p.jsx)(n,{"aria-label":`결제 조건`,options:_,defaultValue:`bill30`,allowClear:!0,style:{width:240}})}var y=`import { Select } from '@kbiz-ui/react';

const options = [
  { value: 'cash', label: '현금' },
  { value: 'bill30', label: '어음 30일' },
  { value: 'bill60', label: '어음 60일' },
  { value: 'card', label: '카드' },
];

export default function Clear() {
  return <Select aria-label="결제 조건" options={options} defaultValue="bill30" allowClear style={{ width: 240 }} />;
}
`,b=[{value:`active`,label:`거래 중`},{value:`hold`,label:`거래 보류`},{value:`stop`,label:`거래 중지 (권한 없음)`,disabled:!0}];function x(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(n,{"aria-label":`거래 상태`,options:b,defaultValue:`active`}),(0,p.jsx)(n,{"aria-label":`거래 상태 (비활성)`,options:b,defaultValue:`hold`,disabled:!0})]})}var S=[`김민준`,`이서연`,`박지호`,`최수아`,`정도윤`,`강하은`,`조현우`].map((e,t)=>({value:`E${t+1}`,label:e}));function C(){let[e,r]=(0,f.useState)([`E1`,`E2`]);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:320},children:[(0,p.jsx)(t,{label:`담당자`,children:(0,p.jsx)(n,{mode:`multiple`,options:S,value:e,onChange:r,placeholder:`여러 명 선택`,allowClear:!0})}),(0,p.jsx)(t,{label:`참조자 (최대 2개 표시)`,children:(0,p.jsx)(n,{mode:`multiple`,options:S,defaultValue:[`E3`,`E4`,`E5`,`E6`],maxTagCount:2})}),(0,p.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,p.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var w=`import { FormField, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const managers = ['김민준', '이서연', '박지호', '최수아', '정도윤', '강하은', '조현우'].map((name, i) => ({
  value: \`E\${i + 1}\`,
  label: name,
}));

export default function Multiple() {
  const [value, setValue] = useState<string[]>(['E1', 'E2']);
  return (
    <div style={{ display: 'grid', gap: 12, width: 320 }}>
      <FormField label="담당자">
        <Select mode="multiple" options={managers} value={value} onChange={setValue} placeholder="여러 명 선택" allowClear />
      </FormField>
      <FormField label="참조자 (최대 2개 표시)">
        <Select mode="multiple" options={managers} defaultValue={['E3', 'E4', 'E5', 'E6']} maxTagCount={2} />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(value)}</code>
      </p>
    </div>
  );
}
`,T=[`국민은행`,`신한은행`,`우리은행`,`하나은행`,`농협은행`,`기업은행`,`부산은행`,`대구은행`,`광주은행`,`제주은행`].map((e,t)=>({value:String(t+1).padStart(3,`0`),label:e}));function E(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:320},children:[(0,p.jsx)(t,{label:`거래 은행`,children:(0,p.jsx)(n,{showSearch:!0,options:T,placeholder:`은행 이름 검색`,allowClear:!0})}),(0,p.jsx)(t,{label:`취급 은행 (여러 개 + 검색)`,children:(0,p.jsx)(n,{mode:`multiple`,showSearch:!0,options:T,placeholder:`은행 이름 검색`})})]})}var D=`import { FormField, Select } from '@kbiz-ui/react';

const banks = ['국민은행', '신한은행', '우리은행', '하나은행', '농협은행', '기업은행', '부산은행', '대구은행', '광주은행', '제주은행'].map(
  (name, i) => ({ value: String(i + 1).padStart(3, '0'), label: name }),
);

export default function Search() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 320 }}>
      <FormField label="거래 은행">
        <Select showSearch options={banks} placeholder="은행 이름 검색" allowClear />
      </FormField>
      <FormField label="취급 은행 (여러 개 + 검색)">
        <Select mode="multiple" showSearch options={banks} placeholder="은행 이름 검색" />
      </FormField>
    </div>
  );
}
`,O=`import { Select } from '@kbiz-ui/react';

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
`,k=[{value:`10`,label:`10개씩`},{value:`50`,label:`50개씩`},{value:`100`,label:`100개씩`}];function A(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:240},children:[(0,p.jsx)(n,{size:`small`,"aria-label":`작게`,options:k,defaultValue:`10`}),(0,p.jsx)(n,{"aria-label":`기본`,options:k,defaultValue:`50`}),(0,p.jsx)(n,{size:`large`,"aria-label":`크게`,options:k,defaultValue:`100`})]})}var j=`import { Select } from '@kbiz-ui/react';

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
`,M=[{value:`buy`,label:`매입처`},{value:`sell`,label:`매출처`},{value:`both`,label:`매입·매출`}],N=`<FormField label="거래처 구분" required>
  <Select options={options} placeholder="선택" allowClear />
</FormField>`;function P(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{code:N,label:`대표 예제 코드`,children:(0,p.jsx)(`div`,{style:{width:280},children:(0,p.jsx)(t,{label:`거래처 구분`,required:!0,children:(0,p.jsx)(n,{options:M,placeholder:`선택`,allowClear:!0})})})}),(0,p.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(o,{label:`가져오기 코드`,code:`import { Select } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`options`}),`에 `,(0,p.jsx)(`code`,{children:`{ value, label }`}),` 목록을 넘깁니다. 값은 문자열이고, 고르지 않았으면 `,(0,p.jsx)(`code`,{children:`null`}),`입니다.`,` `,(0,p.jsx)(`code`,{children:`onChange`}),`는 이벤트가 아니라 값을 받습니다.`]}),(0,p.jsxs)(`p`,{children:[`여러 개를 고르려면 `,(0,p.jsx)(`code`,{children:`mode="multiple"`}),`을 주고(값은 배열), 항목이 많으면 `,(0,p.jsx)(`code`,{children:`showSearch`}),`로 글자를 쳐서 거릅니다. 거래처·사원처럼 수백 개 이상이거나 서버에서 찾아야 하면 `,(0,p.jsx)(a,{to:`/docs/combobox`,children:`Combobox`}),`를 쓰세요. 생김새는 `,(0,p.jsx)(a,{to:`/docs/input`,children:`Input`}),`과 같습니다.`]})]}),(0,p.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,p.jsx)(l,{id:`basic`,title:`기본`,children:(0,p.jsx)(s,{code:g,label:`기본 예제 코드`,children:(0,p.jsx)(h,{})})}),(0,p.jsxs)(l,{id:`clear`,title:`지우기`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`allowClear`}),`를 주면 값을 비울 수 있습니다. 조회조건처럼 "전체"를 뜻하는 빈 값이 필요할 때 씁니다.`]}),(0,p.jsx)(s,{code:y,label:`지우기 예제 코드`,children:(0,p.jsx)(v,{})})]}),(0,p.jsxs)(l,{id:`multiple`,title:`여러 개 고르기`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`mode="multiple"`}),`이면 값이 `,(0,p.jsx)(`code`,{children:`string[]`}),`이고 고른 항목은 상자 안에 태그로 보입니다. 목록은 고른 뒤에도 열려 있고, 같은 항목을 다시 고르면 뺍니다. 값은 고른 순서가 아니라 선택지 순서대로 정렬됩니다. 태그가 많아 상자가 커지는 게 싫으면 `,(0,p.jsx)(`code`,{children:`maxTagCount`}),`로 개수를 정하면 나머지는 `,(0,p.jsx)(`code`,{children:`+N`}),`으로 줄어듭니다.`]}),(0,p.jsx)(s,{code:w,label:`여러 개 고르기 예제 코드`,children:(0,p.jsx)(C,{})})]}),(0,p.jsxs)(l,{id:`search`,title:`검색`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`showSearch`}),`를 주면 입력 칸에 글자를 쳐서 목록을 거릅니다. 대소문자·띄어쓰기를 무시하고 이름에 들어 있는지 봅니다. 한글을 조합하는 동안에는 Enter·방향키를 가로채지 않습니다. 고르지 않고 나가면 이전 값으로 돌아갑니다. 서버에서 목록을 받으려면 `,(0,p.jsxs)(`code`,{children:[`filterOption=`,`{false}`]}),`와`,` `,(0,p.jsx)(`code`,{children:`onSearch`}),`를 씁니다.`]}),(0,p.jsx)(s,{code:D,label:`검색 예제 코드`,children:(0,p.jsx)(E,{})})]}),(0,p.jsxs)(l,{id:`disabled`,title:`비활성`,children:[(0,p.jsxs)(`p`,{children:[`항목 하나만 막으려면 `,(0,p.jsx)(`code`,{children:`disabled: true`}),`를, 전체를 막으려면 `,(0,p.jsx)(`code`,{children:`disabled`}),` prop을 줍니다.`]}),(0,p.jsx)(s,{code:O,label:`비활성 예제 코드`,children:(0,p.jsx)(x,{})})]}),(0,p.jsx)(l,{id:`sizes`,title:`크기`,children:(0,p.jsx)(s,{code:j,label:`크기 예제 코드`,children:(0,p.jsx)(A,{})})})]}),(0,p.jsxs)(c,{id:`accessibility`,title:`접근성`,children:[(0,p.jsxs)(`p`,{children:[`Radix UI Select를 바탕으로 WAI-ARIA 선택 상자 패턴을 따릅니다. 여는 버튼은 `,(0,p.jsx)(`code`,{children:`combobox`}),`, 목록은 `,(0,p.jsx)(`code`,{children:`listbox`}),` 역할입니다.`]}),(0,p.jsx)(u,{rows:[[`Enter / Space / ↓`,`목록을 엽니다.`],[`↑ / ↓`,`항목 사이를 이동합니다.`],[`Home / End`,`첫 항목·마지막 항목으로 이동합니다.`],[`Enter / Space`,`항목을 고르고 닫습니다.`],[`Esc`,`고르지 않고 닫습니다.`],[`글자 입력`,`그 글자로 시작하는 항목으로 이동합니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,p.jsx)(`li`,{children:`지우기 버튼은 Tab 순서에서 빠지고 이름은 "선택 지우기"입니다.`})]}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`mode="multiple"`}),`·`,(0,p.jsx)(`code`,{children:`showSearch`}),`에서는 입력 칸(`,(0,p.jsx)(`code`,{children:`combobox`}),`)과 목록(`,(0,p.jsx)(`code`,{children:`listbox`}),`)으로 된 WAI-ARIA 콤보박스 패턴을 따릅니다. 포커스는 입력 칸에 머물고 `,(0,p.jsx)(`code`,{children:`aria-activedescendant`}),`로 현재 항목을 알립니다. 여러 개 고르기에서는 목록이`,` `,(0,p.jsx)(`code`,{children:`aria-multiselectable`}),`이고, 고른 항목은 "2개 선택: 김민준, 이서연"처럼 입력 칸 설명으로 읽힙니다.`]}),(0,p.jsx)(u,{rows:[[`↓ / ↑`,`목록을 열고 항목 사이를 이동합니다(비활성 항목은 건너뜀). Alt+↓는 열기, Alt+↑는 닫기입니다.`],[`Enter`,`항목을 고릅니다. 여러 개 고르기에서는 넣고 빼며 목록은 열린 채로 둡니다.`],[`Space`,`검색이 없으면 Enter와 같습니다. 검색 칸에서는 공백을 입력합니다.`],[`Backspace`,`여러 개 고르기에서 검색어가 비어 있으면 마지막 태그를 뺍니다.`],[`Esc`,`목록을 닫습니다. 닫혀 있으면 검색어를 지웁니다.`],[`글자 입력`,`검색(showSearch)일 때 목록을 거릅니다.`]]})]}),(0,p.jsx)(c,{id:`api`,title:`API`,children:(0,p.jsx)(d,{component:n,element:null})})]})}export{P as default};