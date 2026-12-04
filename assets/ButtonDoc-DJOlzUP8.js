import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,dvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";var d=e(t(),1),f=r();function p(){let[e,t]=(0,d.useState)(0);return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{onClick:()=>t(e=>e+1),children:`저장`}),(0,f.jsx)(`span`,{role:`status`,children:e>0?`${e}번 저장했습니다`:``})]})}var m=`import { Button } from '@kbiz-ui/react';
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
`;function h(){return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{danger:!0,children:`삭제`}),(0,f.jsx)(n,{type:`primary`,danger:!0,children:`영구 삭제`}),(0,f.jsx)(n,{type:`text`,danger:!0,children:`행 삭제`})]})}var g=`import { Button } from '@kbiz-ui/react';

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
`;function _(){return(0,f.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:(0,f.jsx)(`path`,{d:`M8 2v8m0 0-3-3m3 3 3-3M3 13h10`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}function v(){return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{icon:(0,f.jsx)(_,{}),children:`엑셀 다운로드`}),(0,f.jsx)(n,{icon:(0,f.jsx)(_,{}),"aria-label":`엑셀 다운로드`})]})}var y=`import { Button } from '@kbiz-ui/react';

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
`;function b(){let[e,t]=(0,d.useState)(!1);return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{type:`primary`,loading:e,onClick:()=>{t(!0),setTimeout(()=>t(!1),2e3)},children:e?`저장 중`:`저장`}),(0,f.jsx)(n,{disabled:!0,children:`비활성`})]})}var x=`import { Button } from '@kbiz-ui/react';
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
`;function S(){return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{size:`small`,children:`작게`}),(0,f.jsx)(n,{children:`보통`}),(0,f.jsx)(n,{size:`large`,children:`크게`})]})}var C=`import { Button } from '@kbiz-ui/react';

export default function SizesDemo() {
  return (
    <div className="row">
      <Button size="small">작게</Button>
      <Button>보통</Button>
      <Button size="large">크게</Button>
    </div>
  );
}
`;function w(){let[e,t]=(0,d.useState)(``);return(0,f.jsxs)(`form`,{className:`row`,onSubmit:e=>{e.preventDefault(),t(`조회했습니다`)},children:[(0,f.jsx)(n,{onClick:()=>t(`초기화했습니다 (제출 안 됨)`),children:`초기화`}),(0,f.jsx)(n,{type:`primary`,htmlType:`submit`,children:`조회`}),(0,f.jsx)(`span`,{role:`status`,children:e})]})}var T=`import { Button } from '@kbiz-ui/react';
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
`;function E(){return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{type:`primary`,children:`조회`}),(0,f.jsx)(n,{children:`신규`}),(0,f.jsx)(n,{children:`저장`}),(0,f.jsx)(n,{danger:!0,children:`삭제`}),(0,f.jsx)(n,{children:`엑셀`})]})}var D=`import { Button } from '@kbiz-ui/react';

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
`;function O(){return(0,f.jsxs)(`div`,{className:`row`,children:[(0,f.jsx)(n,{type:`primary`,children:`조회`}),(0,f.jsx)(n,{children:`초기화`}),(0,f.jsx)(n,{type:`text`,children:`닫기`}),(0,f.jsx)(n,{type:`link`,children:`상세 보기`})]})}var k=`import { Button } from '@kbiz-ui/react';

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
`;function A(){return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,f.jsx)(n,{href:`#examples`,children:`목록으로`}),(0,f.jsx)(n,{href:`https://github.com/Frontlab-kr/kbiz-ui`,target:`_blank`,type:`link`,children:`저장소 (새 창)`}),(0,f.jsx)(n,{href:`#examples`,disabled:!0,children:`권한 없음`})]})}var j=`import { Button } from '@kbiz-ui/react';

