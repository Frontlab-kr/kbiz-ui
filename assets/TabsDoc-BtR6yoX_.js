import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Dvn as t,Ivn as n,Mvn as r,Nvn as i,Pvn as a,bvn as o,vvn as s,wvn as c,yvn as l}from"./index-BxVuiEI_.js";import{n as u,r as d,t as f}from"./dist-tIfV9Tdl.js";import{t as p}from"./dist-CQ954Cwa.js";import{t as m}from"./dist-hj2Wdlra.js";import{t as h}from"./CodeBlock-DwlOXqPB.js";import{t as g}from"./Demo-Cm1eP0ie.js";import{n as _,r as v,t as y}from"./DocPage-CAHIGnGl.js";import{t as b}from"./PropsTable-B0MEPH69.js";var x=e(n(),1),S=i(),C=Object.defineProperty,w=(e,t)=>C(e,`name`,{value:t,configurable:!0}),T={Automatic:`automatic`,Manual:`manual`},E=`Tabs`,[D,ee]=c(E,[d]),O=d(),[k,A]=D(E),j=x.forwardRef(w(function(e,n){let{__scopeTabs:r,value:i,onValueChange:a,defaultValue:o,orientation:s=`horizontal`,dir:c,activationMode:u=T.Automatic,...d}=e,f=p(c),[h,g]=l({prop:i,onChange:a,defaultProp:o??``,caller:E});return(0,S.jsx)(k,{scope:r,baseId:m(),value:h,onValueChange:g,orientation:s,dir:f,activationMode:u,children:(0,S.jsx)(t.div,{dir:f,"data-orientation":s,...d,ref:n})})},`Tabs`)),M=`TabsList`,N=x.forwardRef(w(function(e,n){let{__scopeTabs:r,loop:i=!0,...a}=e,o=A(M,r),s=O(r);return(0,S.jsx)(f,{asChild:!0,...s,orientation:o.orientation,dir:o.dir,loop:i,children:(0,S.jsx)(t.div,{role:`tablist`,"aria-orientation":o.orientation,...a,ref:n})})},`TabsList`)),P=`TabsTrigger`,F=x.forwardRef(w(function(e,n){let{__scopeTabs:r,value:i,disabled:a=!1,...s}=e,c=A(P,r),l=O(r),d=R(c.baseId,i),f=z(c.baseId,i),p=i===c.value;return(0,S.jsx)(u,{asChild:!0,...l,focusable:!a,active:p,children:(0,S.jsx)(t.button,{type:`button`,role:`tab`,"aria-selected":p,"aria-controls":f,"data-state":p?`active`:`inactive`,"data-disabled":a?``:void 0,disabled:a,id:d,...s,ref:n,onMouseDown:o(e.onMouseDown,e=>{!a&&e.button===0&&e.ctrlKey===!1?(e.currentTarget.focus(),c.onValueChange(i)):e.preventDefault()}),onKeyDown:o(e.onKeyDown,e=>{a||e.target!==e.currentTarget||[` `,`Enter`].includes(e.key)&&c.onValueChange(i)}),onFocus:o(e.onFocus,()=>{let e=c.activationMode!==T.Manual;!p&&!a&&e&&c.onValueChange(i)})})})},`TabsTrigger`)),I=`TabsContent`,L=x.forwardRef(w(function(e,n){let{__scopeTabs:r,value:i,forceMount:a,children:o,...c}=e,l=A(I,r),u=R(l.baseId,i),d=z(l.baseId,i),f=i===l.value,p=x.useRef(f);return x.useEffect(()=>{let e=requestAnimationFrame(()=>p.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,S.jsx)(s,{present:a||f,children:({present:r})=>(0,S.jsx)(t.div,{"data-state":f?`active`:`inactive`,"data-orientation":l.orientation,role:`tabpanel`,"aria-labelledby":u,hidden:!r,id:d,tabIndex:0,...c,ref:n,style:{...e.style,animationDuration:p.current?`0s`:void 0},children:r&&o})})},`TabsContent`));function R(e,t){return`${e}-trigger-${t}`}w(R,`makeTriggerId`);function z(e,t){return`${e}-content-${t}`}w(z,`makeContentId`);var B={root:`kb-Tabs-root`,bar:`kb-Tabs-bar`,list:`kb-Tabs-list`,extra:`kb-Tabs-extra`,tab:`kb-Tabs-tab`,panel:`kb-Tabs-panel`,small:`kb-Tabs-small`,tabWrap:`kb-Tabs-tabWrap`,closableTab:`kb-Tabs-closableTab`,close:`kb-Tabs-close`,add:`kb-Tabs-add`,card:`kb-Tabs-card`};function V({items:e,activeKey:t,defaultActiveKey:n,onChange:r,size:i=`middle`,activationMode:o=`automatic`,tabBarExtraContent:s,type:c=`line`,onEdit:l,hideAdd:u=!1,addLabel:d=`탭 추가`,className:f,style:p,"aria-label":m}){let[h,g]=(0,x.useState)(()=>n??e.find(e=>!e.disabled)?.key??``),_=t??h,v=(0,x.useRef)(null),y=(0,x.useRef)(null),b=e=>{t===void 0&&g(e),r?.(e)},C=e=>c===`editable-card`?e.closable!==!1:e.closable===!0,w=(t,n)=>{let r=e.filter(e=>!e.disabled||e.key===t),i=r.findIndex(e=>e.key===t),a=(r[i+1]??r[i-1])?.key;a!==void 0&&t===_&&b(a),n&&(y.current=a??null),l?.(t,`remove`)};(0,x.useEffect)(()=>{let e=y.current;e!==null&&(y.current=null,v.current?.querySelector(`[data-tab-key="${CSS.escape(e)}"]`)?.focus())},[e]);let T=e=>t=>{(t.key===`Delete`||t.key===`Backspace`)&&C(e)&&!e.disabled&&(t.preventDefault(),w(e.key,!0))},E=c===`card`||c===`editable-card`;return(0,S.jsxs)(j,{className:a(B.root,i===`small`&&B.small,E&&B.card,f),style:p,value:_,activationMode:o,onValueChange:b,children:[(0,S.jsxs)(`div`,{className:B.bar,children:[(0,S.jsx)(N,{ref:v,className:B.list,"aria-label":m,children:e.map(e=>{let t=C(e),n=(0,S.jsx)(F,{value:e.key,disabled:e.disabled,"data-tab-key":e.key,className:a(B.tab,t&&B.closableTab),"aria-keyshortcuts":t?`Delete`:void 0,onKeyDown:t?T(e):void 0,children:e.label},e.key);return t?(0,S.jsxs)(`span`,{className:B.tabWrap,"data-state":e.key===_?`active`:`inactive`,children:[n,(0,S.jsx)(`button`,{type:`button`,className:B.close,tabIndex:-1,"aria-hidden":`true`,title:`${typeof e.label==`string`?e.label:e.key} 닫기`,disabled:e.disabled,onMouseDown:e=>e.preventDefault(),onClick:()=>w(e.key,!1),children:(0,S.jsx)(H,{})})]},e.key):n})}),c===`editable-card`&&!u&&(0,S.jsx)(`button`,{type:`button`,className:B.add,"aria-label":d,onClick:()=>l?.(void 0,`add`),children:(0,S.jsx)(U,{})}),s!=null&&(0,S.jsx)(`div`,{className:B.extra,children:s})]}),e.map(e=>(0,S.jsx)(L,{value:e.key,className:B.panel,children:e.children},e.key))]})}function H(){return(0,S.jsx)(`svg`,{width:`10`,height:`10`,viewBox:`0 0 10 10`,"aria-hidden":`true`,focusable:`false`,children:(0,S.jsx)(`path`,{d:`M2 2l6 6m0-6-6 6`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`})})}function U(){return(0,S.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,S.jsx)(`path`,{d:`M6 1.5v9M1.5 6h9`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})}try{V.displayName=`Tabs`,V.__docgenInfo={description:`탭. 상세 화면의 정보 묶음(기본정보·거래내역·첨부)을 나눌 때 쓴다.

Ant Design처럼 \`items\`로 탭을 정의한다.`,displayName:`Tabs`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`탭 목록`,name:`items`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!0,tags:{},type:{name:`TabItem[]`}},activeKey:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`선택된 탭(제어)`,name:`activeKey`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`string`}},defaultActiveKey:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`처음 선택할 탭(비제어). 없으면 첫 번째 사용 가능한 탭.`,name:`defaultActiveKey`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`탭이 바뀔 때`,name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`((key: string) => void)`}},size:{defaultValue:{value:`middle`},declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`크기. 기본 크기는 화면 밀도를 따른다.`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{default:`'middle'`},type:{name:`enum`,raw:`"small" | "middle"`,value:[{value:`"small"`},{value:`"middle"`}]}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`탭 목록의 접근성 이름. 화면에 제목이 없으면 준다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`string`}},activationMode:{defaultValue:{value:`automatic`},declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:"화살표 키로 탭을 옮길 때 바로 선택할지. `manual`이면 Enter·Space로 선택한다.\n탭 내용을 바꿀 때 조회가 일어나는 화면은 `manual`을 권장한다.",name:`activationMode`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{default:`'automatic'`},type:{name:`enum`,raw:`"manual" | "automatic"`,value:[{value:`"manual"`},{value:`"automatic"`}]}},tabBarExtraContent:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`탭 목록 오른쪽에 둘 내용(버튼 등)`,name:`tabBarExtraContent`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`ReactNode`}},type:{defaultValue:{value:`line`},declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:"모양. `card`는 카드형 탭, `editable-card`는 닫기·추가 버튼이 있는 카드형 탭(여러 화면을 탭으로 여는 업무 화면).",name:`type`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{default:`'line'`},type:{name:`enum`,raw:`"line" | "card" | "editable-card"`,value:[{value:`"line"`},{value:`"card"`},{value:`"editable-card"`}]}},onEdit:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:"탭을 추가하거나 닫을 때. 추가는 `key`가 없다. 탭 목록(`items`)은 직접 바꾼다.",name:`onEdit`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`((key: string, action: "add" | "remove") => void)`}},hideAdd:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:"`editable-card`에서 추가(+) 버튼을 숨긴다.",name:`hideAdd`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`boolean`}},addLabel:{defaultValue:{value:`탭 추가`},declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:`추가 버튼의 접근성 이름`,name:`addLabel`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{default:`'탭 추가'`},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Tabs/Tabs.tsx`,name:`TabsProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function W(){return(0,S.jsx)(V,{"aria-label":`거래처 상세`,items:[{key:`info`,label:`기본정보`,children:(0,S.jsx)(`p`,{children:`거래처코드, 거래처명, 대표자, 주소를 보여 줍니다.`})},{key:`trade`,label:`거래내역`,children:(0,S.jsx)(`p`,{children:`최근 3개월 거래 목록을 보여 줍니다.`})},{key:`contact`,label:`담당자`,children:(0,S.jsx)(`p`,{children:`거래처 담당자 연락처를 보여 줍니다.`})},{key:`file`,label:`첨부파일`,children:(0,S.jsx)(`p`,{children:`계약서 사본`}),disabled:!0}]})}var G=`import { Tabs } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Tabs
      aria-label="거래처 상세"
      items={[
        { key: 'info', label: '기본정보', children: <p>거래처코드, 거래처명, 대표자, 주소를 보여 줍니다.</p> },
        { key: 'trade', label: '거래내역', children: <p>최근 3개월 거래 목록을 보여 줍니다.</p> },
        { key: 'contact', label: '담당자', children: <p>거래처 담당자 연락처를 보여 줍니다.</p> },
        { key: 'file', label: '첨부파일', children: <p>계약서 사본</p>, disabled: true },
      ]}
    />
  );
}
`;function K(){return(0,S.jsx)(V,{type:`card`,"aria-label":`거래처 상세`,items:[{key:`info`,label:`기본정보`,children:(0,S.jsx)(`p`,{children:`거래처 기본정보`})},{key:`trade`,label:`거래내역`,children:(0,S.jsx)(`p`,{children:`최근 거래내역`})},{key:`file`,label:`첨부파일`,children:(0,S.jsx)(`p`,{children:`첨부파일 목록`})}]})}var q=`import { Tabs } from '@kbiz-ui/react';

export default function Card() {
  return (
    <Tabs
      type="card"
      aria-label="거래처 상세"
      items={[
        { key: 'info', label: '기본정보', children: <p>거래처 기본정보</p> },
        { key: 'trade', label: '거래내역', children: <p>최근 거래내역</p> },
        { key: 'file', label: '첨부파일', children: <p>첨부파일 목록</p> },
      ]}
    />
  );
}
`;function J(){let[e,t]=(0,x.useState)(`wait`);return(0,S.jsx)(V,{"aria-label":`결재 문서함`,activeKey:e,onChange:t,activationMode:`manual`,tabBarExtraContent:(0,S.jsx)(r,{size:`small`,children:`새로 고침`}),items:[{key:`wait`,label:`결재 대기 (3)`,children:(0,S.jsx)(`p`,{children:`결재할 문서 3건`})},{key:`progress`,label:`진행 중`,children:(0,S.jsx)(`p`,{children:`결재가 진행 중인 문서`})},{key:`done`,label:`완료`,children:(0,S.jsx)(`p`,{children:`결재가 끝난 문서`})}]})}var Y=`import { Button, Tabs } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Controlled() {
  const [active, setActive] = useState('wait');
  return (
    <Tabs
      aria-label="결재 문서함"
      activeKey={active}
      onChange={setActive}
      activationMode="manual"
      tabBarExtraContent={<Button size="small">새로 고침</Button>}
      items={[
        { key: 'wait', label: '결재 대기 (3)', children: <p>결재할 문서 3건</p> },
        { key: 'progress', label: '진행 중', children: <p>결재가 진행 중인 문서</p> },
        { key: 'done', label: '완료', children: <p>결재가 끝난 문서</p> },
      ]}
    />
  );
}
`,X=[`주문 관리`,`출고 관리`,`재고 조회`,`매출 현황`];function Z(){let[e,t]=(0,x.useState)([{key:`home`,label:`홈`,closable:!1,children:(0,S.jsx)(`p`,{children:`대시보드`})},{key:`customer`,label:`거래처 관리`,children:(0,S.jsx)(`p`,{children:`거래처 관리 화면`})}]),[n,r]=(0,x.useState)(`customer`),i=(0,x.useRef)(0);return(0,S.jsx)(V,{type:`editable-card`,"aria-label":`열린 화면`,items:e,activeKey:n,onChange:r,onEdit:(e,n)=>{if(n===`remove`){t(t=>t.filter(t=>t.key!==e));return}let a=X[i.current++%X.length],o=`${a}-${i.current}`;t(e=>[...e,{key:o,label:a,children:(0,S.jsxs)(`p`,{children:[a,` 화면`]})}]),r(o)}})}var Q=`import { Tabs, type TabItem } from '@kbiz-ui/react';
import { useRef, useState } from 'react';

const menus = ['주문 관리', '출고 관리', '재고 조회', '매출 현황'];

export default function Editable() {
  const [tabs, setTabs] = useState<TabItem[]>([
    { key: 'home', label: '홈', closable: false, children: <p>대시보드</p> },
    { key: 'customer', label: '거래처 관리', children: <p>거래처 관리 화면</p> },
  ]);
  const [active, setActive] = useState('customer');
  const next = useRef(0);

  return (
    <Tabs
      type="editable-card"
      aria-label="열린 화면"
      items={tabs}
      activeKey={active}
      onChange={setActive}
      onEdit={(key, action) => {
        if (action === 'remove') {
          // 열린 탭을 닫으면 Tabs가 이웃 탭으로 onChange를 먼저 부른다.
          setTabs((prev) => prev.filter((t) => t.key !== key));
          return;
        }
        const label = menus[next.current++ % menus.length];
        const newKey = \`\${label}-\${next.current}\`;
        setTabs((prev) => [...prev, { key: newKey, label, children: <p>{label} 화면</p> }]);
        setActive(newKey);
      }}
    />
  );
}
`;function $(){return(0,S.jsx)(V,{size:`small`,"aria-label":`기간`,items:[{key:`day`,label:`일별`,children:(0,S.jsx)(`p`,{children:`일별 매출`})},{key:`month`,label:`월별`,children:(0,S.jsx)(`p`,{children:`월별 매출`})},{key:`year`,label:`연도별`,children:(0,S.jsx)(`p`,{children:`연도별 매출`})}]})}var te=`import { Tabs } from '@kbiz-ui/react';

export default function Small() {
  return (
    <Tabs
      size="small"
      aria-label="기간"
      items={[
        { key: 'day', label: '일별', children: <p>일별 매출</p> },
        { key: 'month', label: '월별', children: <p>월별 매출</p> },
        { key: 'year', label: '연도별', children: <p>연도별 매출</p> },
      ]}
    />
  );
}
`;function ne(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(g,{code:G,label:`대표 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)(W,{})})}),(0,S.jsxs)(_,{id:`usage`,title:`사용법`,children:[(0,S.jsx)(h,{label:`가져오기 코드`,code:`import { Tabs } from '@kbiz-ui/react';`}),(0,S.jsxs)(`p`,{children:[`Ant Design처럼 `,(0,S.jsx)(`code`,{children:`items`}),`로 탭을 정의합니다. 각 항목은 `,(0,S.jsx)(`code`,{children:`key`}),`, `,(0,S.jsx)(`code`,{children:`label`}),`, `,(0,S.jsx)(`code`,{children:`children`}),`, `,(0,S.jsx)(`code`,{children:`disabled`}),`를 가집니다. 선택되지 않은 탭의 내용은 그리지 않습니다.`]})]}),(0,S.jsxs)(_,{id:`examples`,title:`예제`,children:[(0,S.jsxs)(v,{id:`basic`,title:`기본`,children:[(0,S.jsx)(`p`,{children:`상세 화면의 정보 묶음을 나눌 때 씁니다. 비활성 탭은 키보드 이동에서도 건너뜁니다.`}),(0,S.jsx)(g,{code:G,label:`기본 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)(W,{})})})]}),(0,S.jsxs)(v,{id:`controlled`,title:`제어·오른쪽 버튼`,children:[(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`code`,{children:`activeKey`}),`와 `,(0,S.jsx)(`code`,{children:`onChange`}),`로 선택을 직접 관리합니다. 탭을 바꿀 때 조회가 일어나는 화면은`,` `,(0,S.jsx)(`code`,{children:`activationMode="manual"`}),`로 화살표 키 이동만으로는 선택되지 않게 합니다. `,(0,S.jsx)(`code`,{children:`tabBarExtraContent`}),`는 탭 줄 오른쪽에 놓입니다.`]}),(0,S.jsx)(g,{code:Y,label:`제어 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)(J,{})})})]}),(0,S.jsxs)(v,{id:`card`,title:`카드형`,children:[(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`code`,{children:`type="card"`}),`는 탭을 카드 모양으로 그립니다. 상세 영역이 테두리 상자 안에 있을 때 어울립니다.`]}),(0,S.jsx)(g,{code:q,label:`카드형 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)(K,{})})})]}),(0,S.jsxs)(v,{id:`editable`,title:`닫기·추가 (여러 화면 열기)`,children:[(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`code`,{children:`type="editable-card"`}),`는 탭마다 닫기 버튼과 추가(+) 버튼을 둡니다. 메뉴를 누를 때마다 화면을 탭으로 여는 업무 시스템에 씁니다. 닫거나 추가하면 `,(0,S.jsx)(`code`,{children:`onEdit(key, 'remove' | 'add')`}),`가 불리므로 `,(0,S.jsx)(`code`,{children:`items`}),`를 직접 고칩니다. 열린 탭을 닫으면 이웃 탭으로`,` `,(0,S.jsx)(`code`,{children:`onChange`}),`가 먼저 불립니다. 닫으면 안 되는 탭은 `,(0,S.jsx)(`code`,{children:`closable: false`}),`로 둡니다.`]}),(0,S.jsx)(g,{code:Q,label:`닫기·추가 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)(Z,{})})})]}),(0,S.jsx)(v,{id:`small`,title:`작은 크기`,children:(0,S.jsx)(g,{code:te,label:`작은 크기 예제 코드`,children:(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,S.jsx)($,{})})})})]}),(0,S.jsxs)(_,{id:`accessibility`,title:`접근성`,children:[(0,S.jsxs)(`p`,{children:[`WAI-ARIA 탭 패턴(`,(0,S.jsx)(`code`,{children:`tablist`}),`, `,(0,S.jsx)(`code`,{children:`tab`}),`, `,(0,S.jsx)(`code`,{children:`tabpanel`}),`)을 따릅니다. 탭 목록에 제목이 없으면 `,(0,S.jsx)(`code`,{children:`aria-label`}),`을 줍니다.`]}),(0,S.jsx)(y,{rows:[[`Tab`,`선택된 탭으로 들어오고, 한 번 더 누르면 탭 내용으로 이동합니다.`],[`← / →`,`이전·다음 탭으로 이동합니다(끝에서 처음으로 돌아감).`],[`Home / End`,`첫 탭·마지막 탭으로 이동합니다.`],[`Enter / Space`,"`manual` 모드에서 포커스한 탭을 선택합니다."],[`Delete / Backspace`,`닫을 수 있는 탭을 닫습니다. 포커스는 이웃 탭으로 옮겨집니다.`]]}),(0,S.jsxs)(`p`,{children:[`닫기 버튼은 마우스용입니다. `,(0,S.jsx)(`code`,{children:`tablist`}),` 안에는 탭만 둘 수 있으므로 닫기 버튼은 접근성 트리에서 빼고, 키보드·화면 낭독기 사용자는 탭에서 Delete로 닫습니다(탭에 `,(0,S.jsx)(`code`,{children:`aria-keyshortcuts="Delete"`}),`로 알림). 추가 버튼은 탭 목록 밖의 일반 버튼입니다.`]})]}),(0,S.jsx)(_,{id:`api`,title:`API`,children:(0,S.jsx)(b,{component:V,element:null})})]})}export{ne as default};