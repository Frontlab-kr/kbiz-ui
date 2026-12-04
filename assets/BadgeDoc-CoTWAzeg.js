import{D as e,E as t,M as n,k as r}from"./index-DXQk-iWm.js";import{t as i}from"./CodeBlock-BH7WoZxT.js";import{t as a}from"./Demo-B2TfUjEN.js";import{n as o,r as s}from"./DocPage-BsOCh5pe.js";import{t as c}from"./PropsTable-DhWz6E_a.js";import{t as l}from"./IconButton-jm7sLQxx.js";var u={root:`kb-Badge-root`,badge:`kb-Badge-badge`,count:`kb-Badge-count`,dot:`kb-Badge-dot`,attached:`kb-Badge-attached`,danger:`kb-Badge-danger`,primary:`kb-Badge-primary`,default:`kb-Badge-default`,srOnly:`kb-Badge-srOnly`},d=n(r(),1),f=t(),p=(0,d.forwardRef)(function({count:t,overflowCount:n=99,dot:r=!1,showZero:i=!1,color:a=`danger`,label:o,children:s,className:c,style:l},d){let p=t!==void 0&&(t>0||i),m=r||p,h=p?t>n?`${n}+`:String(t):``,g=o??(r?``:h),_=m?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{className:e(u.badge,u[a],r?u.dot:u.count,s!=null&&u.attached),"aria-hidden":`true`,children:r?null:h}),g&&(0,f.jsx)(`span`,{className:u.srOnly,children:g})]}):null;return(0,f.jsxs)(`span`,{ref:d,className:e(u.root,c),style:l,children:[s,_]})});try{p.displayName=`Badge`,p.__docgenInfo={description:`개수·새 소식 표시. 아이콘 버튼 오른쪽 위에 붙이거나, 탭·메뉴 글자 옆에 단독으로 둔다.`,displayName:`Badge`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Badge/Badge.tsx`,methods:[],props:{count:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:"숫자. `overflowCount`를 넘으면 `99+`처럼 줄인다.",name:`count`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`number`}},overflowCount:{defaultValue:{value:99},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:"넘으면 `+`로 줄이는 기준.",name:`overflowCount`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`99`},type:{name:`number`}},dot:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`숫자 없이 점만 보인다.`,name:`dot`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`boolean`}},showZero:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`0도 보인다.`,name:`showZero`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},color:{defaultValue:{value:`danger`},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`색.`,name:`color`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`'danger'`},type:{name:`enum`,raw:`"danger" | "default" | "primary"`,value:[{value:`"danger"`},{value:`"default"`},{value:`"primary"`}]}},label:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:'화면 낭독기가 읽을 내용. 예: `"새 알림 3건"`.\n주지 않으면 숫자만 읽고(`3`), 점(`dot`)은 읽지 않는다.\n배지를 버튼에 붙일 때는 버튼의 `aria-label`에 개수를 넣고 여기는 `""`로 두는 편이 낫다(버튼 이름으로 함께 읽힌다).',name:`label`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`배지를 붙일 대상(아이콘 버튼 등). 없으면 배지만 줄 안에 보인다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var m=(0,f.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,f.jsx)(`path`,{d:`M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z M6.5 14h3`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`})}),h=(0,f.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,f.jsx)(`rect`,{x:`2`,y:`3.5`,width:`12`,height:`9`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`}),(0,f.jsx)(`path`,{d:`m2.5 4.5 5.5 4 5.5-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`})]});function g(){return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:20},children:[(0,f.jsx)(p,{count:7,label:``,children:(0,f.jsx)(l,{label:`알림 7건`,icon:m})}),(0,f.jsx)(p,{count:128,label:``,children:(0,f.jsx)(l,{label:`미결재 문서 128건`,icon:h})}),(0,f.jsx)(p,{dot:!0,children:(0,f.jsx)(l,{label:`메시지 (새 메시지 있음)`,icon:h})})]})}var _=`import { Badge, IconButton } from '@kbiz-ui/react';

const Bell = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z M6.5 14h3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const Mail = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2" y="3.5" width="12" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** 버튼에 붙일 때는 개수를 버튼 이름에 넣고, 배지 자체는 읽지 않게 label=""로 둔다. */
export default function Attached() {
  const count = 7;
  const approvals = 128;
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <Badge count={count} label="">
        <IconButton label={\`알림 \${count}건\`} icon={Bell} />
      </Badge>
      <Badge count={approvals} label="">
        <IconButton label={\`미결재 문서 \${approvals}건\`} icon={Mail} />
      </Badge>
      <Badge dot>
        <IconButton label="메시지 (새 메시지 있음)" icon={Mail} />
      </Badge>
    </div>
  );
}
`;function v(){return(0,f.jsxs)(`ul`,{style:{display:`grid`,gap:8,margin:0,padding:0,listStyle:`none`},children:[(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`결재 대기 `,(0,f.jsx)(p,{count:3,label:`3건`})]}),(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`반려 문서 `,(0,f.jsx)(p,{count:12,color:`primary`,label:`12건`})]}),(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`임시 저장 `,(0,f.jsx)(p,{count:0,showZero:!0,color:`default`,label:`0건`})]})]})}var y=`import { Badge } from '@kbiz-ui/react';

export default function Standalone() {
  return (
    <ul style={{ display: 'grid', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        결재 대기 <Badge count={3} label="3건" />
      </li>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        반려 문서 <Badge count={12} color="primary" label="12건" />
      </li>
      <li style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        임시 저장 <Badge count={0} showZero color="default" label="0건" />
      </li>
    </ul>
  );
}
`;function b(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(a,{code:_,label:`버튼 배지 예제 코드`,children:(0,f.jsx)(g,{})}),(0,f.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(i,{label:`가져오기 코드`,code:`import { Badge } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`children`}),`이 있으면 그 오른쪽 위에 겹쳐 붙고, 없으면 글자 옆에 줄 안 요소로 놓입니다. `,(0,f.jsx)(`code`,{children:`count`}),`가 `,(0,f.jsx)(`code`,{children:`overflowCount`}),`(기본 99)를 넘으면 `,(0,f.jsx)(`code`,{children:`99+`}),`로 줄입니다. 0은 `,(0,f.jsx)(`code`,{children:`showZero`}),`일 때만 보입니다.`]})]}),(0,f.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(s,{id:`attached`,title:`버튼에 붙이기`,children:[(0,f.jsxs)(`p`,{children:[`배지 숫자는 화면 낭독기에 따로 읽히지 않으므로, 버튼 이름(`,(0,f.jsx)(`code`,{children:`label`}),`)에 개수를 넣고 Badge의 `,(0,f.jsx)(`code`,{children:`label`}),`은 빈 문자열로 둡니다.`,(0,f.jsx)(`code`,{children:`dot`}),`은 숫자 없이 새 소식이 있다는 것만 보여 줍니다.`]}),(0,f.jsx)(a,{code:_,label:`버튼 배지 예제 코드`,children:(0,f.jsx)(g,{})})]}),(0,f.jsx)(s,{id:`standalone`,title:`글자 옆에 두기`,children:(0,f.jsx)(a,{code:y,label:`단독 배지 예제 코드`,align:`start`,children:(0,f.jsx)(v,{})})})]}),(0,f.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`보이는 숫자는 장식(`,(0,f.jsx)(`code`,{children:`aria-hidden`}),`)이고, 읽히는 글은 숨긴 글자로 따로 둡니다.`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`label`}),`을 주면 그 글을 읽습니다(예: `,(0,f.jsx)(`code`,{children:`"새 알림 3건"`}),`). 주지 않으면 숫자만 읽고, `,(0,f.jsx)(`code`,{children:`dot`}),`은 읽지 않습니다.`]}),(0,f.jsx)(`li`,{children:`버튼에 붙일 때는 버튼 이름에 개수를 넣는 편이 낫습니다. 숨긴 글자는 버튼 바깥에 있어 버튼 이름에 포함되지 않기 때문입니다.`}),(0,f.jsx)(`li`,{children:`배지는 빨강 바탕에 흰 글자(4.5:1 이상)이며, 숫자는 고정폭 숫자로 표시합니다.`})]})}),(0,f.jsx)(o,{id:`api`,title:`API`,children:(0,f.jsx)(c,{component:p,element:null})})]})}export{b as default};