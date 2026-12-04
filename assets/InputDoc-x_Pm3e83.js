import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./FormField-BWWF_SX6.js";import{t as n}from"./Input-BSSgULh0.js";import{Ivn as r,Nvn as i,dvn as a,pvn as o}from"./index-BxVuiEI_.js";import{t as s}from"./Input.module-D_iZUgGM.js";import{t as c}from"./SearchInput-DqjGyWI8.js";import{t as l}from"./CodeBlock-DwlOXqPB.js";import{t as u}from"./Demo-Cm1eP0ie.js";import{n as d,r as f,t as p}from"./DocPage-CAHIGnGl.js";import{t as m}from"./PropsTable-B0MEPH69.js";var h=e(r(),1),g=i();function _({off:e}){return(0,g.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,g.jsx)(`path`,{d:`M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`}),(0,g.jsx)(`circle`,{cx:`8`,cy:`8`,r:`2`,stroke:`currentColor`,strokeWidth:`1.4`}),e&&(0,g.jsx)(`path`,{d:`m2.5 2.5 11 11`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`})]})}var v=(0,h.forwardRef)(function({visibilityToggle:e=!0,visible:t,onVisibleChange:r,suffix:i,disabled:a,...o},c){let[l,u]=(0,h.useState)(!1),d=t??l,f=()=>{u(!d),r?.(!d)};return(0,g.jsx)(n,{...o,ref:c,type:d?`text`:`password`,disabled:a,suffix:e?(0,g.jsxs)(g.Fragment,{children:[i,(0,g.jsx)(`button`,{type:`button`,className:s.innerButton,"aria-label":`비밀번호 보기`,"aria-pressed":d,disabled:a,onMouseDown:e=>e.preventDefault(),onClick:f,children:(0,g.jsx)(_,{off:d})})]}):i})});try{v.displayName=`PasswordInput`,v.__docgenInfo={description:"비밀번호 입력. 보기 버튼으로 입력한 글자를 확인할 수 있다.\n\n보기 버튼은 `aria-pressed`로 상태를 알린다. 자동 완성 값은 `autoComplete`(`current-password`·`new-password`)로 정한다.",displayName:`PasswordInput`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,methods:[],props:{visibilityToggle:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`보기/숨기기 버튼을 보여 준다.`,name:`visibilityToggle`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},visible:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`글자 보임 여부(제어)`,name:`visible`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{},type:{name:`boolean`}},onVisibleChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`보임 여부가 바뀔 때`,name:`onVisibleChange`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{},type:{name:`((visible: boolean) => void)`}},allowClear:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"값이 있을 때 지우기 버튼을 보여 준다. 지우면 `onChange`가 빈 값으로 호출된다.",name:`allowClear`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:{value:`'middle'`},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"크기. 기본 크기는 화면 밀도(`data-density`)를 따른다.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`InputSize`,value:[{value:`"small"`},{value:`"middle"`},{value:`"large"`}]}},prefix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 앞에 붙는 내용(아이콘·단위 등). 장식이면 `aria-hidden`을 준다.",name:`prefix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`enum`,raw:`InputStatus`,value:[{value:`"error"`},{value:`"warning"`}]}},suffix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 뒤에 붙는 내용(단위 등). 예: `원`, `%`",name:`suffix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},showCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"글자 수 표시. `maxLength`가 있으면 `12 / 50` 형식이고, 최대 글자 수를 화면 낭독기에도 알려 준다.",name:`showCount`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{}}}catch{}var y=(0,g.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,g.jsx)(`circle`,{cx:`7`,cy:`7`,r:`5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,g.jsx)(`path`,{d:`m11 11 3.5 3.5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]});function b(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,g.jsx)(n,{"aria-label":`검색어`,prefix:y,placeholder:`검색어`}),(0,g.jsx)(n,{"aria-label":`담당자 이메일`,suffix:`@company.co.kr`}),(0,g.jsx)(n,{"aria-label":`홈페이지`,prefix:`https://`})]})}var x=`import { Input } from '@kbiz-ui/react';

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
`;function S(){return(0,g.jsx)(n,{"aria-label":`거래처명`,placeholder:`거래처명을 입력하세요`,style:{maxWidth:320}})}var C=`import { Input } from '@kbiz-ui/react';

export default function Basic() {
  return <Input aria-label="거래처명" placeholder="거래처명을 입력하세요" style={{ maxWidth: 320 }} />;
}
`;function w(){let[e,t]=(0,h.useState)(`삼성전자`);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,g.jsx)(n,{"aria-label":`검색어`,allowClear:!0,value:e,onChange:e=>t(e.target.value)}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`입력값: `,(0,g.jsx)(`strong`,{children:e||`(비어 있음)`})]})]})}var T=`import { Input } from '@kbiz-ui/react';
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
`;function E(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,g.jsx)(n,{size:`small`,"aria-label":`작게`,placeholder:`small`}),(0,g.jsx)(n,{"aria-label":`기본`,placeholder:`middle (기본)`}),(0,g.jsx)(n,{size:`large`,"aria-label":`크게`,placeholder:`large`})]})}var D=`import { Input } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input size="small" aria-label="작게" placeholder="small" />
      <Input aria-label="기본" placeholder="middle (기본)" />
      <Input size="large" aria-label="크게" placeholder="large" />
    </div>
  );
}
`;function O(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,g.jsx)(n,{"aria-label":`오류 상태`,status:`error`,defaultValue:`오류`}),(0,g.jsx)(n,{"aria-label":`경고 상태`,status:`warning`,defaultValue:`경고`}),(0,g.jsx)(n,{"aria-label":`읽기 전용`,readOnly:!0,defaultValue:`읽기 전용`}),(0,g.jsx)(n,{"aria-label":`비활성`,disabled:!0,defaultValue:`비활성`})]})}var k=`import { Input } from '@kbiz-ui/react';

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
`;function A(){return(0,g.jsx)(`div`,{style:{maxWidth:360},children:(0,g.jsx)(t,{label:`거래처 약칭`,children:(0,g.jsx)(n,{showCount:!0,maxLength:20,defaultValue:`한빛상사`})})})}var j=`import { FormField, Input } from '@kbiz-ui/react';

