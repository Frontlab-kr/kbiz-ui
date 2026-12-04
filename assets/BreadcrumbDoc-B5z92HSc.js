import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i,dvn as a,lbt as o}from"./index-BxVuiEI_.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";import{t as f}from"./Dropdown-DqZIdFik.js";import{t as p}from"./IconButton-DAHxcHt8.js";var m={root:`kb-Breadcrumb-root`,list:`kb-Breadcrumb-list`,item:`kb-Breadcrumb-item`,link:`kb-Breadcrumb-link`,button:`kb-Breadcrumb-button`,separator:`kb-Breadcrumb-separator`},h=r();function g({items:e,separator:t=`›`,"aria-label":n=`현재 위치`,className:r,style:a}){return(0,h.jsx)(`nav`,{className:i(m.root,r),style:a,"aria-label":n,children:(0,h.jsx)(`ol`,{className:m.list,children:e.map((n,r)=>{let a=r===e.length-1,o;return o=a?(0,h.jsx)(`span`,{"aria-current":`page`,children:n.title}):n.href?(0,h.jsx)(`a`,{href:n.href,className:m.link,onClick:n.onClick,children:n.title}):n.onClick?(0,h.jsx)(`button`,{type:`button`,className:i(m.link,m.button),onClick:n.onClick,children:n.title}):(0,h.jsx)(`span`,{children:n.title}),(0,h.jsxs)(`li`,{className:m.item,children:[r>0&&(0,h.jsx)(`span`,{className:m.separator,"aria-hidden":`true`,children:t}),o]},r)})})})}try{g.displayName=`Breadcrumb`,g.__docgenInfo={description:"브레드크럼. 메뉴 경로(영업관리 › 기준정보 › 거래처 관리)를 보여 준다.\n\n화면 머리글 전체가 필요하면 `@kbiz-ui/patterns`의 `PageHeader`를 쓴다.",displayName:`Breadcrumb`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`경로 항목. 마지막 항목이 현재 화면이다.`,name:`items`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!0,tags:{},type:{name:`BreadcrumbItem[]`}},separator:{defaultValue:{value:`›`},declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`구분자`,name:`separator`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{default:`'›'`},type:{name:`ReactNode`}},"aria-label":{defaultValue:{value:`현재 위치`},declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:`영역의 접근성 이름`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{default:`'현재 위치'`},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Breadcrumb/Breadcrumb.tsx`,name:`BreadcrumbProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function _(){return(0,h.jsx)(g,{items:[{title:`홈`,href:`#`},{title:`영업관리`,href:`#`},{title:`기준정보`,href:`#`},{title:`거래처 관리`}]})}var v=`import { Breadcrumb } from '@kbiz-ui/react';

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
`,y=e(t(),1),b=[`홈`,`생산관리`,`품질관리`,`수입검사`,`검사 기준`,`검사 항목 상세`];function x(){let[e,t]=(0,y.useState)(`없음`),n=b.slice(1,-2);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,h.jsx)(g,{items:[{title:b[0],href:`#collapsed`},{title:(0,h.jsx)(f,{menu:{items:n.map(e=>({key:e,label:e})),onClick:({key:e})=>t(e)},children:(0,h.jsx)(p,{size:`small`,label:`숨긴 경로 ${n.length}단계 보기`,icon:(0,h.jsx)(o,{size:16})})})},{title:b[b.length-2],href:`#collapsed`},{title:b[b.length-1]}]}),(0,h.jsxs)(`p`,{style:{margin:0},children:[`메뉴에서 고른 경로: `,e]})]})}var S=`import { Breadcrumb, Dropdown, IconButton } from '@kbiz-ui/react';
import { MoreHoriz } from '@kbiz-ui/icons';
import { useState } from 'react';

const path = ['홈', '생산관리', '품질관리', '수입검사', '검사 기준', '검사 항목 상세'];

/** 경로가 길면 처음과 마지막 두 단계만 보이고, 가운데는 "…" 메뉴로 접는다. */
export default function Collapsed() {
  const [moved, setMoved] = useState('없음');
  const hidden = path.slice(1, -2);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Breadcrumb
        items={[
          { title: path[0], href: '#collapsed' },
          {
            title: (
              <Dropdown menu={{ items: hidden.map((name) => ({ key: name, label: name })), onClick: ({ key }) => setMoved(key) }}>
                <IconButton size="small" label={\`숨긴 경로 \${hidden.length}단계 보기\`} icon={<MoreHoriz size={16} />} />
              </Dropdown>
            ),
          },
          { title: path[path.length - 2], href: '#collapsed' },
          { title: path[path.length - 1] },
        ]}
      />
      <p style={{ margin: 0 }}>메뉴에서 고른 경로: {moved}</p>
    </div>
  );
}
`;function C(){let[e,t]=(0,y.useState)(`없음`);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,h.jsx)(g,{separator:`/`,"aria-label":`메뉴 경로`,items:[{title:`구매관리`,onClick:()=>t(`구매관리`)},{title:`발주`,onClick:()=>t(`발주`)},{title:`발주 등록`}]}),(0,h.jsxs)(`p`,{style:{margin:0},children:[`마지막으로 누른 경로: `,e]})]})}var w=`import { Breadcrumb } from '@kbiz-ui/react';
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
`,T=[{key:`customer`,label:`거래처 관리`},{key:`product`,label:`품목 관리`},{key:`price`,label:`단가 관리`},{key:`warehouse`,label:`창고 관리`}];function E(){let[e,t]=(0,y.useState)(`customer`),r=T.find(t=>t.key===e)?.label;return(0,h.jsx)(g,{items:[{title:`홈`,href:`#siblings`},{title:`영업관리`,href:`#siblings`},{title:(0,h.jsx)(f,{menu:{items:T.filter(t=>t.key!==e),onClick:({key:e})=>t(e)},children:(0,h.jsxs)(n,{type:`text`,size:`small`,children:[`기준정보 `,(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`▾`})]})})},{title:r}]})}var D=`import { Breadcrumb, Button, Dropdown } from '@kbiz-ui/react';
import { useState } from 'react';

const screens = [
  { key: 'customer', label: '거래처 관리' },
  { key: 'product', label: '품목 관리' },
  { key: 'price', label: '단가 관리' },
  { key: 'warehouse', label: '창고 관리' },
];

/** 중간 단계를 메뉴 버튼으로 만들어, 같은 메뉴의 다른 화면으로 바로 옮겨 가게 한다. */
export default function Siblings() {
  const [current, setCurrent] = useState('customer');
  const currentLabel = screens.find((s) => s.key === current)?.label;
  return (
    <Breadcrumb
      items={[
        { title: '홈', href: '#siblings' },
        { title: '영업관리', href: '#siblings' },
        {
          title: (
            <Dropdown menu={{ items: screens.filter((s) => s.key !== current), onClick: ({ key }) => setCurrent(key) }}>
              {/* 메뉴 버튼(aria-haspopup)으로 읽힌다. 화살표는 장식이다. */}
              <Button type="text" size="small">
                기준정보 <span aria-hidden="true">▾</span>
              </Button>
            </Dropdown>
          ),
        },
        { title: currentLabel },
      ]}
    />
  );
}
`;function O(){return(0,h.jsxs)(`header`,{style:{display:`grid`,gap:4,width:`100%`,maxWidth:420},children:[(0,h.jsx)(g,{items:[{title:`홈`,href:`#with-title`},{title:`인사관리`,href:`#with-title`},{title:`근태관리`,href:`#with-title`},{title:`연차·휴가 사용 현황(부서별 월간 집계)`,href:`#with-title`},{title:`개인별 상세`}]}),(0,h.jsx)(`h3`,{style:{margin:0,fontSize:`var(--kb-font-size-2xl)`,fontWeight:700},children:`개인별 연차 사용 상세`})]})}var k=`import { Breadcrumb } from '@kbiz-ui/react';

/** 화면 머리글 안에서 쓰는 모양. 경로가 길어지면 줄바꿈되고, 화면 제목은 제목 요소로 따로 둔다(실제 화면에서는 h1). */
export default function WithTitle() {
  return (
    <header style={{ display: 'grid', gap: 4, width: '100%', maxWidth: 420 }}>
      <Breadcrumb
        items={[
          { title: '홈', href: '#with-title' },
          { title: '인사관리', href: '#with-title' },
          { title: '근태관리', href: '#with-title' },
          { title: '연차·휴가 사용 현황(부서별 월간 집계)', href: '#with-title' },
          { title: '개인별 상세' },
        ]}
      />
      <h3 style={{ margin: 0, fontSize: 'var(--kb-font-size-2xl)', fontWeight: 700 }}>개인별 연차 사용 상세</h3>
    </header>
  );
}
`;function A(){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{code:v,label:`대표 예제 코드`,children:(0,h.jsx)(_,{})}),(0,h.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,h.jsx)(s,{label:`가져오기 코드`,code:`import { Breadcrumb } from '@kbiz-ui/react';`}),(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`code`,{children:`items`}),`의 마지막 항목이 현재 화면입니다. 화면 제목과 버튼 영역까지 필요하면 `,(0,h.jsx)(a,{to:`/docs/page-header`,children:`PageHeader`}),`를 씁니다.`]})]}),(0,h.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,h.jsxs)(u,{id:`basic`,title:`기본`,children:[(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`code`,{children:`href`}),`가 있는 항목은 링크가 되고, 마지막 항목은 링크로 만들지 않습니다.`]}),(0,h.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})]}),(0,h.jsxs)(u,{id:`router`,title:`라우터 이동·구분자`,children:[(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`code`,{children:`href`}),` 없이 `,(0,h.jsx)(`code`,{children:`onClick`}),`만 주면 링크 모양의 버튼이 됩니다. `,(0,h.jsx)(`code`,{children:`separator`}),`로 구분자를 바꿉니다.`]}),(0,h.jsx)(c,{code:w,label:`라우터 이동 예제 코드`,children:(0,h.jsx)(C,{})})]}),(0,h.jsxs)(u,{id:`collapsed`,title:`긴 경로 줄이기`,children:[(0,h.jsxs)(`p`,{children:[`메뉴 단계가 깊으면 처음과 마지막 두 단계만 보이고 가운데는 "…" 메뉴로 접습니다. `,(0,h.jsx)(`code`,{children:`title`}),`은 ReactNode라서`,` `,(0,h.jsx)(a,{to:`/docs/dropdown`,children:`Dropdown`}),`을 그대로 넣을 수 있습니다. 아이콘 버튼 이름에 숨긴 단계 수를 넣습니다.`]}),(0,h.jsx)(c,{code:S,label:`긴 경로 줄이기 예제 코드`,align:`start`,children:(0,h.jsx)(x,{})})]}),(0,h.jsxs)(u,{id:`siblings`,title:`같은 메뉴의 다른 화면으로 옮기기`,children:[(0,h.jsx)(`p`,{children:`중간 단계를 메뉴 버튼으로 만들면, 상위 메뉴로 돌아가지 않고 같은 메뉴의 다른 화면으로 바로 옮길 수 있습니다.`}),(0,h.jsx)(c,{code:D,label:`드롭다운 경로 예제 코드`,align:`start`,children:(0,h.jsx)(E,{})})]}),(0,h.jsxs)(u,{id:`with-title`,title:`화면 제목과 함께`,children:[(0,h.jsx)(`p`,{children:`경로 이름이 길면 줄을 바꿔 모두 보여 줍니다. 화면 제목은 Breadcrumb 안에 넣지 않고 제목 요소로 따로 둡니다. 버튼 영역까지 필요하면 PageHeader를 씁니다.`}),(0,h.jsx)(c,{code:k,label:`화면 제목 예제 코드`,align:`start`,children:(0,h.jsx)(O,{})})]})]}),(0,h.jsx)(l,{id:`accessibility`,title:`접근성`,children:(0,h.jsxs)(`ul`,{children:[(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`code`,{children:`nav`}),` 영역(기본 이름 "현재 위치") 안의 순서 목록입니다. 화면에 탐색 영역이 여럿이면 `,(0,h.jsx)(`code`,{children:`aria-label`}),`로 구분합니다.`]}),(0,h.jsxs)(`li`,{children:[`마지막 항목에 `,(0,h.jsx)(`code`,{children:`aria-current="page"`}),`를 줍니다. 구분자는 읽히지 않습니다.`]}),(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`code`,{children:`href`}),` 항목은 링크, `,(0,h.jsx)(`code`,{children:`onClick`}),`만 준 항목은 버튼입니다. 둘 다 Tab으로 가고 Enter로 엽니다(버튼은 Space도).`]}),(0,h.jsx)(`li`,{children:`경로를 접을 때 "…" 버튼에는 숨긴 단계를 알 수 있는 이름(예: "숨긴 경로 3단계 보기")을 줍니다. 메뉴는 ↑↓로 옮기고 Enter로 고르며 Esc로 닫습니다.`})]})}),(0,h.jsx)(l,{id:`api`,title:`API`,children:(0,h.jsx)(d,{component:g,element:null})})]})}export{A as default};