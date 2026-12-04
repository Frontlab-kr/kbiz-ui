import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";import{t as d}from"./Card-Dq4vzCgq.js";var f={root:`kb-Statistic-root`,title:`kb-Statistic-title`,value:`kb-Statistic-value`,number:`kb-Statistic-number`,decimal:`kb-Statistic-decimal`,prefix:`kb-Statistic-prefix`,suffix:`kb-Statistic-suffix`,trend:`kb-Statistic-trend`,trendValue:`kb-Statistic-trendValue`,good:`kb-Statistic-good`,bad:`kb-Statistic-bad`,arrow:`kb-Statistic-arrow`,skeleton:`kb-Statistic-skeleton`,pulse:`kb-Statistic-pulse`,visuallyHidden:`kb-Statistic-visuallyHidden`},p=e(t(),1),m=r();function h(e,t){return e.replace(/\B(?=(\d{3})+(?!\d))/g,t)}var g=/^-?\d+(\.\d+)?$/;function _(e,t,n,r){let i;if(typeof e==`number`){if(!Number.isFinite(e)||(i=t==null?String(e):e.toFixed(t),/e/i.test(i)))return null}else{let n=e.trim();if(!g.test(n))return null;i=t==null?n:Number(n).toFixed(t)}let a=i.startsWith(`-`),[o=`0`,s]=(a?i.slice(1):i).split(`.`);return{int:`${a?`-`:``}${h(o,n)}`,decimal:s==null?``:`${r}${s}`}}var v=(0,p.forwardRef)(function({title:e,value:t,precision:n,prefix:r,suffix:a,groupSeparator:o=`,`,decimalSeparator:s=`.`,formatter:c,trend:l,trendColor:u=`normal`,loading:d=!1,className:p,style:h},g){let v;if(c)v=c(t);else if(t!=null){let e=_(t,n,o,s);v=e?(0,m.jsxs)(m.Fragment,{children:[e.int,e.decimal&&(0,m.jsx)(`span`,{className:f.decimal,children:e.decimal})]}):t}let y=null;if(l&&!d){let e=l.value>0?`up`:l.value<0?`down`:`flat`,t=e===`flat`?null:e===`up`!=(u===`inverse`),n=_(Math.abs(l.value),void 0,o,s),r=`${n?n.int+n.decimal:Math.abs(l.value)}${l.suffix??`%`}`;y=(0,m.jsxs)(`div`,{className:i(f.trend,t===!0&&f.good,t===!1&&f.bad),children:[l.label!=null&&(0,m.jsxs)(`span`,{className:f.trendLabel,children:[l.label,` `]}),(0,m.jsxs)(`span`,{className:f.trendValue,children:[(0,m.jsx)(`span`,{className:f.arrow,"aria-hidden":`true`,children:e===`up`?`▲`:e===`down`?`▼`:`–`}),e===`flat`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,children:r}),(0,m.jsx)(`span`,{className:f.visuallyHidden,children:`변동 없음`})]}):(0,m.jsxs)(m.Fragment,{children:[r,(0,m.jsx)(`span`,{className:f.visuallyHidden,children:e===`up`?` 증가`:` 감소`})]})]})]})}return(0,m.jsxs)(`div`,{ref:g,className:i(f.root,p),style:h,"aria-busy":d||void 0,children:[e!=null&&(0,m.jsx)(`div`,{className:f.title,children:e}),d?(0,m.jsxs)(`div`,{className:f.value,children:[(0,m.jsx)(`span`,{className:f.skeleton,"aria-hidden":`true`}),(0,m.jsx)(`span`,{className:f.visuallyHidden,children:`불러오는 중`})]}):(0,m.jsxs)(`div`,{className:f.value,children:[r!=null&&(0,m.jsx)(`span`,{className:f.prefix,children:r}),(0,m.jsx)(`span`,{className:f.number,children:v}),a!=null&&(0,m.jsx)(`span`,{className:f.suffix,children:a})]}),y]})});try{v.displayName=`Statistic`,v.__docgenInfo={description:`통계 값. 대시보드의 KPI 숫자(오늘 주문 건수·매출·처리율)를 제목·단위·증감과 함께 보여 준다.

