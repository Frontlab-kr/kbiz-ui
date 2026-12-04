import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,fvn as i,pvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l,t as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";var f=r();function p(){let e=a();return(0,f.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,f.jsx)(n,{onClick:()=>e.success(`저장했습니다.`),children:`완료`}),(0,f.jsx)(n,{onClick:()=>e.error(`저장하지 못했습니다.`,{description:`네트워크 연결을 확인하세요.`}),children:`오류`}),(0,f.jsx)(n,{onClick:()=>e.warning(`입력하지 않은 필수 항목이 있습니다.`),children:`경고`}),(0,f.jsx)(n,{onClick:()=>e.info(`새 결재 문서가 1건 있습니다.`),children:`알림`})]})}function m(){return(0,f.jsx)(i,{children:(0,f.jsx)(p,{})})}var h=`import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

function Buttons() {
  const toast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast.success('저장했습니다.')}>완료</Button>
      <Button onClick={() => toast.error('저장하지 못했습니다.', { description: '네트워크 연결을 확인하세요.' })}>오류</Button>
      <Button onClick={() => toast.warning('입력하지 않은 필수 항목이 있습니다.')}>경고</Button>
      <Button onClick={() => toast.info('새 결재 문서가 1건 있습니다.')}>알림</Button>
    </div>
  );
}

// 실제 앱에서는 ToastProvider를 최상위에 한 번만 둡니다.
export default function Types() {
  return (
    <ToastProvider>
      <Buttons />
    </ToastProvider>
  );
}
`;function g(){let e=a();return(0,f.jsx)(n,{type:`primary`,onClick:()=>{e(`저장 중입니다...`,{key:`save`,duration:6e4}),setTimeout(()=>e.success(`3건을 저장했습니다.`,{key:`save`}),1200)},children:`저장`})}function _(){return(0,f.jsx)(i,{children:(0,f.jsx)(g,{})})}var v=`import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

function Save() {
  const toast = useToast();
  const save = () => {
    toast('저장 중입니다...', { key: 'save', duration: 60000 });
    setTimeout(() => toast.success('3건을 저장했습니다.', { key: 'save' }), 1200);
  };
  return (
    <Button type="primary" onClick={save}>
      저장
    </Button>
  );
}

export default function Update() {
  return (
    <ToastProvider>
      <Save />
    </ToastProvider>
  );
}
`,y=e(t(),1);function b(){let e=a(),[t,r]=(0,y.useState)(5);return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,f.jsx)(n,{danger:!0,onClick:()=>{r(e=>e-1),e.success(`1건 삭제했습니다.`,{key:`delete`,duration:0,action:{label:`실행 취소`,onClick:()=>r(e=>e+1),altText:`목록의 되돌리기 버튼으로도 되돌릴 수 있습니다`}})},disabled:t===0,children:`한 건 삭제`}),(0,f.jsx)(n,{onClick:()=>e.dismiss(`delete`),children:`알림 닫기`}),(0,f.jsxs)(`span`,{children:[`남은 행: `,t,`건`]})]})}var x=`import { Button, useToast } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Action() {
  const toast = useToast();
  const [rows, setRows] = useState(5);

  const remove = () => {
    setRows((n) => n - 1);
    toast.success('1건 삭제했습니다.', {
      key: 'delete',
      duration: 0,
      action: {
        label: '실행 취소',
        onClick: () => setRows((n) => n + 1),
        altText: '목록의 되돌리기 버튼으로도 되돌릴 수 있습니다',
      },
    });
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button danger onClick={remove} disabled={rows === 0}>
        한 건 삭제
      </Button>
      <Button onClick={() => toast.dismiss('delete')}>알림 닫기</Button>
      <span>남은 행: {rows}건</span>
    </div>
  );
}
`,S=`import { ToastProvider, useToast } from '@kbiz-ui/react';

// 앱 최상위
<ToastProvider>
  <App />
</ToastProvider>