export default function LinkButton() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button href="#examples">목록으로</Button>
      <Button href="https://github.com/Frontlab-kr/kbiz-ui" target="_blank" type="link">
        저장소 (새 창)
      </Button>
      <Button href="#examples" disabled>
        권한 없음
      </Button>
    </div>
  );
}
`;function M(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:D,label:`화면 버튼 영역 예제 코드`,children:(0,f.jsx)(E,{})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Button } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`props 이름은 Ant Design과 같습니다(`,(0,f.jsx)(`code`,{children:`type`}),`, `,(0,f.jsx)(`code`,{children:`danger`}),`, `,(0,f.jsx)(`code`,{children:`size`}),`, `,(0,f.jsx)(`code`,{children:`loading`}),`, `,(0,f.jsx)(`code`,{children:`icon`}),`,`,` `,(0,f.jsx)(`code`,{children:`htmlType`}),`). 기존 화면을 옮길 때 그대로 쓸 수 있습니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,f.jsx)(`p`,{children:`텍스트 하나로 동작을 나타냅니다. 업무 화면에서는 "저장", "조회"처럼 짧은 동사를 씁니다.`}),(0,f.jsx)(o,{code:m,label:`기본 예제 코드`,children:(0,f.jsx)(p,{})})]}),(0,f.jsxs)(c,{id:`types`,title:`종류`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`primary`}),`는 화면의 주 동작에 씁니다. 한 화면에 하나만 두는 것을 권장합니다. `,(0,f.jsx)(`code`,{children:`text`}),`와 `,(0,f.jsx)(`code`,{children:`link`}),`는 덜 중요한 동작에 씁니다.`]}),(0,f.jsx)(o,{code:k,label:`종류 예제 코드`,children:(0,f.jsx)(O,{})})]}),(0,f.jsxs)(c,{id:`danger`,title:`위험`,children:[(0,f.jsxs)(`p`,{children:[`삭제처럼 되돌리기 어려운 동작에는 `,(0,f.jsx)(`code`,{children:`danger`}),`를 씁니다.`]}),(0,f.jsx)(o,{code:g,label:`위험 예제 코드`,children:(0,f.jsx)(h,{})})]}),(0,f.jsxs)(c,{id:`sizes`,title:`크기`,children:[(0,f.jsxs)(`p`,{children:[`기본 높이는 `,(0,f.jsx)(i,{to:`/docs/density`,children:`밀도`}),`를 따릅니다(기본 32px, 촘촘하게 28px). `,(0,f.jsx)(`code`,{children:`size`}),`로 한 단계 작게·크게 할 수 있습니다.`]}),(0,f.jsx)(o,{code:C,label:`크기 예제 코드`,children:(0,f.jsx)(S,{})})]}),(0,f.jsxs)(c,{id:`icons`,title:`아이콘`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`icon`}),`은 글자 앞에 붙습니다. 아이콘만 있는 버튼은 `,(0,f.jsx)(`code`,{children:`aria-label`}),`로 이름을 꼭 줘야 합니다.`]}),(0,f.jsx)(o,{code:y,label:`아이콘 예제 코드`,children:(0,f.jsx)(v,{})})]}),(0,f.jsxs)(c,{id:`loading`,title:`처리 중·비활성`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`loading`}),` 중에는 다시 누를 수 없지만 포커스는 그대로 남아 키보드 사용자가 위치를 잃지 않습니다. 버튼을 눌러 보세요.`]}),(0,f.jsx)(o,{code:x,label:`처리 중 예제 코드`,children:(0,f.jsx)(b,{})})]}),(0,f.jsxs)(c,{id:`submit`,title:`폼 제출`,children:[(0,f.jsxs)(`p`,{children:[`HTML 버튼의 기본값은 제출이지만, 이 버튼은 `,(0,f.jsx)(`code`,{children:`type="button"`}),`이 기본입니다. 조회조건 폼에서 "초기화"를 눌렀는데 조회가 되는 실수를 막기 위해서입니다. 제출 버튼은 `,(0,f.jsx)(`code`,{children:`htmlType="submit"`}),`을 씁니다.`]}),(0,f.jsx)(o,{code:T,label:`폼 제출 예제 코드`,children:(0,f.jsx)(w,{})})]}),(0,f.jsxs)(c,{id:`link`,title:`링크 버튼`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`href`}),`를 주면 `,(0,f.jsx)(`code`,{children:`<a>`}),`로 그립니다. 화면 이동은 링크, 동작 실행은 버튼으로 구분해야 화면 낭독기 사용자가 결과를 예상할 수 있습니다. 새 창(`,(0,f.jsx)(`code`,{children:`target="_blank"`}),`)이면 `,(0,f.jsx)(`code`,{children:`rel="noopener noreferrer"`}),`가 붙고, 비활성이면 링크를 없애고 `,(0,f.jsx)(`code`,{children:`aria-disabled`}),`를 붙입니다. 버튼을 늘어놓을 때는 `,(0,f.jsx)(i,{to:`/docs/space`,children:`Space`}),`를 씁니다.`]}),(0,f.jsx)(o,{code:j,label:`링크 버튼 예제 코드`,children:(0,f.jsx)(A,{})})]})]}),(0,f.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,f.jsxs)(`p`,{children:[`네이티브 `,(0,f.jsx)(`code`,{children:`<button>`}),`을 그대로 쓰므로 역할과 키보드 동작이 기본으로 맞습니다.`]}),(0,f.jsx)(l,{rows:[[`Tab`,`버튼으로 포커스를 옮깁니다.`],[`Enter`,`버튼을 누릅니다.`],[`Space`,`버튼을 누릅니다.`]]}),(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`처리 중에는 `,(0,f.jsx)(`code`,{children:`aria-busy="true"`}),`와 `,(0,f.jsx)(`code`,{children:`aria-disabled="true"`}),`를 붙입니다. `,(0,f.jsx)(`code`,{children:`disabled`}),`를 쓰지 않아 포커스가 빠지지 않습니다.`]}),(0,f.jsx)(`li`,{children:`아이콘만 있는 버튼에 이름이 없으면 자동 접근성 테스트가 실패합니다.`}),(0,f.jsx)(`li`,{children:`모든 종류의 글자·배경 명도 대비가 4.5:1 이상입니다.`})]})]}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(u,{component:n})})]})}export{M as default};