import{t as e}from"./FormField-zgnHroyO.js";import{t}from"./Input-ByI95W8R.js";import{D as n,E as r,T as i,i as a,j as o,k as s,o as c}from"./index-DChcOoXH.js";import{t as l}from"./Input.module-DPlisk24.js";import{t as u}from"./CodeBlock-DNCSLVge.js";import{n as d,t as f}from"./PropsTable-COqxijTu.js";import{n as p,r as m,t as h}from"./DocPage-CoV-JQXw.js";var g=o(s(),1),_=r();function v({spinning:e=!1}){return e?(0,_.jsxs)(`svg`,{className:l.spin,width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,_.jsx)(`circle`,{cx:`8`,cy:`8`,r:`6.5`,stroke:`currentColor`,strokeOpacity:`0.3`,strokeWidth:`2`}),(0,_.jsx)(`path`,{d:`M14.5 8A6.5 6.5 0 0 0 8 1.5`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`})]}):(0,_.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,_.jsx)(`circle`,{cx:`7`,cy:`7`,r:`4.75`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,_.jsx)(`path`,{d:`m10.5 10.5 3.5 3.5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]})}var y=(0,g.forwardRef)(function({onSearch:e,loading:r=!1,enterButton:a=!1,searchLabel:o=`검색`,onKeyDown:s,suffix:c,className:u,style:d,disabled:f,size:p,...m},h){let y=(0,g.useRef)(null);(0,g.useImperativeHandle)(h,()=>y.current);let b=t=>{r||f||e?.(y.current?.value??``,t)},x=e=>{s?.(e),e.defaultPrevented||e.key!==`Enter`||e.nativeEvent.isComposing||e.keyCode===229||(e.preventDefault(),b(e))};if(a!==!1&&a!=null){let e=a===!0?`조회`:a;return(0,_.jsxs)(`span`,{className:n(l.group,u),style:d,children:[(0,_.jsx)(t,{...m,ref:y,type:`search`,size:p,disabled:f,suffix:c,onKeyDown:x}),(0,_.jsx)(i,{type:`primary`,size:p,className:l.groupButton,disabled:f,loading:r,"aria-label":typeof e==`string`?void 0:o,onClick:e=>b(e),children:e})]})}return(0,_.jsx)(t,{...m,ref:y,type:`search`,size:p,className:u,style:d,disabled:f,onKeyDown:x,suffix:(0,_.jsxs)(_.Fragment,{children:[c,(0,_.jsx)(`button`,{type:`button`,className:l.innerButton,"aria-label":o,"aria-busy":r||void 0,disabled:f,onMouseDown:e=>e.preventDefault(),onClick:e=>b(e),children:(0,_.jsx)(v,{spinning:r})})]})})});try{y.displayName=`SearchInput`,y.__docgenInfo={description:`검색 입력. Enter나 검색 버튼으로 \`onSearch\`를 부른다.

목록 위 빠른 검색, 코드·이름 찾기처럼 조회조건이 하나뿐인 곳에 쓴다. 조건이 여럿이면 SearchPanel을 쓴다.`,displayName:`SearchInput`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Input/SearchInput.tsx`,methods:[],props:{onSearch:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`}],description:`검색할 때(Enter 또는 검색 버튼). 한글을 조합하는 중의 Enter는 무시한다.
두 번째 인자로 이벤트를 받는다.`,name:`onSearch`,parent:{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`},required:!1,tags:{},type:{name:`((value: string, event?: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLElement, MouseEvent>) => void)`}},loading:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`}],description:`검색 중 표시. 버튼에 처리 중 표시가 나오고 다시 누를 수 없다.`,name:`loading`,parent:{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`},required:!1,tags:{},type:{name:`boolean`}},enterButton:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`}],description:"입력 오른쪽에 붙는 검색 버튼. `true`면 `조회` 글자의 기본 버튼, 글자나 요소를 주면 그 내용으로 만든다.\n없으면 입력 안에 작은 돋보기 버튼을 둔다.",name:`enterButton`,parent:{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`},required:!1,tags:{default:`false`},type:{name:`ReactNode`}},searchLabel:{defaultValue:{value:`검색`},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`}],description:`검색 버튼의 접근성 이름.`,name:`searchLabel`,parent:{fileName:`kbiz-ui/packages/react/src/Input/SearchInput.tsx`,name:`SearchInputProps`},required:!1,tags:{default:`'검색'`},type:{name:`string`}},allowClear:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"값이 있을 때 지우기 버튼을 보여 준다. 지우면 `onChange`가 빈 값으로 호출된다.",name:`allowClear`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:{value:`'middle'`},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"크기. 기본 크기는 화면 밀도(`data-density`)를 따른다.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`InputSize`,value:[{value:`"small"`},{value:`"middle"`},{value:`"large"`}]}},prefix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 앞에 붙는 내용(아이콘·단위 등). 장식이면 `aria-hidden`을 준다.",name:`prefix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`enum`,raw:`InputStatus`,value:[{value:`"error"`},{value:`"warning"`}]}},suffix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 뒤에 붙는 내용(단위 등). 예: `원`, `%`",name:`suffix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},showCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"글자 수 표시. `maxLength`가 있으면 `12 / 50` 형식이고, 최대 글자 수를 화면 낭독기에도 알려 준다.",name:`showCount`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{}}}catch{}function b({off:e}){return(0,_.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,_.jsx)(`path`,{d:`M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`}),(0,_.jsx)(`circle`,{cx:`8`,cy:`8`,r:`2`,stroke:`currentColor`,strokeWidth:`1.4`}),e&&(0,_.jsx)(`path`,{d:`m2.5 2.5 11 11`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`})]})}var x=(0,g.forwardRef)(function({visibilityToggle:e=!0,visible:n,onVisibleChange:r,suffix:i,disabled:a,...o},s){let[c,u]=(0,g.useState)(!1),d=n??c,f=()=>{u(!d),r?.(!d)};return(0,_.jsx)(t,{...o,ref:s,type:d?`text`:`password`,disabled:a,suffix:e?(0,_.jsxs)(_.Fragment,{children:[i,(0,_.jsx)(`button`,{type:`button`,className:l.innerButton,"aria-label":`비밀번호 보기`,"aria-pressed":d,disabled:a,onMouseDown:e=>e.preventDefault(),onClick:f,children:(0,_.jsx)(b,{off:d})})]}):i})});try{x.displayName=`PasswordInput`,x.__docgenInfo={description:"비밀번호 입력. 보기 버튼으로 입력한 글자를 확인할 수 있다.\n\n보기 버튼은 `aria-pressed`로 상태를 알린다. 자동 완성 값은 `autoComplete`(`current-password`·`new-password`)로 정한다.",displayName:`PasswordInput`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,methods:[],props:{visibilityToggle:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`보기/숨기기 버튼을 보여 준다.`,name:`visibilityToggle`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},visible:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`글자 보임 여부(제어)`,name:`visible`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{},type:{name:`boolean`}},onVisibleChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`}],description:`보임 여부가 바뀔 때`,name:`onVisibleChange`,parent:{fileName:`kbiz-ui/packages/react/src/Input/PasswordInput.tsx`,name:`PasswordInputProps`},required:!1,tags:{},type:{name:`((visible: boolean) => void)`}},allowClear:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"값이 있을 때 지우기 버튼을 보여 준다. 지우면 `onChange`가 빈 값으로 호출된다.",name:`allowClear`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:{value:`'middle'`},declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"크기. 기본 크기는 화면 밀도(`data-density`)를 따른다.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`InputSize`,value:[{value:`"small"`},{value:`"middle"`},{value:`"large"`}]}},prefix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 앞에 붙는 내용(아이콘·단위 등). 장식이면 `aria-hidden`을 준다.",name:`prefix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`enum`,raw:`InputStatus`,value:[{value:`"error"`},{value:`"warning"`}]}},suffix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"입력 뒤에 붙는 내용(단위 등). 예: `원`, `%`",name:`suffix`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`ReactNode`}},showCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`}],description:"글자 수 표시. `maxLength`가 있으면 `12 / 50` 형식이고, 최대 글자 수를 화면 낭독기에도 알려 준다.",name:`showCount`,parent:{fileName:`kbiz-ui/packages/react/src/Input/Input.tsx`,name:`InputProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{}}}catch{}var S=(0,_.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,_.jsx)(`circle`,{cx:`7`,cy:`7`,r:`5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`}),(0,_.jsx)(`path`,{d:`m11 11 3.5 3.5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]});function C(){return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,_.jsx)(t,{"aria-label":`검색어`,prefix:S,placeholder:`검색어`}),(0,_.jsx)(t,{"aria-label":`담당자 이메일`,suffix:`@company.co.kr`}),(0,_.jsx)(t,{"aria-label":`홈페이지`,prefix:`https://`})]})}var w=`import { Input } from '@kbiz-ui/react';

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
`;function T(){return(0,_.jsx)(t,{"aria-label":`거래처명`,placeholder:`거래처명을 입력하세요`,style:{maxWidth:320}})}var E=`import { Input } from '@kbiz-ui/react';

export default function Basic() {
  return <Input aria-label="거래처명" placeholder="거래처명을 입력하세요" style={{ maxWidth: 320 }} />;
}
`;function D(){let[e,n]=(0,g.useState)(`삼성전자`);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,_.jsx)(t,{"aria-label":`검색어`,allowClear:!0,value:e,onChange:e=>n(e.target.value)}),(0,_.jsxs)(`p`,{style:{margin:0},children:[`입력값: `,(0,_.jsx)(`strong`,{children:e||`(비어 있음)`})]})]})}var O=`import { Input } from '@kbiz-ui/react';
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
`;function k(){return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,_.jsx)(t,{size:`small`,"aria-label":`작게`,placeholder:`small`}),(0,_.jsx)(t,{"aria-label":`기본`,placeholder:`middle (기본)`}),(0,_.jsx)(t,{size:`large`,"aria-label":`크게`,placeholder:`large`})]})}var A=`import { Input } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Input size="small" aria-label="작게" placeholder="small" />
      <Input aria-label="기본" placeholder="middle (기본)" />
      <Input size="large" aria-label="크게" placeholder="large" />
    </div>
  );
}
`;function j(){return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:320},children:[(0,_.jsx)(t,{"aria-label":`오류 상태`,status:`error`,defaultValue:`오류`}),(0,_.jsx)(t,{"aria-label":`경고 상태`,status:`warning`,defaultValue:`경고`}),(0,_.jsx)(t,{"aria-label":`읽기 전용`,readOnly:!0,defaultValue:`읽기 전용`}),(0,_.jsx)(t,{"aria-label":`비활성`,disabled:!0,defaultValue:`비활성`})]})}var M=`import { Input } from '@kbiz-ui/react';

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
`;function N(){return(0,_.jsx)(`div`,{style:{maxWidth:360},children:(0,_.jsx)(e,{label:`거래처 약칭`,children:(0,_.jsx)(t,{showCount:!0,maxLength:20,defaultValue:`한빛상사`})})})}var P=`import { FormField, Input } from '@kbiz-ui/react';

export default function Count() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="거래처 약칭">
        <Input showCount maxLength={20} defaultValue="한빛상사" />
      </FormField>
    </div>
  );
}
`;function F(){return(0,_.jsx)(`div`,{style:{maxWidth:360},children:(0,_.jsx)(e,{label:`비밀번호`,required:!0,help:`영문·숫자·특수문자를 섞어 8자 이상`,children:(0,_.jsx)(x,{autoComplete:`new-password`})})})}var I=`import { FormField, PasswordInput } from '@kbiz-ui/react';

export default function Password() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="비밀번호" required help="영문·숫자·특수문자를 섞어 8자 이상">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
  );
}
`;function L(){let e=c(),[t,n]=(0,g.useState)(!1),r=t=>{n(!0),setTimeout(()=>{n(!1),e.info(`"${t}" 검색 결과 12건`)},600)};return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:360},children:[(0,_.jsx)(y,{"aria-label":`거래처 빠른 검색`,placeholder:`거래처명·코드`,allowClear:!0,onSearch:r,loading:t}),(0,_.jsx)(y,{"aria-label":`사번 검색`,placeholder:`사번`,enterButton:!0,onSearch:r,loading:t})]})}var R=`import { SearchInput, useToast } from '@kbiz-ui/react';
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
`,z=`<FormField label="거래처명" required>
  <Input placeholder="거래처명을 입력하세요" allowClear />
</FormField>`;function B(){return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(d,{code:z,label:`대표 예제 코드`,children:(0,_.jsx)(`div`,{style:{maxWidth:360},children:(0,_.jsx)(e,{label:`거래처명`,required:!0,children:(0,_.jsx)(t,{placeholder:`거래처명을 입력하세요`,allowClear:!0})})})}),(0,_.jsxs)(p,{id:`usage`,title:`사용법`,children:[(0,_.jsx)(u,{label:`가져오기 코드`,code:`import { Input } from '@kbiz-ui/react';`}),(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`className`}),`과 `,(0,_.jsx)(`code`,{children:`style`}),`은 바깥 상자에, 나머지 속성과 `,(0,_.jsx)(`code`,{children:`ref`}),`는 안쪽 `,(0,_.jsx)(`code`,{children:`<input>`}),`에 들어갑니다. 라벨은`,` `,(0,_.jsx)(a,{to:`/docs/form-field`,children:`FormField`}),`로 붙입니다.`]})]}),(0,_.jsxs)(p,{id:`examples`,title:`예제`,children:[(0,_.jsxs)(m,{id:`basic`,title:`기본`,children:[(0,_.jsxs)(`p`,{children:[`라벨이 화면에 따로 없으면 `,(0,_.jsx)(`code`,{children:`aria-label`}),`로 이름을 줘야 합니다.`]}),(0,_.jsx)(d,{code:E,label:`기본 예제 코드`,children:(0,_.jsx)(T,{})})]}),(0,_.jsxs)(m,{id:`sizes`,title:`크기`,children:[(0,_.jsxs)(`p`,{children:[`기본 높이는 `,(0,_.jsx)(a,{to:`/docs/density`,children:`밀도`}),`를 따릅니다(기본 32px, 촘촘하게 28px). 같은 줄의 버튼과 높이가 맞습니다.`]}),(0,_.jsx)(d,{code:A,label:`크기 예제 코드`,children:(0,_.jsx)(k,{})})]}),(0,_.jsxs)(m,{id:`affix`,title:`앞뒤 붙임`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`prefix`}),`·`,(0,_.jsx)(`code`,{children:`suffix`}),`로 아이콘이나 단위를 붙입니다. 장식용 아이콘에는 `,(0,_.jsx)(`code`,{children:`aria-hidden`}),`을 줍니다.`]}),(0,_.jsx)(d,{code:w,label:`앞뒤 붙임 예제 코드`,children:(0,_.jsx)(C,{})})]}),(0,_.jsxs)(m,{id:`clear`,title:`지우기 버튼`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`allowClear`}),`를 주면 값이 있을 때 지우기 버튼이 나타납니다. 지우면 `,(0,_.jsx)(`code`,{children:`onChange`}),`가 빈 값으로 호출되고 포커스는 입력에 남습니다.`]}),(0,_.jsx)(d,{code:O,label:`지우기 버튼 예제 코드`,children:(0,_.jsx)(D,{})})]}),(0,_.jsxs)(m,{id:`status`,title:`상태`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`status="error"`}),`는 `,(0,_.jsx)(`code`,{children:`aria-invalid`}),`도 함께 붙입니다. 오류 메시지는 FormField의 `,(0,_.jsx)(`code`,{children:`error`}),`로 보여 주는 것을 권장합니다.`]}),(0,_.jsx)(d,{code:M,label:`상태 예제 코드`,children:(0,_.jsx)(j,{})})]}),(0,_.jsxs)(m,{id:`count`,title:`글자 수`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`showCount`}),`로 글자 수를 보여 줍니다. `,(0,_.jsx)(`code`,{children:`maxLength`}),`가 있으면 "최대 20자"를 입력의 설명으로 연결해 화면 낭독기도 알 수 있습니다.`]}),(0,_.jsx)(d,{code:P,label:`글자 수 예제 코드`,children:(0,_.jsx)(N,{})})]}),(0,_.jsxs)(m,{id:`search`,title:`검색 입력`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`SearchInput`}),`은 Enter나 돋보기 버튼으로 `,(0,_.jsx)(`code`,{children:`onSearch`}),`를 부릅니다. 한글을 조합하는 중의 Enter(글자 확정)는 검색으로 보지 않습니다. `,(0,_.jsx)(`code`,{children:`enterButton`}),`을 주면 오른쪽에 조회 버튼이 붙습니다. 조건이 여럿이면 `,(0,_.jsx)(a,{to:`/docs/search-panel`,children:`SearchPanel`}),`을 씁니다.`]}),(0,_.jsx)(d,{code:R,label:`검색 입력 예제 코드`,children:(0,_.jsx)(L,{})})]}),(0,_.jsxs)(m,{id:`password`,title:`비밀번호`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`PasswordInput`}),`의 보기 버튼은 `,(0,_.jsx)(`code`,{children:`aria-pressed`}),`로 상태를 알립니다. 자동 완성은 `,(0,_.jsx)(`code`,{children:`autoComplete`}),`로 정합니다.`]}),(0,_.jsx)(d,{code:I,label:`비밀번호 예제 코드`,children:(0,_.jsx)(F,{})})]})]}),(0,_.jsxs)(p,{id:`accessibility`,title:`접근성`,children:[(0,_.jsx)(h,{rows:[[`Tab`,`입력으로 포커스를 옮깁니다. 지우기 버튼은 Tab 순서에서 빠집니다. 검색·비밀번호 보기 버튼은 Tab으로 갑니다.`],[`Enter`,`SearchInput에서 검색합니다(한글 조합 중에는 글자만 확정).`],[`Esc`,`브라우저 기본 동작을 따릅니다.`]]}),(0,_.jsxs)(`ul`,{children:[(0,_.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,_.jsx)(`li`,{children:`지우기 버튼은 마우스 사용자를 위한 보조 수단이라 Tab으로 가지 않고, 이름은 "입력 지우기"입니다. 키보드 사용자는 글자를 지워 같은 결과를 얻습니다.`}),(0,_.jsx)(`li`,{children:`포커스 표시는 테두리와 그림자를 합친 2px입니다.`})]})]}),(0,_.jsxs)(p,{id:`api`,title:`API`,children:[(0,_.jsx)(m,{id:`api-input`,title:`Input`,children:(0,_.jsx)(f,{component:t,element:`input`})}),(0,_.jsx)(m,{id:`api-search-input`,title:`SearchInput`,children:(0,_.jsx)(f,{component:y,element:`input`})}),(0,_.jsx)(m,{id:`api-password-input`,title:`PasswordInput`,children:(0,_.jsx)(f,{component:x,element:`input`})})]})]})}export{B as default};