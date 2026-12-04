import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,i as r,n as i,o as a,r as o,s,t as c}from"./Dialog.module-j619J0hf.js";import{Ivn as l,Mvn as u,Nvn as d,Pvn as f,dvn as p,fvn as m,pvn as h}from"./index-BxVuiEI_.js";import{t as g}from"./CodeBlock-DwlOXqPB.js";import{t as _}from"./Demo-Cm1eP0ie.js";import{n as v,r as y,t as b}from"./DocPage-CAHIGnGl.js";import{t as x}from"./PropsTable-B0MEPH69.js";import{t as S}from"./Descriptions-DLMdl9IC.js";import{t as C}from"./FormField-BWWF_SX6.js";import{t as w}from"./Textarea-BzSWdm4z.js";import{t as T}from"./Combobox-OUHuna8y.js";import{t as E}from"./DatePicker-C-N-BBj-.js";import{t as D}from"./Input-BSSgULh0.js";import{t as O}from"./NumberInput-DC4fGqeb.js";import{t as k}from"./Select-e8mAPbHN.js";import{t as A}from"./Tag-CCWulJtZ.js";var j={content:`kb-Drawer-content`,right:`kb-Drawer-right`,"kb-drawer-in-right":`kb-Drawer-kb-drawer-in-right`,left:`kb-Drawer-left`,"kb-drawer-in-left":`kb-Drawer-kb-drawer-in-left`,extra:`kb-Drawer-extra`},M=e(l(),1),N=d();function P({open:e,onClose:l,title:u,children:d,footer:p,extra:m,placement:h=`right`,width:g=480,closable:_=!0,maskClosable:v=!0,description:y,className:b,style:x}){let S=(0,M.useRef)(null);return(0,N.jsx)(i,{open:e,onOpenChange:e=>!e&&l?.(),children:(0,N.jsxs)(s,{children:[(0,N.jsx)(a,{className:c.overlay}),(0,N.jsxs)(r,{className:f(j.content,j[h],b),style:{...x,width:typeof g==`number`?`${g}px`:g},...y?{}:{"aria-describedby":void 0},onOpenAutoFocus:()=>{S.current=document.activeElement instanceof HTMLElement?document.activeElement:null},onCloseAutoFocus:e=>{let t=S.current;t&&t.isConnected&&(e.preventDefault(),t.focus())},onPointerDownOutside:e=>{v||e.preventDefault()},onInteractOutside:e=>{v||e.preventDefault()},children:[(0,N.jsxs)(`div`,{className:c.header,children:[(0,N.jsx)(n,{className:c.title,children:u}),m!=null&&(0,N.jsx)(`div`,{className:j.extra,children:m}),_&&(0,N.jsx)(o,{className:c.close,"aria-label":`닫기`,children:(0,N.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,N.jsx)(`path`,{d:`m2 2 8 8m0-8-8 8`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})})})]}),(0,N.jsxs)(`div`,{className:c.body,children:[y&&(0,N.jsx)(t,{className:c.description,children:y}),d]}),p!=null&&(0,N.jsx)(`div`,{className:c.footer,children:p})]})]})})}try{P.displayName=`Drawer`,P.__docgenInfo={description:`화면 옆에서 나오는 패널. 목록을 보면서 한 건의 상세를 확인·수정할 때 쓴다.

모달이다. 열리면 포커스가 안으로 들어가고 갇히며, 닫히면 연 요소로 돌아간다.
안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜬다.`,displayName:`Drawer`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,methods:[],props:{open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`열림 여부`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!0,tags:{},type:{name:`boolean`}},onClose:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:"닫기 요청(Esc, 바깥 클릭, X 버튼). 이 안에서 `open`을 `false`로 바꾼다.",name:`onClose`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`(() => void)`}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`제목. 화면 낭독기가 패널 이름으로 읽는다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`내용`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},footer:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`하단 영역(버튼 등). 없으면 하단 영역을 그리지 않는다.`,name:`footer`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},extra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`제목 오른쪽 영역(버튼 등)`,name:`extra`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},placement:{defaultValue:{value:`right`},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`나오는 쪽`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`'right'`},type:{name:`enum`,raw:`DrawerPlacement`,value:[{value:`"left"`},{value:`"right"`}]}},width:{defaultValue:{value:480},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`너비. 숫자는 px. 화면보다 넓으면 화면에 맞춘다.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`480`},type:{name:`string | number`}},closable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`오른쪽 위 닫기(X) 버튼`,name:`closable`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},maskClosable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:"바깥(배경)을 누르면 닫기. 입력 중인 폼은 `false`를 권장한다.",name:`maskClosable`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:`내용 설명. 화면 낭독기가 제목과 함께 읽는다.`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Drawer/Drawer.tsx`,name:`DrawerProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function F(){let[e,t]=(0,M.useState)(!1),[n,r]=(0,M.useState)(``),[i,a]=(0,M.useState)(),[o,s]=(0,M.useState)(`대기`),c=()=>{t(!1),r(``),a(void 0)},l=e=>{e===`반려`&&!n.trim()?a(`반려 사유를 입력하세요.`):(s(e),c())};return(0,N.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,N.jsx)(u,{onClick:()=>t(!0),children:`구매 요청 결재`}),(0,N.jsxs)(`span`,{children:[`결재 결과: `,o]}),(0,N.jsx)(P,{open:e,onClose:c,title:`구매 요청 결재 — PR-2612-0007`,width:440,maskClosable:!1,footer:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{danger:!0,onClick:()=>l(`반려`),children:`반려`}),(0,N.jsx)(u,{type:`primary`,onClick:()=>l(`승인`),children:`승인`})]}),children:(0,N.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,N.jsx)(S,{column:1,size:`small`,items:[{key:`req`,label:`요청자`,children:`이서연 (구매팀)`},{key:`item`,label:`품목`,children:`노트북 14인치 외 2건`},{key:`amount`,label:`요청 금액`,children:`4,860,000원`},{key:`due`,label:`납기 희망일`,children:`2026.12.18(금)`}]}),(0,N.jsx)(C,{label:`결재 의견`,error:i,help:`반려할 때는 사유가 필요합니다.`,children:(0,N.jsx)(w,{value:n,onChange:e=>{r(e.target.value),a(void 0)},rows:3})})]})})]})}var I=`import { Button, Descriptions, Drawer, FormField, Textarea } from '@kbiz-ui/react';
import { useState } from 'react';

/** 결재 서랍. 하단 영역에 반려·승인을 두고, 반려는 의견을 필수로 받는다. */
export default function Approval() {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string>();
  const [result, setResult] = useState('대기');

  const close = () => {
    setOpen(false);
    setComment('');
    setError(undefined);
  };
  const decide = (kind: '승인' | '반려') => {
    if (kind === '반려' && !comment.trim()) {
      setError('반려 사유를 입력하세요.');
      return;
    }
    setResult(kind);
    close();
  };

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button onClick={() => setOpen(true)}>구매 요청 결재</Button>
      <span>결재 결과: {result}</span>
      <Drawer
        open={open}
        onClose={close}
        title="구매 요청 결재 — PR-2612-0007"
        width={440}
        maskClosable={false}
        footer={
          <>
            <Button danger onClick={() => decide('반려')}>
              반려
            </Button>
            <Button type="primary" onClick={() => decide('승인')}>
              승인
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <Descriptions
            column={1}
            size="small"
            items={[
              { key: 'req', label: '요청자', children: '이서연 (구매팀)' },
              { key: 'item', label: '품목', children: '노트북 14인치 외 2건' },
              { key: 'amount', label: '요청 금액', children: '4,860,000원' },
              { key: 'due', label: '납기 희망일', children: '2026.12.18(금)' },
            ]}
          />
          <FormField label="결재 의견" error={error} help="반려할 때는 사유가 필요합니다.">
            <Textarea
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                setError(undefined);
              }}
              rows={3}
            />
          </FormField>
        </div>
      </Drawer>
    </div>
  );
}
`,L=[{value:`B`,label:`법인`},{value:`P`,label:`개인`}],R=[`김민준`,`이서연`,`박지호`].map((e,t)=>({value:`E${t+1}`,label:e}));function z(){let[e,t]=(0,M.useState)(!1);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{onClick:()=>t(!0),children:`거래처 상세`}),(0,N.jsx)(P,{open:e,onClose:()=>t(!1),title:`거래처 상세 — C-00001`,maskClosable:!1,footer:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{onClick:()=>t(!1),children:`닫기`}),(0,N.jsx)(u,{type:`primary`,onClick:()=>t(!1),children:`저장`})]}),children:(0,N.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,N.jsx)(C,{label:`거래처명`,layout:`horizontal`,required:!0,children:(0,N.jsx)(D,{defaultValue:`(주)한빛상사`})}),(0,N.jsx)(C,{label:`구분`,layout:`horizontal`,children:(0,N.jsx)(k,{options:L,defaultValue:`B`})}),(0,N.jsx)(C,{label:`담당자`,layout:`horizontal`,children:(0,N.jsx)(T,{options:R,defaultValue:`E1`})}),(0,N.jsx)(C,{label:`등록일`,layout:`horizontal`,children:(0,N.jsx)(E,{defaultValue:`2026-12-04`})}),(0,N.jsx)(C,{label:`여신 한도`,layout:`horizontal`,children:(0,N.jsx)(O,{defaultValue:15e6,suffix:`원`})})]})})]})}var B=`import { Button, Combobox, DatePicker, Drawer, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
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
`,V=[{value:`S1`,label:`영업1팀`},{value:`PU`,label:`구매팀`},{value:`GA`,label:`총무팀`}],H={name:``,dept:``,phone:``,memo:``};function U(){let e=h(),[t,n]=(0,M.useState)(!1),[r,i]=(0,M.useState)(H),[a,o]=(0,M.useState)({}),s=e=>t=>i(n=>({...n,[e]:t})),c=()=>{n(!1),i(H),o({})};return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{type:`primary`,onClick:()=>n(!0),children:`담당자 등록`}),(0,N.jsx)(P,{open:t,onClose:c,title:`담당자 등록`,description:`* 표시는 필수 항목입니다.`,width:420,maskClosable:!1,footer:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{onClick:c,children:`취소`}),(0,N.jsx)(u,{type:`primary`,htmlType:`submit`,form:`manager-form`,children:`등록`})]}),children:(0,N.jsxs)(`form`,{id:`manager-form`,onSubmit:t=>{t.preventDefault();let n={};r.name.trim()||(n.name=`이름을 입력하세요.`),r.dept||(n.dept=`부서를 선택하세요.`),r.phone&&!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(r.phone)&&(n.phone=`010-1234-5678 형식으로 입력하세요.`),o(n),Object.keys(n).length>0||(e.success(`${r.name} 담당자를 등록했습니다.`),c())},noValidate:!0,style:{display:`grid`,gap:12},children:[(0,N.jsx)(C,{label:`이름`,required:!0,error:a.name,children:(0,N.jsx)(D,{value:r.name,onChange:e=>s(`name`)(e.target.value)})}),(0,N.jsx)(C,{label:`부서`,required:!0,error:a.dept,children:(0,N.jsx)(k,{options:V,value:r.dept||null,onChange:e=>s(`dept`)(e??``)})}),(0,N.jsx)(C,{label:`휴대전화`,error:a.phone,help:`예: 010-1234-5678`,children:(0,N.jsx)(D,{value:r.phone,onChange:e=>s(`phone`)(e.target.value),inputMode:`tel`})}),(0,N.jsx)(C,{label:`메모`,children:(0,N.jsx)(w,{value:r.memo,onChange:e=>s(`memo`)(e.target.value),rows:3})})]})})]})}function W(){return(0,N.jsx)(m,{children:(0,N.jsx)(U,{})})}var G=`import { Button, Drawer, FormField, Input, Select, Textarea, ToastProvider, useToast } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

const depts = [
  { value: 'S1', label: '영업1팀' },
  { value: 'PU', label: '구매팀' },
  { value: 'GA', label: '총무팀' },
];

interface Values {
  name: string;
  dept: string;
  phone: string;
  memo: string;
}
const initial: Values = { name: '', dept: '', phone: '', memo: '' };

function Register() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});

  const set = (key: keyof Values) => (v: string) => setValues((prev) => ({ ...prev, [key]: v }));
  const close = () => {
    setOpen(false);
    setValues(initial);
    setErrors({});
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = '이름을 입력하세요.';
    if (!values.dept) next.dept = '부서를 선택하세요.';
    if (values.phone && !/^0\\d{1,2}-\\d{3,4}-\\d{4}$/.test(values.phone)) next.phone = '010-1234-5678 형식으로 입력하세요.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    toast.success(\`\${values.name} 담당자를 등록했습니다.\`);
    close();
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        담당자 등록
      </Button>
      <Drawer
        open={open}
        onClose={close}
        title="담당자 등록"
        description="* 표시는 필수 항목입니다."
        width={420}
        maskClosable={false}
        footer={
          <>
            <Button onClick={close}>취소</Button>
            {/* 폼 바깥(하단 영역)의 버튼은 form 속성으로 폼과 잇는다. */}
            <Button type="primary" htmlType="submit" form="manager-form">
              등록
            </Button>
          </>
        }
      >
        <form id="manager-form" onSubmit={submit} noValidate style={{ display: 'grid', gap: 12 }}>
          <FormField label="이름" required error={errors.name}>
            <Input value={values.name} onChange={(e) => set('name')(e.target.value)} />
          </FormField>
          <FormField label="부서" required error={errors.dept}>
            <Select options={depts} value={values.dept || null} onChange={(v) => set('dept')(v ?? '')} />
          </FormField>
          <FormField label="휴대전화" error={errors.phone} help="예: 010-1234-5678">
            <Input value={values.phone} onChange={(e) => set('phone')(e.target.value)} inputMode="tel" />
          </FormField>
          <FormField label="메모">
            <Textarea value={values.memo} onChange={(e) => set('memo')(e.target.value)} rows={3} />
          </FormField>
        </form>
      </Drawer>
    </>
  );
}

export default function FormDrawer() {
  return (
    <ToastProvider>
      <Register />
    </ToastProvider>
  );
}
`;function K(){let[e,t]=(0,M.useState)(!1);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{onClick:()=>t(!0),children:`변경 이력 (왼쪽)`}),(0,N.jsx)(P,{open:e,onClose:()=>t(!1),placement:`left`,width:360,title:`변경 이력`,extra:(0,N.jsx)(u,{size:`small`,onClick:()=>window.print(),children:`인쇄`}),children:(0,N.jsxs)(`ol`,{style:{margin:0,paddingLeft:20,lineHeight:1.8},children:[(0,N.jsx)(`li`,{children:`2026.12.04 여신 한도 1,000만 → 1,500만 (김민준)`}),(0,N.jsx)(`li`,{children:`2026.11.20 담당자 이서연 → 김민준 (박지호)`}),(0,N.jsx)(`li`,{children:`2026.10.02 거래처 등록 (이서연)`})]})})]})}var q=`import { Button, Drawer } from '@kbiz-ui/react';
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
`,J=[{no:`EX-2612-0041`,employee:`김민준`,dept:`영업1팀`,date:`2026-12-02`,amount:184e3,purpose:`거래처 미팅 식대`,status:`대기`},{no:`EX-2612-0042`,employee:`이서연`,dept:`구매팀`,date:`2026-12-03`,amount:56500,purpose:`시외 출장 교통비`,status:`승인`},{no:`EX-2612-0043`,employee:`박지호`,dept:`총무팀`,date:`2026-12-04`,amount:329e3,purpose:`사무용품 구입`,status:`대기`}],Y=e=>`${e.toLocaleString(`ko-KR`)}원`,X=e=>e.replaceAll(`-`,`.`);function Z(){let[e,t]=(0,M.useState)(null);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`table`,{style:{borderCollapse:`collapse`,fontVariantNumeric:`tabular-nums`},children:[(0,N.jsx)(`caption`,{style:{textAlign:`left`,fontWeight:700,paddingBottom:8},children:`경비 청구 목록`}),(0,N.jsx)(`thead`,{children:(0,N.jsx)(`tr`,{children:[`청구번호`,`청구자`,`금액`,`상태`].map(e=>(0,N.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,padding:`6px 16px 6px 0`},children:e},e))})}),(0,N.jsx)(`tbody`,{children:J.map(e=>(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`td`,{style:{padding:`6px 16px 6px 0`},children:(0,N.jsx)(u,{type:`link`,size:`small`,onClick:()=>t(e),children:e.no})}),(0,N.jsx)(`td`,{style:{padding:`6px 16px 6px 0`},children:e.employee}),(0,N.jsx)(`td`,{style:{padding:`6px 16px 6px 0`,textAlign:`right`},children:Y(e.amount)}),(0,N.jsx)(`td`,{style:{padding:`6px 0`},children:(0,N.jsx)(A,{color:e.status===`승인`?`success`:`default`,children:e.status})})]},e.no))})]}),(0,N.jsx)(P,{open:e!==null,onClose:()=>t(null),title:e?`경비 청구 상세 — ${e.no}`:`경비 청구 상세`,description:e?`${e.dept} ${e.employee} · ${X(e.date)} 청구`:void 0,width:420,extra:(0,N.jsx)(u,{size:`small`,disabled:e?.status===`승인`,children:`수정`}),children:e&&(0,N.jsx)(S,{column:1,size:`small`,items:[{key:`no`,label:`청구번호`,children:e.no},{key:`employee`,label:`청구자`,children:`${e.employee} (${e.dept})`},{key:`date`,label:`청구일`,children:X(e.date)},{key:`amount`,label:`금액`,children:Y(e.amount)},{key:`purpose`,label:`사용 목적`,children:e.purpose},{key:`status`,label:`상태`,children:e.status}]})})]})}var Q=`import { Button, Descriptions, Drawer, Tag } from '@kbiz-ui/react';
import { useState } from 'react';

interface Claim {
  no: string;
  employee: string;
  dept: string;
  date: string;
  amount: number;
  purpose: string;
  status: '승인' | '대기';
}

const claims: Claim[] = [
  { no: 'EX-2612-0041', employee: '김민준', dept: '영업1팀', date: '2026-12-02', amount: 184000, purpose: '거래처 미팅 식대', status: '대기' },
  { no: 'EX-2612-0042', employee: '이서연', dept: '구매팀', date: '2026-12-03', amount: 56500, purpose: '시외 출장 교통비', status: '승인' },
  { no: 'EX-2612-0043', employee: '박지호', dept: '총무팀', date: '2026-12-04', amount: 329000, purpose: '사무용품 구입', status: '대기' },
];

const won = (n: number) => \`\${n.toLocaleString('ko-KR')}원\`;
const dot = (d: string) => d.replaceAll('-', '.');

/** 목록에서 한 건을 눌러 읽기 전용 상세를 연다. 고칠 때만 "수정"으로 넘어간다. */
export default function RowDetail() {
  const [selected, setSelected] = useState<Claim | null>(null);
  return (
    <>
      <table style={{ borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums' }}>
        <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>경비 청구 목록</caption>
        <thead>
          <tr>
            {['청구번호', '청구자', '금액', '상태'].map((h) => (
              <th key={h} scope="col" style={{ textAlign: 'left', padding: '6px 16px 6px 0' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {claims.map((c) => (
            <tr key={c.no}>
              <td style={{ padding: '6px 16px 6px 0' }}>
                {/* 행 전체가 아니라 번호를 버튼으로 둬야 키보드로 열 수 있다. */}
                <Button type="link" size="small" onClick={() => setSelected(c)}>
                  {c.no}
                </Button>
              </td>
              <td style={{ padding: '6px 16px 6px 0' }}>{c.employee}</td>
              <td style={{ padding: '6px 16px 6px 0', textAlign: 'right' }}>{won(c.amount)}</td>
              <td style={{ padding: '6px 0' }}>
                <Tag color={c.status === '승인' ? 'success' : 'default'}>{c.status}</Tag>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected ? \`경비 청구 상세 — \${selected.no}\` : '경비 청구 상세'}
        description={selected ? \`\${selected.dept} \${selected.employee} · \${dot(selected.date)} 청구\` : undefined}
        width={420}
        extra={
          <Button size="small" disabled={selected?.status === '승인'}>
            수정
          </Button>
        }
      >
        {selected && (
          <Descriptions
            column={1}
            size="small"
            items={[
              { key: 'no', label: '청구번호', children: selected.no },
              { key: 'employee', label: '청구자', children: \`\${selected.employee} (\${selected.dept})\` },
              { key: 'date', label: '청구일', children: dot(selected.date) },
              { key: 'amount', label: '금액', children: won(selected.amount) },
              { key: 'purpose', label: '사용 목적', children: selected.purpose },
              { key: 'status', label: '상태', children: selected.status },
            ]}
          />
        )}
      </Drawer>
    </>
  );
}
`;function $(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(_,{code:B,label:`대표 예제 코드`,children:(0,N.jsx)(z,{})}),(0,N.jsxs)(v,{id:`usage`,title:`사용법`,children:[(0,N.jsx)(g,{label:`가져오기 코드`,code:`import { Drawer } from '@kbiz-ui/react';`}),(0,N.jsxs)(`p`,{children:[`화면 옆에서 나오는 패널입니다. 목록에서 한 건을 골라 상세를 보거나 고칠 때, 화면 이동 없이 씁니다. 쓰는 법은`,` `,(0,N.jsx)(p,{to:`/docs/dialog`,children:`Dialog`}),`와 같습니다. `,(0,N.jsx)(`code`,{children:`open`}),`으로 열고, Esc·바깥 클릭·X 버튼은 `,(0,N.jsx)(`code`,{children:`onClose`}),`를 부릅니다.`]}),(0,N.jsxs)(`p`,{children:[`Dialog와 달리 하단 버튼이 기본으로 없습니다. 필요하면 `,(0,N.jsx)(`code`,{children:`footer`}),`에 넣습니다.`]})]}),(0,N.jsxs)(v,{id:`examples`,title:`예제`,children:[(0,N.jsxs)(y,{id:`basic`,title:`상세 패널`,children:[(0,N.jsxs)(`p`,{children:[`안에서 여는 Select·Combobox·DatePicker 목록은 패널 위에 뜨고 그대로 고를 수 있습니다. 입력 중인 폼은 `,(0,N.jsxs)(`code`,{children:[`maskClosable=`,`{false}`]}),`로 바깥 클릭 닫기를 끕니다.`]}),(0,N.jsx)(_,{code:B,label:`상세 패널 예제 코드`,children:(0,N.jsx)(z,{})})]}),(0,N.jsxs)(y,{id:`placement`,title:`위치·제목 옆 버튼`,children:[(0,N.jsxs)(`p`,{children:[(0,N.jsx)(`code`,{children:`placement="left"`}),`면 왼쪽에서 나옵니다. `,(0,N.jsx)(`code`,{children:`extra`}),`로 제목 오른쪽에 버튼을 둡니다.`]}),(0,N.jsx)(_,{code:q,label:`위치 예제 코드`,children:(0,N.jsx)(K,{})})]}),(0,N.jsxs)(y,{id:`row-detail`,title:`목록에서 상세 보기`,children:[(0,N.jsxs)(`p`,{children:[`목록의 번호를 눌러 읽기 전용 상세를 엽니다. 행 전체가 아니라 번호를 버튼으로 둬야 키보드로도 열 수 있습니다. `,(0,N.jsx)(`code`,{children:`description`}),`은 제목 아래 요약으로 보이고, 화면 낭독기가 제목과 함께 읽습니다. 고칠 수 있을 때만 `,(0,N.jsx)(`code`,{children:`extra`}),`의 수정 버튼을 살립니다.`]}),(0,N.jsx)(_,{code:Q,label:`상세 보기 예제 코드`,align:`start`,children:(0,N.jsx)(Z,{})})]}),(0,N.jsxs)(y,{id:`form`,title:`폼 입력 서랍`,children:[(0,N.jsxs)(`p`,{children:[`등록 버튼은 하단 영역(`,(0,N.jsx)(`code`,{children:`footer`}),`)에 있어 폼 바깥이므로 `,(0,N.jsx)(`code`,{children:`form`}),` 속성으로 폼과 잇습니다. 이러면 입력 칸에서 Enter를 눌러도 등록됩니다. 오류는 FormField의 `,(0,N.jsx)(`code`,{children:`error`}),`로 칸 아래에 보여 주고, 저장이 끝나면 서랍을 닫고 Toast로 알립니다.`]}),(0,N.jsx)(_,{code:G,label:`폼 입력 서랍 예제 코드`,children:(0,N.jsx)(W,{})})]}),(0,N.jsxs)(y,{id:`approval`,title:`하단 버튼 영역 — 결재`,children:[(0,N.jsx)(`p`,{children:`하단에는 그 서랍에서 끝내는 동작만 둡니다. 결재처럼 되돌리기 어려운 동작은 서랍 안에서 바로 결정하되, 반려처럼 사유가 필요한 동작은 입력을 확인한 뒤 닫습니다.`}),(0,N.jsx)(_,{code:I,label:`결재 서랍 예제 코드`,children:(0,N.jsx)(F,{})})]})]}),(0,N.jsxs)(v,{id:`accessibility`,title:`접근성`,children:[(0,N.jsxs)(`p`,{children:[`모달 대화상자입니다. `,(0,N.jsx)(`code`,{children:`role="dialog"`}),`와 `,(0,N.jsx)(`code`,{children:`aria-modal`}),`을 가지며 제목이 이름이 됩니다.`]}),(0,N.jsx)(b,{rows:[[`Tab / Shift + Tab`,`패널 안의 요소 사이를 이동합니다. 포커스가 밖으로 나가지 않습니다.`],[`Esc`,"패널을 닫습니다(`onClose`)."]]}),(0,N.jsxs)(`ul`,{children:[(0,N.jsx)(`li`,{children:`열리면 패널 안 첫 요소로 포커스가 이동하고, 닫히면 연 요소로 돌아갑니다.`}),(0,N.jsxs)(`li`,{children:[(0,N.jsx)(`code`,{children:`description`}),`을 주면 `,(0,N.jsx)(`code`,{children:`aria-describedby`}),`로 이어져 제목 다음에 읽힙니다. 주지 않으면 설명 연결을 만들지 않습니다.`]}),(0,N.jsxs)(`li`,{children:[(0,N.jsxs)(`code`,{children:[`closable=`,`{false}`]}),`로 X 버튼을 숨기더라도 Esc로는 닫히므로, 하단에 취소·닫기 버튼을 반드시 둡니다.`]}),(0,N.jsxs)(`li`,{children:[`목록의 행에서 열 때는 행 안의 버튼·링크로 엽니다. 클릭만 받는 행(`,(0,N.jsx)(`code`,{children:`tr onClick`}),`)은 키보드로 열 수 없습니다.`]}),(0,N.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 나오는 움직임을 보여 주지 않습니다.`})]})]}),(0,N.jsx)(v,{id:`api`,title:`API`,children:(0,N.jsx)(x,{component:P,element:null})})]})}export{$ as default};