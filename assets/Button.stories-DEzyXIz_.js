import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-CV6F7Fjw.js";function r(...e){return e.filter(Boolean).join(` `)}var i,a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i=`kb-Button-root`,a=`kb-Button-primary`,o=`kb-Button-text`,s=`kb-Button-link`,c=`kb-Button-danger`,l=`kb-Button-small`,u=`kb-Button-large`,d=`kb-Button-block`,f=`kb-Button-iconOnly`,p=`kb-Button-icon`,m=`kb-Button-spinner`,h=`kb-Button-spin`,g={root:i,primary:a,text:o,link:s,danger:c,small:l,large:u,block:d,iconOnly:f,icon:p,spinner:m,spin:h}})))()}function v(){return(0,b.jsxs)(`svg`,{className:g.spinner,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:[(0,b.jsx)(`circle`,{cx:`8`,cy:`8`,r:`6.5`,stroke:`currentColor`,strokeOpacity:`0.3`,strokeWidth:`2`}),(0,b.jsx)(`path`,{d:`M14.5 8A6.5 6.5 0 0 0 8 1.5`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`})]})}var y,b,x;function S(){return(S=e((()=>{y=t(),_(),b=n(),x=(0,y.forwardRef)(function({type:e=`default`,danger:t=!1,size:n=`middle`,htmlType:i=`button`,loading:a=!1,icon:o,block:s=!1,disabled:c,className:l,children:u,onClick:d,...f},p){let m=u!=null&&u!==!1,h=a?(0,b.jsx)(v,{}):o;return(0,b.jsxs)(`button`,{ref:p,type:i,className:r(g.root,e!=="default"&&g[e],t&&g.danger,n!==`middle`&&g[n],s&&g.block,!m&&h!=null&&g.iconOnly,l),disabled:c,"aria-disabled":a&&!c?!0:void 0,"aria-busy":a||void 0,onClick:e=>{a?e.preventDefault():d?.(e)},...f,children:[h!=null&&(0,b.jsx)(`span`,{className:g.icon,children:h}),m&&(0,b.jsx)(`span`,{children:u})]})})})))()}var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{S(),C=n(),w=()=>(0,C.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:(0,C.jsx)(`path`,{d:`M8 2v8m0 0-3-3m3 3 3-3M3 13h10`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})}),T={title:`기본 컴포넌트/Button`,component:x,args:{children:`저장`},argTypes:{type:{control:`inline-radio`,options:[`default`,`primary`,`text`,`link`]},size:{control:`inline-radio`,options:[`small`,`middle`,`large`]},htmlType:{control:`inline-radio`,options:[`button`,`submit`,`reset`]},icon:{control:!1}}},E={},D={render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,C.jsx)(x,{type:`primary`,children:`조회`}),(0,C.jsx)(x,{children:`초기화`}),(0,C.jsx)(x,{type:`text`,children:`닫기`}),(0,C.jsx)(x,{type:`link`,children:`상세 보기`})]})},O={render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,C.jsx)(x,{danger:!0,children:`삭제`}),(0,C.jsx)(x,{type:`primary`,danger:!0,children:`영구 삭제`}),(0,C.jsx)(x,{type:`text`,danger:!0,children:`행 삭제`})]})},k={render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,C.jsx)(x,{size:`small`,children:`작게`}),(0,C.jsx)(x,{children:`보통`}),(0,C.jsx)(x,{size:`large`,children:`크게`})]})},A={render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,C.jsx)(x,{icon:(0,C.jsx)(w,{}),children:`엑셀 다운로드`}),(0,C.jsx)(x,{icon:(0,C.jsx)(w,{}),"aria-label":`엑셀 다운로드`})]})},j={render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,C.jsx)(x,{type:`primary`,loading:!0,children:`저장 중`}),(0,C.jsx)(x,{disabled:!0,children:`비활성`}),(0,C.jsx)(x,{type:`primary`,disabled:!0,children:`비활성`})]})},M={name:`화면 버튼 영역`,render:()=>(0,C.jsxs)(`div`,{style:{display:`flex`,gap:4,justifyContent:`flex-end`},children:[(0,C.jsx)(x,{type:`primary`,children:`조회`}),(0,C.jsx)(x,{children:`신규`}),(0,C.jsx)(x,{children:`저장`}),(0,C.jsx)(x,{danger:!0,children:`삭제`}),(0,C.jsx)(x,{icon:(0,C.jsx)(w,{}),children:`엑셀`})]})},N=[`기본`,`종류`,`위험`,`크기`,`아이콘`,`상태`,`화면_버튼_영역`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:`props를 바꿔 보는 기본 예제`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button type="primary">조회</Button>
      <Button>초기화</Button>
      <Button type="text">닫기</Button>
      <Button type="link">상세 보기</Button>
    </div>
  ),
}`,...D.parameters?.docs?.source},description:{story:`종류별 모양. 화면당 주 버튼(primary)은 하나만 쓰는 것을 권장한다.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button danger>삭제</Button>
      <Button type="primary" danger>
        영구 삭제
      </Button>
      <Button type="text" danger>
        행 삭제
      </Button>
    </div>
  ),
}`,...O.parameters?.docs?.source},description:{story:`삭제처럼 되돌리기 어려운 동작`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button size="small">작게</Button>
      <Button>보통</Button>
      <Button size="large">크게</Button>
    </div>
  ),
}`,...k.parameters?.docs?.source},description:{story:`크기. 기본 높이는 밀도(default 32px / compact 28px)를 따른다. 상단 툴바에서 밀도를 바꿔 보세요.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button icon={<DownloadIcon />}>엑셀 다운로드</Button>
      <Button icon={<DownloadIcon />} aria-label="엑셀 다운로드" />
    </div>
  ),
}`,...A.parameters?.docs?.source},description:{story:`아이콘. 아이콘만 있는 버튼은 반드시 aria-label을 준다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button type="primary" loading>
        저장 중
      </Button>
      <Button disabled>비활성</Button>
      <Button type="primary" disabled>
        비활성
      </Button>
    </div>
  ),
}`,...j.parameters?.docs?.source},description:{story:`처리 중·비활성`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '화면 버튼 영역',
  render: () => (
    <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
      <Button type="primary">조회</Button>
      <Button>신규</Button>
      <Button>저장</Button>
      <Button danger>삭제</Button>
      <Button icon={<DownloadIcon />}>엑셀</Button>
    </div>
  ),
}`,...M.parameters?.docs?.source},description:{story:`화면 상단 버튼 영역 예시`,...M.parameters?.docs?.description}}}})))()}P();export{N as __namedExportsOrder,T as default,E as 기본,j as 상태,A as 아이콘,O as 위험,D as 종류,k as 크기,M as 화면_버튼_영역};