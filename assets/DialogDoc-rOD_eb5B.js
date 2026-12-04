import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,i as r,n as i,o as a,r as o,s,t as c}from"./Dialog.module-j619J0hf.js";import{Ivn as l,Mvn as u,Nvn as d,Pvn as f}from"./index-BxVuiEI_.js";import{t as p}from"./CodeBlock-DwlOXqPB.js";import{t as m}from"./Demo-Cm1eP0ie.js";import{n as h,r as g,t as _}from"./DocPage-CAHIGnGl.js";import{t as v}from"./PropsTable-B0MEPH69.js";import{t as y}from"./FormField-BWWF_SX6.js";import{t as b}from"./Input-BSSgULh0.js";import{t as x}from"./Combobox-OUHuna8y.js";import{t as S}from"./DatePicker-C-N-BBj-.js";import{t as C}from"./NumberInput-DC4fGqeb.js";import{t as w}from"./Select-e8mAPbHN.js";var T=e(l(),1),E=d();function D({open:e,onClose:l,title:d,children:p,footer:m,onOk:h,okText:g=`확인`,cancelText:_=`취소`,okDanger:v=!1,confirmLoading:y=!1,width:b=480,closable:x=!0,maskClosable:S=!0,description:C,draggable:w=!1,className:D,style:O}){let k=(0,T.useRef)(null),A=(0,T.useRef)(null),[j,M]=(0,T.useState)({x:0,y:0}),N=(0,T.useRef)(null);(0,T.useEffect)(()=>{e&&M({x:0,y:0})},[e]);let P=e=>{w&&e.button===0&&A.current&&(e.target.closest(`button, a, input, select, textarea`)||(e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId),N.current={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,base:j,rect:A.current.getBoundingClientRect()}))},F=e=>{let t=N.current;if(!t||t.pointerId!==e.pointerId)return;let n=Math.min(Math.max(e.clientX-t.startX,-t.rect.left),window.innerWidth-t.rect.right),r=Math.min(Math.max(e.clientY-t.startY,-t.rect.top),window.innerHeight-t.rect.bottom);M({x:t.base.x+n,y:t.base.y+r})},I=e=>{N.current?.pointerId===e.pointerId&&(N.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId))},L=(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{onClick:()=>l?.(),children:_}),(0,E.jsx)(u,{type:`primary`,danger:v,loading:y,onClick:h,children:g})]});return(0,E.jsx)(i,{open:e,onOpenChange:e=>!e&&l?.(),children:(0,E.jsxs)(s,{children:[(0,E.jsx)(a,{className:c.overlay}),(0,E.jsxs)(r,{ref:A,className:f(c.content,D),style:{...O,width:typeof b==`number`?`${b}px`:b,...j.x||j.y?{top:`${j.y}px`,bottom:`${-j.y}px`,left:`${j.x}px`,right:`${-j.x}px`}:{}},...C?{}:{"aria-describedby":void 0},onOpenAutoFocus:e=>{k.current=document.activeElement instanceof HTMLElement?document.activeElement:null;let t=A.current?.querySelector(`.${c.body}`)?.querySelector(`input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [role="combobox"]:not([aria-disabled="true"]), [autofocus]`);t&&(e.preventDefault(),t.focus())},onCloseAutoFocus:e=>{let t=k.current;t&&t.isConnected&&(e.preventDefault(),t.focus())},onPointerDownOutside:e=>{S||e.preventDefault()},onInteractOutside:e=>{S||e.preventDefault()},children:[(0,E.jsxs)(`div`,{className:f(c.header,w&&c.draggable),onPointerDown:P,onPointerMove:F,onPointerUp:I,onPointerCancel:I,children:[(0,E.jsx)(n,{className:c.title,children:d}),x&&(0,E.jsx)(o,{className:c.close,"aria-label":`닫기`,children:(0,E.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,E.jsx)(`path`,{d:`m2 2 8 8m0-8-8 8`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})})]}),(0,E.jsxs)(`div`,{className:c.body,children:[C&&(0,E.jsx)(t,{className:c.description,children:C}),p]}),m!==null&&(0,E.jsx)(`div`,{className:c.footer,children:m===void 0?L:m})]})]})})}try{D.displayName=`Dialog`,D.__docgenInfo={description:`모달 대화상자. 삭제 확인, 팝업 등록 폼, 상세 보기에 쓴다.

열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 버튼으로 돌아간다.`,displayName:`Dialog`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,methods:[],props:{open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`열림 여부`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"닫기 요청(Esc, 바깥 클릭, X 버튼, 취소 버튼). 이 안에서 `open`을 `false`로 바꾼다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`(() => void)`}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`제목. 화면 읽기 프로그램이 대화상자 이름으로 읽는다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},footer:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"하단 버튼 영역. 기본은 취소·확인 버튼이다. `null`이면 하단 영역을 숨긴다.",name:`footer`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},onOk:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 누를 때`,name:`onOk`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`((e: MouseEvent<HTMLButtonElement, MouseEvent>) => void)`}},okText:{defaultValue:{value:`확인`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 글자.`,name:`okText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'확인'`},type:{name:`ReactNode`}},cancelText:{defaultValue:{value:`취소`},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`취소 버튼 글자.`,name:`cancelText`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`'취소'`},type:{name:`ReactNode`}},okDanger:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼을 위험 동작(삭제 등)으로 표시`,name:`okDanger`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},confirmLoading:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`확인 버튼 처리 중 표시`,name:`confirmLoading`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},width:{defaultValue:{value:480},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`너비. 숫자는 px.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`480`},type:{name:`string | number`}},closable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`오른쪽 위 닫기(X) 버튼.`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},maskClosable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:"바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다.",name:`maskClosable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`내용 설명. 짧은 확인 문구는 이것으로 주면 화면 읽기 프로그램이 함께 읽는다.`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`ReactNode`}},draggable:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:`제목 영역을 끌어 대화상자를 옮길 수 있게 한다(뒤의 화면을 보며 입력할 때). 다시 열면 가운데로 돌아온다.`,name:`draggable`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Dialog/Dialog.tsx`,name:`DialogProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function O(){let[e,t]=(0,T.useState)(!1),[n,r]=(0,T.useState)(``);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{danger:!0,onClick:()=>t(!0),children:`삭제`}),(0,E.jsx)(D,{open:e,onClose:()=>t(!1),title:`거래처 삭제`,description:`선택한 거래처 2건을 삭제합니다. 삭제한 뒤에는 되돌릴 수 없습니다.`,okText:`삭제`,okDanger:!0,width:400,onOk:()=>{t(!1),r(`2건을 삭제했습니다.`)}}),(0,E.jsx)(`p`,{role:`status`,style:{margin:0},children:n})]})}var k=`import { Button, Dialog } from '@kbiz-ui/react';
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
`;function A(){let[e,t]=(0,T.useState)(!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{onClick:()=>t(!0),children:`메모 입력`}),(0,E.jsx)(D,{open:e,onClose:()=>t(!1),title:`거래처 메모`,draggable:!0,maskClosable:!1,width:400,okText:`저장`,onOk:()=>t(!1),children:(0,E.jsx)(y,{label:`메모`,children:(0,E.jsx)(b,{placeholder:`제목 영역을 끌어 옮겨 보세요`})})})]})}var j=`import { Button, Dialog, FormField, Input } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Draggable() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>메모 입력</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="거래처 메모"
        draggable
        maskClosable={false}
        width={400}
        okText="저장"
        onOk={() => setOpen(false)}
      >
        <FormField label="메모">
          <Input placeholder="제목 영역을 끌어 옮겨 보세요" />
        </FormField>
      </Dialog>
    </>
  );
}
`;function M(){let[e,t]=(0,T.useState)(!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{onClick:()=>t(!0),children:`결재 의견`}),(0,E.jsx)(D,{open:e,onClose:()=>t(!1),title:`결재 의견`,footer:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{onClick:()=>t(!1),children:`닫기`}),(0,E.jsx)(u,{danger:!0,onClick:()=>t(!1),children:`반려`}),(0,E.jsx)(u,{type:`primary`,onClick:()=>t(!1),children:`승인`})]}),children:(0,E.jsx)(`p`,{style:{margin:0},children:`2026년 12월 구매 요청서 (요청자: 김민수)`})})]})}var N=`import { Button, Dialog } from '@kbiz-ui/react';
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
`,P=[{value:`B`,label:`법인`},{value:`P`,label:`개인`},{value:`S`,label:`간이`}],F=[`김민준`,`이서연`,`박지호`,`최수아`,`정도윤`].map((e,t)=>({value:`E${t+1}`,label:e}));function I(){let[e,t]=(0,T.useState)(!1),[n,r]=(0,T.useState)(!1),[i,a]=(0,T.useState)(``),[o,s]=(0,T.useState)();return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(u,{type:`primary`,onClick:()=>t(!0),children:`거래처 등록`}),(0,E.jsx)(D,{open:e,onClose:()=>t(!1),title:`거래처 등록`,okText:`저장`,onOk:()=>{i.trim()?(r(!0),setTimeout(()=>{r(!1),t(!1),a(``),s(void 0)},800)):s(`거래처명을 입력하세요.`)},confirmLoading:n,maskClosable:!1,width:520,children:(0,E.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,E.jsx)(y,{label:`거래처명`,layout:`horizontal`,required:!0,error:o,children:(0,E.jsx)(b,{value:i,onChange:e=>a(e.target.value)})}),(0,E.jsx)(y,{label:`구분`,layout:`horizontal`,children:(0,E.jsx)(w,{options:P,defaultValue:`B`})}),(0,E.jsx)(y,{label:`담당자`,layout:`horizontal`,children:(0,E.jsx)(x,{options:F,placeholder:`이름 검색`})}),(0,E.jsx)(y,{label:`거래 시작일`,layout:`horizontal`,children:(0,E.jsx)(S,{})}),(0,E.jsx)(y,{label:`여신 한도`,layout:`horizontal`,children:(0,E.jsx)(C,{min:0,suffix:`원`})})]})})]})}var L=`import { Button, Combobox, DatePicker, Dialog, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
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
`;function R(){return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(m,{code:L,label:`대표 예제 코드`,children:(0,E.jsx)(I,{})}),(0,E.jsxs)(h,{id:`usage`,title:`사용법`,children:[(0,E.jsx)(p,{label:`가져오기 코드`,code:`import { Dialog } from '@kbiz-ui/react';`}),(0,E.jsxs)(`p`,{children:[`Ant Design의 Modal처럼 `,(0,E.jsx)(`code`,{children:`open`}),`으로 열고 닫습니다. Esc·바깥 클릭·X 버튼·취소 버튼은 모두 `,(0,E.jsx)(`code`,{children:`onClose`}),`를 부르므로, 그 안에서`,` `,(0,E.jsx)(`code`,{children:`open`}),`을 `,(0,E.jsx)(`code`,{children:`false`}),`로 바꿉니다. 확인 버튼은 `,(0,E.jsx)(`code`,{children:`onOk`}),`를 부르며 자동으로 닫지 않습니다(검증 실패 시 열어 두기 위해).`]})]}),(0,E.jsxs)(h,{id:`examples`,title:`예제`,children:[(0,E.jsxs)(g,{id:`confirm`,title:`삭제 확인`,children:[(0,E.jsxs)(`p`,{children:[`짧은 확인 문구는 `,(0,E.jsx)(`code`,{children:`description`}),`으로 주면 화면 읽기 프로그램이 제목과 함께 읽습니다. 되돌릴 수 없는 동작은 `,(0,E.jsx)(`code`,{children:`okDanger`}),`를 씁니다.`]}),(0,E.jsx)(m,{code:k,label:`삭제 확인 예제 코드`,children:(0,E.jsx)(O,{})})]}),(0,E.jsxs)(g,{id:`form`,title:`등록 폼`,children:[(0,E.jsxs)(`p`,{children:[`입력 중인 내용을 실수로 잃지 않도록 `,(0,E.jsxs)(`code`,{children:[`maskClosable=`,`{false}`]}),`로 바깥 클릭 닫기를 끕니다. 저장 중에는 `,(0,E.jsx)(`code`,{children:`confirmLoading`}),`을 줍니다. 빈 칸으로 저장을 눌러 보세요.`]}),(0,E.jsx)(m,{code:L,label:`등록 폼 예제 코드`,children:(0,E.jsx)(I,{})})]}),(0,E.jsxs)(g,{id:`footer`,title:`하단 버튼 바꾸기`,children:[(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`code`,{children:`footer`}),`에 버튼을 직접 넣습니다. `,(0,E.jsxs)(`code`,{children:[`footer=`,`{null}`]}),`이면 하단 영역을 숨깁니다.`]}),(0,E.jsx)(m,{code:N,label:`하단 버튼 예제 코드`,children:(0,E.jsx)(M,{})})]}),(0,E.jsxs)(g,{id:`draggable`,title:`끌어 옮기기`,children:[(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`code`,{children:`draggable`}),`이면 제목 영역을 끌어 대화상자를 옮길 수 있습니다. 뒤쪽 목록을 보면서 입력할 때 씁니다. 화면 밖으로는 나가지 않고, 다시 열면 가운데로 돌아옵니다.`]}),(0,E.jsx)(m,{code:j,label:`끌어 옮기기 예제 코드`,children:(0,E.jsx)(A,{})})]})]}),(0,E.jsxs)(h,{id:`accessibility`,title:`접근성`,children:[(0,E.jsxs)(`p`,{children:[`WAI-ARIA 모달 대화상자 패턴을 따릅니다. `,(0,E.jsx)(`code`,{children:`role="dialog"`}),`와 `,(0,E.jsx)(`code`,{children:`aria-modal`}),`을 가지며 제목이 이름이 됩니다.`]}),(0,E.jsx)(_,{rows:[[`Tab / Shift + Tab`,`대화상자 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.`],[`Esc`,"대화상자를 닫습니다(`onClose`)."]]}),(0,E.jsxs)(`ul`,{children:[(0,E.jsx)(`li`,{children:`열리면 대화상자 안 첫 요소로 포커스가 이동하고, 닫히면 연 버튼으로 돌아갑니다.`}),(0,E.jsx)(`li`,{children:`열려 있는 동안 뒤쪽 화면은 스크롤되지 않고 화면 읽기 프로그램에서도 숨겨집니다.`}),(0,E.jsx)(`li`,{children:`닫기(X) 버튼의 이름은 "닫기"입니다.`}),(0,E.jsx)(`li`,{children:`끌어 옮기기는 마우스·터치 전용 보조 기능입니다. 옮기지 않아도 모든 내용을 쓸 수 있습니다.`})]})]}),(0,E.jsx)(h,{id:`api`,title:`API`,children:(0,E.jsx)(v,{component:D,element:null})})]})}export{R as default};