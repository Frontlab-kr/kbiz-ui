import{D as e,E as t,M as n,i as r,k as i}from"./index-DXQk-iWm.js";import{t as a}from"./CodeBlock-BH7WoZxT.js";import{t as o}from"./Demo-B2TfUjEN.js";import{n as s,r as c}from"./DocPage-BsOCh5pe.js";import{t as l}from"./PropsTable-DhWz6E_a.js";var u={root:`kb-Breadcrumb-root`,list:`kb-Breadcrumb-list`,item:`kb-Breadcrumb-item`,link:`kb-Breadcrumb-link`,button:`kb-Breadcrumb-button`,separator:`kb-Breadcrumb-separator`},d=t();function f({items:t,separator:n=`›`,"aria-label":r=`현재 위치`,className:i,style:a}){return(0,d.jsx)(`nav`,{className:e(u.root,i),style:a,"aria-label":r,children:(0,d.jsx)(`ol`,{className:u.list,children:t.map((r,i)=>{let a=i===t.length-1,o;return o=a?(0,d.jsx)(`span`,{"aria-current":`page`,children:r.title}):r.href?(0,d.jsx)(`a`,{href:r.href,className:u.link,onClick:r.onClick,children:r.title}):r.onClick?(0,d.jsx)(`button`,{type:`button`,className:e(u.link,u.button),onClick:r.onClick,children:r.title}):(0,d.jsx)(`span`,{children:r.title}),(0,d.jsxs)(`li`,{className:u.item,children:[i>0&&(0,d.jsx)(`span`,{className:u.separator,"aria-hidden":`true`,children:n}),o]},i)})})})}try{f.displayName=`Breadcrumb`,f.__docgenInfo={description:"브레드크럼. 메뉴 경로(영업관리 › 기준정보 › 거래처 관리)를 보여 준다.\n\n화면 머리글 전체가 필요하면 `@kbiz-ui/patterns`의 `PageHeader`를 쓴다.",displayName:`Breadcrumb`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`경로 항목. 마지막 항목이 현재 화면이다.`,name:`items`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!0,tags:{},type:{name:`BreadcrumbItem[]`}},separator:{defaultValue:{value:`›`},declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`구분자`,name:`separator`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{default:`'›'`},type:{name:`ReactNode`}},"aria-label":{defaultValue:{value:`현재 위치`},declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`영역의 접근성 이름`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{default:`'현재 위치'`},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function p(){return(0,d.jsx)(f,{items:[{title:`홈`,href:`#`},{title:`영업관리`,href:`#`},{title:`기준정보`,href:`#`},{title:`거래처 관리`}]})}var m=`import { Breadcrumb } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Breadcrumb
      items={[
        { title: '홈', href: '#' },
        { title: '영업관리', href: '#' },
        { title: '기준정보', href: '#' },
        { title: '거래처 관리' },
      ]}
    />
  );
}
`,h=n(i(),1);function g(){let[e,t]=(0,h.useState)(`없음`);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,d.jsx)(f,{separator:`/`,"aria-label":`메뉴 경로`,items:[{title:`구매관리`,onClick:()=>t(`구매관리`)},{title:`발주`,onClick:()=>t(`발주`)},{title:`발주 등록`}]}),(0,d.jsxs)(`p`,{style:{margin:0},children:[`마지막으로 누른 경로: `,e]})]})}var _=`import { Breadcrumb } from '@kbiz-ui/react';
import { useState } from 'react';

// 라우터를 쓰는 화면은 href 대신 onClick으로 이동한다(링크 모양의 버튼이 된다).
export default function Router() {
  const [last, setLast] = useState('없음');
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Breadcrumb
        separator="/"
        aria-label="메뉴 경로"
        items={[
          { title: '구매관리', onClick: () => setLast('구매관리') },
          { title: '발주', onClick: () => setLast('발주') },
          { title: '발주 등록' },
        ]}
      />
      <p style={{ margin: 0 }}>마지막으로 누른 경로: {last}</p>
    </div>
  );
}
`;function v(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(o,{code:m,label:`대표 예제 코드`,children:(0,d.jsx)(p,{})}),(0,d.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(a,{label:`가져오기 코드`,code:`import { Breadcrumb } from '@kbiz-ui/react';`}),(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`items`}),`의 마지막 항목이 현재 화면입니다. 화면 제목과 버튼 영역까지 필요하면 `,(0,d.jsx)(r,{to:`/docs/page-header`,children:`PageHeader`}),`를 씁니다.`]})]}),(0,d.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,d.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`href`}),`가 있는 항목은 링크가 되고, 마지막 항목은 링크로 만들지 않습니다.`]}),(0,d.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})]}),(0,d.jsxs)(c,{id:`router`,title:`라우터 이동·구분자`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`href`}),` 없이 `,(0,d.jsx)(`code`,{children:`onClick`}),`만 주면 링크 모양의 버튼이 됩니다. `,(0,d.jsx)(`code`,{children:`separator`}),`로 구분자를 바꿉니다.`]}),(0,d.jsx)(o,{code:_,label:`라우터 이동 예제 코드`,children:(0,d.jsx)(g,{})})]})]}),(0,d.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,d.jsxs)(`ul`,{children:[(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`code`,{children:`nav`}),` 영역(기본 이름 "현재 위치") 안의 순서 목록입니다. 화면에 탐색 영역이 여럿이면 `,(0,d.jsx)(`code`,{children:`aria-label`}),`로 구분합니다.`]}),(0,d.jsxs)(`li`,{children:[`마지막 항목에 `,(0,d.jsx)(`code`,{children:`aria-current="page"`}),`를 줍니다. 구분자는 읽히지 않습니다.`]})]})}),(0,d.jsx)(s,{id:`api`,title:`API`,children:(0,d.jsx)(l,{component:f,element:null})})]})}export{v as default};