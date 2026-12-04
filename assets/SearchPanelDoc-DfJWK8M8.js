import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r}from"./index-BxVuiEI_.js";import{t as i}from"./CodeBlock-DwlOXqPB.js";import{t as a}from"./Demo-Cm1eP0ie.js";import{n as o,r as s,t as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";import{t as u}from"./DateRangePicker-m3osjPkl.js";import{t as d}from"./FormField-BWWF_SX6.js";import{t as f}from"./Input-BSSgULh0.js";import{t as p}from"./Select-e8mAPbHN.js";var m={root:`kb-SearchPanel-root`,fields:`kb-SearchPanel-fields`,item:`kb-SearchPanel-item`,actions:`kb-SearchPanel-actions`},h=e(t(),1),g=r();function _({children:e}){return(0,g.jsx)(g.Fragment,{children:e})}var v=({up:e})=>(0,g.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,g.jsx)(`path`,{d:e?`m3 7.5 3-3 3 3`:`m3 4.5 3 3 3-3`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})});function y({"aria-label":e=`조회조건`,columns:t=3,onSearch:r,onReset:i,loading:a=!1,collapsible:o=!1,collapsed:s,defaultCollapsed:c=!0,onCollapsedChange:l,searchText:u=`조회`,resetText:d=`초기화`,extra:f,className:p,style:y,children:b}){let x=(0,h.useId)(),[S,C]=(0,h.useState)(c),w=(0,h.useRef)(null),[T,E]=(0,h.useState)(t),[D,O]=(0,h.useState)(!1);(0,h.useEffect)(()=>{let e=w.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>{let t=e.clientWidth;O(t<690),E(Math.max(1,Math.floor((t-250)/360)))});return t.observe(e),()=>t.disconnect()},[]);let k=D?1:Math.min(t,T),A=o&&(s??S),j=()=>{let e=!A;s===void 0&&C(e),l?.(e)},M=e=>{e.preventDefault(),a||r()},N=0,P=!1,F=h.Children.toArray(b).map((e,t)=>{let n=(0,h.isValidElement)(e)&&e.type===_,r=Math.max(1,Math.min(k,n?e.props.span??1:1)),i=N+r<=k;return N+=r,i||(P=!0),(0,g.jsx)(`div`,{className:m.item,style:r>1?{gridColumn:`span ${r}`}:void 0,hidden:A&&!i,children:e},(0,h.isValidElement)(e)&&e.key!=null?e.key:t)});return(0,g.jsxs)(`form`,{ref:w,"data-stacked":D||void 0,role:`search`,"aria-label":e,className:[m.root,p].filter(Boolean).join(` `),style:{...y,"--kb-search-columns":k},onSubmit:M,noValidate:!0,children:[(0,g.jsx)(`div`,{id:x,className:m.fields,children:F}),(0,g.jsxs)(`div`,{className:m.actions,children:[f,o&&P&&(0,g.jsx)(n,{type:`text`,"aria-expanded":!A,"aria-controls":x,onClick:j,icon:(0,g.jsx)(v,{up:!A}),children:A?`상세 조건 펼치기`:`상세 조건 접기`}),i&&(0,g.jsx)(n,{onClick:i,children:d}),(0,g.jsx)(n,{type:`primary`,htmlType:`submit`,loading:a,children:u})]})]})}var b=y;b.Item=_;try{b.displayName=`SearchPanel`,b.__docgenInfo={description:``,displayName:`SearchPanel`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,methods:[],props:{"aria-label":{defaultValue:{value:`'조회조건'`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`조회조건 영역 이름(화면 읽기 프로그램용).`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{default:`'조회조건'`},type:{name:`string`}},columns:{defaultValue:{value:`3`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`한 줄에 놓을 칸 수`,name:`columns`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{default:`3`},type:{name:`number`}},onSearch:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`조회. Enter를 누르거나 조회 버튼을 누르면 호출된다.`,name:`onSearch`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!0,tags:{},type:{name:`() => void`}},onReset:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`초기화. 조회조건 값은 쓰는 쪽이 갖고 있으므로 여기서 처음 값으로 되돌린다. 없으면 초기화 버튼을 숨긴다.`,name:`onReset`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`(() => void)`}},loading:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`조회 중. 조회 버튼이 처리 중 상태가 된다.`,name:`loading`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`boolean`}},collapsible:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`접기·펼치기. 접으면 첫 줄만 보인다.`,name:`collapsible`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`boolean`}},collapsed:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`접힘(제어)`,name:`collapsed`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`boolean`}},defaultCollapsed:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`처음 접힘(비제어)`,name:`defaultCollapsed`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},onCollapsedChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`접힘이 바뀔 때`,name:`onCollapsedChange`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`((collapsed: boolean) => void)`}},searchText:{defaultValue:{value:`'조회'`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`조회 버튼 글자`,name:`searchText`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{default:`'조회'`},type:{name:`string`}},resetText:{defaultValue:{value:`'초기화'`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`초기화 버튼 글자`,name:`resetText`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{default:`'초기화'`},type:{name:`string`}},extra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:`버튼 영역에 더할 내용`,name:`extra`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!1,tags:{},type:{name:`CSSProperties`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`}],description:'조회조건. 보통 `FormField layout="horizontal"`을 넣는다. 넓은 칸은 `SearchPanel.Item span={2}`로 감싼다.',name:`children`,parent:{fileName:`kbiz-ui/packages/patterns/src/SearchPanel/SearchPanel.tsx`,name:`SearchPanelProps`},required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}var x={name:``,kind:null,period:[null,null]};function S(){let[e,t]=(0,h.useState)(x),[n,r]=(0,h.useState)(``);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,g.jsxs)(b,{"aria-label":`거래처 조회조건`,onSearch:()=>r(JSON.stringify(e)),onReset:()=>t(x),children:[(0,g.jsx)(d,{label:`거래처명`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(f,{value:e.name,onChange:n=>t({...e,name:n.target.value})})}),(0,g.jsx)(d,{label:`구분`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(p,{value:e.kind,onChange:n=>t({...e,kind:n}),placeholder:`전체`,options:[{value:`B`,label:`매입처`},{value:`S`,label:`매출처`}]})}),(0,g.jsx)(d,{label:`등록일`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(u,{value:e.period,onChange:n=>t({...e,period:n}),presets:!1})})]}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`조회 값: `,(0,g.jsx)(`code`,{children:n||`(조회 전)`})]})]})}var C=`import { DateRangePicker, FormField, Input, Select, type DateRange } from '@kbiz-ui/react';
import { SearchPanel } from '@kbiz-ui/patterns';
import { useState } from 'react';

const initial = { name: '', kind: null as string | null, period: [null, null] as DateRange };

export default function Basic() {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <SearchPanel
        aria-label="거래처 조회조건"
        onSearch={() => setResult(JSON.stringify(form))}
        onReset={() => setForm(initial)}
      >
        <FormField label="거래처명" layout="horizontal" labelWidth={72}>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormField>
        <FormField label="구분" layout="horizontal" labelWidth={72}>
          <Select
            value={form.kind}
            onChange={(kind) => setForm({ ...form, kind })}
            placeholder="전체"
            options={[
              { value: 'B', label: '매입처' },
              { value: 'S', label: '매출처' },
            ]}
          />
        </FormField>
        <FormField label="등록일" layout="horizontal" labelWidth={72}>
          <DateRangePicker value={form.period} onChange={(period) => setForm({ ...form, period })} presets={false} />
        </FormField>
      </SearchPanel>
      <p style={{ margin: 0 }}>
        조회 값: <code>{result || '(조회 전)'}</code>
      </p>
    </div>
  );
}
`;function w(){let[e,t]=(0,h.useState)(0);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,g.jsxs)(b,{"aria-label":`주문 조회조건`,columns:3,collapsible:!0,onSearch:()=>t(e=>e+1),onReset:()=>void 0,children:[(0,g.jsx)(d,{label:`주문번호`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(f,{})}),(0,g.jsx)(d,{label:`거래처`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(f,{})}),(0,g.jsx)(d,{label:`상태`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(p,{placeholder:`전체`,options:[{value:`R`,label:`접수`},{value:`S`,label:`출고`},{value:`C`,label:`취소`}]})}),(0,g.jsx)(b.Item,{span:2,children:(0,g.jsx)(d,{label:`주문일`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(u,{})})}),(0,g.jsx)(d,{label:`담당자`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(f,{})})]}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`조회 횟수: `,e]})]})}var T=`import { DateRangePicker, FormField, Input, Select } from '@kbiz-ui/react';
import { SearchPanel } from '@kbiz-ui/patterns';
import { useState } from 'react';

