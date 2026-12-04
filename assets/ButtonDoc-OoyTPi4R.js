import{a as e,c as t,i as n,o as r,s as i}from"./index-Bw8qODNq.js";import{t as a}from"./CodeBlock-fTRWnyHv.js";import{n as o,r as s,t as c}from"./DocPage-C9lcsYh0.js";var l=t(i(),1),u=e();function d({code:e,label:t,children:n,defaultOpen:r=!1,align:i=`center`}){let[o,s]=(0,l.useState)(r),c=(0,l.useId)();return(0,u.jsxs)(`div`,{className:`demo`,children:[(0,u.jsx)(`div`,{className:`demo-preview demo-preview--${i}`,children:n}),(0,u.jsxs)(`div`,{className:`demo-toolbar`,children:[(0,u.jsx)(`span`,{className:`demo-tag`,children:`미리보기`}),(0,u.jsx)(`button`,{type:`button`,className:`demo-toggle`,"aria-expanded":o,"aria-controls":c,onClick:()=>s(e=>!e),children:o?`코드 접기`:`코드 보기`})]}),(0,u.jsx)(`div`,{id:c,hidden:!o,children:(0,u.jsx)(a,{code:e,label:t})})]})}function f({text:e}){return(0,u.jsx)(u.Fragment,{children:e.split(/(`[^`]+`)/g).map((e,t)=>e.startsWith("`")&&e.endsWith("`")?(0,u.jsx)(`code`,{children:e.slice(1,-1)},t):e)})}function p(e){return e.name===`enum`&&e.value?e.value.map(e=>e.value).join(` | `):e.raw??e.name}function m({component:e}){let t=e.__docgenInfo;if(!t)return(0,u.jsx)(`p`,{children:`props 정보를 불러오지 못했습니다.`});let n=Object.values(t.props).sort((e,t)=>e.name.localeCompare(t.name));return(0,u.jsxs)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`${t.displayName} props`,tabIndex:0,children:[(0,u.jsxs)(`table`,{className:`doc-table`,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`col`,children:`이름`}),(0,u.jsx)(`th`,{scope:`col`,children:`타입`}),(0,u.jsx)(`th`,{scope:`col`,children:`기본값`}),(0,u.jsx)(`th`,{scope:`col`,children:`설명`})]})}),(0,u.jsx)(`tbody`,{children:n.map(e=>(0,u.jsxs)(`tr`,{children:[(0,u.jsxs)(`th`,{scope:`row`,children:[(0,u.jsx)(`code`,{children:e.name}),e.required&&(0,u.jsx)(`span`,{className:`required`,"aria-label":`필수`,children:`*`})]}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{className:`type`,children:p(e.type)})}),(0,u.jsx)(`td`,{children:e.defaultValue?(0,u.jsx)(`code`,{children:String(e.defaultValue.value)}):`-`}),(0,u.jsx)(`td`,{children:(0,u.jsx)(f,{text:e.description.replace(/@default.*$/s,``).trim()||`-`})})]},e.name))})]}),(0,u.jsxs)(`p`,{className:`table-note`,children:[`위 props 외에 `,(0,u.jsx)(`code`,{children:`<button>`}),`의 기본 HTML 속성(`,(0,u.jsx)(`code`,{children:`aria-*`}),`, `,(0,u.jsx)(`code`,{children:`onClick`}),` 등)을 모두 받습니다.`]})]})}function h(){let[e,t]=(0,l.useState)(0);return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{onClick:()=>t(e=>e+1),children:`저장`}),(0,u.jsx)(`span`,{role:`status`,children:e>0?`${e}번 저장했습니다`:``})]})}var g=`import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function BasicDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="row">
      <Button onClick={() => setCount((c) => c + 1)}>저장</Button>
      <span role="status">{count > 0 ? \`\${count}번 저장했습니다\` : ''}</span>
    </div>
  );
}
`;function _(){return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{danger:!0,children:`삭제`}),(0,u.jsx)(n,{type:`primary`,danger:!0,children:`영구 삭제`}),(0,u.jsx)(n,{type:`text`,danger:!0,children:`행 삭제`})]})}var v=`import { Button } from '@kbiz-ui/react';

export default function DangerDemo() {
  return (
    <div className="row">
      <Button danger>삭제</Button>
      <Button type="primary" danger>
        영구 삭제
      </Button>
      <Button type="text" danger>
        행 삭제
      </Button>
    </div>
  );
}
`;function y(){return(0,u.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:(0,u.jsx)(`path`,{d:`M8 2v8m0 0-3-3m3 3 3-3M3 13h10`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}function b(){return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{icon:(0,u.jsx)(y,{}),children:`엑셀 다운로드`}),(0,u.jsx)(n,{icon:(0,u.jsx)(y,{}),"aria-label":`엑셀 다운로드`})]})}var x=`import { Button } from '@kbiz-ui/react';

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2v8m0 0-3-3m3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function IconsDemo() {
  return (
    <div className="row">
      <Button icon={<DownloadIcon />}>엑셀 다운로드</Button>
      {/* 아이콘만 있는 버튼은 aria-label이 필수 */}
      <Button icon={<DownloadIcon />} aria-label="엑셀 다운로드" />
    </div>
  );
}
`;function S(){let[e,t]=(0,l.useState)(!1);return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{type:`primary`,loading:e,onClick:()=>{t(!0),setTimeout(()=>t(!1),2e3)},children:e?`저장 중`:`저장`}),(0,u.jsx)(n,{disabled:!0,children:`비활성`})]})}var C=`import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function LoadingDemo() {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };

  return (
    <div className="row">
      <Button type="primary" loading={saving} onClick={save}>
        {saving ? '저장 중' : '저장'}
      </Button>
      <Button disabled>비활성</Button>
    </div>
  );
}
`;function w(){return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{size:`small`,children:`작게`}),(0,u.jsx)(n,{children:`보통`}),(0,u.jsx)(n,{size:`large`,children:`크게`})]})}var T=`import { Button } from '@kbiz-ui/react';

export default function SizesDemo() {
  return (
    <div className="row">
      <Button size="small">작게</Button>
      <Button>보통</Button>
      <Button size="large">크게</Button>
    </div>
  );
}
`;function E(){let[e,t]=(0,l.useState)(``);return(0,u.jsxs)(`form`,{className:`row`,onSubmit:e=>{e.preventDefault(),t(`조회했습니다`)},children:[(0,u.jsx)(n,{onClick:()=>t(`초기화했습니다 (제출 안 됨)`),children:`초기화`}),(0,u.jsx)(n,{type:`primary`,htmlType:`submit`,children:`조회`}),(0,u.jsx)(`span`,{role:`status`,children:e})]})}var D=`import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function SubmitDemo() {
  const [message, setMessage] = useState('');
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        setMessage('조회했습니다');
      }}
    >
      {/* 기본값 type="button" — 눌러도 폼이 제출되지 않는다 */}
      <Button onClick={() => setMessage('초기화했습니다 (제출 안 됨)')}>초기화</Button>
      {/* 제출 버튼은 htmlType="submit"을 명시한다 */}
      <Button type="primary" htmlType="submit">
        조회
      </Button>
      <span role="status">{message}</span>
    </form>
  );
}
`;function O(){return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{type:`primary`,children:`조회`}),(0,u.jsx)(n,{children:`신규`}),(0,u.jsx)(n,{children:`저장`}),(0,u.jsx)(n,{danger:!0,children:`삭제`}),(0,u.jsx)(n,{children:`엑셀`})]})}var k=`import { Button } from '@kbiz-ui/react';

/** 화면 상단 버튼 영역: 주 버튼(조회)은 하나만, 삭제는 danger */
export default function ToolbarDemo() {
  return (
    <div className="row">
      <Button type="primary">조회</Button>
      <Button>신규</Button>
      <Button>저장</Button>
      <Button danger>삭제</Button>
      <Button>엑셀</Button>
    </div>
  );
}
`;function A(){return(0,u.jsxs)(`div`,{className:`row`,children:[(0,u.jsx)(n,{type:`primary`,children:`조회`}),(0,u.jsx)(n,{children:`초기화`}),(0,u.jsx)(n,{type:`text`,children:`닫기`}),(0,u.jsx)(n,{type:`link`,children:`상세 보기`})]})}var j=`import { Button } from '@kbiz-ui/react';

export default function TypesDemo() {
  return (
    <div className="row">
      <Button type="primary">조회</Button>
      <Button>초기화</Button>
      <Button type="text">닫기</Button>
      <Button type="link">상세 보기</Button>
    </div>
  );
}
`;function M(){return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(d,{code:k,label:`화면 버튼 영역 예제 코드`,children:(0,u.jsx)(O,{})}),(0,u.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,u.jsx)(a,{label:`가져오기 코드`,code:`import { Button } from '@kbiz-ui/react';`}),(0,u.jsxs)(`p`,{children:[`props 이름은 Ant Design과 같습니다(`,(0,u.jsx)(`code`,{children:`type`}),`, `,(0,u.jsx)(`code`,{children:`danger`}),`, `,(0,u.jsx)(`code`,{children:`size`}),`, `,(0,u.jsx)(`code`,{children:`loading`}),`, `,(0,u.jsx)(`code`,{children:`icon`}),`,`,` `,(0,u.jsx)(`code`,{children:`htmlType`}),`). 기존 화면을 옮길 때 그대로 쓸 수 있습니다.`]})]}),(0,u.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,u.jsxs)(s,{id:`basic`,title:`기본`,children:[(0,u.jsx)(`p`,{children:`텍스트 하나로 동작을 나타냅니다. 업무 화면에서는 "저장", "조회"처럼 짧은 동사를 씁니다.`}),(0,u.jsx)(d,{code:g,label:`기본 예제 코드`,children:(0,u.jsx)(h,{})})]}),(0,u.jsxs)(s,{id:`types`,title:`종류`,children:[(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`code`,{children:`primary`}),`는 화면의 주 동작에 씁니다. 한 화면에 하나만 두는 것을 권장합니다. `,(0,u.jsx)(`code`,{children:`text`}),`와 `,(0,u.jsx)(`code`,{children:`link`}),`는 덜 중요한 동작에 씁니다.`]}),(0,u.jsx)(d,{code:j,label:`종류 예제 코드`,children:(0,u.jsx)(A,{})})]}),(0,u.jsxs)(s,{id:`danger`,title:`위험`,children:[(0,u.jsxs)(`p`,{children:[`삭제처럼 되돌리기 어려운 동작에는 `,(0,u.jsx)(`code`,{children:`danger`}),`를 씁니다.`]}),(0,u.jsx)(d,{code:v,label:`위험 예제 코드`,children:(0,u.jsx)(_,{})})]}),(0,u.jsxs)(s,{id:`sizes`,title:`크기`,children:[(0,u.jsxs)(`p`,{children:[`기본 높이는 `,(0,u.jsx)(r,{to:`/docs/density`,children:`밀도`}),`를 따릅니다(기본 32px, 촘촘하게 28px). `,(0,u.jsx)(`code`,{children:`size`}),`로 한 단계 작게·크게 할 수 있습니다.`]}),(0,u.jsx)(d,{code:T,label:`크기 예제 코드`,children:(0,u.jsx)(w,{})})]}),(0,u.jsxs)(s,{id:`icons`,title:`아이콘`,children:[(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`code`,{children:`icon`}),`은 글자 앞에 붙습니다. 아이콘만 있는 버튼은 `,(0,u.jsx)(`code`,{children:`aria-label`}),`로 이름을 꼭 줘야 합니다.`]}),(0,u.jsx)(d,{code:x,label:`아이콘 예제 코드`,children:(0,u.jsx)(b,{})})]}),(0,u.jsxs)(s,{id:`loading`,title:`처리 중·비활성`,children:[(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`code`,{children:`loading`}),` 중에는 다시 누를 수 없지만 포커스는 그대로 남아 키보드 사용자가 위치를 잃지 않습니다. 버튼을 눌러 보세요.`]}),(0,u.jsx)(d,{code:C,label:`처리 중 예제 코드`,children:(0,u.jsx)(S,{})})]}),(0,u.jsxs)(s,{id:`submit`,title:`폼 제출`,children:[(0,u.jsxs)(`p`,{children:[`HTML 버튼의 기본값은 제출이지만, 이 버튼은 `,(0,u.jsx)(`code`,{children:`type="button"`}),`이 기본입니다. 조회조건 폼에서 "초기화"를 눌렀는데 조회가 되는 실수를 막기 위해서입니다. 제출 버튼은 `,(0,u.jsx)(`code`,{children:`htmlType="submit"`}),`을 씁니다.`]}),(0,u.jsx)(d,{code:D,label:`폼 제출 예제 코드`,children:(0,u.jsx)(E,{})})]})]}),(0,u.jsxs)(o,{id:`accessibility`,title:`접근성`,children:[(0,u.jsxs)(`p`,{children:[`네이티브 `,(0,u.jsx)(`code`,{children:`<button>`}),`을 그대로 쓰므로 역할과 키보드 동작이 기본으로 맞습니다.`]}),(0,u.jsx)(c,{rows:[[`Tab`,`버튼으로 포커스를 옮깁니다.`],[`Enter`,`버튼을 누릅니다.`],[`Space`,`버튼을 누릅니다.`]]}),(0,u.jsxs)(`ul`,{children:[(0,u.jsxs)(`li`,{children:[`처리 중에는 `,(0,u.jsx)(`code`,{children:`aria-busy="true"`}),`와 `,(0,u.jsx)(`code`,{children:`aria-disabled="true"`}),`를 붙입니다. `,(0,u.jsx)(`code`,{children:`disabled`}),`를 쓰지 않아 포커스가 빠지지 않습니다.`]}),(0,u.jsx)(`li`,{children:`아이콘만 있는 버튼에 이름이 없으면 자동 접근성 테스트가 실패합니다.`}),(0,u.jsx)(`li`,{children:`모든 종류의 글자·배경 명도 대비가 4.5:1 이상입니다.`})]})]}),(0,u.jsx)(o,{id:`api`,title:`API`,children:(0,u.jsx)(m,{component:n})})]})}export{M as default};