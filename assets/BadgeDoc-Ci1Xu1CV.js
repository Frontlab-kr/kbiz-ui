import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Nvn as n,Pvn as r}from"./index-BxVuiEI_.js";import{t as i}from"./CodeBlock-DwlOXqPB.js";import{t as a}from"./Demo-Cm1eP0ie.js";import{n as o,r as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";import{t as l}from"./IconButton-DAHxcHt8.js";var u={root:`kb-Badge-root`,badge:`kb-Badge-badge`,count:`kb-Badge-count`,dot:`kb-Badge-dot`,attached:`kb-Badge-attached`,danger:`kb-Badge-danger`,primary:`kb-Badge-primary`,default:`kb-Badge-default`,srOnly:`kb-Badge-srOnly`},d=e(t(),1),f=n(),p=(0,d.forwardRef)(function({count:e,overflowCount:t=99,dot:n=!1,showZero:i=!1,color:a=`danger`,label:o,children:s,className:c,style:l},d){let p=e!==void 0&&(e>0||i),m=n||p,h=p?e>t?`${t}+`:String(e):``,g=o??(n?``:h),_=m?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{className:r(u.badge,u[a],n?u.dot:u.count,s!=null&&u.attached),"aria-hidden":`true`,children:n?null:h}),g&&(0,f.jsx)(`span`,{className:u.srOnly,children:g})]}):null;return(0,f.jsxs)(`span`,{ref:d,className:r(u.root,c),style:l,children:[s,_]})});try{p.displayName=`Badge`,p.__docgenInfo={description:`개수·새 소식 표시. 아이콘 버튼 오른쪽 위에 붙이거나, 탭·메뉴 글자 옆에 단독으로 둔다.`,displayName:`Badge`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Badge/Badge.tsx`,methods:[],props:{count:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:"숫자. `overflowCount`를 넘으면 `99+`처럼 줄인다.",name:`count`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`number`}},overflowCount:{defaultValue:{value:99},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:"넘으면 `+`로 줄이는 기준.",name:`overflowCount`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`99`},type:{name:`number`}},dot:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`숫자 없이 점만 보인다.`,name:`dot`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`boolean`}},showZero:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`0도 보인다.`,name:`showZero`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},color:{defaultValue:{value:`danger`},declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`색.`,name:`color`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{default:`'danger'`},type:{name:`enum`,raw:`"danger" | "default" | "primary"`,value:[{value:`"danger"`},{value:`"default"`},{value:`"primary"`}]}},label:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:'화면 낭독기가 읽을 내용. 예: `"새 알림 3건"`.\n주지 않으면 숫자만 읽고(`3`), 점(`dot`)은 읽지 않는다.\n배지를 버튼에 붙일 때는 버튼의 `aria-label`에 개수를 넣고 여기는 `""`로 두는 편이 낫다(버튼 이름으로 함께 읽힌다).',name:`label`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:`배지를 붙일 대상(아이콘 버튼 등). 없으면 배지만 줄 안에 보인다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Badge/Badge.tsx`,name:`BadgeProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var m=(0,f.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:(0,f.jsx)(`path`,{d:`M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z M6.5 14h3`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinejoin:`round`})}),h=(0,f.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[(0,f.jsx)(`rect`,{x:`2`,y:`3.5`,width:`12`,height:`9`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`}),(0,f.jsx)(`path`,{d:`m2.5 4.5 5.5 4 5.5-4`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`})]});function g(){return(0,f.jsxs)(`div`,{style:{display:`flex`,gap:20},children:[(0,f.jsx)(p,{count:7,label:``,children:(0,f.jsx)(l,{label:`알림 7건`,icon:m})}),(0,f.jsx)(p,{count:128,label:``,children:(0,f.jsx)(l,{label:`미결재 문서 128건`,icon:h})}),(0,f.jsx)(p,{dot:!0,children:(0,f.jsx)(l,{label:`메시지 (새 메시지 있음)`,icon:h})})]})}var _=`import { Badge, IconButton } from '@kbiz-ui/react';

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
`,v={display:`flex`,gap:6,alignItems:`center`};function y(){return(0,f.jsxs)(`ul`,{style:{display:`grid`,gap:8,margin:0,padding:0,listStyle:`none`},children:[(0,f.jsxs)(`li`,{style:v,children:[`미확인 주문 `,(0,f.jsx)(p,{count:86,label:`86건`})]}),(0,f.jsxs)(`li`,{style:v,children:[`미발송 송장 `,(0,f.jsx)(p,{count:1284,label:`1,284건`})]}),(0,f.jsxs)(`li`,{style:v,children:[`재고 부족 품목 `,(0,f.jsx)(p,{count:1284,overflowCount:999,color:`primary`,label:`1,284건`})]}),(0,f.jsxs)(`li`,{style:v,children:[`오류 건수 `,(0,f.jsx)(p,{count:0,showZero:!0,color:`default`,label:`0건`})]})]})}var b=`import { Badge } from '@kbiz-ui/react';

const row = { display: 'flex', gap: 6, alignItems: 'center' } as const;

export default function Overflow() {
  return (
    <ul style={{ display: 'grid', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
      <li style={row}>
        미확인 주문 <Badge count={86} label="86건" />
      </li>
      <li style={row}>
        {/* 기본 기준 99를 넘으면 99+로 줄인다. 읽는 글은 실제 건수를 준다. */}
        미발송 송장 <Badge count={1284} label="1,284건" />
      </li>
      <li style={row}>
        {/* 큰 숫자를 다루는 화면은 기준을 올린다. */}
        재고 부족 품목 <Badge count={1284} overflowCount={999} color="primary" label="1,284건" />
      </li>
      <li style={row}>
        {/* 0건도 "없음"을 보여 줘야 하면 showZero */}
        오류 건수 <Badge count={0} showZero color="default" label="0건" />
      </li>
    </ul>
  );
}
`,x=[{name:`결재 대기`,count:5,href:`#side-menu`},{name:`반려 문서`,count:0,href:`#side-menu`},{name:`문의 접수`,count:23,href:`#side-menu`},{name:`배송 지연`,count:2,href:`#side-menu`}];function S(){return(0,f.jsx)(`nav`,{"aria-label":`업무 메뉴`,style:{width:220},children:(0,f.jsx)(`ul`,{style:{display:`grid`,gap:2,margin:0,padding:0,listStyle:`none`},children:x.map(e=>(0,f.jsx)(`li`,{children:(0,f.jsxs)(`a`,{href:e.href,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`8px 12px`,borderRadius:`var(--kb-radius-md)`,color:`var(--kb-color-text)`,textDecoration:`none`},children:[e.name,(0,f.jsx)(p,{count:e.count,label:`미처리 ${e.count}건`})]})},e.name))})})}var C=`import { Badge } from '@kbiz-ui/react';

const menus = [
  { name: '결재 대기', count: 5, href: '#side-menu' },
  { name: '반려 문서', count: 0, href: '#side-menu' },
  { name: '문의 접수', count: 23, href: '#side-menu' },
  { name: '배송 지연', count: 2, href: '#side-menu' },
];

/** 링크 안에 배지를 두면 숨긴 글자(label)가 링크 이름에 함께 읽힌다. 예: "결재 대기 미처리 5건" */
export default function SideMenu() {
  return (
    <nav aria-label="업무 메뉴" style={{ width: 220 }}>
      <ul style={{ display: 'grid', gap: 2, margin: 0, padding: 0, listStyle: 'none' }}>
        {menus.map((m) => (
          <li key={m.name}>
            <a
              href={m.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderRadius: 'var(--kb-radius-md)',
                color: 'var(--kb-color-text)',
                textDecoration: 'none',
              }}
            >
              {m.name}
              {/* 0건이면 배지가 사라진다(showZero를 주지 않음). */}
              <Badge count={m.count} label={\`미처리 \${m.count}건\`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
`;function w(){return(0,f.jsxs)(`ul`,{style:{display:`grid`,gap:8,margin:0,padding:0,listStyle:`none`},children:[(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`결재 대기 `,(0,f.jsx)(p,{count:3,label:`3건`})]}),(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`반려 문서 `,(0,f.jsx)(p,{count:12,color:`primary`,label:`12건`})]}),(0,f.jsxs)(`li`,{style:{display:`flex`,gap:6,alignItems:`center`},children:[`임시 저장 `,(0,f.jsx)(p,{count:0,showZero:!0,color:`default`,label:`0건`})]})]})}var T=`import { Badge } from '@kbiz-ui/react';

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
`,E=[{name:`전자결재 연계`,status:`장애`,color:`danger`},{name:`ERP 회계 연계`,status:`정상`,color:`primary`},{name:`택배사 송장 연계`,status:`중지`,color:`default`}];function D(){return(0,f.jsxs)(`table`,{style:{borderCollapse:`collapse`,minWidth:320},children:[(0,f.jsx)(`caption`,{style:{textAlign:`left`,fontWeight:700,paddingBottom:8},children:`외부 연계 상태`}),(0,f.jsx)(`thead`,{children:(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,padding:`6px 12px 6px 0`},children:`연계명`}),(0,f.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,padding:`6px 0`},children:`상태`})]})}),(0,f.jsx)(`tbody`,{children:E.map(e=>(0,f.jsxs)(`tr`,{children:[(0,f.jsx)(`td`,{style:{padding:`6px 12px 6px 0`},children:e.name}),(0,f.jsx)(`td`,{style:{padding:`6px 0`},children:(0,f.jsxs)(`span`,{style:{display:`inline-flex`,gap:6,alignItems:`center`},children:[(0,f.jsx)(p,{dot:!0,color:e.color}),e.status]})})]},e.name))})]})}var O=`import { Badge } from '@kbiz-ui/react';

const systems = [
  { name: '전자결재 연계', status: '장애', color: 'danger' },
  { name: 'ERP 회계 연계', status: '정상', color: 'primary' },
  { name: '택배사 송장 연계', status: '중지', color: 'default' },
] as const;

/** 점(dot)은 읽히지 않으므로 상태는 반드시 글자로 함께 쓴다. 색만으로 상태를 구분하지 않는다. */
export default function StatusDot() {
  return (
    <table style={{ borderCollapse: 'collapse', minWidth: 320 }}>
      <caption style={{ textAlign: 'left', fontWeight: 700, paddingBottom: 8 }}>외부 연계 상태</caption>
      <thead>
        <tr>
          <th scope="col" style={{ textAlign: 'left', padding: '6px 12px 6px 0' }}>
            연계명
          </th>
          <th scope="col" style={{ textAlign: 'left', padding: '6px 0' }}>
            상태
          </th>
        </tr>
      </thead>
      <tbody>
        {systems.map((s) => (
          <tr key={s.name}>
            <td style={{ padding: '6px 12px 6px 0' }}>{s.name}</td>
            <td style={{ padding: '6px 0' }}>
              <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <Badge dot color={s.color} />
                {s.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`;function k(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(a,{code:_,label:`버튼 배지 예제 코드`,children:(0,f.jsx)(g,{})}),(0,f.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(i,{label:`가져오기 코드`,code:`import { Badge } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`children`}),`이 있으면 그 오른쪽 위에 겹쳐 붙고, 없으면 글자 옆에 줄 안 요소로 놓입니다. `,(0,f.jsx)(`code`,{children:`count`}),`가 `,(0,f.jsx)(`code`,{children:`overflowCount`}),`(기본 99)를 넘으면 `,(0,f.jsx)(`code`,{children:`99+`}),`로 줄입니다. 0은 `,(0,f.jsx)(`code`,{children:`showZero`}),`일 때만 보입니다.`]})]}),(0,f.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(s,{id:`attached`,title:`버튼에 붙이기`,children:[(0,f.jsxs)(`p`,{children:[`배지 숫자는 화면 낭독기에 따로 읽히지 않으므로, 버튼 이름(`,(0,f.jsx)(`code`,{children:`label`}),`)에 개수를 넣고 Badge의 `,(0,f.jsx)(`code`,{children:`label`}),`은 빈 문자열로 둡니다.`,(0,f.jsx)(`code`,{children:`dot`}),`은 숫자 없이 새 소식이 있다는 것만 보여 줍니다.`]}),(0,f.jsx)(a,{code:_,label:`버튼 배지 예제 코드`,children:(0,f.jsx)(g,{})})]}),(0,f.jsx)(s,{id:`standalone`,title:`글자 옆에 두기`,children:(0,f.jsx)(a,{code:T,label:`단독 배지 예제 코드`,align:`start`,children:(0,f.jsx)(w,{})})}),(0,f.jsxs)(s,{id:`side-menu`,title:`메뉴 옆 미처리 건수`,children:[(0,f.jsxs)(`p`,{children:[`링크 안에 배지를 두면 `,(0,f.jsx)(`code`,{children:`label`}),`이 링크 이름에 함께 읽힙니다(예: "결재 대기 미처리 5건"). 0건이면 배지가 사라지므로 메뉴 이름만 읽힙니다.`]}),(0,f.jsx)(a,{code:C,label:`메뉴 건수 예제 코드`,align:`start`,children:(0,f.jsx)(S,{})})]}),(0,f.jsxs)(s,{id:`overflow`,title:`최대치 줄이기·0 보이기`,children:[(0,f.jsxs)(`p`,{children:[`보이는 숫자는 `,(0,f.jsx)(`code`,{children:`overflowCount`}),`(기본 99)를 넘으면 `,(0,f.jsx)(`code`,{children:`99+`}),`로 줄지만, `,(0,f.jsx)(`code`,{children:`label`}),`에는 실제 건수를 넣어 화면 낭독기 사용자도 정확한 수를 듣게 합니다. 건수가 큰 화면은 기준을 `,(0,f.jsx)(`code`,{children:`999`}),`처럼 올립니다.`]}),(0,f.jsx)(a,{code:b,label:`최대치 예제 코드`,align:`start`,children:(0,f.jsx)(y,{})})]}),(0,f.jsxs)(s,{id:`status-dot`,title:`상태 점과 글자`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`dot`}),`을 단독으로 두면 상태 점이 됩니다. 점은 읽히지 않고 색만으로는 뜻을 알 수 없으므로, 상태 글자를 반드시 옆에 씁니다.`]}),(0,f.jsx)(a,{code:O,label:`상태 점 예제 코드`,align:`start`,children:(0,f.jsx)(D,{})})]})]}),(0,f.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`보이는 숫자는 장식(`,(0,f.jsx)(`code`,{children:`aria-hidden`}),`)이고, 읽히는 글은 숨긴 글자로 따로 둡니다.`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`label`}),`을 주면 그 글을 읽습니다(예: `,(0,f.jsx)(`code`,{children:`"새 알림 3건"`}),`). 주지 않으면 숫자만 읽고, `,(0,f.jsx)(`code`,{children:`dot`}),`은 읽지 않습니다.`]}),(0,f.jsx)(`li`,{children:`버튼에 붙일 때는 버튼 이름에 개수를 넣는 편이 낫습니다. 숨긴 글자는 버튼 바깥에 있어 버튼 이름에 포함되지 않기 때문입니다.`}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`99+`}),`처럼 줄여 보일 때도 `,(0,f.jsx)(`code`,{children:`label`}),`에는 실제 건수를 넣습니다. 0건이라 배지가 사라지면 숨긴 글자도 함께 사라집니다.`]}),(0,f.jsx)(`li`,{children:`색(빨강·파랑·회색)만으로 뜻을 전하지 않습니다. 점 배지는 상태 글자와 함께 씁니다.`}),(0,f.jsx)(`li`,{children:`배지는 빨강 바탕에 흰 글자(4.5:1 이상)이며, 숫자는 고정폭 숫자로 표시합니다.`})]})}),(0,f.jsx)(o,{id:`api`,title:`API`,children:(0,f.jsx)(c,{component:p,element:null})})]})}export{k as default};