export default function Count() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="거래처 약칭">
        <Input showCount maxLength={20} defaultValue="한빛상사" />
      </FormField>
    </div>
  );
}
`;function M(){return(0,g.jsx)(`div`,{style:{maxWidth:360},children:(0,g.jsx)(t,{label:`비밀번호`,required:!0,help:`영문·숫자·특수문자를 섞어 8자 이상`,children:(0,g.jsx)(v,{autoComplete:`new-password`})})})}var N=`import { FormField, PasswordInput } from '@kbiz-ui/react';

export default function Password() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="비밀번호" required help="영문·숫자·특수문자를 섞어 8자 이상">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
  );
}
`;function P(){let e=o(),[t,n]=(0,h.useState)(!1),r=t=>{n(!0),setTimeout(()=>{n(!1),e.info(`"${t}" 검색 결과 12건`)},600)};return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:360},children:[(0,g.jsx)(c,{"aria-label":`거래처 빠른 검색`,placeholder:`거래처명·코드`,allowClear:!0,onSearch:r,loading:t}),(0,g.jsx)(c,{"aria-label":`사번 검색`,placeholder:`사번`,enterButton:!0,onSearch:r,loading:t})]})}var F=`import { SearchInput, useToast } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Search() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const search = (value: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.info(\`"\${value}" 검색 결과 12건\`);
    }, 600);
  };

  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <SearchInput aria-label="거래처 빠른 검색" placeholder="거래처명·코드" allowClear onSearch={search} loading={loading} />
      <SearchInput aria-label="사번 검색" placeholder="사번" enterButton onSearch={search} loading={loading} />
    </div>
  );
}
`,I=`<FormField label="거래처명" required>
  <Input placeholder="거래처명을 입력하세요" allowClear />
</FormField>`;function L(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(u,{code:I,label:`대표 예제 코드`,children:(0,g.jsx)(`div`,{style:{maxWidth:360},children:(0,g.jsx)(t,{label:`거래처명`,required:!0,children:(0,g.jsx)(n,{placeholder:`거래처명을 입력하세요`,allowClear:!0})})})}),(0,g.jsxs)(d,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(l,{label:`가져오기 코드`,code:`import { Input } from '@kbiz-ui/react';`}),(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`className`}),`과 `,(0,g.jsx)(`code`,{children:`style`}),`은 바깥 상자에, 나머지 속성과 `,(0,g.jsx)(`code`,{children:`ref`}),`는 안쪽 `,(0,g.jsx)(`code`,{children:`<input>`}),`에 들어갑니다. 라벨은`,` `,(0,g.jsx)(a,{to:`/docs/form-field`,children:`FormField`}),`로 붙입니다.`]})]}),(0,g.jsxs)(d,{id:`examples`,title:`예제`,children:[(0,g.jsxs)(f,{id:`basic`,title:`기본`,children:[(0,g.jsxs)(`p`,{children:[`라벨이 화면에 따로 없으면 `,(0,g.jsx)(`code`,{children:`aria-label`}),`로 이름을 줘야 합니다.`]}),(0,g.jsx)(u,{code:C,label:`기본 예제 코드`,children:(0,g.jsx)(S,{})})]}),(0,g.jsxs)(f,{id:`sizes`,title:`크기`,children:[(0,g.jsxs)(`p`,{children:[`기본 높이는 `,(0,g.jsx)(a,{to:`/docs/density`,children:`밀도`}),`를 따릅니다(기본 32px, 촘촘하게 28px). 같은 줄의 버튼과 높이가 맞습니다.`]}),(0,g.jsx)(u,{code:D,label:`크기 예제 코드`,children:(0,g.jsx)(E,{})})]}),(0,g.jsxs)(f,{id:`affix`,title:`앞뒤 붙임`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`prefix`}),`·`,(0,g.jsx)(`code`,{children:`suffix`}),`로 아이콘이나 단위를 붙입니다. 장식용 아이콘에는 `,(0,g.jsx)(`code`,{children:`aria-hidden`}),`을 줍니다.`]}),(0,g.jsx)(u,{code:x,label:`앞뒤 붙임 예제 코드`,children:(0,g.jsx)(b,{})})]}),(0,g.jsxs)(f,{id:`clear`,title:`지우기 버튼`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`allowClear`}),`를 주면 값이 있을 때 지우기 버튼이 나타납니다. 지우면 `,(0,g.jsx)(`code`,{children:`onChange`}),`가 빈 값으로 호출되고 포커스는 입력에 남습니다.`]}),(0,g.jsx)(u,{code:T,label:`지우기 버튼 예제 코드`,children:(0,g.jsx)(w,{})})]}),(0,g.jsxs)(f,{id:`status`,title:`상태`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`status="error"`}),`는 `,(0,g.jsx)(`code`,{children:`aria-invalid`}),`도 함께 붙입니다. 오류 메시지는 FormField의 `,(0,g.jsx)(`code`,{children:`error`}),`로 보여 주는 것을 권장합니다.`]}),(0,g.jsx)(u,{code:k,label:`상태 예제 코드`,children:(0,g.jsx)(O,{})})]}),(0,g.jsxs)(f,{id:`count`,title:`글자 수`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`showCount`}),`로 글자 수를 보여 줍니다. `,(0,g.jsx)(`code`,{children:`maxLength`}),`가 있으면 "최대 20자"를 입력의 설명으로 연결해 화면 낭독기도 알 수 있습니다.`]}),(0,g.jsx)(u,{code:j,label:`글자 수 예제 코드`,children:(0,g.jsx)(A,{})})]}),(0,g.jsxs)(f,{id:`search`,title:`검색 입력`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`SearchInput`}),`은 Enter나 돋보기 버튼으로 `,(0,g.jsx)(`code`,{children:`onSearch`}),`를 부릅니다. 한글을 조합하는 중의 Enter(글자 확정)는 검색으로 보지 않습니다. `,(0,g.jsx)(`code`,{children:`enterButton`}),`을 주면 오른쪽에 조회 버튼이 붙습니다. 조건이 여럿이면 `,(0,g.jsx)(a,{to:`/docs/search-panel`,children:`SearchPanel`}),`을 씁니다.`]}),(0,g.jsx)(u,{code:F,label:`검색 입력 예제 코드`,children:(0,g.jsx)(P,{})})]}),(0,g.jsxs)(f,{id:`password`,title:`비밀번호`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`PasswordInput`}),`의 보기 버튼은 `,(0,g.jsx)(`code`,{children:`aria-pressed`}),`로 상태를 알립니다. 자동 완성은 `,(0,g.jsx)(`code`,{children:`autoComplete`}),`로 정합니다.`]}),(0,g.jsx)(u,{code:N,label:`비밀번호 예제 코드`,children:(0,g.jsx)(M,{})})]})]}),(0,g.jsxs)(d,{id:`accessibility`,title:`접근성`,children:[(0,g.jsx)(p,{rows:[[`Tab`,`입력으로 포커스를 옮깁니다. 지우기 버튼은 Tab 순서에서 빠집니다. 검색·비밀번호 보기 버튼은 Tab으로 갑니다.`],[`Enter`,`SearchInput에서 검색합니다(한글 조합 중에는 글자만 확정).`],[`Esc`,`브라우저 기본 동작을 따릅니다.`]]}),(0,g.jsxs)(`ul`,{children:[(0,g.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,g.jsx)(`li`,{children:`지우기 버튼은 마우스 사용자를 위한 보조 수단이라 Tab으로 가지 않고, 이름은 "입력 지우기"입니다. 키보드 사용자는 글자를 지워 같은 결과를 얻습니다.`}),(0,g.jsx)(`li`,{children:`포커스 표시는 테두리와 그림자를 합친 2px입니다.`})]})]}),(0,g.jsxs)(d,{id:`api`,title:`API`,children:[(0,g.jsx)(f,{id:`api-input`,title:`Input`,children:(0,g.jsx)(m,{component:n,element:`input`})}),(0,g.jsx)(f,{id:`api-search-input`,title:`SearchInput`,children:(0,g.jsx)(m,{component:c,element:`input`})}),(0,g.jsx)(f,{id:`api-password-input`,title:`PasswordInput`,children:(0,g.jsx)(m,{component:v,element:`input`})})]})]})}export{L as default};