export default function Collapsible() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <SearchPanel aria-label="주문 조회조건" columns={3} collapsible onSearch={() => setCount((n) => n + 1)} onReset={() => undefined}>
        <FormField label="주문번호" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
        <FormField label="거래처" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
        <FormField label="상태" layout="horizontal" labelWidth={72}>
          <Select
            placeholder="전체"
            options={[
              { value: 'R', label: '접수' },
              { value: 'S', label: '출고' },
              { value: 'C', label: '취소' },
            ]}
          />
        </FormField>
        <SearchPanel.Item span={2}>
          <FormField label="주문일" layout="horizontal" labelWidth={72}>
            <DateRangePicker />
          </FormField>
        </SearchPanel.Item>
        <FormField label="담당자" layout="horizontal" labelWidth={72}>
          <Input />
        </FormField>
      </SearchPanel>
      <p style={{ margin: 0 }}>조회 횟수: {count}</p>
    </div>
  );
}
`;function E(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(i,{label:`가져오기 코드`,code:`import { SearchPanel } from '@kbiz-ui/patterns';`}),(0,g.jsxs)(`p`,{children:[`조회조건 입력을 격자로 놓고 오른쪽에 조회·초기화 버튼을 붙입니다. 입력은 `,(0,g.jsx)(`code`,{children:`FormField layout="horizontal"`}),`로 감싸 넣습니다. 기간처럼 넓은 칸은 `,(0,g.jsxs)(`code`,{children:[`SearchPanel.Item span=`,`{2}`]}),`로 감쌉니다.`]}),(0,g.jsxs)(`p`,{children:[`조회조건 값은 쓰는 쪽 상태로 갖고 있습니다. `,(0,g.jsx)(`code`,{children:`onSearch`}),`에서 그 값으로 조회하고, `,(0,g.jsx)(`code`,{children:`onReset`}),`에서 처음 값으로 되돌립니다.`]})]}),(0,g.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,g.jsxs)(s,{id:`basic`,title:`기본`,children:[(0,g.jsx)(`p`,{children:`어느 입력에서든 Enter를 누르면 조회됩니다. 값을 넣고 Enter를 눌러 보세요.`}),(0,g.jsx)(a,{code:C,label:`기본 예제 코드`,children:(0,g.jsx)(S,{})})]}),(0,g.jsxs)(s,{id:`collapsible`,title:`접기·펼치기`,children:[(0,g.jsxs)(`p`,{children:[`조건이 많으면 `,(0,g.jsx)(`code`,{children:`collapsible`}),`을 줍니다. 접으면 첫 줄만 보이고, 숨긴 칸의 값은 그대로 남아 조회에 쓰입니다.`]}),(0,g.jsx)(a,{code:T,label:`접기·펼치기 예제 코드`,children:(0,g.jsx)(w,{})})]})]}),(0,g.jsxs)(o,{id:`accessibility`,title:`접근성`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`<form role="search">`}),`라 화면 읽기 프로그램에서 검색 영역으로 바로 이동할 수 있습니다. 영역 이름은 `,(0,g.jsx)(`code`,{children:`aria-label`}),`로 줍니다(기본 "조회조건").`]}),(0,g.jsx)(c,{rows:[[`Enter`,`입력 중 어디서든 조회합니다.`],[`Tab`,`조건 입력 → 펼치기 → 초기화 → 조회 순서로 이동합니다.`]]}),(0,g.jsxs)(`ul`,{children:[(0,g.jsxs)(`li`,{children:[`펼치기 버튼은 `,(0,g.jsx)(`code`,{children:`aria-expanded`}),`와 `,(0,g.jsx)(`code`,{children:`aria-controls`}),`로 상태와 대상을 알려 줍니다.`]}),(0,g.jsxs)(`li`,{children:[`조회 중(`,(0,g.jsx)(`code`,{children:`loading`}),`)에는 조회 버튼이 처리 중 상태가 되고 Enter를 눌러도 다시 조회하지 않습니다.`]})]})]}),(0,g.jsx)(o,{id:`api`,title:`API`,children:(0,g.jsx)(l,{component:b,element:null})})]})}export{E as default};