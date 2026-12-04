import{C as e,a as t,o as n,w as r}from"./index-C48gG4Pg.js";import{t as i}from"./CodeBlock-CmLKvmrq.js";import{n as a,t as o}from"./PropsTable-3u_dz-bN.js";import{n as s,r as c,t as l}from"./DocPage-BImad147.js";var u=r();function d(){let t=n();return(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,u.jsx)(e,{onClick:()=>t.success(`저장했습니다.`),children:`완료`}),(0,u.jsx)(e,{onClick:()=>t.error(`저장하지 못했습니다.`,{description:`네트워크 연결을 확인하세요.`}),children:`오류`}),(0,u.jsx)(e,{onClick:()=>t.warning(`입력하지 않은 필수 항목이 있습니다.`),children:`경고`}),(0,u.jsx)(e,{onClick:()=>t.info(`새 결재 문서가 1건 있습니다.`),children:`알림`})]})}function f(){return(0,u.jsx)(t,{children:(0,u.jsx)(d,{})})}var p=`import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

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
`;function m(){let t=n();return(0,u.jsx)(e,{type:`primary`,onClick:()=>{t(`저장 중입니다...`,{key:`save`,duration:6e4}),setTimeout(()=>t.success(`3건을 저장했습니다.`,{key:`save`}),1200)},children:`저장`})}function h(){return(0,u.jsx)(t,{children:(0,u.jsx)(m,{})})}var g=`import { Button, ToastProvider, useToast } from '@kbiz-ui/react';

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
`,_=`import { ToastProvider, useToast } from '@kbiz-ui/react';

// 앱 최상위
<ToastProvider>
  <App />
</ToastProvider>

// 화면 안
const toast = useToast();
toast.success('저장했습니다.');
toast.error('저장하지 못했습니다.', { description: '네트워크 연결을 확인하세요.' });`;function v(){return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(a,{code:p,label:`대표 예제 코드`,children:(0,u.jsx)(f,{})}),(0,u.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,u.jsx)(i,{label:`사용 코드`,code:_}),(0,u.jsxs)(`p`,{children:[(0,u.jsx)(`code`,{children:`toast(메시지, 옵션)`}),` 또는 `,(0,u.jsx)(`code`,{children:`toast.success`}),`·`,(0,u.jsx)(`code`,{children:`error`}),`·`,(0,u.jsx)(`code`,{children:`warning`}),`·`,(0,u.jsx)(`code`,{children:`info`}),`로 띄웁니다. 반환한 id를`,` `,(0,u.jsx)(`code`,{children:`toast.dismiss(id)`}),`에 주면 닫습니다.`]}),(0,u.jsx)(`p`,{children:`알림은 화면 위쪽 가운데에 쌓입니다. 업무 화면 오른쪽 아래는 그리드 합계·페이지 이동이 있어 가리지 않도록 했습니다. 일반 알림은 3초, 오류는 6초 뒤에 닫히며, 마우스를 올리거나 포커스가 있으면 멈춥니다.`})]}),(0,u.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,u.jsxs)(c,{id:`types`,title:`종류`,children:[(0,u.jsx)(`p`,{children:`색만으로 구분하지 않도록 아이콘과 함께, 화면 읽기 프로그램에는 "완료:", "오류:" 같은 종류 이름을 먼저 읽어 줍니다.`}),(0,u.jsx)(a,{code:p,label:`종류 예제 코드`,children:(0,u.jsx)(f,{})})]}),(0,u.jsxs)(c,{id:`update`,title:`내용 바꾸기`,children:[(0,u.jsxs)(`p`,{children:[`같은 `,(0,u.jsx)(`code`,{children:`key`}),`로 다시 띄우면 새로 쌓지 않고 내용을 바꿉니다. "저장 중" → "저장 완료"처럼 씁니다.`]}),(0,u.jsx)(a,{code:g,label:`내용 바꾸기 예제 코드`,children:(0,u.jsx)(h,{})})]})]}),(0,u.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,u.jsxs)(`p`,{children:[`알림 내용은 라이브 영역으로 읽힙니다. 오류는 하던 일을 끊고 바로(`,(0,u.jsx)(`code`,{children:`assertive`}),`), 나머지는 하던 일이 끝난 뒤(`,(0,u.jsx)(`code`,{children:`polite`}),`) 읽습니다.`]}),(0,u.jsx)(l,{rows:[[`F8`,`알림 영역으로 포커스를 옮깁니다.`],[`Tab`,`알림 안의 닫기 버튼으로 이동합니다.`],[`Esc`,`포커스한 알림을 닫습니다.`]]}),(0,u.jsxs)(`ul`,{children:[(0,u.jsx)(`li`,{children:`사용자가 꼭 읽어야 하는 내용(저장 실패로 입력을 고쳐야 함 등)은 알림만으로 알리지 말고 화면에도 남깁니다.`}),(0,u.jsx)(`li`,{children:`닫기 버튼의 이름은 "알림 닫기"입니다.`})]})]}),(0,u.jsxs)(s,{id:`api`,title:`API`,children:[(0,u.jsx)(c,{id:`api-provider`,title:`ToastProvider`,children:(0,u.jsx)(o,{component:t,element:null})}),(0,u.jsx)(c,{id:`api-options`,title:`toast 옵션`,children:(0,u.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`toast 옵션`,tabIndex:0,children:(0,u.jsxs)(`table`,{className:`doc-table`,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`col`,children:`이름`}),(0,u.jsx)(`th`,{scope:`col`,children:`타입`}),(0,u.jsx)(`th`,{scope:`col`,children:`기본값`}),(0,u.jsx)(`th`,{scope:`col`,children:`설명`})]})}),(0,u.jsxs)(`tbody`,{children:[(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`row`,children:(0,u.jsx)(`code`,{children:`type`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{className:`type`,children:`success | error | warning | info`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{children:`info`})}),(0,u.jsx)(`td`,{children:`종류. 색과 아이콘, 읽어 주는 방식이 달라집니다.`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`row`,children:(0,u.jsx)(`code`,{children:`description`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{className:`type`,children:`ReactNode`})}),(0,u.jsx)(`td`,{children:`-`}),(0,u.jsx)(`td`,{children:`제목 아래 보조 설명`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`row`,children:(0,u.jsx)(`code`,{children:`duration`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{className:`type`,children:`number`})}),(0,u.jsxs)(`td`,{children:[(0,u.jsx)(`code`,{children:`3000`}),` (오류 `,(0,u.jsx)(`code`,{children:`6000`}),`)`]}),(0,u.jsx)(`td`,{children:`자동으로 닫히기까지의 시간(ms)`})]}),(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{scope:`row`,children:(0,u.jsx)(`code`,{children:`key`})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`code`,{className:`type`,children:`string`})}),(0,u.jsx)(`td`,{children:`-`}),(0,u.jsx)(`td`,{children:`같은 key로 다시 띄우면 내용을 바꿉니다.`})]})]})]})})})]})]})}export{v as default};