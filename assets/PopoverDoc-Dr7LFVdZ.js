import{a as e,i as t,o as n,r,t as i}from"./dist-B1SrcVN_.js";import{D as a,E as o,M as s,T as c,i as l,k as u}from"./index-cDs8Bd_N.js";import{t as d}from"./Popover.module-Oe3J1pdk.js";import{t as f}from"./CodeBlock-Cou2sLg2.js";import{t as p}from"./Demo-B-jSWmGw.js";import{n as m,r as h,t as g}from"./DocPage-Bk6Ypg_Y.js";import{t as _}from"./PropsTable-TFjqyjjH.js";import{t as v}from"./Checkbox-CTvgcbmS.js";var y=s(u(),1),b=o();function x({title:o,content:s,children:c,placement:l=`bottom`,align:u=`center`,open:f,onOpenChange:p,width:m,className:h,style:g,..._}){let v=(0,y.useId)(),x=o!=null&&o!==!1;return(0,b.jsxs)(i,{open:f,onOpenChange:p,children:[(0,b.jsx)(n,{asChild:!0,children:c}),(0,b.jsx)(e,{children:(0,b.jsxs)(t,{side:l,align:u,sideOffset:6,collisionPadding:8,className:a(d.content,h),style:{...g,...m===void 0?{}:{width:typeof m==`number`?`${m}px`:m}},"aria-labelledby":x?v:void 0,"aria-label":x?void 0:_[`aria-label`],children:[x&&(0,b.jsx)(`div`,{id:v,className:d.title,children:o}),(0,b.jsx)(`div`,{className:d.body,children:s}),(0,b.jsx)(r,{className:d.arrow,width:12,height:6})]})})]})}try{x.displayName=`Popover`,x.__docgenInfo={description:`클릭하면 뜨는 말풍선. 툴팁보다 내용이 많거나 버튼·입력처럼 조작할 것이 있을 때 쓴다(예: 거래처 요약, 간단한 필터).

열리면 포커스가 말풍선 안으로 들어가고, Esc나 바깥 클릭으로 닫으면 트리거로 돌아온다.`,displayName:`Popover`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Popover/Popover.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`제목. 있으면 말풍선의 이름이 된다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`ReactNode`}},content:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`내용`,name:`content`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`말풍선을 여는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!0,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>>`}},placement:{defaultValue:{value:`bottom`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`위치. 공간이 없으면 반대쪽으로 바뀐다.`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{default:`'bottom'`},type:{name:`enum`,raw:`PopoverPlacement`,value:[{value:`"top"`},{value:`"bottom"`},{value:`"left"`},{value:`"right"`}]}},align:{defaultValue:{value:`center`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`정렬.`,name:`align`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{default:`'center'`},type:{name:`enum`,raw:`"start" | "center" | "end"`,value:[{value:`"start"`},{value:`"center"`},{value:`"end"`}]}},open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`열림 여부(제어)`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`boolean`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`열림이 바뀔 때(트리거 클릭, Esc, 바깥 클릭)`,name:`onOpenChange`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`((open: boolean) => void)`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`이름. 제목이 없을 때 화면 낭독기가 읽을 이름을 준다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string`}},width:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`말풍선 너비. 숫자는 px.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string | number`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function S(){return(0,b.jsx)(x,{title:`(주)한빛상사`,content:(0,b.jsxs)(`dl`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`4px 12px`,margin:0},children:[(0,b.jsx)(`dt`,{children:`사업자번호`}),(0,b.jsx)(`dd`,{style:{margin:0},children:`214-86-12345`}),(0,b.jsx)(`dt`,{children:`담당자`}),(0,b.jsx)(`dd`,{style:{margin:0},children:`김민준`}),(0,b.jsx)(`dt`,{children:`여신 한도`}),(0,b.jsx)(`dd`,{style:{margin:0},children:`15,000,000원`})]}),children:(0,b.jsx)(c,{children:`거래처 요약`})})}var C=`import { Button, Popover } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Popover
      title="(주)한빛상사"
      content={
        <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', margin: 0 }}>
          <dt>사업자번호</dt>
          <dd style={{ margin: 0 }}>214-86-12345</dd>
          <dt>담당자</dt>
          <dd style={{ margin: 0 }}>김민준</dd>
          <dt>여신 한도</dt>
          <dd style={{ margin: 0 }}>15,000,000원</dd>
        </dl>
      }
    >
      <Button>거래처 요약</Button>
    </Popover>
  );
}
`,w=[`거래처코드`,`거래처명`,`담당자`,`여신 한도`,`등록일`];function T(){let[e,t]=(0,y.useState)(!1),[n,r]=(0,y.useState)(w);return(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,b.jsx)(x,{title:`표시할 컬럼`,placement:`bottom`,align:`start`,open:e,onOpenChange:t,content:(0,b.jsxs)(`div`,{style:{display:`grid`,gap:6},children:[w.map(e=>(0,b.jsx)(v,{checked:n.includes(e),onChange:t=>r(t?[...n,e]:n.filter(t=>t!==e)),children:e},e)),(0,b.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`},children:(0,b.jsx)(c,{size:`small`,type:`primary`,onClick:()=>t(!1),children:`적용`})})]}),children:(0,b.jsx)(c,{children:`컬럼 설정`})}),(0,b.jsxs)(`span`,{children:[n.length,`개 표시`]})]})}var E=`import { Button, Checkbox, Popover } from '@kbiz-ui/react';
import { useState } from 'react';

const columns = ['거래처코드', '거래처명', '담당자', '여신 한도', '등록일'];

export default function Controlled() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(columns);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popover
        title="표시할 컬럼"
        placement="bottom"
        align="start"
        open={open}
        onOpenChange={setOpen}
        content={
          <div style={{ display: 'grid', gap: 6 }}>
            {columns.map((c) => (
              <Checkbox key={c} checked={visible.includes(c)} onChange={(on) => setVisible(on ? [...visible, c] : visible.filter((v) => v !== c))}>
                {c}
              </Checkbox>
            ))}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button size="small" type="primary" onClick={() => setOpen(false)}>
                적용
              </Button>
            </div>
          </div>
        }
      >
        <Button>컬럼 설정</Button>
      </Popover>
      <span>{visible.length}개 표시</span>
    </div>
  );
}
`;function D(){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{code:C,label:`대표 예제 코드`,children:(0,b.jsx)(S,{})}),(0,b.jsxs)(m,{id:`usage`,title:`사용법`,children:[(0,b.jsx)(f,{label:`가져오기 코드`,code:`import { Popover } from '@kbiz-ui/react';`}),(0,b.jsxs)(`p`,{children:[`버튼을 누르면 옆에 뜨는 말풍선입니다. `,(0,b.jsx)(l,{to:`/docs/tooltip`,children:`Tooltip`}),`은 마우스를 올리면 뜨는 짧은 글자이고, Popover는 눌러야 뜨며 표·체크박스·버튼 같은 내용을 담을 수 있습니다. 확인 한 번만 받을 때는 `,(0,b.jsx)(l,{to:`/docs/popconfirm`,children:`Popconfirm`}),`을 씁니다.`]})]}),(0,b.jsxs)(m,{id:`examples`,title:`예제`,children:[(0,b.jsxs)(h,{id:`basic`,title:`기본`,children:[(0,b.jsxs)(`p`,{children:[(0,b.jsx)(`code`,{children:`title`}),`이 말풍선의 이름이 됩니다. 제목이 없으면 `,(0,b.jsx)(`code`,{children:`aria-label`}),`로 이름을 줍니다.`]}),(0,b.jsx)(p,{code:C,label:`기본 예제 코드`,children:(0,b.jsx)(S,{})})]}),(0,b.jsxs)(h,{id:`controlled`,title:`안에서 닫기(제어)`,children:[(0,b.jsxs)(`p`,{children:[(0,b.jsx)(`code`,{children:`open`}),`·`,(0,b.jsx)(`code`,{children:`onOpenChange`}),`로 열림을 직접 관리하면 안쪽 버튼(적용)으로 닫을 수 있습니다.`]}),(0,b.jsx)(p,{code:E,label:`제어 예제 코드`,children:(0,b.jsx)(T,{})})]})]}),(0,b.jsxs)(m,{id:`accessibility`,title:`접근성`,children:[(0,b.jsxs)(`p`,{children:[`말풍선은 `,(0,b.jsx)(`code`,{children:`role="dialog"`}),`(모달 아님)이고, 트리거에 `,(0,b.jsx)(`code`,{children:`aria-expanded`}),`와 `,(0,b.jsx)(`code`,{children:`aria-controls`}),`가 붙습니다.`]}),(0,b.jsx)(g,{rows:[[`Enter / Space`,`트리거에서 말풍선을 열고 닫습니다.`],[`Tab`,`말풍선 안 요소로 이동합니다. 바깥으로 나가면 말풍선이 닫힙니다.`],[`Esc`,`말풍선을 닫고 트리거로 돌아갑니다.`]]}),(0,b.jsxs)(`ul`,{children:[(0,b.jsx)(`li`,{children:`열리면 포커스가 말풍선으로 들어갑니다.`}),(0,b.jsx)(`li`,{children:`대화상자 안에서 열어도 대화상자 위에 뜹니다.`})]})]}),(0,b.jsx)(m,{id:`api`,title:`API`,children:(0,b.jsx)(_,{component:x,element:null})})]})}export{D as default};