// 화면 안
const toast = useToast();
toast.success('저장했습니다.');
toast.error('저장하지 못했습니다.', { description: '네트워크 연결을 확인하세요.' });`;function C(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{code:h,label:`대표 예제 코드`,children:(0,f.jsx)(m,{})}),(0,f.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(o,{label:`사용 코드`,code:S}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`toast(메시지, 옵션)`}),` 또는 `,(0,f.jsx)(`code`,{children:`toast.success`}),`·`,(0,f.jsx)(`code`,{children:`error`}),`·`,(0,f.jsx)(`code`,{children:`warning`}),`·`,(0,f.jsx)(`code`,{children:`info`}),`로 띄웁니다. 반환한 id를`,` `,(0,f.jsx)(`code`,{children:`toast.dismiss(id)`}),`에 주면 닫습니다.`]}),(0,f.jsx)(`p`,{children:`알림은 화면 위쪽 가운데에 쌓입니다. 업무 화면 오른쪽 아래는 그리드 합계·페이지 이동이 있어 가리지 않도록 했습니다. 일반 알림은 3초, 오류는 6초 뒤에 닫히며, 마우스를 올리거나 포커스가 있으면 멈춥니다.`})]}),(0,f.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(l,{id:`types`,title:`종류`,children:[(0,f.jsx)(`p`,{children:`색만으로 구분하지 않도록 아이콘과 함께, 화면 읽기 프로그램에는 "완료:", "오류:" 같은 종류 이름을 먼저 읽어 줍니다.`}),(0,f.jsx)(s,{code:h,label:`종류 예제 코드`,children:(0,f.jsx)(m,{})})]}),(0,f.jsxs)(l,{id:`update`,title:`내용 바꾸기`,children:[(0,f.jsxs)(`p`,{children:[`같은 `,(0,f.jsx)(`code`,{children:`key`}),`로 다시 띄우면 새로 쌓지 않고 내용을 바꿉니다. "저장 중" → "저장 완료"처럼 씁니다.`]}),(0,f.jsx)(s,{code:v,label:`내용 바꾸기 예제 코드`,children:(0,f.jsx)(_,{})})]}),(0,f.jsxs)(l,{id:`action`,title:`실행 버튼·계속 표시`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`action`}),`으로 "실행 취소" 같은 버튼을 넣습니다. 누르면 알림이 닫힙니다. `,(0,f.jsx)(`code`,{children:`duration: 0`}),`이면 닫을 때까지 남고, `,(0,f.jsx)(`code`,{children:`toast.dismiss(key)`}),`로 코드에서 닫습니다. 알림은 사라질 수 있으므로 같은 동작을 화면 다른 곳에서도 할 수 있게 하고, 그 방법을 `,(0,f.jsx)(`code`,{children:`altText`}),`로 알려 줍니다.`]}),(0,f.jsx)(s,{code:x,label:`실행 버튼 예제 코드`,children:(0,f.jsx)(b,{})})]})]}),(0,f.jsxs)(c,{id:`accessibility`,title:`접근성`,children:[(0,f.jsxs)(`p`,{children:[`알림 내용은 라이브 영역으로 읽힙니다. 오류는 하던 일을 끊고 바로(`,(0,f.jsx)(`code`,{children:`assertive`}),`), 나머지는 하던 일이 끝난 뒤(`,(0,f.jsx)(`code`,{children:`polite`}),`) 읽습니다.`]}),(0,f.jsx)(u,{rows:[[`F8`,`알림 영역으로 포커스를 옮깁니다.`],[`Tab`,`알림 안의 실행 버튼·닫기 버튼으로 이동합니다.`],[`Esc`,`포커스한 알림을 닫습니다.`]]}),(0,f.jsxs)(`ul`,{children:[(0,f.jsx)(`li`,{children:`사용자가 꼭 읽어야 하는 내용(저장 실패로 입력을 고쳐야 함 등)은 알림만으로 알리지 말고 화면에도 남깁니다.`}),(0,f.jsx)(`li`,{children:`닫기 버튼의 이름은 "알림 닫기"입니다.`})]})]}),(0,f.jsxs)(c,{id:`api`,title:`API`,children:[(0,f.jsx)(l,{id:`api-provider`,title:`ToastProvider`,children:(0,f.jsx)(d,{component:i,element:null})}),(0,f.jsx)(l,{id:`api-options`,title:`toast 옵션`,children:(0,f.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`toast 옵션`,tabIndex:0,children:(0,f.jsxs)(`table`,{className:`doc-table`,children:[(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`col`,children:`이름`}),(0,f.jsx)(`th`,{scope:`col`,children:`타입`}),(0,f.jsx)(`th`,{scope:`col`,children:`기본값`}),(0,f.jsx)(`th`,{scope:`col`,children:`설명`})]})}),(0,f.jsxs)(`tbody`,{children:[(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`type`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`success | error | warning | info`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{children:`info`})}),(0,f.jsx)(`td`,{children:`종류. 색과 아이콘, 읽어 주는 방식이 달라집니다.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`description`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`ReactNode`})}),(0,f.jsx)(`td`,{children:`-`}),(0,f.jsx)(`td`,{children:`제목 아래 보조 설명`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`duration`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`number`})}),(0,f.jsxs)(`td`,{children:[(0,f.jsx)(`code`,{children:`3000`}),` (오류 `,(0,f.jsx)(`code`,{children:`6000`}),`)`]}),(0,f.jsxs)(`td`,{children:[`자동으로 닫히기까지의 시간(ms). `,(0,f.jsx)(`code`,{children:`0`}),`이면 닫을 때까지 남습니다.`]})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`key`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`string`})}),(0,f.jsx)(`td`,{children:`-`}),(0,f.jsxs)(`td`,{children:[`같은 key로 다시 띄우면 내용을 바꿉니다. `,(0,f.jsx)(`code`,{children:`toast.dismiss(key)`}),`로 닫습니다.`]})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`action`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`{ label, onClick, altText? }`})}),(0,f.jsx)(`td`,{children:`-`}),(0,f.jsx)(`td`,{children:`알림 안의 실행 버튼. 누르면 알림이 닫힙니다.`})]}),(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`row`,children:(0,f.jsx)(`code`,{children:`onClose`})}),(0,f.jsx)(`td`,{children:(0,f.jsx)(`code`,{className:`type`,children:`() => void`})}),(0,f.jsx)(`td`,{children:`-`}),(0,f.jsx)(`td`,{children:`알림이 닫힐 때`})]})]})]})})})]})]})}export{C as default};