증감 화살표는 장식(\`aria-hidden\`)이고, 화면 낭독기에는 '전일 대비 12.5% 증가'처럼 글자로 읽힌다.`,displayName:`Statistic`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`지표 이름(예: '오늘 주문')`,name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`ReactNode`}},value:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`값. 숫자이거나 숫자 모양 문자열이면 천 단위 구분 기호를 넣는다.`,name:`value`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`string | number`}},precision:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`소수 자릿수. 주면 반올림해 자릿수를 맞춘다.`,name:`precision`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`number`}},prefix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`값 앞에 붙는 것(예: '₩', 아이콘)`,name:`prefix`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`ReactNode`}},suffix:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`값 뒤에 붙는 단위(예: '원', '건', '명', '%')`,name:`suffix`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`ReactNode`}},groupSeparator:{defaultValue:{value:`,`},declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`천 단위 구분 기호.`,name:`groupSeparator`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{default:`','`},type:{name:`string`}},decimalSeparator:{defaultValue:{value:`.`},declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`소수점 기호.`,name:`decimalSeparator`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{default:`'.'`},type:{name:`string`}},formatter:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:"값 표시를 직접 만든다. 주면 `precision`·`groupSeparator`는 쓰지 않는다.",name:`formatter`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`((value: string | number) => ReactNode)`}},trend:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`증감 표시. 화살표는 장식이고 '전일 대비 12.5% 증가'처럼 글자로 읽힌다.`,name:`trend`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`StatisticTrend`}},trendColor:{defaultValue:{value:`normal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:"증감 색. `normal`은 증가 = 초록·감소 = 빨강, `inverse`는 반대(반품률처럼 낮을수록 좋은 지표).",name:`trendColor`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{default:`'normal'`},type:{name:`enum`,raw:`"normal" | "inverse"`,value:[{value:`"normal"`},{value:`"inverse"`}]}},loading:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:`불러오는 중이면 값 자리에 자리표시를 보여 준다.`,name:`loading`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Statistic/Statistic.tsx`,name:`StatisticProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function y(){return(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:48},children:[(0,m.jsx)(v,{title:`오늘 주문`,value:1284,suffix:`건`}),(0,m.jsx)(v,{title:`오늘 매출`,value:38452e3,suffix:`원`}),(0,m.jsx)(v,{title:`신규 가입`,value:57,suffix:`명`})]})}var b=`import { Statistic } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="오늘 주문" value={1284} suffix="건" />
      <Statistic title="오늘 매출" value={38452000} suffix="원" />
      <Statistic title="신규 가입" value={57} suffix="명" />
    </div>
  );
}
`,x=[{title:`오늘 주문`,value:1284,suffix:`건`,trend:{value:12.5,label:`전일 대비`}},{title:`오늘 매출`,value:38452e3,suffix:`원`,trend:{value:8.2,label:`전일 대비`}},{title:`미처리 문의`,value:23,suffix:`건`,trend:{value:4,label:`전일 대비`,suffix:`건`},inverse:!0},{title:`반품률`,value:2.3,precision:1,suffix:`%`,trend:{value:-.4,label:`전월 대비`,suffix:`%p`},inverse:!0}];function S(){return(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(180px, 1fr))`,gap:12,width:`100%`,padding:16,borderRadius:16,background:`var(--kb-color-bg-page)`},children:x.map(({inverse:e,...t})=>(0,m.jsx)(d,{bordered:!1,size:`small`,children:(0,m.jsx)(v,{...t,trendColor:e?`inverse`:`normal`})},t.title))})}var C=`import { Card, Statistic } from '@kbiz-ui/react';

const kpis = [
  {
    title: '오늘 주문',
    value: 1284,
    suffix: '건',
    trend: { value: 12.5, label: '전일 대비' },
  },
  {
    title: '오늘 매출',
    value: 38452000,
    suffix: '원',
    trend: { value: 8.2, label: '전일 대비' },
  },
  {
    title: '미처리 문의',
    value: 23,
    suffix: '건',
    trend: { value: 4, label: '전일 대비', suffix: '건' },
    inverse: true,
  },
  {
    title: '반품률',
    value: 2.3,
    precision: 1,
    suffix: '%',
    trend: { value: -0.4, label: '전월 대비', suffix: '%p' },
    inverse: true,
  },
];

export default function Dashboard() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 12,
        width: '100%',
        padding: 16,
        borderRadius: 16,
        background: 'var(--kb-color-bg-page)',
      }}
    >
      {kpis.map(({ inverse, ...kpi }) => (
        <Card key={kpi.title} bordered={false} size="small">
          <Statistic {...kpi} trendColor={inverse ? 'inverse' : 'normal'} />
        </Card>
      ))}
    </div>
  );
}
`,w=e=>`${(Number(e)/1e4).toLocaleString(`ko-KR`,{maximumFractionDigits:0})}만`;function T(){return(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:48},children:[(0,m.jsx)(v,{title:`평균 처리 시간`,value:3.4567,precision:1,suffix:`시간`}),(0,m.jsx)(v,{title:`계약 이행률`,value:98.5,precision:2,suffix:`%`}),(0,m.jsx)(v,{title:`미수금`,prefix:`₩`,value:1289e5}),(0,m.jsx)(v,{title:`연간 매출(만 원 단위)`,value:15234e5,formatter:w,suffix:`원`})]})}var E=`import { Statistic } from '@kbiz-ui/react';

const man = (v: number | string | undefined) => \`\${(Number(v) / 10000).toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만\`;

export default function Format() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="평균 처리 시간" value={3.4567} precision={1} suffix="시간" />
      <Statistic title="계약 이행률" value={98.5} precision={2} suffix="%" />
      <Statistic title="미수금" prefix="₩" value={128900000} />
      <Statistic title="연간 매출(만 원 단위)" value={1523400000} formatter={man} suffix="원" />
    </div>
  );
}
`;function D(){let[e,t]=(0,p.useState)(!0);return(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`flex-start`,gap:16},children:[(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:48},children:[(0,m.jsx)(v,{title:`오늘 방문자`,value:8421,suffix:`명`,loading:e,trend:{value:5.4,label:`전일 대비`}}),(0,m.jsx)(v,{title:`전환율`,value:3.18,precision:2,suffix:`%`,loading:e})]}),(0,m.jsx)(n,{size:`small`,type:`default`,onClick:()=>t(e=>!e),children:e?`불러오기 완료`:`다시 불러오기`})]})}var O=`import { Button, Statistic } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Loading() {
  const [loading, setLoading] = useState(true);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <Statistic title="오늘 방문자" value={8421} suffix="명" loading={loading} trend={{ value: 5.4, label: '전일 대비' }} />
        <Statistic title="전환율" value={3.18} precision={2} suffix="%" loading={loading} />
      </div>
      <Button size="small" type="default" onClick={() => setLoading((v) => !v)}>
        {loading ? '불러오기 완료' : '다시 불러오기'}
      </Button>
    </div>
  );
}
`;function k(){return(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:48},children:[(0,m.jsx)(v,{title:`오늘 주문`,value:1284,suffix:`건`,trend:{value:12.5,label:`전일 대비`}}),(0,m.jsx)(v,{title:`이번 달 매출`,value:4.82,precision:2,suffix:`억 원`,trend:{value:-3.1,label:`전월 대비`}}),(0,m.jsx)(v,{title:`반품률`,value:2.3,precision:1,suffix:`%`,trend:{value:-.4,label:`전월 대비`,suffix:`%p`},trendColor:`inverse`}),(0,m.jsx)(v,{title:`평균 응답 시간`,value:18,suffix:`분`,trend:{value:0,label:`전주 대비`,suffix:`분`}})]})}var A=`import { Statistic } from '@kbiz-ui/react';

export default function Trend() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
      <Statistic title="오늘 주문" value={1284} suffix="건" trend={{ value: 12.5, label: '전일 대비' }} />
      <Statistic title="이번 달 매출" value={4.82} precision={2} suffix="억 원" trend={{ value: -3.1, label: '전월 대비' }} />
      {/* 반품률은 낮을수록 좋으므로 감소를 초록으로 표시한다. */}
      <Statistic
        title="반품률"
        value={2.3}
        precision={1}
        suffix="%"
        trend={{ value: -0.4, label: '전월 대비', suffix: '%p' }}
        trendColor="inverse"
      />
      <Statistic title="평균 응답 시간" value={18} suffix="분" trend={{ value: 0, label: '전주 대비', suffix: '분' }} />
    </div>
  );
}
`;function j(){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{code:C,label:`대표 예제 코드`,children:(0,m.jsx)(S,{})}),(0,m.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,m.jsx)(o,{label:`가져오기 코드`,code:`import { Statistic } from '@kbiz-ui/react';`}),(0,m.jsxs)(`p`,{children:[`대시보드 위쪽의 KPI 숫자(오늘 주문·매출·처리율)를 보여 줍니다. `,(0,m.jsx)(`code`,{children:`value`}),`에 숫자를 주면 천 단위 콤마가 들어가고,`,` `,(0,m.jsx)(`code`,{children:`suffix`}),`로 '원'·'건'·'명' 같은 단위를 붙입니다. 여러 개를 나란히 둘 때는 `,(0,m.jsx)(a,{to:`/docs/card`,children:`Card`}),`에 하나씩 넣습니다.`]})]}),(0,m.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,m.jsx)(l,{id:`basic`,title:`기본`,children:(0,m.jsx)(s,{code:b,label:`기본 예제 코드`,children:(0,m.jsx)(y,{})})}),(0,m.jsxs)(l,{id:`format`,title:`단위·소수점`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`precision`}),`으로 소수 자릿수를 맞추고, `,(0,m.jsx)(`code`,{children:`prefix`}),`·`,(0,m.jsx)(`code`,{children:`suffix`}),`로 기호와 단위를 붙입니다. 만 원 단위처럼 직접 표시를 만들려면 `,(0,m.jsx)(`code`,{children:`formatter`}),`를 씁니다.`]}),(0,m.jsx)(s,{code:E,label:`단위·소수점 예제 코드`,children:(0,m.jsx)(T,{})})]}),(0,m.jsxs)(l,{id:`trend`,title:`증감 표시`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`trend`}),`로 비교 기간 대비 증감을 보여 줍니다. 업무 화면 관습대로 증가는 초록, 감소는 빨강입니다. 반품률·미처리 건수처럼 낮을수록 좋은 지표는 `,(0,m.jsx)(`code`,{children:`trendColor="inverse"`}),`로 색을 뒤집습니다. 값이 0이면 회색으로 "변동 없음"입니다.`]}),(0,m.jsx)(s,{code:A,label:`증감 표시 예제 코드`,children:(0,m.jsx)(k,{})})]}),(0,m.jsxs)(l,{id:`dashboard`,title:`대시보드 KPI 줄`,children:[(0,m.jsx)(`p`,{children:`회색 화면 바탕 위에 흰 Card를 테두리 없이 놓아 면으로 구분합니다.`}),(0,m.jsx)(s,{code:C,label:`대시보드 예제 코드`,children:(0,m.jsx)(S,{})})]}),(0,m.jsxs)(l,{id:`loading`,title:`불러오는 중`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`loading`}),`이면 값 자리에 자리표시가 나오고 증감은 숨깁니다. 움직임 줄이기 설정에서는 깜박이지 않습니다.`]}),(0,m.jsx)(s,{code:O,label:`불러오는 중 예제 코드`,children:(0,m.jsx)(D,{})})]})]}),(0,m.jsx)(c,{id:`accessibility`,title:`접근성`,children:(0,m.jsxs)(`ul`,{children:[(0,m.jsx)(`li`,{children:`제목 → 값 → 증감 순서로 읽힙니다. 예: "오늘 주문 1,284건 전일 대비 12.5% 증가".`}),(0,m.jsxs)(`li`,{children:[`증감 화살표(▲▼)는 장식(`,(0,m.jsx)(`code`,{children:`aria-hidden`}),`)이고, 대신 "증가"·"감소"·"변동 없음"을 숨은 글자로 읽습니다. 색만으로 좋고 나쁨을 전하지 않습니다.`]}),(0,m.jsxs)(`li`,{children:[`불러오는 중에는 `,(0,m.jsx)(`code`,{children:`aria-busy="true"`}),`와 "불러오는 중" 글자를 둡니다.`]})]})}),(0,m.jsxs)(c,{id:`api`,title:`API`,children:[(0,m.jsx)(l,{id:`api-statistic`,title:`Statistic`,children:(0,m.jsx)(u,{component:v,element:null})}),(0,m.jsx)(l,{id:`api-statistictrend`,title:`StatisticTrend`,children:(0,m.jsx)(`ul`,{children:(0,m.jsxs)(`li`,{children:[(0,m.jsx)(`code`,{children:`value`}),`: 증감 값(양수 증가, 음수 감소, 0 변동 없음) · `,(0,m.jsx)(`code`,{children:`label`}),`: 비교 기준(예: '전일 대비') ·`,` `,(0,m.jsx)(`code`,{children:`suffix`}),`: 단위 (기본 '%')`]})})})]})]})}export{j as default};