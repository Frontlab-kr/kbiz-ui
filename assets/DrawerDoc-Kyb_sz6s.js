import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./Dialog.module-BXOzPYIF.js";import{D as c,E as l,M as u,T as d,i as f,k as p}from"./index-DXQk-iWm.js";import{t as m}from"./CodeBlock-BH7WoZxT.js";import{t as h}from"./Demo-B2TfUjEN.js";import{n as g,r as _,t as v}from"./DocPage-BsOCh5pe.js";import{t as y}from"./PropsTable-DhWz6E_a.js";import{t as b}from"./Combobox-DfumJCzD.js";import{t as x}from"./DatePicker-vzcES2n4.js";import{t as S}from"./FormField-BJ82M1Ky.js";import{t as C}from"./Input-42cWgrPv.js";import{t as w}from"./NumberInput-DGCc7MGn.js";import{t as T}from"./Select-Ds22npDy.js";var E={content:`kb-Drawer-content`,right:`kb-Drawer-right`,"kb-drawer-in-right":`kb-Drawer-kb-drawer-in-right`,left:`kb-Drawer-left`,"kb-drawer-in-left":`kb-Drawer-kb-drawer-in-left`,extra:`kb-Drawer-extra`},D=u(p(),1),O=l();function k({open:l,onClose:u,title:d,children:f,footer:p,extra:m,placement:h=`right`,width:g=480,closable:_=!0,maskClosable:v=!0,description:y,className:b,style:x}){let S=(0,D.useRef)(null);return(0,O.jsx)(r,{open:l,onOpenChange:e=>!e&&u?.(),children:(0,O.jsxs)(o,{children:[(0,O.jsx)(i,{className:s.overlay}),(0,O.jsxs)(n,{className:c(E.content,E[h],b),style:{...x,width:typeof g==`number`?`${g}px`:g},...y?{}:{"aria-describedby":void 0},onOpenAutoFocus:()=>{S.current=document.activeElement instanceof HTMLElement?document.activeElement:null},onCloseAutoFocus:e=>{let t=S.current;t&&t.isConnected&&(e.preventDefault(),t.focus())},onPointerDownOutside:e=>{v||e.preventDefault()},onInteractOutside:e=>{v||e.preventDefault()},children:[(0,O.jsxs)(`div`,{className:s.header,children:[(0,O.jsx)(t,{className:s.title,children:d}),m!=null&&(0,O.jsx)(`div`,{className:E.extra,children:m}),_&&(0,O.jsx)(a,{className:s.close,"aria-label":`닫기`,children:(0,O.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,O.jsx)(`path`,{d:`m2 2 8 8m0-8-8 8`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})})]}),(0,O.jsxs)(`div`,{className:s.body,children:[y&&(0,O.jsx)(e,{className:s.description,children:y}),f]}),p!=null&&(0,O.jsx)(`div`,{className:s.footer,children:p})]})]})})}try{k.displayName=`Drawer`,k.__docgenInfo={description:`화면 옆에서 나오는 패널. 목록을 보면서 한 건의 상세를 확인·수정할 때 쓴다.

