import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Pagination-BtQ_klYJ.js";import{Ivn as n,Nvn as r,dvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";var d=e(n(),1),f=r();function p(){let[e,n]=(0,d.useState)(1);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,f.jsx)(t,{"aria-label":`기본 예제 페이지 이동`,current:e,total:235,pageSize:10,onChange:e=>n(e)}),(0,f.jsxs)(`p`,{style:{margin:0},children:[`현재 `,e,`페이지`]})]})}var m=`import { Pagination } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [page, setPage] = useState(1);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Pagination aria-label="기본 예제 페이지 이동" current={page} total={235} pageSize={10} onChange={(p) => setPage(p)} />
      <p style={{ margin: 0 }}>현재 {page}페이지</p>
    </div>
  );
}
`;function h(){let[e,n]=(0,d.useState)({page:1,size:20});return(0,f.jsx)(t,{current:e.page,pageSize:e.size,total:1234,showTotal:!0,showSizeChanger:!0,pageSizeOptions:[20,50,100],showQuickJumper:!0,onChange:(e,t)=>n({page:e,size:t})})}var g=`import { Pagination } from '@kbiz-ui/react';
import { useState } from 'react';

/** 목록 화면 아래에 흔히 두는 구성: 전체 건수 + 페이지 + 페이지당 건수 + 바로 가기 */
export default function Full() {
  const [state, setState] = useState({ page: 1, size: 20 });
  return (
    <Pagination
      current={state.page}
      pageSize={state.size}
      total={1234}
      showTotal
      showSizeChanger
      pageSizeOptions={[20, 50, 100]}
      showQuickJumper
      onChange={(page, size) => setState({ page, size })}
    />
  );
}
`;function _(){return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,f.jsx)(t,{simple:!0,total:500,"aria-label":`간단 모드 페이지 이동`}),(0,f.jsx)(t,{size:`small`,total:500,defaultCurrent:6,"aria-label":`작은 크기 페이지 이동`,showTotal:(e,[t,n])=>`${t}-${n} / 전체 ${e}건`}),(0,f.jsx)(t,{total:500,disabled:!0,"aria-label":`비활성 페이지 이동`})]})}var v=`import { Pagination } from '@kbiz-ui/react';

export default function Variants() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Pagination simple total={500} aria-label="간단 모드 페이지 이동" />
      <Pagination size="small" total={500} defaultCurrent={6} aria-label="작은 크기 페이지 이동" showTotal={(total, [from, to]) => \`\${from}-\${to} / 전체 \${total}건\`} />
      <Pagination total={500} disabled aria-label="비활성 페이지 이동" />
    </div>
  );
}
`;function y(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:g,label:`목록 화면 페이지 예제 코드`,children:(0,f.jsx)(h,{})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Pagination } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`서버에서 한 페이지씩 조회하는 목록 아래에 둡니다. `,(0,f.jsx)(`code`,{children:`onChange`}),`는 페이지와 페이지당 건수를 받으므로 그 값으로 다시 조회합니다. 그리드와 함께 쓸 때는 `,(0,f.jsx)(i,{to:`/docs/data-grid`,children:`DataGrid`}),`의 `,(0,f.jsx)(`code`,{children:`pagination`}),`을 쓰면 그리드 아래에 자동으로 붙습니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,f.jsx)(`p`,{children:`처음·끝 페이지는 늘 보이고, 현재 페이지 앞뒤 2쪽씩 보입니다. 사이가 비면 줄임표(…)로 줄입니다.`}),(0,f.jsx)(o,{code:m,label:`기본 예제 코드`,children:(0,f.jsx)(p,{})})]}),(0,f.jsxs)(c,{id:`full`,title:`전체 건수·페이지당 건수·바로 가기`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`showTotal`}),`은 "총 1,234건"을, `,(0,f.jsx)(`code`,{children:`showSizeChanger`}),`는 페이지당 건수 선택을, `,(0,f.jsx)(`code`,{children:`showQuickJumper`}),`는 페이지 번호를 입력하고 Enter로 이동하는 칸을 보여 줍니다. 페이지당 건수를 바꾸면 보던 첫 행이 들어 있는 페이지로 갑니다.`]}),(0,f.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})]}),(0,f.jsxs)(c,{id:`variants`,title:`간단 모드·크기·비활성`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`simple`}),`은 좁은 영역용으로 페이지 번호 입력과 이전·다음만 보여 줍니다. `,(0,f.jsx)(`code`,{children:`showTotal`}),`에 함수를 주면 보이는 범위를 받아 직접 그립니다.`]}),(0,f.jsx)(o,{code:v,label:`간단 모드 예제 코드`,children:(0,f.jsx)(_,{})})]})]}),(0,f.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,f.jsx)(l,{rows:[[`Tab`,`버튼과 입력 칸을 차례로 지나갑니다.`],[`Enter / Space`,`포커스된 페이지로 이동합니다.`],[`Enter (입력 칸)`,`입력한 페이지로 이동합니다. 범위를 넘으면 처음·마지막 페이지로 맞춥니다.`]]}),(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`전체는 `,(0,f.jsx)(`code`,{children:`<nav aria-label="페이지 이동">`}),`이고, 페이지 버튼은 "3페이지", 화살표는 "다음 페이지"처럼 읽힙니다.`]}),(0,f.jsxs)(`li`,{children:[`현재 페이지는 `,(0,f.jsx)(`code`,{children:`aria-current="page"`}),`로 알리고, 색과 함께 테두리·굵기로도 구분합니다.`]}),(0,f.jsx)(`li`,{children:`줄임표는 화면 읽기 프로그램에서 읽지 않습니다.`})]})]}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(u,{component:t,element:null})})]})}export{y as default};