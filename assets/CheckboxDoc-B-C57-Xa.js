import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{n as t,t as n}from"./Checkbox-DW5Jp64G.js";import{Ivn as r,Nvn as i,Pvn as a}from"./index-BxVuiEI_.js";import{n as o,t as s}from"./context-DQybp9iM.js";import{t as c}from"./useGroupLabel-cRLbb21G.js";import{t as l}from"./CodeBlock-DwlOXqPB.js";import{t as u}from"./Demo-Cm1eP0ie.js";import{n as d,r as f,t as p}from"./DocPage-CAHIGnGl.js";import{t as m}from"./PropsTable-B0MEPH69.js";import{t as h}from"./FormField-BWWF_SX6.js";var g=e(r(),1),_=i();function v(e){return typeof e==`string`?{label:e,value:e}:e}function y({options:e,value:r,defaultValue:i,onChange:l,name:u,disabled:d,direction:f=`horizontal`,checkAll:p,className:m,style:h,...y}){let b=o({...y,disabled:d}),x=(0,g.useId)(),S=b.id??`kb-checkbox-group-${x}`,C=c(y[`aria-label`]?void 0:b.id,y[`aria-labelledby`]),[w,T]=(0,g.useState)(i??[]),E=r??w,D=e.map(v),O=b.disabled??!1,k=e=>{let t=D.map(e=>e.value).filter(t=>e.has(t));r===void 0&&T(t),l?.(t)},A=(e,t)=>{let n=new Set(E);t?n.add(e):n.delete(e),k(n)},j=D.filter(e=>!e.disabled).map(e=>e.value),M=D.filter(e=>E.includes(e.value)).length,N=j.length>0&&j.every(e=>E.includes(e)),P=D.length>0&&M===D.length;return(0,_.jsx)(`div`,{role:`group`,id:S,className:a(t.group,f===`vertical`&&t.vertical,m),style:h,"aria-label":y[`aria-label`],"aria-labelledby":C,"aria-describedby":b[`aria-describedby`],children:(0,_.jsxs)(s.Provider,{value:null,children:[p!=null&&p!==!1&&(0,_.jsx)(n,{id:`${S}-all`,className:t.checkAll,checked:P,indeterminate:M>0&&!P,onChange:()=>{let e=new Set(E);N?j.forEach(t=>e.delete(t)):j.forEach(t=>e.add(t)),k(e)},disabled:O||j.length===0,children:p===!0?`전체`:p}),D.map(e=>(0,_.jsx)(n,{id:`${S}-${e.value}`,name:u,value:e.value,checked:E.includes(e.value),onChange:t=>A(e.value,t),disabled:O||e.disabled,children:e.label},e.value))]})})}try{y.displayName=`CheckboxGroup`,y.__docgenInfo={description:`체크박스 묶음. 선택지 목록에서 여러 개를 고른다.

\`role="group"\`으로 묶이며 FormField 라벨이 그룹 이름이 된다.`,displayName:`CheckboxGroup`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,methods:[],props:{options:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`선택지. 문자열 배열이면 라벨과 값이 같다.`,name:`options`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!0,tags:{},type:{name:`(string | CheckboxOption)[]`}},value:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`선택된 값들(제어).`,name:`value`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string[]`}},defaultValue:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`처음 선택된 값들(비제어).`,name:`defaultValue`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string[]`}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`선택이 바뀔 때. 선택지 순서대로 정렬된 값 배열을 받는다.`,name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`((value: string[]) => void)`}},name:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`폼 제출 시 이름. 선택한 값마다 같은 이름으로 전송된다.`,name:`name`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},disabled:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`모두 비활성`,name:`disabled`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`boolean`}},direction:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`배치.`,name:`direction`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},checkAll:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`맨 앞에 "전체" 체크박스를 둔다. 문자열을 주면 그 글자가 라벨이 된다.
일부만 고르면 일부 선택(–) 상태가 되고, 누르면 비활성이 아닌 선택지를 모두 고르거나 모두 푼다.`,name:`checkAll`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`CSSProperties`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`그룹 이름. FormField 안에서는 라벨이 자동으로 이름이 된다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},"aria-describedby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:``,name:`aria-describedby`,parent:{fileName:`kbiz-ui/packages/react/src/Checkbox/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}function b(){let[e,t]=(0,g.useState)(!0);return(0,_.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,_.jsx)(n,{checked:e,onChange:t,children:`사용`}),(0,_.jsxs)(`span`,{children:[`값: `,String(e)]})]})}var x=`import { Checkbox } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [checked, setChecked] = useState(true);
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Checkbox checked={checked} onChange={setChecked}>
        사용
      </Checkbox>
      <span>값: {String(checked)}</span>
    </div>
  );
}
`,S=[`서울`,`경기`,`부산`,`대구`,{label:`광주(마감)`,value:`광주`,disabled:!0}];function C(){let[e,t]=(0,g.useState)([`서울`]);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,_.jsx)(h,{label:`배송 지역`,children:(0,_.jsx)(y,{checkAll:!0,options:S,value:e,onChange:t})}),(0,_.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,_.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var w=`import { CheckboxGroup, FormField } from '@kbiz-ui/react';
import { useState } from 'react';

const regions = ['서울', '경기', '부산', '대구', { label: '광주(마감)', value: '광주', disabled: true }];

export default function CheckAll() {
  const [selected, setSelected] = useState<string[]>(['서울']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <FormField label="배송 지역">
        <CheckboxGroup checkAll options={regions} value={selected} onChange={setSelected} />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(selected)}</code>
      </p>
    </div>
  );
}
`;function T(){let[e,t]=(0,g.useState)([`sales`]);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,_.jsx)(h,{label:`거래 구분`,children:(0,_.jsx)(y,{options:[{label:`매출처`,value:`sales`},{label:`매입처`,value:`purchase`},{label:`외주처`,value:`outsource`},{label:`폐업`,value:`closed`,disabled:!0}],value:e,onChange:t})}),(0,_.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,_.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var E=`import { CheckboxGroup, FormField } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Group() {
  const [types, setTypes] = useState<string[]>(['sales']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <FormField label="거래 구분">
        <CheckboxGroup
          options={[
            { label: '매출처', value: 'sales' },
            { label: '매입처', value: 'purchase' },
            { label: '외주처', value: 'outsource' },
            { label: '폐업', value: 'closed', disabled: true },
          ]}
          value={types}
          onChange={setTypes}
        />
      </FormField>
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(types)}</code>
      </p>
    </div>
  );
}
`,D=[`서울`,`경기`,`부산`,`대구`,`광주`];function O(){let[e,t]=(0,g.useState)([`서울`,`경기`]),r=e.length===D.length;return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,_.jsx)(n,{checked:r,indeterminate:e.length>0&&!r,onChange:e=>t(e?D:[]),children:`전체 지역`}),(0,_.jsx)(y,{"aria-label":`지역`,options:D,value:e,onChange:t})]})}var k=`import { Checkbox, CheckboxGroup } from '@kbiz-ui/react';
import { useState } from 'react';

const regions = ['서울', '경기', '부산', '대구', '광주'];

export default function SelectAll() {
  const [selected, setSelected] = useState<string[]>(['서울', '경기']);
  const all = selected.length === regions.length;
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onChange={(on) => setSelected(on ? regions : [])}
      >
        전체 지역
      </Checkbox>
      <CheckboxGroup aria-label="지역" options={regions} value={selected} onChange={setSelected} />
    </div>
  );
}
`;function A(){return(0,_.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,_.jsx)(n,{children:`선택 안 함`}),(0,_.jsx)(n,{defaultChecked:!0,children:`선택`}),(0,_.jsx)(n,{indeterminate:!0,children:`일부 선택`}),(0,_.jsx)(n,{disabled:!0,children:`비활성`}),(0,_.jsx)(n,{disabled:!0,defaultChecked:!0,children:`선택 비활성`})]})}var j=`import { Checkbox } from '@kbiz-ui/react';

export default function States() {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Checkbox>선택 안 함</Checkbox>
      <Checkbox defaultChecked>선택</Checkbox>
      <Checkbox indeterminate>일부 선택</Checkbox>
      <Checkbox disabled>비활성</Checkbox>
      <Checkbox disabled defaultChecked>
        선택 비활성
      </Checkbox>
    </div>
  );
}
`;function M(){return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(u,{code:E,label:`체크박스 묶음 예제 코드`,children:(0,_.jsx)(T,{})}),(0,_.jsxs)(d,{id:`usage`,title:`사용법`,children:[(0,_.jsx)(l,{label:`가져오기 코드`,code:`import { Checkbox, CheckboxGroup } from '@kbiz-ui/react';`}),(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`onChange`}),`는 이벤트가 아니라 선택 여부(`,(0,_.jsx)(`code`,{children:`boolean`}),`)를 받습니다. 묶음은 `,(0,_.jsx)(`code`,{children:`CheckboxGroup`}),`에 `,(0,_.jsx)(`code`,{children:`options`}),`를 주고 값 배열(`,(0,_.jsx)(`code`,{children:`string[]`}),`)로 다룹니다.`]})]}),(0,_.jsxs)(d,{id:`examples`,title:`예제`,children:[(0,_.jsxs)(f,{id:`basic`,title:`기본`,children:[(0,_.jsx)(`p`,{children:`라벨 글자를 눌러도 선택됩니다.`}),(0,_.jsx)(u,{code:x,label:`기본 예제 코드`,children:(0,_.jsx)(b,{})})]}),(0,_.jsxs)(f,{id:`group`,title:`묶음`,children:[(0,_.jsx)(`p`,{children:`FormField 안에 두면 라벨이 묶음 이름이 됩니다. 값은 선택지 순서대로 정렬됩니다. 문자열 배열을 주면 라벨과 값이 같습니다.`}),(0,_.jsx)(u,{code:E,label:`묶음 예제 코드`,children:(0,_.jsx)(T,{})})]}),(0,_.jsxs)(f,{id:`select-all`,title:`전체 선택`,children:[(0,_.jsxs)(`p`,{children:[`CheckboxGroup에 `,(0,_.jsx)(`code`,{children:`checkAll`}),`을 주면 맨 앞에 "전체" 체크박스가 붙습니다(문자열을 주면 그 글자가 라벨). 일부만 고르면 "일부 선택"(–)으로 보이고, 누르면 비활성이 아닌 선택지를 모두 고르거나 모두 풉니다.`]}),(0,_.jsx)(u,{code:w,label:`checkAll 예제 코드`,children:(0,_.jsx)(C,{})}),(0,_.jsxs)(`p`,{children:[`전체 선택을 묶음과 떨어진 곳에 두려면 Checkbox의 `,(0,_.jsx)(`code`,{children:`indeterminate`}),`로 직접 만듭니다.`]}),(0,_.jsx)(u,{code:k,label:`전체 선택 예제 코드`,children:(0,_.jsx)(O,{})})]}),(0,_.jsx)(f,{id:`states`,title:`상태`,children:(0,_.jsx)(u,{code:j,label:`상태 예제 코드`,children:(0,_.jsx)(A,{})})})]}),(0,_.jsxs)(d,{id:`accessibility`,title:`접근성`,children:[(0,_.jsx)(p,{rows:[[`Tab`,`다음 체크박스로 이동합니다.`],[`Space`,`선택을 바꿉니다.`]]}),(0,_.jsxs)(`ul`,{children:[(0,_.jsxs)(`li`,{children:[`역할은 `,(0,_.jsx)(`code`,{children:`checkbox`}),`이고 일부 선택은 `,(0,_.jsx)(`code`,{children:`aria-checked="mixed"`}),`로 알립니다.`]}),(0,_.jsxs)(`li`,{children:[`묶음은 `,(0,_.jsx)(`code`,{children:`role="group"`}),`이며 FormField 라벨이나 `,(0,_.jsx)(`code`,{children:`aria-label`}),`이 묶음 이름이 됩니다.`]}),(0,_.jsx)(`li`,{children:`체크 상자 테두리는 배경과 3:1 이상 대비가 나도록 진한 회색을 씁니다.`})]})]}),(0,_.jsxs)(d,{id:`api`,title:`API`,children:[(0,_.jsx)(f,{id:`api-checkbox`,title:`Checkbox`,children:(0,_.jsx)(m,{component:n,element:null})}),(0,_.jsx)(f,{id:`api-checkbox-group`,title:`CheckboxGroup`,children:(0,_.jsx)(m,{component:y,element:null})})]})]})}export{M as default};