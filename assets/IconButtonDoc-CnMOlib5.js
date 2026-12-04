import{t as e}from"./IconButton-DAHxcHt8.js";import{Nvn as t,dvn as n}from"./index-BxVuiEI_.js";import{t as r}from"./CodeBlock-DwlOXqPB.js";import{t as i}from"./Demo-Cm1eP0ie.js";import{n as a,r as o,t as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";var l=t(),u={width:14,height:14,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":!0,focusable:!1},d={stroke:`currentColor`,strokeWidth:1.6,strokeLinecap:`round`,strokeLinejoin:`round`},f=(0,l.jsx)(`svg`,{...u,children:(0,l.jsx)(`path`,{d:`M8 3v10M3 8h10`,...d})}),p=(0,l.jsx)(`svg`,{...u,children:(0,l.jsx)(`path`,{d:`M3 8h10`,...d})}),m=(0,l.jsx)(`svg`,{...u,children:(0,l.jsx)(`path`,{d:`M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8`,...d})}),h=(0,l.jsx)(`svg`,{...u,children:(0,l.jsx)(`path`,{d:`M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10`,...d})}),g=(0,l.jsx)(`svg`,{...u,children:(0,l.jsx)(`path`,{d:`M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 9h5.8l.6-9`,...d})});function _(){return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,l.jsx)(e,{icon:f,label:`행 추가`}),(0,l.jsx)(e,{icon:p,label:`행 삭제`}),(0,l.jsx)(e,{icon:m,label:`새로고침`}),(0,l.jsx)(e,{icon:h,label:`엑셀 다운로드`})]})}var v=`import { IconButton } from '@kbiz-ui/react';
import { DownloadIcon, MinusIcon, PlusIcon, RefreshIcon } from './icons';

export default function Basic() {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <IconButton icon={PlusIcon} label="행 추가" />
      <IconButton icon={MinusIcon} label="행 삭제" />
      <IconButton icon={RefreshIcon} label="새로고침" />
      <IconButton icon={DownloadIcon} label="엑셀 다운로드" />
    </div>
  );
}
`;function y(){return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,l.jsx)(e,{icon:m,label:`새로고침 (작게)`,size:`small`}),(0,l.jsx)(e,{icon:m,label:`새로고침`}),(0,l.jsx)(e,{icon:m,label:`새로고침 (크게)`,size:`large`})]})}var b=`import { IconButton } from '@kbiz-ui/react';
import { RefreshIcon } from './icons';

export default function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <IconButton icon={RefreshIcon} label="새로고침 (작게)" size="small" />
      <IconButton icon={RefreshIcon} label="새로고침" />
      <IconButton icon={RefreshIcon} label="새로고침 (크게)" size="large" />
    </div>
  );
}
`;function x(){return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,l.jsx)(e,{icon:f,label:`추가`,type:`primary`}),(0,l.jsx)(e,{icon:f,label:`추가 (기본)`}),(0,l.jsx)(e,{icon:f,label:`추가 (텍스트)`,type:`text`}),(0,l.jsx)(e,{icon:g,label:`삭제`,danger:!0}),(0,l.jsx)(e,{icon:g,label:`삭제 (비활성)`,danger:!0,disabled:!0})]})}var S=`import { IconButton } from '@kbiz-ui/react';
import { PlusIcon, TrashIcon } from './icons';

export default function Types() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <IconButton icon={PlusIcon} label="추가" type="primary" />
      <IconButton icon={PlusIcon} label="추가 (기본)" />
      <IconButton icon={PlusIcon} label="추가 (텍스트)" type="text" />
      <IconButton icon={TrashIcon} label="삭제" danger />
      <IconButton icon={TrashIcon} label="삭제 (비활성)" danger disabled />
    </div>
  );
}
`;function C(){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(i,{code:v,label:`그리드 툴바 예제 코드`,children:(0,l.jsx)(_,{})}),(0,l.jsxs)(a,{id:`usage`,title:`사용법`,children:[(0,l.jsx)(r,{label:`가져오기 코드`,code:`import { IconButton } from '@kbiz-ui/react';`}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`code`,{children:`label`}),`은 필수입니다. 화면 읽기 프로그램이 읽는 이름(`,(0,l.jsx)(`code`,{children:`aria-label`}),`)이 되고, 마우스를 올리면 `,(0,l.jsx)(`code`,{children:`title`}),`로도 보입니다. 나머지 props는 `,(0,l.jsx)(n,{to:`/docs/button`,children:`Button`}),`과 같습니다.`]})]}),(0,l.jsxs)(a,{id:`examples`,title:`예제`,children:[(0,l.jsxs)(o,{id:`basic`,title:`기본`,children:[(0,l.jsx)(`p`,{children:`그리드 위 행 추가·삭제처럼 자리가 좁고 의미가 익숙한 동작에 씁니다. 의미가 낯선 동작은 글자가 있는 버튼이 낫습니다.`}),(0,l.jsx)(i,{code:v,label:`기본 예제 코드`,children:(0,l.jsx)(_,{})})]}),(0,l.jsx)(o,{id:`types`,title:`종류`,children:(0,l.jsx)(i,{code:S,label:`종류 예제 코드`,children:(0,l.jsx)(x,{})})}),(0,l.jsxs)(o,{id:`sizes`,title:`크기`,children:[(0,l.jsx)(`p`,{children:`정사각형이며 한 변이 같은 크기의 입력·버튼 높이와 같습니다.`}),(0,l.jsx)(i,{code:b,label:`크기 예제 코드`,children:(0,l.jsx)(y,{})})]})]}),(0,l.jsxs)(a,{id:`accessibility`,title:`접근성`,children:[(0,l.jsx)(s,{rows:[[`Tab`,`버튼으로 포커스를 옮깁니다.`],[`Enter / Space`,`버튼을 누릅니다.`]]}),(0,l.jsxs)(`ul`,{children:[(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`code`,{children:`label`}),`이 타입에서 필수라 이름 없는 아이콘 버튼을 만들 수 없습니다.`]}),(0,l.jsxs)(`li`,{children:[`아이콘 SVG에는 `,(0,l.jsx)(`code`,{children:`aria-hidden="true"`}),`를 줍니다. 이름은 `,(0,l.jsx)(`code`,{children:`label`}),` 하나로 충분합니다.`]}),(0,l.jsxs)(`li`,{children:[`Tooltip으로 이름을 따로 보여 줄 때는 `,(0,l.jsx)(`code`,{children:`hideTitle`}),`로 브라우저 기본 말풍선을 끕니다.`]})]})]}),(0,l.jsx)(a,{id:`api`,title:`API`,children:(0,l.jsx)(c,{component:e})})]})}export{C as default};