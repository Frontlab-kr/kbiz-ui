import{C as e,D as t,S as n,T as r,b as i,c as a,d as o,f as s,g as c,h as l,k as u,l as d,p as f,s as p,w as m,y as h}from"./index-ChPfsWow.js";import{t as g}from"./dist-CDpTSlE3.js";import{i as _,n as v,t as y}from"./dist-VQLemE-e.js";import{n as b,r as ee,t as x}from"./es2015-MBTQ2VI4.js";import{t as te}from"./CodeBlock-ClsOJKUk.js";import{n as S,t as ne}from"./PropsTable-CrTzBior.js";import{n as C,r as w,t as T}from"./DocPage-D1rRlwbM.js";import{t as E}from"./FormField-DA4NFJMi.js";import{t as D}from"./Input-B5du5eX2.js";import{t as re}from"./NumberInput-DuDaeiyt.js";var O=u(t(),1),k=m(),A=Object.defineProperty,j=(e,t)=>A(e,`name`,{value:t,configurable:!0}),M=`Dialog`,[N,ie]=c(M),[ae,P]=N(M),oe=j(e=>{let{__scopeDialog:t,children:n,open:r,defaultOpen:i,onOpenChange:a,modal:o=!0}=e,c=O.useRef(null),l=O.useRef(null),{nodes:u,registry:d}=_(),[f,p]=s({prop:r,defaultProp:i??!1,onChange:a,caller:M}),[m,h]=O.useState(0),[v,y]=O.useState(0);return(0,k.jsx)(ae,{scope:t,triggerRef:c,contentRef:l,contentId:g(),titleId:g(),descriptionId:g(),titlePresent:m>0,descriptionPresent:v>0,setTitleCount:h,setDescriptionCount:y,open:f,onOpenChange:p,onOpenToggle:O.useCallback(()=>p(e=>!e),[p]),modal:o,branchNodes:u,branchRegistry:d,children:n})},`Dialog`),F=`DialogPortal`,[I,L]=N(F,{forceMount:void 0}),R=j(e=>{let{__scopeDialog:t,forceMount:n,children:r,container:i}=e,a=P(F,t);return(0,k.jsx)(I,{scope:t,forceMount:n,children:O.Children.map(r,e=>(0,k.jsx)(o,{present:n||a.open,children:(0,k.jsx)(p,{asChild:!0,container:i,children:e})}))})},`DialogPortal`),z=`DialogOverlay`,B=O.forwardRef(j(function(e,t){let n=L(z,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=P(z,e.__scopeDialog);return a.modal?(0,k.jsx)(o,{present:r||a.open,children:(0,k.jsx)(H,{...i,ref:t})}):null},`DialogOverlay`)),V=i(`DialogOverlay.RemoveScroll`),H=O.forwardRef(j(function(e,t){let{__scopeDialog:r,...i}=e,a=P(z,r),o=d(),s=n(t,o);return(0,k.jsx)(b,{as:V,allowPinchZoom:!0,shards:O.useMemo(()=>[a.contentRef,...a.branchNodes.map(e=>({current:e}))],[a.contentRef,a.branchNodes]),children:(0,k.jsx)(h.div,{"data-state":Y(a.open),...i,ref:s,style:{pointerEvents:`auto`,...i.style}})})},`DialogOverlayImpl`)),U=`DialogContent`,W=O.forwardRef(j(function(e,t){let n=L(U,e.__scopeDialog),{forceMount:r=n.forceMount,...i}=e,a=P(U,e.__scopeDialog);return(0,k.jsx)(o,{present:r||a.open,children:a.modal?(0,k.jsx)(G,{...i,ref:t}):(0,k.jsx)(K,{...i,ref:t})})},`DialogContent`)),G=O.forwardRef(j(function(e,t){let r=P(U,e.__scopeDialog),i=O.useRef(null),a=n(t,r.contentRef,i);return O.useEffect(()=>{let e=i.current;if(e)return x(e)},[]),(0,k.jsx)(q,{...e,ref:a,trapFocus:r.open,disableOutsidePointerEvents:r.open,onCloseAutoFocus:f(e.onCloseAutoFocus,e=>{e.preventDefault(),r.triggerRef.current?.focus()}),onPointerDownOutside:f(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,n=t.button===0&&t.ctrlKey===!0;(t.button===2||n)&&e.preventDefault()}),onFocusOutside:f(e.onFocusOutside,e=>e.preventDefault())})},`DialogContentModal`)),K=O.forwardRef(j(function(e,t){let n=P(U,e.__scopeDialog),r=O.useRef(!1),i=O.useRef(!1);return(0,k.jsx)(q,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(r.current||n.triggerRef.current?.focus(),t.preventDefault()),r.current=!1,i.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(r.current=!0,t.detail.originalEvent.type===`pointerdown`&&(i.current=!0));let a=t.target;n.triggerRef.current?.contains(a)&&t.preventDefault(),t.detail.originalEvent.type===`focusin`&&i.current&&t.preventDefault()}})},`DialogContentNonModal`)),q=O.forwardRef(j(function(e,t){let{__scopeDialog:n,trapFocus:r,onOpenAutoFocus:i,onCloseAutoFocus:o,"aria-describedby":s,children:c,...l}=e,u=P(U,n);return ee(),(0,k.jsx)(v,{registry:u.branchRegistry,children:(0,k.jsx)(y,{asChild:!0,loop:!0,trapped:r,branches:u.branchNodes,onMountAutoFocus:i,onUnmountAutoFocus:o,children:(0,k.jsx)(a,{role:`dialog`,id:u.contentId,"aria-labelledby":u.titlePresent?u.titleId:void 0,"aria-describedby":u.descriptionPresent?J(s,u.descriptionId):s,"data-state":Y(u.open),...l,ref:t,deferPointerDownOutside:!0,onDismiss:()=>u.onOpenChange(!1),children:c})})})},`DialogContentImpl`)),se=O.forwardRef(j(function(e,t){let{__scopeDialog:n,...r}=e,i=P(`DialogTitle`,n),{setTitleCount:a}=i;return l(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,k.jsx)(h.h2,{id:i.titleId,...r,ref:t})},`DialogTitle`)),ce=O.forwardRef(j(function(e,t){let{__scopeDialog:n,...r}=e,i=P(`DialogDescription`,n),{setDescriptionCount:a}=i;return l(()=>(a(e=>e+1),()=>a(e=>e-1)),[a]),(0,k.jsx)(h.p,{id:i.descriptionId,...r,ref:t})},`DialogDescription`)),le=`DialogClose`,ue=O.forwardRef(j(function(e,t){let{__scopeDialog:n,...r}=e,i=P(le,n);return(0,k.jsx)(h.button,{type:`button`,...r,ref:t,onClick:f(e.onClick,()=>i.onOpenChange(!1))})},`DialogClose`));function J(...e){let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of String(n).trim().split(/\s+/))e&&t.add(e);return t.size>0?Array.from(t).join(` `):void 0}j(J,`concatAriaDescribedby`);function Y(e){return e?`open`:`closed`}j(Y,`getState`);var X={overlay:`kb-Dialog-overlay`,content:`kb-Dialog-content`,header:`kb-Dialog-header`,title:`kb-Dialog-title`,close:`kb-Dialog-close`,body:`kb-Dialog-body`,description:`kb-Dialog-description`,footer:`kb-Dialog-footer`};function Z({open:t,onClose:n,title:i,children:a,footer:o,onOk:s,okText:c=`확인`,cancelText:l=`취소`,okDanger:u=!1,confirmLoading:d=!1,width:f=480,closable:p=!0,maskClosable:m=!0,description:h,className:g,style:_}){let v=(0,O.useRef)(null),y=(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(e,{onClick:()=>n?.(),children:l}),(0,k.jsx)(e,{type:`primary`,danger:u,loading:d,onClick:s,children:c})]});return(0,k.jsx)(oe,{open:t,onOpenChange:e=>!e&&n?.(),children:(0,k.jsxs)(R,{children:[(0,k.jsx)(B,{className:X.overlay}),(0,k.jsxs)(W,{className:r(X.content,g),style:{..._,width:typeof f==`number`?`${f}px`:f},...h?{}:{"aria-describedby":void 0},onOpenAutoFocus:()=>{v.current=document.activeElement instanceof HTMLElement?document.activeElement:null},onCloseAutoFocus:e=>{let t=v.current;t&&t.isConnected&&(e.preventDefault(),t.focus())},onPointerDownOutside:e=>{m||e.preventDefault()},onInteractOutside:e=>{m||e.preventDefault()},children:[(0,k.jsxs)(`div`,{className:X.header,children:[(0,k.jsx)(se,{className:X.title,children:i}),p&&(0,k.jsx)(ue,{className:X.close,"aria-label":`닫기`,children:(0,k.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,k.jsx)(`path`,{d:`m2 2 8 8m0-8-8 8`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})})]}),(0,k.jsxs)(`div`,{className:X.body,children:[h&&(0,k.jsx)(ce,{className:X.description,children:h}),a]}),o!==null&&(0,k.jsx)(`div`,{className:X.footer,children:o===void 0?y:o})]})]})})}try{Z.displayName=`Dialog`,Z.__docgenInfo={description:`모달 대화상자. 삭제 확인, 팝업 등록 폼, 상세 보기에 쓴다.

열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 버튼으로 돌아간다.`,displayName:`Dialog`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,methods:[],props:{open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`열림 여부`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"닫기 요청(Esc, 바깥 클릭, X 버튼, 취소 버튼). 이 안에서 `open`을 `false`로 바꾼다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`(() => void)`}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`제목. 화면 읽기 프로그램이 대화상자 이름으로 읽는다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},footer:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"하단 버튼 영역. 기본은 취소·확인 버튼이다. `null`이면 하단 영역을 숨긴다.",name:`footer`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},onOk:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 누를 때`,name:`onOk`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`((e: MouseEvent<HTMLButtonElement, MouseEvent>) => void)`}},okText:{defaultValue:{value:`확인`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 글자.`,name:`okText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'확인'`},type:{name:`ReactNode`}},cancelText:{defaultValue:{value:`취소`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`취소 버튼 글자.`,name:`cancelText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'취소'`},type:{name:`ReactNode`}},okDanger:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 위험 동작(삭제 등)으로 표시`,name:`okDanger`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},confirmLoading:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 처리 중 표시`,name:`confirmLoading`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},width:{defaultValue:{value:480},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`너비. 숫자는 px.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`480`},type:{name:`string | number`}},closable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`오른쪽 위 닫기(X) 버튼.`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},maskClosable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다.",name:`maskClosable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용 설명. 짧은 확인 문구는 이것으로 주면 화면 읽기 프로그램이 함께 읽는다.`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function de(){let[t,n]=(0,O.useState)(!1),[r,i]=(0,O.useState)(``);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(e,{danger:!0,onClick:()=>n(!0),children:`삭제`}),(0,k.jsx)(Z,{open:t,onClose:()=>n(!1),title:`거래처 삭제`,description:`선택한 거래처 2건을 삭제합니다. 삭제한 뒤에는 되돌릴 수 없습니다.`,okText:`삭제`,okDanger:!0,width:400,onOk:()=>{n(!1),i(`2건을 삭제했습니다.`)}}),(0,k.jsx)(`p`,{role:`status`,style:{margin:0},children:r})]})}var fe=`import { Button, Dialog } from '@kbiz-ui/react';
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
`;function pe(){let[t,n]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(e,{onClick:()=>n(!0),children:`결재 의견`}),(0,k.jsx)(Z,{open:t,onClose:()=>n(!1),title:`결재 의견`,footer:(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(e,{onClick:()=>n(!1),children:`닫기`}),(0,k.jsx)(e,{danger:!0,onClick:()=>n(!1),children:`반려`}),(0,k.jsx)(e,{type:`primary`,onClick:()=>n(!1),children:`승인`})]}),children:(0,k.jsx)(`p`,{style:{margin:0},children:`2026년 12월 구매 요청서 (요청자: 김민수)`})})]})}var me=`import { Button, Dialog } from '@kbiz-ui/react';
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
`;function Q(){let[t,n]=(0,O.useState)(!1),[r,i]=(0,O.useState)(!1),[a,o]=(0,O.useState)(``),[s,c]=(0,O.useState)();return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(e,{type:`primary`,onClick:()=>n(!0),children:`거래처 등록`}),(0,k.jsx)(Z,{open:t,onClose:()=>n(!1),title:`거래처 등록`,okText:`저장`,onOk:()=>{a.trim()?(i(!0),setTimeout(()=>{i(!1),n(!1),o(``),c(void 0)},800)):c(`거래처명을 입력하세요.`)},confirmLoading:r,maskClosable:!1,width:520,children:(0,k.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,k.jsx)(E,{label:`거래처명`,layout:`horizontal`,required:!0,error:s,children:(0,k.jsx)(D,{value:a,onChange:e=>o(e.target.value)})}),(0,k.jsx)(E,{label:`여신 한도`,layout:`horizontal`,children:(0,k.jsx)(re,{min:0,suffix:`원`})})]})})]})}var $=`import { Button, Dialog, FormField, Input, NumberInput } from '@kbiz-ui/react';
import { useState } from 'react';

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
          <FormField label="여신 한도" layout="horizontal">
            <NumberInput min={0} suffix="원" />
          </FormField>
        </div>
      </Dialog>
    </>
  );
}
`;function he(){return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(S,{code:$,label:`대표 예제 코드`,children:(0,k.jsx)(Q,{})}),(0,k.jsxs)(C,{id:`usage`,title:`사용법`,children:[(0,k.jsx)(te,{label:`가져오기 코드`,code:`import { Dialog } from '@kbiz-ui/react';`}),(0,k.jsxs)(`p`,{children:[`Ant Design의 Modal처럼 `,(0,k.jsx)(`code`,{children:`open`}),`으로 열고 닫습니다. Esc·바깥 클릭·X 버튼·취소 버튼은 모두 `,(0,k.jsx)(`code`,{children:`onClose`}),`를 부르므로, 그 안에서`,` `,(0,k.jsx)(`code`,{children:`open`}),`을 `,(0,k.jsx)(`code`,{children:`false`}),`로 바꿉니다. 확인 버튼은 `,(0,k.jsx)(`code`,{children:`onOk`}),`를 부르며 자동으로 닫지 않습니다(검증 실패 시 열어 두기 위해).`]})]}),(0,k.jsxs)(C,{id:`examples`,title:`예제`,children:[(0,k.jsxs)(w,{id:`confirm`,title:`삭제 확인`,children:[(0,k.jsxs)(`p`,{children:[`짧은 확인 문구는 `,(0,k.jsx)(`code`,{children:`description`}),`으로 주면 화면 읽기 프로그램이 제목과 함께 읽습니다. 되돌릴 수 없는 동작은 `,(0,k.jsx)(`code`,{children:`okDanger`}),`를 씁니다.`]}),(0,k.jsx)(S,{code:fe,label:`삭제 확인 예제 코드`,children:(0,k.jsx)(de,{})})]}),(0,k.jsxs)(w,{id:`form`,title:`등록 폼`,children:[(0,k.jsxs)(`p`,{children:[`입력 중인 내용을 실수로 잃지 않도록 `,(0,k.jsxs)(`code`,{children:[`maskClosable=`,`{false}`]}),`로 바깥 클릭 닫기를 끕니다. 저장 중에는 `,(0,k.jsx)(`code`,{children:`confirmLoading`}),`을 줍니다. 빈 칸으로 저장을 눌러 보세요.`]}),(0,k.jsx)(S,{code:$,label:`등록 폼 예제 코드`,children:(0,k.jsx)(Q,{})})]}),(0,k.jsxs)(w,{id:`footer`,title:`하단 버튼 바꾸기`,children:[(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`code`,{children:`footer`}),`에 버튼을 직접 넣습니다. `,(0,k.jsxs)(`code`,{children:[`footer=`,`{null}`]}),`이면 하단 영역을 숨깁니다.`]}),(0,k.jsx)(S,{code:me,label:`하단 버튼 예제 코드`,children:(0,k.jsx)(pe,{})})]})]}),(0,k.jsxs)(C,{id:`accessibility`,title:`접근성`,children:[(0,k.jsxs)(`p`,{children:[`WAI-ARIA 모달 대화상자 패턴을 따릅니다. `,(0,k.jsx)(`code`,{children:`role="dialog"`}),`와 `,(0,k.jsx)(`code`,{children:`aria-modal`}),`을 가지며 제목이 이름이 됩니다.`]}),(0,k.jsx)(T,{rows:[[`Tab / Shift + Tab`,`대화상자 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.`],[`Esc`,"대화상자를 닫습니다(`onClose`)."]]}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`열리면 대화상자 안 첫 요소로 포커스가 이동하고, 닫히면 연 버튼으로 돌아갑니다.`}),(0,k.jsx)(`li`,{children:`열려 있는 동안 뒤쪽 화면은 스크롤되지 않고 화면 읽기 프로그램에서도 숨겨집니다.`}),(0,k.jsx)(`li`,{children:`닫기(X) 버튼의 이름은 "닫기"입니다.`})]})]}),(0,k.jsx)(C,{id:`api`,title:`API`,children:(0,k.jsx)(ne,{component:Z,element:null})})]})}export{he as default};