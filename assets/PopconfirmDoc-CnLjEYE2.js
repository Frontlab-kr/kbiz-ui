import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,i as n,o as r,r as i,t as a}from"./dist-CQUaf9OA.js";import{Ivn as o,Mvn as s,Nvn as c,Pvn as l,dvn as u,pN as d}from"./index-BxVuiEI_.js";import{t as f}from"./Popover.module-Oe3J1pdk.js";import{t as p}from"./CodeBlock-DwlOXqPB.js";import{t as m}from"./Demo-Cm1eP0ie.js";import{n as h,r as g,t as _}from"./DocPage-CAHIGnGl.js";import{t as v}from"./PropsTable-B0MEPH69.js";import{t as y}from"./Input-BSSgULh0.js";import{t as b}from"./IconButton-DAHxcHt8.js";import{t as x}from"./Checkbox-DW5Jp64G.js";var S={content:`kb-Popconfirm-content`,message:`kb-Popconfirm-message`,icon:`kb-Popconfirm-icon`,title:`kb-Popconfirm-title`,description:`kb-Popconfirm-description`,buttons:`kb-Popconfirm-buttons`},C=e(o(),1),w=c();function T({title:e,description:o,onConfirm:c,onCancel:u,okText:d=`확인`,cancelText:p=`취소`,okType:m=`primary`,children:h,placement:g=`top`,disabled:_=!1,open:v,onOpenChange:y,className:b}){let[x,T]=(0,C.useState)(!1),[E,D]=(0,C.useState)(!1),O=v??x,k=(0,C.useId)(),A=(0,C.useId)(),j=(0,C.useRef)(null),M=(0,C.useRef)(null),N=e=>{v===void 0&&T(e),y?.(e)};return(0,w.jsxs)(a,{open:O,onOpenChange:e=>{e&&_||(e||!E)&&(e||u?.(),N(e))},children:[(0,w.jsx)(r,{asChild:!0,children:h}),(0,w.jsx)(t,{children:(0,w.jsxs)(n,{role:`alertdialog`,side:g,sideOffset:6,collisionPadding:8,className:l(f.content,S.content,b),"aria-labelledby":k,"aria-describedby":o?A:void 0,onOpenAutoFocus:e=>{e.preventDefault(),(m===`danger`?M:j).current?.focus()},children:[(0,w.jsxs)(`div`,{className:S.message,children:[(0,w.jsxs)(`svg`,{className:S.icon,width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:[(0,w.jsx)(`circle`,{cx:`8`,cy:`8`,r:`7`,fill:`currentColor`}),(0,w.jsx)(`path`,{d:`M8 4.5v4.2`,stroke:`var(--kb-color-bg)`,strokeWidth:`1.6`,strokeLinecap:`round`}),(0,w.jsx)(`circle`,{cx:`8`,cy:`11.3`,r:`0.9`,fill:`var(--kb-color-bg)`})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`div`,{id:k,className:S.title,children:e}),o&&(0,w.jsx)(`div`,{id:A,className:S.description,children:o})]})]}),(0,w.jsxs)(`div`,{className:S.buttons,children:[(0,w.jsx)(s,{ref:M,size:`small`,disabled:E,onClick:()=>{u?.(),N(!1)},children:p}),(0,w.jsx)(s,{ref:j,size:`small`,type:`primary`,danger:m===`danger`,loading:E,onClick:async()=>{let e=c?.();if(e&&typeof e.then==`function`){D(!0);try{await e,N(!1)}catch{}finally{D(!1)}}else N(!1)},children:d})]}),(0,w.jsx)(i,{className:f.arrow,width:12,height:6})]})})]})}try{T.displayName=`Popconfirm`,T.__docgenInfo={description:`버튼 옆에 바로 뜨는 짧은 확인. 대화상자를 띄울 만큼은 아닌 삭제·초기화 확인에 쓴다.

\`role="alertdialog"\`로 문구를 읽어 주고, 열리면 포커스가 버튼으로 들어간다.
위험 동작(\`okType="danger"\`)이면 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스를 둔다.
닫히면 트리거로 돌아간다.`,displayName:`Popconfirm`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:"확인 문구. 예: `'선택한 2건을 삭제할까요?'`",name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`보충 설명`,name:`description`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`ReactNode`}},onConfirm:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인 버튼을 누를 때. Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고,
성공하면 닫고 실패하면 열어 둔다.`,name:`onConfirm`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`(() => void | Promise<unknown>)`}},onCancel:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`취소(취소 버튼, Esc, 바깥 클릭)`,name:`onCancel`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`(() => void)`}},okText:{defaultValue:{value:`확인`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인 버튼 글자`,name:`okText`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'확인'`},type:{name:`ReactNode`}},cancelText:{defaultValue:{value:`취소`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`취소 버튼 글자`,name:`cancelText`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'취소'`},type:{name:`ReactNode`}},okType:{defaultValue:{value:`primary`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:"확인 버튼 종류. 삭제처럼 되돌리기 어려운 동작은 `'danger'`.",name:`okType`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'primary'`},type:{name:`enum`,raw:`"danger" | "primary"`,value:[{value:`"danger"`},{value:`"primary"`}]}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`확인을 묻는 요소 하나(보통 Button). ref와 이벤트를 받는 컴포넌트여야 한다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!0,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>>`}},placement:{defaultValue:{value:`top`},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`위치`,name:`placement`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{default:`'top'`},type:{name:`enum`,raw:`PopconfirmPlacement`,value:[{value:`"left"`},{value:`"right"`},{value:`"top"`},{value:`"bottom"`}]}},disabled:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`묻지 않게 막기(트리거를 눌러도 열리지 않는다)`,name:`disabled`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`boolean`}},open:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`열림 여부(제어)`,name:`open`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`boolean`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:`열림이 바뀔 때`,name:`onOpenChange`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`((open: boolean) => void)`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Popconfirm/Popconfirm.tsx`,name:`PopconfirmProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}function E(){let[e,t]=(0,C.useState)(``);return(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,w.jsx)(T,{title:`조회조건을 초기화할까요?`,description:`입력한 조건이 모두 지워집니다.`,onConfirm:()=>t(`초기화했습니다.`),onCancel:()=>t(`취소했습니다.`),children:(0,w.jsx)(s,{children:`초기화`})}),(0,w.jsx)(`span`,{role:`status`,children:e})]})}var D=`import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="조회조건을 초기화할까요?"
        description="입력한 조건이 모두 지워집니다."
        onConfirm={() => setMessage('초기화했습니다.')}
        onCancel={() => setMessage('취소했습니다.')}
      >
        <Button>초기화</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
`,O=0,k=()=>new Promise((e,t)=>setTimeout(()=>++O%2?e():t(Error(`fail`)),800));function A(){let[e,t]=(0,C.useState)(``);return(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,w.jsx)(T,{title:`선택한 2건을 삭제할까요?`,description:`삭제한 뒤에는 되돌릴 수 없습니다.`,okText:`삭제`,okType:`danger`,placement:`bottom`,onConfirm:async()=>{t(``);try{await k(),t(`2건을 삭제했습니다.`)}catch(e){throw t(`삭제하지 못했습니다. 다시 시도하세요.`),e}},children:(0,w.jsx)(s,{danger:!0,children:`삭제`})}),(0,w.jsx)(`span`,{role:`status`,children:e})]})}var j=`import { Button, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

/** 서버 요청을 흉내 낸다. 두 번에 한 번 실패한다. */
let count = 0;
const deleteRows = () =>
  new Promise<void>((resolve, reject) => setTimeout(() => (++count % 2 ? resolve() : reject(new Error('fail'))), 800));

export default function Danger() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Popconfirm
        title="선택한 2건을 삭제할까요?"
        description="삭제한 뒤에는 되돌릴 수 없습니다."
        okText="삭제"
        okType="danger"
        placement="bottom"
        onConfirm={async () => {
          setMessage('');
          try {
            await deleteRows();
            setMessage('2건을 삭제했습니다.');
          } catch (e) {
            setMessage('삭제하지 못했습니다. 다시 시도하세요.');
            throw e; // 다시 던지면 확인 창이 열린 채로 남는다.
          }
        }}
      >
        <Button danger>삭제</Button>
      </Popconfirm>
      <span role="status">{message}</span>
    </div>
  );
}
`;function M(){let[e,t]=(0,C.useState)(``),[n,r]=(0,C.useState)(``),i=e!==``,a=()=>{t(``),r(`목록으로 돌아갔습니다.`)};return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:360},children:[(0,w.jsx)(y,{"aria-label":`비고`,placeholder:`비고를 입력해 보세요`,value:e,onChange:e=>t(e.target.value)}),(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,w.jsx)(T,{title:`저장하지 않고 나갈까요?`,description:`입력한 비고가 사라집니다.`,okText:`나가기`,cancelText:`계속 작성`,disabled:!i,onConfirm:a,children:(0,w.jsx)(s,{onClick:()=>!i&&a(),children:`목록으로`})}),(0,w.jsx)(`span`,{role:`status`,children:n})]})]})}var N=`import { Button, Input, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * 고친 내용이 있을 때만 묻는다. 고친 게 없으면 disabled로 묻지 않고 버튼의 onClick이 바로 실행된다.
 * okText·cancelText로 버튼 글자를 동작 이름으로 바꾼다.
 */
export default function LeaveConfirm() {
  const [memo, setMemo] = useState('');
  const [message, setMessage] = useState('');
  const dirty = memo !== '';
  const leave = () => {
    setMemo('');
    setMessage('목록으로 돌아갔습니다.');
  };

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <Input aria-label="비고" placeholder="비고를 입력해 보세요" value={memo} onChange={(e) => setMemo(e.target.value)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Popconfirm
          title="저장하지 않고 나갈까요?"
          description="입력한 비고가 사라집니다."
          okText="나가기"
          cancelText="계속 작성"
          disabled={!dirty}
          onConfirm={leave}
        >
          <Button onClick={() => !dirty && leave()}>목록으로</Button>
        </Popconfirm>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}
`,P=[{code:`C-1021`,name:`(주)한빛상사`,manager:`김민준`},{code:`C-1034`,name:`대성물산(주)`,manager:`이서연`},{code:`C-1047`,name:`우리유통`,manager:`박지훈`}],F={padding:`8px 12px`,borderBottom:`1px solid var(--kb-color-border-subtle)`,textAlign:`left`};function I(){let[e,t]=(0,C.useState)(P),[n,r]=(0,C.useState)(``),i=(0,C.useRef)(null);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,w.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`},children:[(0,w.jsxs)(`caption`,{ref:i,tabIndex:-1,style:{textAlign:`left`,fontWeight:700,paddingBottom:8},children:[`거래처 목록 `,e.length,`건`]}),(0,w.jsx)(`thead`,{children:(0,w.jsxs)(`tr`,{style:{background:`var(--kb-color-bg-muted)`},children:[(0,w.jsx)(`th`,{scope:`col`,style:F,children:`코드`}),(0,w.jsx)(`th`,{scope:`col`,style:F,children:`거래처명`}),(0,w.jsx)(`th`,{scope:`col`,style:F,children:`담당자`}),(0,w.jsx)(`th`,{scope:`col`,style:{...F,width:48},children:(0,w.jsx)(`span`,{style:{position:`absolute`,width:1,height:1,overflow:`hidden`,clip:`rect(0 0 0 0)`},children:`삭제`})})]})}),(0,w.jsx)(`tbody`,{children:e.map(e=>(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`td`,{style:F,children:e.code}),(0,w.jsx)(`td`,{style:F,children:e.name}),(0,w.jsx)(`td`,{style:F,children:e.manager}),(0,w.jsx)(`td`,{style:F,children:(0,w.jsx)(T,{title:`${e.name}을(를) 삭제할까요?`,description:`거래 내역은 남고 거래처만 목록에서 빠집니다.`,okText:`삭제`,okType:`danger`,placement:`left`,onConfirm:()=>{t(t=>t.filter(t=>t.code!==e.code)),r(`${e.name}을(를) 삭제했습니다.`),requestAnimationFrame(()=>i.current?.focus())},children:(0,w.jsx)(b,{size:`small`,type:`text`,danger:!0,icon:(0,w.jsx)(d,{size:16}),label:`${e.name} 삭제`})})})]},e.code))})]}),(0,w.jsx)(`span`,{role:`status`,children:n})]})}var L=`import { Delete } from '@kbiz-ui/icons';
import { IconButton, Popconfirm } from '@kbiz-ui/react';
import { useRef, useState } from 'react';

const initial = [
  { code: 'C-1021', name: '(주)한빛상사', manager: '김민준' },
  { code: 'C-1034', name: '대성물산(주)', manager: '이서연' },
  { code: 'C-1047', name: '우리유통', manager: '박지훈' },
];

const cell = { padding: '8px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)', textAlign: 'left' as const };

/**
 * 행마다 삭제 버튼을 두고 그 행 이름을 넣어 묻는다.
 * 삭제하면 트리거가 사라지므로 포커스를 표 제목으로 옮겨 길을 잃지 않게 한다.
 */
export default function RowDelete() {
  const [rows, setRows] = useState(initial);
  const [message, setMessage] = useState('');
  const captionRef = useRef<HTMLTableCaptionElement>(null);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <caption ref={captionRef} tabIndex={-1} style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>
          거래처 목록 {rows.length}건
        </caption>
        <thead>
          <tr style={{ background: 'var(--kb-color-bg-muted)' }}>
            <th scope="col" style={cell}>코드</th>
            <th scope="col" style={cell}>거래처명</th>
            <th scope="col" style={cell}>담당자</th>
            <th scope="col" style={{ ...cell, width: 48 }}>
              <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>삭제</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.code}>
              <td style={cell}>{row.code}</td>
              <td style={cell}>{row.name}</td>
              <td style={cell}>{row.manager}</td>
              <td style={cell}>
                <Popconfirm
                  title={\`\${row.name}을(를) 삭제할까요?\`}
                  description="거래 내역은 남고 거래처만 목록에서 빠집니다."
                  okText="삭제"
                  okType="danger"
                  placement="left"
                  onConfirm={() => {
                    setRows((prev) => prev.filter((r) => r.code !== row.code));
                    setMessage(\`\${row.name}을(를) 삭제했습니다.\`);
                    // 트리거(행)가 사라진 뒤 포커스를 표 제목으로 옮긴다.
                    requestAnimationFrame(() => captionRef.current?.focus());
                  }}
                >
                  <IconButton size="small" type="text" danger icon={<Delete size={16} />} label={\`\${row.name} 삭제\`} />
                </Popconfirm>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <span role="status">{message}</span>
    </div>
  );
}
`,R=()=>new Promise(e=>setTimeout(e,1200));function z(){let[e,t]=(0,C.useState)(!1),[n,r]=(0,C.useState)(!1),[i,a]=(0,C.useState)(``);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,w.jsx)(x,{checked:n,onChange:r,children:`증빙 서류를 첨부했습니다`}),(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,w.jsx)(T,{title:`지출결의서를 상신할까요?`,description:`상신하면 결재가 끝날 때까지 고칠 수 없습니다.`,okText:`상신`,placement:`right`,open:e,onOpenChange:e=>{e&&!n?a(`증빙 서류 첨부를 먼저 확인하세요.`):(e&&a(``),t(e))},onConfirm:async()=>{await R(),a(`상신했습니다. 결재선: 팀장 → 재무팀장`)},children:(0,w.jsx)(s,{type:`primary`,children:`결재 상신`})}),(0,w.jsx)(`span`,{role:`status`,children:i})]})]})}var B=`import { Button, Checkbox, Popconfirm } from '@kbiz-ui/react';
import { useState } from 'react';

const submitApproval = () => new Promise<void>((resolve) => setTimeout(resolve, 1200));

/**
 * open·onOpenChange로 열림을 직접 관리한다. 열기 전에 필수 조건을 확인하고, 모자라면 열지 않고 안내만 한다.
 * 상신은 서버 요청이라 onConfirm이 Promise를 돌려주고, 끝날 때까지 확인 버튼에 처리 중이 표시된다.
 */
export default function Validate() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox checked={checked} onChange={setChecked}>
        증빙 서류를 첨부했습니다
      </Checkbox>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Popconfirm
          title="지출결의서를 상신할까요?"
          description="상신하면 결재가 끝날 때까지 고칠 수 없습니다."
          okText="상신"
          placement="right"
          open={open}
          onOpenChange={(next) => {
            if (next && !checked) {
              setMessage('증빙 서류 첨부를 먼저 확인하세요.');
              return;
            }
            if (next) setMessage('');
            setOpen(next);
          }}
          onConfirm={async () => {
            await submitApproval();
            setMessage('상신했습니다. 결재선: 팀장 → 재무팀장');
          }}
        >
          <Button type="primary">결재 상신</Button>
        </Popconfirm>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}
`;function V(){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(m,{code:D,label:`대표 예제 코드`,children:(0,w.jsx)(E,{})}),(0,w.jsxs)(h,{id:`usage`,title:`사용법`,children:[(0,w.jsx)(p,{label:`가져오기 코드`,code:`import { Popconfirm } from '@kbiz-ui/react';`}),(0,w.jsxs)(`p`,{children:[`버튼 옆에 바로 뜨는 짧은 확인입니다. 확인 문구 한 줄과 확인·취소 버튼만 있으면 될 때 씁니다. 내용이 길거나 입력을 받아야 하면`,` `,(0,w.jsx)(u,{to:`/docs/dialog`,children:`Dialog`}),`를 씁니다.`]})]}),(0,w.jsxs)(h,{id:`examples`,title:`예제`,children:[(0,w.jsx)(g,{id:`basic`,title:`기본`,children:(0,w.jsx)(m,{code:D,label:`기본 예제 코드`,children:(0,w.jsx)(E,{})})}),(0,w.jsxs)(g,{id:`danger`,title:`삭제 확인·서버 처리`,children:[(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`code`,{children:`okType="danger"`}),`면 확인 버튼이 빨간색이 되고, 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스가 갑니다.`,` `,(0,w.jsx)(`code`,{children:`onConfirm`}),`이 Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고, 실패(reject)하면 창을 열어 둡니다.`]}),(0,w.jsx)(m,{code:j,label:`삭제 확인 예제 코드`,children:(0,w.jsx)(A,{})})]}),(0,w.jsxs)(g,{id:`row-delete`,title:`목록 행 삭제`,children:[(0,w.jsxs)(`p`,{children:[`행마다 아이콘 삭제 버튼을 두고 확인 문구에 그 행의 이름을 넣어 무엇을 지우는지 분명히 합니다. 표 오른쪽 끝에서는`,` `,(0,w.jsx)(`code`,{children:`placement="left"`}),`로 표 안쪽에 띄웁니다. 삭제하면 트리거가 사라지므로 포커스를 표 제목으로 옮깁니다.`]}),(0,w.jsx)(m,{code:L,label:`행 삭제 예제 코드`,align:`start`,children:(0,w.jsx)(I,{})})]}),(0,w.jsxs)(g,{id:`disabled`,title:`필요할 때만 묻기·버튼 글자`,children:[(0,w.jsxs)(`p`,{children:[`고친 내용이 없으면 `,(0,w.jsx)(`code`,{children:`disabled`}),`로 묻지 않고 버튼의 `,(0,w.jsx)(`code`,{children:`onClick`}),`을 바로 실행합니다. `,(0,w.jsx)(`code`,{children:`okText`}),`·`,(0,w.jsx)(`code`,{children:`cancelText`}),`는 “확인/취소” 대신 “나가기/계속 작성”처럼 동작 이름으로 씁니다.`]}),(0,w.jsx)(m,{code:N,label:`필요할 때만 묻기 예제 코드`,align:`start`,children:(0,w.jsx)(M,{})})]}),(0,w.jsxs)(g,{id:`controlled`,title:`열기 전 확인(제어)·비동기 처리`,children:[(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`code`,{children:`open`}),`·`,(0,w.jsx)(`code`,{children:`onOpenChange`}),`로 열림을 직접 관리하면 열기 전에 필수 조건을 확인해 모자랄 때는 열지 않고 안내할 수 있습니다.`,` `,(0,w.jsx)(`code`,{children:`onConfirm`}),`이 Promise를 돌려주면 끝날 때까지 확인 버튼이 처리 중으로 바뀌고 취소·Esc가 막힙니다.`]}),(0,w.jsx)(m,{code:B,label:`열기 전 확인 예제 코드`,align:`start`,children:(0,w.jsx)(z,{})})]})]}),(0,w.jsxs)(h,{id:`accessibility`,title:`접근성`,children:[(0,w.jsxs)(`p`,{children:[`확인 창은 `,(0,w.jsx)(`code`,{children:`role="alertdialog"`}),`이고, 확인 문구가 이름(`,(0,w.jsx)(`code`,{children:`aria-labelledby`}),`), 설명이 설명(`,(0,w.jsx)(`code`,{children:`aria-describedby`}),`)으로 연결되어 열리자마자 화면 낭독기가 읽습니다.`]}),(0,w.jsx)(_,{rows:[[`Enter / Space`,`트리거에서 확인 창을 엽니다. 창 안에서는 포커스된 버튼을 누릅니다.`],[`Tab`,`취소·확인 버튼 사이를 이동합니다.`],[`Esc`,"취소하고 닫습니다(`onCancel`). 트리거로 돌아갑니다."]]}),(0,w.jsxs)(`ul`,{children:[(0,w.jsx)(`li`,{children:`열리면 확인 버튼(위험 동작이면 취소 버튼)에 포커스가 갑니다.`}),(0,w.jsx)(`li`,{children:`처리 중에는 Esc·바깥 클릭으로 닫히지 않습니다.`}),(0,w.jsx)(`li`,{children:`확인 문구는 “삭제할까요?”처럼 무엇을 하는지 묻고, 대상(행 이름·건수)을 넣습니다. 확인 버튼 글자도 “삭제”·“상신”처럼 동작 이름을 씁니다.`}),(0,w.jsxs)(`li`,{children:[`아이콘만 있는 트리거에는 `,(0,w.jsx)(`code`,{children:`IconButton`}),`의 `,(0,w.jsx)(`code`,{children:`label`}),`로 “(주)한빛상사 삭제”처럼 대상까지 넣은 이름을 줍니다.`]}),(0,w.jsxs)(`li`,{children:[`확인한 결과(삭제했습니다 등)는 `,(0,w.jsx)(`code`,{children:`role="status"`}),` 영역이나 Toast로 알립니다. 확인 창은 닫히면서 사라지므로 결과를 담을 수 없습니다.`]}),(0,w.jsx)(`li`,{children:`삭제로 트리거가 사라지면 포커스가 갈 곳이 없어지므로, 표 제목이나 다음 행처럼 가까운 곳으로 직접 옮깁니다.`})]})]}),(0,w.jsx)(h,{id:`api`,title:`API`,children:(0,w.jsx)(v,{component:T,element:null})})]})}export{V as default};