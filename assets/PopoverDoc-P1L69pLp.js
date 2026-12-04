import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,i as n,o as r,r as i,t as a}from"./dist-CQUaf9OA.js";import{Ivn as o,Mvn as s,Nvn as c,Pvn as l,dvn as u,t5 as d,zB as f}from"./index-BxVuiEI_.js";import{t as p}from"./Popover.module-Oe3J1pdk.js";import{t as m}from"./CodeBlock-DwlOXqPB.js";import{t as h}from"./Demo-Cm1eP0ie.js";import{n as g,r as _,t as v}from"./DocPage-CAHIGnGl.js";import{t as y}from"./PropsTable-B0MEPH69.js";import{t as b}from"./Checkbox-DW5Jp64G.js";import{t as x}from"./IconButton-DAHxcHt8.js";import{t as S}from"./FormField-BWWF_SX6.js";import{t as C}from"./Textarea-BzSWdm4z.js";var w=e(o(),1),T=c();function E({title:e,content:o,children:s,placement:c=`bottom`,align:u=`center`,open:d,onOpenChange:f,width:m,className:h,style:g,..._}){let v=(0,w.useId)(),y=e!=null&&e!==!1;return(0,T.jsxs)(a,{open:d,onOpenChange:f,children:[(0,T.jsx)(r,{asChild:!0,children:s}),(0,T.jsx)(t,{children:(0,T.jsxs)(n,{side:c,align:u,sideOffset:6,collisionPadding:8,className:l(p.content,h),style:{...g,...m===void 0?{}:{width:typeof m==`number`?`${m}px`:m}},"aria-labelledby":y?v:void 0,"aria-label":y?void 0:_[`aria-label`],children:[y&&(0,T.jsx)(`div`,{id:v,className:p.title,children:e}),(0,T.jsx)(`div`,{className:p.body,children:o}),(0,T.jsx)(i,{className:p.arrow,width:12,height:6})]})})]})}try{E.displayName=`Popover`,E.__docgenInfo={description:`클릭하면 뜨는 말풍선. 툴팁보다 내용이 많거나 버튼·입력처럼 조작할 것이 있을 때 쓴다(예: 거래처 요약, 간단한 필터).

열리면 포커스가 말풍선 안으로 들어가고, Esc나 바깥 클릭으로 닫으면 트리거로 돌아온다.`,displayName:`Popover`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Popover/Popover.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`제목. 있으면 말풍선의 이름이 된다.`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`ReactNode`}},content:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`내용`,name:`content`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!0,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`말풍선을 여는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!0,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>>`}},placement:{defaultValue:{value:`bottom`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`위치. 공간이 없으면 반대쪽으로 바뀐다.`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{default:`'bottom'`},type:{name:`enum`,raw:`PopoverPlacement`,value:[{value:`"left"`},{value:`"right"`},{value:`"top"`},{value:`"bottom"`}]}},align:{defaultValue:{value:`center`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`정렬.`,name:`align`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{default:`'center'`},type:{name:`enum`,raw:`"center" | "start" | "end"`,value:[{value:`"center"`},{value:`"start"`},{value:`"end"`}]}},open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`열림 여부(제어)`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`boolean`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`열림이 바뀔 때(트리거 클릭, Esc, 바깥 클릭)`,name:`onOpenChange`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`((open: boolean) => void)`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`이름. 제목이 없을 때 화면 낭독기가 읽을 이름을 준다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string`}},width:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:`말풍선 너비. 숫자는 px.`,name:`width`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string | number`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Popover/Popover.tsx`,name:`PopoverProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function D(){return(0,T.jsx)(E,{title:`(주)한빛상사`,content:(0,T.jsxs)(`dl`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`4px 12px`,margin:0},children:[(0,T.jsx)(`dt`,{children:`사업자번호`}),(0,T.jsx)(`dd`,{style:{margin:0},children:`214-86-12345`}),(0,T.jsx)(`dt`,{children:`담당자`}),(0,T.jsx)(`dd`,{style:{margin:0},children:`김민준`}),(0,T.jsx)(`dt`,{children:`여신 한도`}),(0,T.jsx)(`dd`,{style:{margin:0},children:`15,000,000원`})]}),children:(0,T.jsx)(s,{children:`거래처 요약`})})}var O=`import { Button, Popover } from '@kbiz-ui/react';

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
`,k=[`거래처코드`,`거래처명`,`담당자`,`여신 한도`,`등록일`];function A(){let[e,t]=(0,w.useState)(!1),[n,r]=(0,w.useState)(k);return(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,T.jsx)(E,{title:`표시할 컬럼`,placement:`bottom`,align:`start`,open:e,onOpenChange:t,content:(0,T.jsxs)(`div`,{style:{display:`grid`,gap:6},children:[k.map(e=>(0,T.jsx)(b,{checked:n.includes(e),onChange:t=>r(t?[...n,e]:n.filter(t=>t!==e)),children:e},e)),(0,T.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`},children:(0,T.jsx)(s,{size:`small`,type:`primary`,onClick:()=>t(!1),children:`적용`})})]}),children:(0,T.jsx)(s,{children:`컬럼 설정`})}),(0,T.jsxs)(`span`,{children:[n.length,`개 표시`]})]})}var j=`import { Button, Checkbox, Popover } from '@kbiz-ui/react';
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
`,M=[{no:`SO-20261203-0012`,customer:`(주)한빛상사`,amount:485e4,items:[{name:`A4 복사용지(박스)`,qty:120,price:28e3},{name:`레이저 토너 K`,qty:15,price:99e3}]},{no:`SO-20261203-0015`,customer:`대성물산(주)`,amount:132e4,items:[{name:`사무용 의자`,qty:6,price:22e4}]}],N={padding:`8px 12px`,borderBottom:`1px solid var(--kb-color-border-subtle)`,textAlign:`left`},P={...N,textAlign:`right`,fontVariantNumeric:`tabular-nums`};function F(){return(0,T.jsxs)(`table`,{style:{width:`100%`,maxWidth:520,borderCollapse:`collapse`},children:[(0,T.jsx)(`caption`,{style:{textAlign:`left`,fontWeight:700,paddingBottom:8},children:`오늘 수주 목록`}),(0,T.jsx)(`thead`,{children:(0,T.jsxs)(`tr`,{style:{background:`var(--kb-color-bg-muted)`},children:[(0,T.jsx)(`th`,{scope:`col`,style:N,children:`주문번호`}),(0,T.jsx)(`th`,{scope:`col`,style:N,children:`거래처`}),(0,T.jsx)(`th`,{scope:`col`,style:{...N,textAlign:`right`},children:`금액(원)`})]})}),(0,T.jsx)(`tbody`,{children:M.map(e=>(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{style:N,children:(0,T.jsx)(E,{title:`${e.no} 품목`,placement:`right`,align:`start`,width:300,content:(0,T.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`},children:[(0,T.jsx)(`thead`,{children:(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,fontWeight:400,color:`var(--kb-color-text-secondary)`},children:`품목`}),(0,T.jsx)(`th`,{scope:`col`,style:{textAlign:`right`,fontWeight:400,color:`var(--kb-color-text-secondary)`},children:`수량`}),(0,T.jsx)(`th`,{scope:`col`,style:{textAlign:`right`,fontWeight:400,color:`var(--kb-color-text-secondary)`},children:`단가`})]})}),(0,T.jsx)(`tbody`,{children:e.items.map(e=>(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{style:{paddingTop:4},children:e.name}),(0,T.jsx)(`td`,{style:{paddingTop:4,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:e.qty.toLocaleString()}),(0,T.jsx)(`td`,{style:{paddingTop:4,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:e.price.toLocaleString()})]},e.name))})]}),children:(0,T.jsx)(s,{type:`link`,size:`small`,children:e.no})})}),(0,T.jsx)(`td`,{style:N,children:e.customer}),(0,T.jsx)(`td`,{style:P,children:e.amount.toLocaleString()})]},e.no))})]})}var I=`import { Button, Popover } from '@kbiz-ui/react';

const orders = [
  {
    no: 'SO-20261203-0012',
    customer: '(주)한빛상사',
    amount: 4_850_000,
    items: [
      { name: 'A4 복사용지(박스)', qty: 120, price: 28_000 },
      { name: '레이저 토너 K', qty: 15, price: 99_000 },
    ],
  },
  {
    no: 'SO-20261203-0015',
    customer: '대성물산(주)',
    amount: 1_320_000,
    items: [{ name: '사무용 의자', qty: 6, price: 220_000 }],
  },
];

const cell = { padding: '8px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)', textAlign: 'left' as const };
const num = { ...cell, textAlign: 'right' as const, fontVariantNumeric: 'tabular-nums' };

/**
 * 목록의 주문번호를 누르면 상세 화면으로 가지 않고 품목을 미리 본다.
 * 셀 오른쪽에 띄우고(placement="right", align="start") 너비를 고정해 표가 가려지는 범위를 줄인다.
 */
export default function CellPreview() {
  return (
    <table style={{ width: '100%', maxWidth: 520, borderCollapse: 'collapse' }}>
      <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>오늘 수주 목록</caption>
      <thead>
        <tr style={{ background: 'var(--kb-color-bg-muted)' }}>
          <th scope="col" style={cell}>주문번호</th>
          <th scope="col" style={cell}>거래처</th>
          <th scope="col" style={{ ...cell, textAlign: 'right' }}>금액(원)</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.no}>
            <td style={cell}>
              <Popover
                title={\`\${o.no} 품목\`}
                placement="right"
                align="start"
                width={300}
                content={
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th scope="col" style={{ textAlign: 'left', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>품목</th>
                        <th scope="col" style={{ textAlign: 'right', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>수량</th>
                        <th scope="col" style={{ textAlign: 'right', fontWeight: 400, color: 'var(--kb-color-text-secondary)' }}>단가</th>
                      </tr>
                    </thead>
                    <tbody>
                      {o.items.map((it) => (
                        <tr key={it.name}>
                          <td style={{ paddingTop: 4 }}>{it.name}</td>
                          <td style={{ paddingTop: 4, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{it.qty.toLocaleString()}</td>
                          <td style={{ paddingTop: 4, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{it.price.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                }
              >
                <Button type="link" size="small">
                  {o.no}
                </Button>
              </Popover>
            </td>
            <td style={cell}>{o.customer}</td>
            <td style={num}>{o.amount.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`,L={display:`grid`,gap:4,padding:16,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-muted)`};function R(){return(0,T.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:12,width:`100%`,maxWidth:420},children:[(0,T.jsxs)(`div`,{style:L,children:[(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:2,color:`var(--kb-color-text-secondary)`},children:[`여신 한도`,(0,T.jsx)(E,{"aria-label":`여신 한도 도움말`,placement:`top`,width:260,content:(0,T.jsx)(`p`,{style:{margin:0},children:`미수금과 출고 대기 금액의 합이 한도를 넘으면 수주를 등록할 수 없습니다. 한도 변경은 재무팀 승인이 필요합니다.`}),children:(0,T.jsx)(x,{size:`small`,type:`text`,icon:(0,T.jsx)(d,{size:16}),label:`여신 한도 도움말`})})]}),(0,T.jsx)(`strong`,{style:{fontSize:`var(--kb-font-size-lg)`,fontVariantNumeric:`tabular-nums`},children:`15,000,000원`})]}),(0,T.jsxs)(`div`,{style:L,children:[(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:2,color:`var(--kb-color-text-secondary)`},children:[`가용 한도`,(0,T.jsx)(E,{"aria-label":`가용 한도 도움말`,placement:`top`,width:260,content:(0,T.jsx)(`p`,{style:{margin:0},children:`여신 한도 − 미수금 − 출고 대기 금액입니다. 매일 오전 6시에 다시 계산합니다.`}),children:(0,T.jsx)(x,{size:`small`,type:`text`,icon:(0,T.jsx)(d,{size:16}),label:`가용 한도 도움말`})})]}),(0,T.jsx)(`strong`,{style:{fontSize:`var(--kb-font-size-lg)`,fontVariantNumeric:`tabular-nums`},children:`8,450,000원`})]})]})}var z=`import { Help } from '@kbiz-ui/icons';
import { IconButton, Popover } from '@kbiz-ui/react';

const box = { display: 'grid', gap: 4, padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-muted)' };

/**
 * 항목 이름 옆 도움말. 제목 없이 짧은 안내만 담을 때는 aria-label로 말풍선 이름을 준다.
 * Tooltip과 달리 눌러야 열리므로 키보드·터치 사용자도 끝까지 읽을 수 있다.
 * 도움말 버튼은 <label> 안에 넣지 않는다(입력 이름에 버튼 이름이 섞인다).
 */
export default function HelpExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, width: '100%', maxWidth: 420 }}>
      <div style={box}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--kb-color-text-secondary)' }}>
          여신 한도
          <Popover
            aria-label="여신 한도 도움말"
            placement="top"
            width={260}
            content={
              <p style={{ margin: 0 }}>
                미수금과 출고 대기 금액의 합이 한도를 넘으면 수주를 등록할 수 없습니다. 한도 변경은 재무팀 승인이 필요합니다.
              </p>
            }
          >
            <IconButton size="small" type="text" icon={<Help size={16} />} label="여신 한도 도움말" />
          </Popover>
        </div>
        <strong style={{ fontSize: 'var(--kb-font-size-lg)', fontVariantNumeric: 'tabular-nums' }}>15,000,000원</strong>
      </div>
      <div style={box}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--kb-color-text-secondary)' }}>
          가용 한도
          <Popover
            aria-label="가용 한도 도움말"
            placement="top"
            width={260}
            content={<p style={{ margin: 0 }}>여신 한도 − 미수금 − 출고 대기 금액입니다. 매일 오전 6시에 다시 계산합니다.</p>}
          >
            <IconButton size="small" type="text" icon={<Help size={16} />} label="가용 한도 도움말" />
          </Popover>
        </div>
        <strong style={{ fontSize: 'var(--kb-font-size-lg)', fontVariantNumeric: 'tabular-nums' }}>8,450,000원</strong>
      </div>
    </div>
  );
}
`;function B(){let[e,t]=(0,w.useState)(!1),[n,r]=(0,w.useState)(`12/10 오후 재통화 요청`),[i,a]=(0,w.useState)(n);return(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,T.jsx)(E,{title:`상담 메모`,placement:`bottom`,align:`start`,width:320,open:e,onOpenChange:e=>{e&&a(n),t(e)},content:(0,T.jsxs)(`form`,{style:{display:`grid`,gap:8},onSubmit:e=>{e.preventDefault(),r(i.trim()),t(!1)},children:[(0,T.jsx)(S,{label:`메모`,children:(0,T.jsx)(C,{value:i,onChange:e=>a(e.target.value),maxLength:100,showCount:!0,rows:3})}),(0,T.jsxs)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:6},children:[(0,T.jsx)(s,{size:`small`,onClick:()=>t(!1),children:`취소`}),(0,T.jsx)(s,{size:`small`,type:`primary`,htmlType:`submit`,children:`저장`})]})]}),children:(0,T.jsx)(s,{icon:(0,T.jsx)(f,{size:16}),children:`메모`})}),(0,T.jsx)(`span`,{children:n||`메모 없음`})]})}var V=`import { EditNote } from '@kbiz-ui/icons';
import { Button, FormField, Popover, Textarea } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * 작은 입력 폼. 화면을 바꾸지 않고 메모 한 줄을 남길 때 쓴다.
 * 열릴 때 입력값을 저장된 값으로 되돌리고, 저장·취소 버튼으로 닫는다(제어).
 */
export default function Memo() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState('12/10 오후 재통화 요청');
  const [draft, setDraft] = useState(saved);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popover
        title="상담 메모"
        placement="bottom"
        align="start"
        width={320}
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(saved);
          setOpen(next);
        }}
        content={
          <form
            style={{ display: 'grid', gap: 8 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(draft.trim());
              setOpen(false);
            }}
          >
            <FormField label="메모">
              <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={100} showCount rows={3} />
            </FormField>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
              <Button size="small" onClick={() => setOpen(false)}>
                취소
              </Button>
              <Button size="small" type="primary" htmlType="submit">
                저장
              </Button>
            </div>
          </form>
        }
      >
        <Button icon={<EditNote size={16} />}>메모</Button>
      </Popover>
      <span>{saved || '메모 없음'}</span>
    </div>
  );
}
`;function H(){return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(h,{code:O,label:`대표 예제 코드`,children:(0,T.jsx)(D,{})}),(0,T.jsxs)(g,{id:`usage`,title:`사용법`,children:[(0,T.jsx)(m,{label:`가져오기 코드`,code:`import { Popover } from '@kbiz-ui/react';`}),(0,T.jsxs)(`p`,{children:[`버튼을 누르면 옆에 뜨는 말풍선입니다. `,(0,T.jsx)(u,{to:`/docs/tooltip`,children:`Tooltip`}),`은 마우스를 올리면 뜨는 짧은 글자이고, Popover는 눌러야 뜨며 표·체크박스·버튼 같은 내용을 담을 수 있습니다. 확인 한 번만 받을 때는 `,(0,T.jsx)(u,{to:`/docs/popconfirm`,children:`Popconfirm`}),`을 씁니다.`]})]}),(0,T.jsxs)(g,{id:`examples`,title:`예제`,children:[(0,T.jsxs)(_,{id:`basic`,title:`기본`,children:[(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`code`,{children:`title`}),`이 말풍선의 이름이 됩니다. 제목이 없으면 `,(0,T.jsx)(`code`,{children:`aria-label`}),`로 이름을 줍니다.`]}),(0,T.jsx)(h,{code:O,label:`기본 예제 코드`,children:(0,T.jsx)(D,{})})]}),(0,T.jsxs)(_,{id:`controlled`,title:`안에서 닫기(제어)`,children:[(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`code`,{children:`open`}),`·`,(0,T.jsx)(`code`,{children:`onOpenChange`}),`로 열림을 직접 관리하면 안쪽 버튼(적용)으로 닫을 수 있습니다.`]}),(0,T.jsx)(h,{code:j,label:`제어 예제 코드`,children:(0,T.jsx)(A,{})})]}),(0,T.jsxs)(_,{id:`cell-preview`,title:`목록 셀 상세 미리보기`,children:[(0,T.jsxs)(`p`,{children:[`목록에서 상세 화면으로 가지 않고 내용만 확인할 때 씁니다. `,(0,T.jsx)(`code`,{children:`placement="right"`}),`·`,(0,T.jsx)(`code`,{children:`align="start"`}),`로 셀 오른쪽 위에 맞추고`,` `,(0,T.jsx)(`code`,{children:`width`}),`로 너비를 고정해 표가 가려지는 범위를 줄입니다.`]}),(0,T.jsx)(h,{code:I,label:`셀 미리보기 예제 코드`,align:`start`,children:(0,T.jsx)(F,{})})]}),(0,T.jsxs)(_,{id:`help`,title:`도움말 안내`,children:[(0,T.jsxs)(`p`,{children:[`항목 이름 옆에 도움말 아이콘 버튼을 둡니다. 제목이 없으므로 `,(0,T.jsx)(`code`,{children:`aria-label`}),`로 말풍선 이름을 줍니다. 마우스를 올리면 뜨는 Tooltip과 달리 눌러야 열리므로 키보드·터치 사용자도 긴 안내를 끝까지 읽을 수 있습니다.`]}),(0,T.jsx)(h,{code:z,label:`도움말 예제 코드`,children:(0,T.jsx)(R,{})})]}),(0,T.jsxs)(_,{id:`memo`,title:`작은 입력 폼(메모)`,children:[(0,T.jsxs)(`p`,{children:[`화면을 바꾸지 않고 메모 한 줄처럼 짧게 입력받을 때 씁니다. 열릴 때 입력값을 저장된 값으로 되돌리고, 저장·취소 버튼으로 닫습니다. 입력이 여러 개거나 검증이 복잡하면 `,(0,T.jsx)(u,{to:`/docs/dialog`,children:`Dialog`}),`를 씁니다.`]}),(0,T.jsx)(h,{code:V,label:`메모 입력 예제 코드`,align:`start`,children:(0,T.jsx)(B,{})})]})]}),(0,T.jsxs)(g,{id:`accessibility`,title:`접근성`,children:[(0,T.jsxs)(`p`,{children:[`말풍선은 `,(0,T.jsx)(`code`,{children:`role="dialog"`}),`(모달 아님)이고, 트리거에 `,(0,T.jsx)(`code`,{children:`aria-expanded`}),`와 `,(0,T.jsx)(`code`,{children:`aria-controls`}),`가 붙습니다.`]}),(0,T.jsx)(v,{rows:[[`Enter / Space`,`트리거에서 말풍선을 열고 닫습니다.`],[`Tab`,`말풍선 안 요소로 이동합니다. 바깥으로 나가면 말풍선이 닫힙니다.`],[`Esc`,`말풍선을 닫고 트리거로 돌아갑니다.`]]}),(0,T.jsxs)(`ul`,{children:[(0,T.jsx)(`li`,{children:`열리면 포커스가 말풍선으로 들어갑니다.`}),(0,T.jsx)(`li`,{children:`대화상자 안에서 열어도 대화상자 위에 뜹니다.`}),(0,T.jsxs)(`li`,{children:[`말풍선에는 이름이 있어야 합니다. `,(0,T.jsx)(`code`,{children:`title`}),`이 없으면 `,(0,T.jsx)(`code`,{children:`aria-label`}),`을 줍니다. 아이콘만 있는 트리거에는`,` `,(0,T.jsx)(`code`,{children:`IconButton`}),`의 `,(0,T.jsx)(`code`,{children:`label`}),`로 버튼 이름을 줍니다.`]}),(0,T.jsx)(`li`,{children:`모달이 아니라서 Tab으로 바깥으로 나갈 수 있습니다. 입력 폼을 담으면 저장·취소 버튼을 두어 키보드로 끝낼 수 있게 하고, 닫히면 포커스가 트리거로 돌아갑니다.`}),(0,T.jsxs)(`li`,{children:[`도움말 버튼은 입력의 `,(0,T.jsx)(`code`,{children:`<label>`}),` 안에 넣지 않습니다. 버튼 이름이 입력 이름에 섞여 읽힙니다.`]}),(0,T.jsx)(`li`,{children:`마우스를 올렸을 때만 보여야 하는 짧은 이름표는 Popover가 아니라 Tooltip을 씁니다.`})]})]}),(0,T.jsx)(g,{id:`api`,title:`API`,children:(0,T.jsx)(y,{component:E,element:null})})]})}export{H as default};