모달이다. 열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 요소로 돌아간다.
안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜬다.`,displayName:`Drawer`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,methods:[],props:{open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`열림 여부`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!0,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:"닫기 요청(Esc, 바깥 클릭, X 버튼). 이 안에서 `open`을 `false`로 바꾼다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`(() => void)`}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`제목. 화면 낭독기가 패널 이름으로 읽는다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`내용`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},footer:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`하단 영역(버튼 등). 없으면 하단 영역을 그리지 않는다.`,name:`footer`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},extra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`제목 오른쪽 영역(버튼 등)`,name:`extra`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},placement:{defaultValue:{value:`right`},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`나오는 쪽`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`'right'`},type:{name:`enum`,raw:`DrawerPlacement`,value:[{value:`"left"`},{value:`"right"`}]}},width:{defaultValue:{value:480},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`너비. 숫자는 px. 화면보다 넓으면 화면에 맞춘다.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`480`},type:{name:`string | number`}},closable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`오른쪽 위 닫기(X) 버튼`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},maskClosable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:"바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다.",name:`maskClosable`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`내용 설명. 화면 낭독기가 제목과 함께 읽는다.`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var A=[{value:`B`,label:`법인`},{value:`P`,label:`개인`}],j=[`김민준`,`이서연`,`박지호`].map((e,t)=>({value:`E${t+1}`,label:e}));function M(){let[e,t]=(0,D.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(d,{onClick:()=>t(!0),children:`거래처 상세`}),(0,O.jsx)(k,{open:e,onClose:()=>t(!1),title:`거래처 상세 — C-00001`,maskClosable:!1,footer:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(d,{onClick:()=>t(!1),children:`닫기`}),(0,O.jsx)(d,{type:`primary`,onClick:()=>t(!1),children:`저장`})]}),children:(0,O.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,O.jsx)(S,{label:`거래처명`,layout:`horizontal`,required:!0,children:(0,O.jsx)(C,{defaultValue:`(주)한빛상사`})}),(0,O.jsx)(S,{label:`구분`,layout:`horizontal`,children:(0,O.jsx)(T,{options:A,defaultValue:`B`})}),(0,O.jsx)(S,{label:`담당자`,layout:`horizontal`,children:(0,O.jsx)(b,{options:j,defaultValue:`E1`})}),(0,O.jsx)(S,{label:`등록일`,layout:`horizontal`,children:(0,O.jsx)(x,{defaultValue:`2026-12-04`})}),(0,O.jsx)(S,{label:`여신 한도`,layout:`horizontal`,children:(0,O.jsx)(w,{defaultValue:15e6,suffix:`원`})})]})})]})}var N=`import { Button, Combobox, DatePicker, Drawer, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const kinds = [
  { value: 'B', label: '법인' },
  { value: 'P', label: '개인' },
];
const managers = ['김민준', '이서연', '박지호'].map((name, i) => ({ value: \`E\${i + 1}\`, label: name }));

export default function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>거래처 상세</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 상세 — C-00001"
        maskClosable={false}
        footer={
          <>
            <Button onClick={() => setOpen(false)}>닫기</Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              저장
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <FormField label="거래처명" layout="horizontal" required>
            <Input defaultValue="(주)한빛상사" />
          </FormField>
          <FormField label="구분" layout="horizontal">
            <Select options={kinds} defaultValue="B" />
          </FormField>
          <FormField label="담당자" layout="horizontal">
            <Combobox options={managers} defaultValue="E1" />
          </FormField>
          <FormField label="등록일" layout="horizontal">
            <DatePicker defaultValue="2026-12-04" />
          </FormField>
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput defaultValue={15000000} suffix="원" />
          </FormField>
        </div>
      </Drawer>
    </>
  );
}
`;function P(){let[e,t]=(0,D.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(d,{onClick:()=>t(!0),children:`변경 이력 (왼쪽)`}),(0,O.jsx)(k,{open:e,onClose:()=>t(!1),placement:`left`,width:360,title:`변경 이력`,extra:(0,O.jsx)(d,{size:`small`,onClick:()=>window.print(),children:`인쇄`}),children:(0,O.jsxs)(`ol`,{style:{margin:0,paddingLeft:20,lineHeight:1.8},children:[(0,O.jsx)(`li`,{children:`2026.12.04 여신 한도 1,000만 → 1,500만 (김민준)`}),(0,O.jsx)(`li`,{children:`2026.11.20 담당자 이서연 → 김민준 (박지호)`}),(0,O.jsx)(`li`,{children:`2026.10.02 거래처 등록 (이서연)`})]})})]})}var F=`import { Button, Drawer } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Placement() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>변경 이력 (왼쪽)</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="left"
        width={360}
        title="변경 이력"
        extra={
          <Button size="small" onClick={() => window.print()}>
            인쇄
          </Button>
        }
      >
        <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
          <li>2026.12.04 여신 한도 1,000만 → 1,500만 (김민준)</li>
          <li>2026.11.20 담당자 이서연 → 김민준 (박지호)</li>
          <li>2026.10.02 거래처 등록 (이서연)</li>
        </ol>
      </Drawer>
    </>
  );
}
`;function I(){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{code:N,label:`대표 예제 코드`,children:(0,O.jsx)(M,{})}),(0,O.jsxs)(g,{id:`usage`,title:`사용법`,children:[(0,O.jsx)(m,{label:`가져오기 코드`,code:`import { Drawer } from '@kbiz-ui/react';`}),(0,O.jsxs)(`p`,{children:[`화면 옆에서 나오는 패널입니다. 목록에서 한 건을 골라 상세를 보거나 고칠 때, 화면 이동 없이 씁니다. 쓰는 법은`,` `,(0,O.jsx)(f,{to:`/docs/dialog`,children:`Dialog`}),`와 같습니다. `,(0,O.jsx)(`code`,{children:`open`}),`으로 열고, Esc·바깥 클릭·X 버튼은 `,(0,O.jsx)(`code`,{children:`onClose`}),`를 부릅니다.`]}),(0,O.jsxs)(`p`,{children:[`Dialog와 달리 하단 버튼이 기본으로 없습니다. 필요하면 `,(0,O.jsx)(`code`,{children:`footer`}),`에 넣습니다.`]})]}),(0,O.jsxs)(g,{id:`examples`,title:`예제`,children:[(0,O.jsxs)(_,{id:`basic`,title:`상세 패널`,children:[(0,O.jsxs)(`p`,{children:[`안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜨고 그대로 고를 수 있습니다. 입력 중인 폼은 `,(0,O.jsxs)(`code`,{children:[`maskClosable=`,`{false}`]}),`로 바깥 클릭 닫기를 끕니다.`]}),(0,O.jsx)(h,{code:N,label:`상세 패널 예제 코드`,children:(0,O.jsx)(M,{})})]}),(0,O.jsxs)(_,{id:`placement`,title:`위치·제목 옆 버튼`,children:[(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`code`,{children:`placement="left"`}),`면 왼쪽에서 나옵니다. `,(0,O.jsx)(`code`,{children:`extra`}),`로 제목 오른쪽에 버튼을 둡니다.`]}),(0,O.jsx)(h,{code:F,label:`위치 예제 코드`,children:(0,O.jsx)(P,{})})]})]}),(0,O.jsxs)(g,{id:`accessibility`,title:`접근성`,children:[(0,O.jsxs)(`p`,{children:[`모달 대화상자입니다. `,(0,O.jsx)(`code`,{children:`role="dialog"`}),`와 `,(0,O.jsx)(`code`,{children:`aria-modal`}),`을 가지며 제목이 이름이 됩니다.`]}),(0,O.jsx)(v,{rows:[[`Tab / Shift + Tab`,`패널 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.`],[`Esc`,"패널을 닫습니다(`onClose`)."]]}),(0,O.jsxs)(`ul`,{children:[(0,O.jsx)(`li`,{children:`열리면 패널 안 첫 요소로 포커스가 이동하고, 닫히면 연 요소로 돌아갑니다.`}),(0,O.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 나오는 움직임을 보여 주지 않습니다.`})]})]}),(0,O.jsx)(g,{id:`api`,title:`API`,children:(0,O.jsx)(y,{component:k,element:null})})]})}export{I as default};