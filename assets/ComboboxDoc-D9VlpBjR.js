import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Combobox-OUHuna8y.js";import{t as n}from"./FormField-BWWF_SX6.js";import{Ivn as r,Nvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l,t as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";var f=e(r(),1),p=[{value:`D10`,label:`경영지원팀`},{value:`D11`,label:`인사팀`},{value:`D12`,label:`재무회계팀`},{value:`D20`,label:`영업1팀`},{value:`D21`,label:`영업2팀`},{value:`D22`,label:`해외영업팀`},{value:`D30`,label:`구매팀`},{value:`D31`,label:`물류팀`},{value:`D40`,label:`IT개발팀`},{value:`D41`,label:`IT운영팀`},{value:`D50`,label:`품질관리팀`},{value:`D60`,label:`생산1팀`},{value:`D61`,label:`생산2팀`,disabled:!0}],m=i();function h(){let[e,n]=(0,f.useState)(null);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,width:260},children:[(0,m.jsx)(t,{"aria-label":`부서`,options:p,value:e,onChange:n,allowClear:!0}),(0,m.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,m.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var g=`import { Combobox } from '@kbiz-ui/react';
import { useState } from 'react';
import { depts } from './data';

export default function Basic() {
  const [dept, setDept] = useState<string | null>(null);
  return (
    <div style={{ display: 'grid', gap: 8, width: 260 }}>
      <Combobox aria-label="부서" options={depts} value={dept} onChange={setDept} allowClear />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(dept)}</code>
      </p>
    </div>
  );
}
`,_=[`(주)한빛상사`,`대성물산(주)`,`한국정밀`,`한림유통`,`삼우기공`,`동해산업`,`한솔테크`];function v(e){return new Promise(t=>setTimeout(()=>t(_.filter(t=>t.includes(e)).map(e=>({value:`C-${1e3+_.indexOf(e)}`,label:e}))),300))}function y(){let[e,n]=(0,f.useState)(``),[r,i]=(0,f.useState)([]),[a,o]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let t=!0;return o(!0),v(e).then(e=>{t&&(i(e),o(!1))}),()=>{t=!1}},[e]),(0,m.jsx)(t,{"aria-label":`거래처`,options:r,filterOption:!1,onSearch:n,notFoundContent:a?`검색 중…`:`검색 결과가 없습니다.`,placeholder:`거래처명 검색`,style:{width:260}})}var b=`import { Combobox, type ComboboxOption } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';

const all = ['(주)한빛상사', '대성물산(주)', '한국정밀', '한림유통', '삼우기공', '동해산업', '한솔테크'];

/** 서버 검색 흉내: 300ms 뒤 결과를 돌려준다. */
function searchCustomers(text: string): Promise<ComboboxOption[]> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(all.filter((n) => n.includes(text)).map((n) => ({ value: \`C-\${1000 + all.indexOf(n)}\`, label: n }))), 300),
  );
}

export default function Server() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<ComboboxOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    searchCustomers(text).then((result) => {
      if (alive) {
        setOptions(result);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, [text]);

  return (
    <Combobox
      aria-label="거래처"
      options={options}
      filterOption={false}
      onSearch={setText}
      notFoundContent={loading ? '검색 중…' : '검색 결과가 없습니다.'}
      placeholder="거래처명 검색"
      style={{ width: 260 }}
    />
  );
}
`;function x(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,width:260},children:[(0,m.jsx)(t,{"aria-label":`오류 상태`,options:p,status:`error`}),(0,m.jsx)(t,{"aria-label":`작게`,options:p,size:`small`,defaultValue:`D40`}),(0,m.jsx)(t,{"aria-label":`비활성`,options:p,disabled:!0,defaultValue:`D10`})]})}var S=`import { Combobox } from '@kbiz-ui/react';
import { depts } from './data';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 260 }}>
      <Combobox aria-label="오류 상태" options={depts} status="error" />
      <Combobox aria-label="작게" options={depts} size="small" defaultValue="D40" />
      <Combobox aria-label="비활성" options={depts} disabled defaultValue="D10" />
    </div>
  );
}
`,C=`<FormField label="담당 부서" required help="부서명 일부로 검색합니다.">
  <Combobox options={depts} allowClear />
</FormField>`;function w(){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{code:C,label:`대표 예제 코드`,children:(0,m.jsx)(`div`,{style:{width:300},children:(0,m.jsx)(n,{label:`담당 부서`,required:!0,help:`부서명 일부로 검색합니다.`,children:(0,m.jsx)(t,{options:p,allowClear:!0})})})}),(0,m.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,m.jsx)(o,{label:`가져오기 코드`,code:`import { Combobox } from '@kbiz-ui/react';`}),(0,m.jsxs)(`p`,{children:[`입력한 글자로 목록을 걸러 고릅니다. 값은 목록에 있는 항목의 `,(0,m.jsx)(`code`,{children:`value`}),`만 될 수 있고, 고르지 않고 나가면 이전 값으로 돌아갑니다(자유 입력은 받지 않습니다). 고르지 않았으면 `,(0,m.jsx)(`code`,{children:`null`}),`입니다.`]}),(0,m.jsxs)(`p`,{children:[`검색은 이름에 검색어가 들어 있는지 보며 대소문자와 띄어쓰기를 무시합니다("영업 1" → "영업1팀"). 항목이 적으면 `,(0,m.jsx)(a,{to:`/docs/select`,children:`Select`}),`가 더 간단합니다.`]})]}),(0,m.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,m.jsx)(l,{id:`basic`,title:`기본`,children:(0,m.jsx)(s,{code:g,label:`기본 예제 코드`,children:(0,m.jsx)(h,{})})}),(0,m.jsxs)(l,{id:`server`,title:`서버 검색`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsxs)(`code`,{children:[`filterOption=`,`{false}`]}),`로 걸러 내기를 끄고 `,(0,m.jsx)(`code`,{children:`onSearch`}),`로 받은 검색어로 목록을 새로 불러옵니다. 불러오는 동안은`,` `,(0,m.jsx)(`code`,{children:`notFoundContent`}),`로 상태를 보여 줍니다.`]}),(0,m.jsx)(s,{code:b,label:`서버 검색 예제 코드`,children:(0,m.jsx)(y,{})})]}),(0,m.jsx)(l,{id:`status`,title:`상태와 크기`,children:(0,m.jsx)(s,{code:S,label:`상태 예제 코드`,children:(0,m.jsx)(x,{})})})]}),(0,m.jsxs)(c,{id:`accessibility`,title:`접근성`,children:[(0,m.jsxs)(`p`,{children:[`WAI-ARIA 콤보박스 패턴(목록 자동완성)을 따릅니다. 입력은 `,(0,m.jsx)(`code`,{children:`combobox`}),`, 목록은 `,(0,m.jsx)(`code`,{children:`listbox`}),` 역할이고 포커스는 입력에 둔 채`,` `,(0,m.jsx)(`code`,{children:`aria-activedescendant`}),`로 현재 항목을 알립니다.`]}),(0,m.jsx)(u,{rows:[[`↓`,`목록을 열거나 다음 항목으로 이동합니다(비활성 항목은 건너뜁니다).`],[`↑`,`이전 항목으로 이동합니다.`],[`Alt + ↓ / Alt + ↑`,`목록을 열고 닫습니다.`],[`Enter`,`현재 항목을 고르고 닫습니다.`],[`Esc`,`목록을 닫고 검색어를 되돌립니다.`],[`Home / End`,`입력 칸 안에서 커서를 처음·끝으로 옮깁니다.`],[`Tab`,`고르지 않고 다음 칸으로 이동합니다.`]]}),(0,m.jsxs)(`ul`,{children:[(0,m.jsx)(`li`,{children:`한글 조합 중에는 Enter·화살표를 입력기(IME)에 맡겨 글자가 깨지거나 엉뚱한 항목이 골라지지 않습니다.`}),(0,m.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결되고, 목록 이름도 라벨을 따릅니다.`})]})]}),(0,m.jsx)(c,{id:`api`,title:`API`,children:(0,m.jsx)(d,{component:t,element:null})})]})}export{w as default};