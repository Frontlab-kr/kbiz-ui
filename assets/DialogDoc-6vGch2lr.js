import{C as e,D as t,S as n,T as r,b as i,c as a,d as o,f as s,g as c,h as l,k as u,l as d,p as f,s as p,w as m,y as h}from"./index-C48gG4Pg.js";import{t as g}from"./dist-BOzncDw2.js";import{l as _,o as v,s as y}from"./dist-C-kqWMzH.js";import{n as ee,r as te,t as ne}from"./es2015-BATvb4h_.js";import{t as re}from"./CodeBlock-CmLKvmrq.js";import{n as b,t as x}from"./PropsTable-3u_dz-bN.js";import{n as S,r as C,t as w}from"./DocPage-BImad147.js";import{t as T}from"./Combobox-HoOM7eI0.js";import{t as E}from"./DatePicker-BRge0aBa.js";import{t as D}from"./FormField-C3rVXIsi.js";import{t as ie}from"./Input-D1dv5wIp.js";import{t as ae}from"./NumberInput-Cjw9ChFB.js";import{t as O}from"./Select-BD-rG1jr.js";var k=u(t(),1),A=m(),j=Object.defineProperty,M=(e,t)=>j(e,`name`,{value:t,configurable:!0}),N=`Dialog`,[P,oe]=c(N),[se,F]=P(N),I=M(e=>{let{__scopeDialog:t,children:n,open:r,defaultOpen:i,onOpenChange:a,modal:o=!0}=e,c=k.useRef(null),l=k.useRef(null),{nodes:u,registry:d}=_(),[f,p]=s({prop:r,defaultProp:i??!1,onChange:a,caller:N}),[m,h]=k.useState(0),[v,y]=k.useState(0);return(0,A.jsx)(se,{scope:t,triggerRef:c,contentRef:l,contentId:g(),titleId:g(),descriptionId:g(),titlePresent:m>0,descriptionPresent:v>0,setTitleCount:h,setDescriptionCount:y,open:f,onOpenChange:p,onOpenToggle:k.useCallback(()=>p(e=>!e),[p]),modal:o,branchNodes:u,branchRegistry:d,children:n})},`Dialog`),L=`DialogPortal`,[R,z]=P(L,{forceMount:void 0}),B=M(e=>{let{__scopeDialog:t,forceMount:n,children:r,container:i}=e,a=F(L,t);return(0,A.jsx)(R,{scope:t,forceMount:n,children:k.Children.map(r,e=>(0,A.jsx)(o,{present:n||a.open,children:(0,A.jsx)(p,{asChild:!0,container:i,children:e})}))})},`DialogPortal`),V=`DialogOverlay`,H=k.forwardRef(M(function(e,t){let n=z(V,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=F(V,e.__scopeDialog);return a.modal?(0,A.jsx)(o,{present:r||a.open,children:(0,A.jsx)(W,{...i,ref:t})}):null},`DialogOverlay`)),U=i(`DialogOverlay.RemoveScroll`),W=k.forwardRef(M(function(e,t){let{__scopeDialog:r,...i}=e,a=F(V,r),o=d(),s=n(t,o);return(0,A.jsx)(ee,{as:U,allowPinchZoom:!0,shards:k.useMemo(()=>[a.contentRef,...a.branchNodes.map(e=>({current:e}))],[a.contentRef,a.branchNodes]),children:(0,A.jsx)(h.div,{"data-state":Y(a.open),...i,ref:s,style:{pointerEvents:`auto`,...i.style}})})},`DialogOverlayImpl`)),G=`DialogContent`,K=k.forwardRef(M(function(e,t){let n=z(G,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=F(G,e.__scopeDialog);return(0,A.jsx)(o,{present:r||a.open,children:a.modal?(0,A.jsx)(ce,{...i,ref:t}):(0,A.jsx)(le,{...i,ref:t})})},`DialogContent`)),ce=k.forwardRef(M(function(e,t){let r=F(G,e.__scopeDialog),i=k.useRef(null),a=n(t,r.contentRef,i);return k.useEffect(()=>{let e=i.current;if(e)return ne(e)},[]),(0,A.jsx)(q,{...e,ref:a,trapFocus:r.open,disableOutsidePointerEvents:r.open,onCloseAutoFocus:f(e.onCloseAutoFocus,e=>{e.preventDefault(),r.triggerRef.current?.focus()}),onPointerDownOutside:f(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,n=t.button===0&&t.ctrlKey===!0;(t.button===2||n)&&e.preventDefault()}),onFocusOutside:f(e.onFocusOutside,e=>e.preventDefault())})},`DialogContentModal`)),le=k.forwardRef(M(function(e,t){let n=F(G,e.__scopeDialog),r=k.useRef(!1),i=k.useRef(!1);return(0,A.jsx)(q,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(r.current||n.triggerRef.current?.focus(),t.preventDefault()),r.current=!1,i.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(r.current=!0,t.detail.originalEvent.type===`pointerdown`&&(i.current=!0));let a=t.target;n.triggerRef.current?.contains(a)&&t.preventDefault(),t.detail.originalEvent.type===`focusin`&&i.current&&t.preventDefault()}})},`DialogContentNonModal`)),q=k.forwardRef(M(function(e,t){let{__scopeDialog:n,trapFocus:r,onOpenAutoFocus:i,onCloseAutoFocus:o,"aria-describedby":s,children:c,...l}=e,u=F(G,n);return te(),(0,A.jsx)(y,{registry:u.branchRegistry,children:(0,A.jsx)(v,{asChild:!0,loop:!0,trapped:r,branches:u.branchNodes,onMountAutoFocus:i,onUnmountAutoFocus:o,children:(0,A.jsx)(a,{role:`dialog`,id:u.contentId,"aria-labelledby":u.titlePresent?u.titleId:void 0,"aria-describedby":u.descriptionPresent?J(s,u.descriptionId):s,"data-state":Y(u.open),...l,ref:t,deferPointerDownOutside:!0,onDismiss:()=>u.onOpenChange(!1),children:c})})})},`DialogContentImpl`)),ue=k.forwardRef(M(function(e,t){let{__scopeDialog:n,...r}=e,i=F(`DialogTitle`,n),{setTitleCount:a}=i;return l(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,A.jsx)(h.h2,{id:i.titleId,...r,ref:t})},`DialogTitle`)),de=k.forwardRef(M(function(e,t){let{__scopeDialog:n,...r}=e,i=F(`DialogDescription`,n),{setDescriptionCount:a}=i;return l(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,A.jsx)(h.p,{id:i.descriptionId,...r,ref:t})},`DialogDescription`)),fe=`DialogClose`,pe=k.forwardRef(M(function(e,t){let{__scopeDialog:n,...r}=e,i=F(fe,n);return(0,A.jsx)(h.button,{type:`button`,...r,ref:t,onClick:f(e.onClick,()=>i.onOpenChange(!1))})},`DialogClose`));function J(...e){let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of String(n).trim().split(/\s+/))e&&t.add(e);return t.size>0?Array.from(t).join(` `):void 0}M(J,`concatAriaDescribedby`);function Y(e){return e?`open`:`closed`}M(Y,`getState`);var X={overlay:`kb-Dialog-overlay`,content:`kb-Dialog-content`,header:`kb-Dialog-header`,title:`kb-Dialog-title`,close:`kb-Dialog-close`,body:`kb-Dialog-body`,description:`kb-Dialog-description`,footer:`kb-Dialog-footer`};function Z({open:t,onClose:n,title:i,children:a,footer:o,onOk:s,okText:c=`확인`,cancelText:l=`취소`,okDanger:u=!1,confirmLoading:d=!1,width:f=480,closable:p=!0,maskClosable:m=!0,description:h,className:g,style:_}){let v=(0,k.useRef)(null),y=(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(e,{onClick:()=>n?.(),children:l}),(0,A.jsx)(e,{type:`primary`,danger:u,loading:d,onClick:s,children:c})]});return(0,A.jsx)(I,{open:t,onOpenChange:e=>!e&&n?.(),children:(0,A.jsxs)(B,{children:[(0,A.jsx)(H,{className:X.overlay}),(0,A.jsxs)(K,{className:r(X.content,g),style:{..._,width:typeof f==`number`?`${f}px`:f},...h?{}:{"aria-describedby":void 0},onOpenAutoFocus:()=>{v.current=document.activeElement instanceof HTMLElement?document.activeElement:null},onCloseAutoFocus:e=>{let t=v.current;t&&t.isConnected&&(e.preventDefault(),t.focus())},onPointerDownOutside:e=>{m||e.preventDefault()},onInteractOutside:e=>{m||e.preventDefault()},children:[(0,A.jsxs)(`div`,{className:X.header,children:[(0,A.jsx)(ue,{className:X.title,children:i}),p&&(0,A.jsx)(pe,{className:X.close,"aria-label":`닫기`,children:(0,A.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,A.jsx)(`path`,{d:`m2 2 8 8m0-8-8 8`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})})]}),(0,A.jsxs)(`div`,{className:X.body,children:[h&&(0,A.jsx)(de,{className:X.description,children:h}),a]}),o!==null&&(0,A.jsx)(`div`,{className:X.footer,children:o===void 0?y:o})]})]})})}try{Z.displayName=`Dialog`,Z.__docgenInfo={description:`모달 대화상자. 삭제 확인, 팝업 등록 폼, 상세 보기에 쓴다.

열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 버튼으로 돌아간다.`,displayName:`Dialog`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,methods:[],props:{open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`열림 여부`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"닫기 요청(Esc, 바깥 클릭, X 버튼, 취소 버튼). 이 안에서 `open`을 `false`로 바꾼다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`(() => void)`}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`제목. 화면 읽기 프로그램이 대화상자 이름으로 읽는다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},footer:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"하단 버튼 영역. 기본은 취소·확인 버튼이다. `null`이면 하단 영역을 숨긴다.",name:`footer`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},onOk:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 누를 때`,name:`onOk`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`((e: MouseEvent<HTMLButtonElement, MouseEvent>) => void)`}},okText:{defaultValue:{value:`확인`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 글자.`,name:`okText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'확인'`},type:{name:`ReactNode`}},cancelText:{defaultValue:{value:`취소`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`취소 버튼 글자.`,name:`cancelText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'취소'`},type:{name:`ReactNode`}},okDanger:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 위험 동작(삭제 등)으로 표시`,name:`okDanger`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},confirmLoading:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 처리 중 표시`,name:`confirmLoading`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},width:{defaultValue:{value:480},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`너비. 숫자는 px.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`480`},type:{name:`string | number`}},closable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`오른쪽 위 닫기(X) 버튼.`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},maskClosable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다.",name:`maskClosable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용 설명. 짧은 확인 문구는 이것으로 주면 화면 읽기 프로그램이 함께 읽는다.`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function me(){let[t,n]=(0,k.useState)(!1),[r,i]=(0,k.useState)(``);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(e,{danger:!0,onClick:()=>n(!0),children:`삭제`}),(0,A.jsx)(Z,{open:t,onClose:()=>n(!1),title:`거래처 삭제`,description:`선택한 거래처 2건을 삭제합니다. 삭제한 뒤에는 되돌릴 수 없습니다.`,okText:`삭제`,okDanger:!0,width:400,onOk:()=>{n(!1),i(`2건을 삭제했습니다.`)}}),(0,A.jsx)(`p`,{role:`status`,style:{margin:0},children:r})]})}var he=`import { Button, Dialog } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Confirm() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button danger onClick={() => setOpen(true)}>
        삭제
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 삭제"
        description="선택한 거래처 2건을 삭제합니다. 삭제한 뒤에는 되돌릴 수 없습니다."
        okText="삭제"
        okDanger
        width={400}
        onOk={() => {
          setOpen(false);
          setResult('2건을 삭제했습니다.');
        }}
      />
      <p role="status" style={{ margin: 0 }}>
        {result}
      </p>
    </>
  );
}
`;function ge(){let[t,n]=(0,k.useState)(!1);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(e,{onClick:()=>n(!0),children:`결재 의견`}),(0,A.jsx)(Z,{open:t,onClose:()=>n(!1),title:`결재 의견`,footer:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(e,{onClick:()=>n(!1),children:`닫기`}),(0,A.jsx)(e,{danger:!0,onClick:()=>n(!1),children:`반려`}),(0,A.jsx)(e,{type:`primary`,onClick:()=>n(!1),children:`승인`})]}),children:(0,A.jsx)(`p`,{style:{margin:0},children:`2026년 12월 구매 요청서 (요청자: 김민수)`})})]})}var _e=`import { Button, Dialog } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>결재 의견</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="결재 의견"
        footer={
          <>
            <Button onClick={() => setOpen(false)}>닫기</Button>
            <Button danger onClick={() => setOpen(false)}>
              반려
            </Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              승인
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>2026년 12월 구매 요청서 (요청자: 김민수)</p>
      </Dialog>
    </>
  );
}
`,ve=[{value:`B`,label:`법인`},{value:`P`,label:`개인`},{value:`S`,label:`간이`}],ye=[`김민준`,`이서연`,`박지호`,`최수아`,`정도윤`].map((e,t)=>({value:`E${t+1}`,label:e}));function Q(){let[t,n]=(0,k.useState)(!1),[r,i]=(0,k.useState)(!1),[a,o]=(0,k.useState)(``),[s,c]=(0,k.useState)();return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(e,{type:`primary`,onClick:()=>n(!0),children:`거래처 등록`}),(0,A.jsx)(Z,{open:t,onClose:()=>n(!1),title:`거래처 등록`,okText:`저장`,onOk:()=>{a.trim()?(i(!0),setTimeout(()=>{i(!1),n(!1),o(``),c(void 0)},800)):c(`거래처명을 입력하세요.`)},confirmLoading:r,maskClosable:!1,width:520,children:(0,A.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,A.jsx)(D,{label:`거래처명`,layout:`horizontal`,required:!0,error:s,children:(0,A.jsx)(ie,{value:a,onChange:e=>o(e.target.value)})}),(0,A.jsx)(D,{label:`구분`,layout:`horizontal`,children:(0,A.jsx)(O,{options:ve,defaultValue:`B`})}),(0,A.jsx)(D,{label:`담당자`,layout:`horizontal`,children:(0,A.jsx)(T,{options:ye,placeholder:`이름 검색`})}),(0,A.jsx)(D,{label:`거래 시작일`,layout:`horizontal`,children:(0,A.jsx)(E,{})}),(0,A.jsx)(D,{label:`여신 한도`,layout:`horizontal`,children:(0,A.jsx)(ae,{min:0,suffix:`원`})})]})})]})}var $=`import { Button, Combobox, DatePicker, Dialog, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { useState } from 'react';

const kinds = [
  { value: 'B', label: '법인' },
  { value: 'P', label: '개인' },
  { value: 'S', label: '간이' },
];
const managers = ['김민준', '이서연', '박지호', '최수아', '정도윤'].map((name, i) => ({ value: \`E\${i + 1}\`, label: name }));

export default function Form() {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState<string>();

  const save = () => {
    if (!name.trim()) {
      setError('거래처명을 입력하세요.');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setOpen(false);
      setName('');
      setError(undefined);
    }, 800);
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        거래처 등록
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 등록"
        okText="저장"
        onOk={save}
        confirmLoading={saving}
        maskClosable={false}
        width={520}
      >
        <div style={{ display: 'grid', gap: 8 }}>
          <FormField label="거래처명" layout="horizontal" required error={error}>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <FormField label="구분" layout="horizontal">
            <Select options={kinds} defaultValue="B" />
          </FormField>
          <FormField label="담당자" layout="horizontal">
            <Combobox options={managers} placeholder="이름 검색" />
          </FormField>
          <FormField label="거래 시작일" layout="horizontal">
            <DatePicker />
          </FormField>
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput min={0} suffix="원" />
          </FormField>
        </div>
      </Dialog>
    </>
  );
}
`;function be(){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(b,{code:$,label:`대표 예제 코드`,children:(0,A.jsx)(Q,{})}),(0,A.jsxs)(S,{id:`usage`,title:`사용법`,children:[(0,A.jsx)(re,{label:`가져오기 코드`,code:`import { Dialog } from '@kbiz-ui/react';`}),(0,A.jsxs)(`p`,{children:[`Ant Design의 Modal처럼 `,(0,A.jsx)(`code`,{children:`open`}),`으로 열고 닫습니다. Esc·바깥 클릭·X 버튼·취소 버튼은 모두 `,(0,A.jsx)(`code`,{children:`onClose`}),`를 부르므로, 그 안에서`,` `,(0,A.jsx)(`code`,{children:`open`}),`을 `,(0,A.jsx)(`code`,{children:`false`}),`로 바꿉니다. 확인 버튼은 `,(0,A.jsx)(`code`,{children:`onOk`}),`를 부르며 자동으로 닫지 않습니다(검증 실패 시 열어 두기 위해).`]})]}),(0,A.jsxs)(S,{id:`examples`,title:`예제`,children:[(0,A.jsxs)(C,{id:`confirm`,title:`삭제 확인`,children:[(0,A.jsxs)(`p`,{children:[`짧은 확인 문구는 `,(0,A.jsx)(`code`,{children:`description`}),`으로 주면 화면 읽기 프로그램이 제목과 함께 읽습니다. 되돌릴 수 없는 동작은 `,(0,A.jsx)(`code`,{children:`okDanger`}),`를 씁니다.`]}),(0,A.jsx)(b,{code:he,label:`삭제 확인 예제 코드`,children:(0,A.jsx)(me,{})})]}),(0,A.jsxs)(C,{id:`form`,title:`등록 폼`,children:[(0,A.jsxs)(`p`,{children:[`입력 중인 내용을 실수로 잃지 않도록 `,(0,A.jsxs)(`code`,{children:[`maskClosable=`,`{false}`]}),`로 바깥 클릭 닫기를 끕니다. 저장 중에는 `,(0,A.jsx)(`code`,{children:`confirmLoading`}),`을 줍니다. 빈 칸으로 저장을 눌러 보세요.`]}),(0,A.jsx)(b,{code:$,label:`등록 폼 예제 코드`,children:(0,A.jsx)(Q,{})})]}),(0,A.jsxs)(C,{id:`footer`,title:`하단 버튼 바꾸기`,children:[(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`code`,{children:`footer`}),`에 버튼을 직접 넣습니다. `,(0,A.jsxs)(`code`,{children:[`footer=`,`{null}`]}),`이면 하단 영역을 숨깁니다.`]}),(0,A.jsx)(b,{code:_e,label:`하단 버튼 예제 코드`,children:(0,A.jsx)(ge,{})})]})]}),(0,A.jsxs)(S,{id:`accessibility`,title:`접근성`,children:[(0,A.jsxs)(`p`,{children:[`WAI-ARIA 모달 대화상자 패턴을 따릅니다. `,(0,A.jsx)(`code`,{children:`role="dialog"`}),`와 `,(0,A.jsx)(`code`,{children:`aria-modal`}),`을 가지며 제목이 이름이 됩니다.`]}),(0,A.jsx)(w,{rows:[[`Tab / Shift + Tab`,`대화상자 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.`],[`Esc`,"대화상자를 닫습니다(`onClose`)."]]}),(0,A.jsxs)(`ul`,{children:[(0,A.jsx)(`li`,{children:`열리면 대화상자 안 첫 요소로 포커스가 이동하고, 닫히면 연 버튼으로 돌아갑니다.`}),(0,A.jsx)(`li`,{children:`열려 있는 동안 뒤쪽 화면은 스크롤되지 않고 화면 읽기 프로그램에서도 숨겨집니다.`}),(0,A.jsx)(`li`,{children:`닫기(X) 버튼의 이름은 "닫기"입니다.`})]})]}),(0,A.jsx)(S,{id:`api`,title:`API`,children:(0,A.jsx)(x,{component:Z,element:null})})]})}export{be as default};