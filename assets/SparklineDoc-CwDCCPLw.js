import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Nvn as n,dvn as r}from"./index-BxVuiEI_.js";import{r as i}from"./format-CS0GjlhO.js";import{t as a}from"./useWidth-C6qU3UxT.js";import{t as o}from"./curve-DoBqaKR8.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";import{t as f}from"./Card-Dq4vzCgq.js";var p={root:`kb-Sparkline-root`,fluid:`kb-Sparkline-fluid`,svg:`kb-Sparkline-svg`,line:`kb-Sparkline-line`,last:`kb-Sparkline-last`},m=e(t(),1),h=n();function g(e){let{data:t,width:n,height:r=32,color:s=`var(--kb-chart-series1)`,area:c=!0,showLast:l=!0,type:u=`line`,valueFormat:d=i,min:f,max:g,className:_,style:v}=e,y=e[`aria-label`],b=`kb-spark-${(0,m.useId)().replace(/[^a-zA-Z0-9_-]/g,``)}`,[x,S]=a(120),C=n??S,w=t.filter(e=>typeof e==`number`&&Number.isFinite(e)),T=-1;t.forEach((e,t)=>{typeof e==`number`&&Number.isFinite(e)&&(T=t)});let E=w.length===0?`${y}: 데이터 없음`:`${y}: 최저 ${d(Math.min(...w))}, 최고 ${d(Math.max(...w))}, 마지막 ${d(t[T])}`,D=f??(w.length?Math.min(...w):0),O=g??(w.length?Math.max(...w):1);u===`bar`&&f===void 0&&(D=Math.min(D,0)),u===`bar`&&g===void 0&&(O=Math.max(O,0)),O===D&&(O+=1,D-=u===`bar`?0:1);let k=u===`line`?l?3.5:1.5:0,A=u===`line`&&l?3.5:0,j=t.length,M=e=>k+(1-(Math.min(O,Math.max(D,e))-D)/(O-D))*(r-k*2),N=null;if(w.length>0&&C>0){if(u===`bar`){let e=C/j,n=e>4?Math.min(2,e*.25):0,r=M(Math.min(O,Math.max(D,0)));N=t.map((t,i)=>{if(typeof t!=`number`||!Number.isFinite(t))return null;let a=M(t),o=Math.max(1,Math.abs(r-a));return(0,h.jsx)(`rect`,{x:i*e+n/2,y:Math.min(r,a),width:Math.max(1,e-n),height:o,fill:s,opacity:l&&i!==T?.55:1},i)})}else{let e=e=>j<=1?C/2:A+e/(j-1)*(C-A*2),n=t.map((t,n)=>typeof t==`number`&&Number.isFinite(t)?[e(n),M(t)]:null),i=[],a=[];for(let e of n)e?a.push(e):a.length&&(i.push(a),a=[]);a.length&&i.push(a);let u=r-k;N=(0,h.jsxs)(h.Fragment,{children:[c&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`defs`,{children:(0,h.jsxs)(`linearGradient`,{id:b,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[(0,h.jsx)(`stop`,{offset:`0%`,stopColor:s,stopOpacity:.22}),(0,h.jsx)(`stop`,{offset:`100%`,stopColor:s,stopOpacity:.02})]})}),i.filter(e=>e.length>1).map((e,t)=>(0,h.jsx)(`path`,{d:`${o(e,`linear`)}L${e[e.length-1][0]},${u}L${e[0][0]},${u}Z`,fill:`url(#${b})`},t))]}),i.map((e,t)=>(0,h.jsx)(`path`,{d:o(e,`linear`),fill:`none`,stroke:s,className:p.line},t)),l&&n[T]&&(0,h.jsx)(`circle`,{cx:n[T][0],cy:n[T][1],r:2.5,fill:s,className:p.last})]})}}return(0,h.jsx)(`span`,{ref:x,className:[p.root,n===void 0&&p.fluid,_].filter(Boolean).join(` `),style:{width:n,height:r,...v},children:(0,h.jsx)(`svg`,{role:`img`,"aria-label":E,width:C,height:r,className:p.svg,children:N})})}try{g.displayName=`Sparkline`,g.__docgenInfo={description:`스파크라인. 요약 카드 안에서 숫자 옆에 최근 추세를 작게 보여 준다.
축·툴팁·키보드 탐색이 없는 그림이므로 정확한 값은 곁의 글자나 표로 함께 보여 준다.`,displayName:`Sparkline`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,methods:[],props:{data:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:"값 배열(시간 순서). `null`은 빈 구간으로 끊어 그린다.",name:`data`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!0,tags:{},type:{name:`(number | null)[]`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`이름. 화면 낭독기는 "이름: 최저 …, 최고 …, 마지막 …"으로 읽는다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!0,tags:{},type:{name:`string`}},width:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`너비(px). 기본은 놓인 자리의 너비를 채운다.`,name:`width`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{},type:{name:`number`}},height:{defaultValue:{value:`32`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`높이(px).`,name:`height`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`32`},type:{name:`number`}},color:{defaultValue:{value:`'var(--kb-chart-series1)'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`선·막대 색.`,name:`color`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`'var(--kb-chart-series1)'`},type:{name:`string`}},area:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:'선 아래를 옅게 채운다(`type="line"`일 때).',name:`area`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},showLast:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`마지막 값을 점(막대면 진한 막대)으로 강조한다.`,name:`showLast`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},type:{defaultValue:{value:`'line'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`모양.`,name:`type`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`'line'`},type:{name:`enum`,raw:`"line" | "bar"`,value:[{value:`"line"`},{value:`"bar"`}]}},valueFormat:{defaultValue:{value:`콤마 숫자`},declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`화면 낭독기가 읽을 값 형식.`,name:`valueFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{default:`콤마 숫자`},type:{name:`((value: number) => string)`}},min:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`값 축 최솟값. 기본은 데이터 최솟값(막대는 0)`,name:`min`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{},type:{name:`number`}},max:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:`값 축 최댓값. 기본은 데이터 최댓값`,name:`max`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{},type:{name:`number`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/charts/src/Sparkline/Sparkline.tsx`,name:`SparklineProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var _=[42,38,51,47,12,9,56];function v(){return(0,h.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,h.jsx)(`span`,{children:`일별 신규 거래처`}),(0,h.jsx)(g,{"aria-label":`최근 7일 일별 신규 거래처`,data:_,type:`bar`,width:84,height:24,valueFormat:e=>`${e}곳`}),(0,h.jsx)(`strong`,{style:{fontVariantNumeric:`tabular-nums`},children:`56곳`})]})}var y=`import { Sparkline } from '@kbiz-ui/charts';

const days = [42, 38, 51, 47, 12, 9, 56];

export default function Bar() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span>일별 신규 거래처</span>
      <Sparkline aria-label="최근 7일 일별 신규 거래처" data={days} type="bar" width={84} height={24} valueFormat={(v) => \`\${v}곳\`} />
      <strong style={{ fontVariantNumeric: 'tabular-nums' }}>56곳</strong>
    </div>
  );
}
`,b=[{title:`오늘 주문`,value:`1,284건`,diff:`+12.4%`,up:!0,data:[962,1040,988,1120,1075,1142,1284],unit:`건`},{title:`오늘 매출`,value:`3,842만 원`,diff:`+5.1%`,up:!0,data:[3210,3480,3390,3655,3402,3655,3842],unit:`만 원`},{title:`취소 요청`,value:`27건`,diff:`-8.0%`,up:!1,data:[34,31,38,29,33,29,27],unit:`건`}];function x(){return(0,h.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(200px, 1fr))`,gap:12,width:`100%`},children:b.map(e=>(0,h.jsxs)(f,{title:e.title,size:`small`,headingLevel:3,children:[(0,h.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`baseline`,columnGap:8},children:[(0,h.jsx)(`strong`,{style:{fontSize:20,fontVariantNumeric:`tabular-nums`,whiteSpace:`nowrap`},children:e.value}),(0,h.jsxs)(`span`,{style:{color:e.up?`var(--kb-color-success)`:`var(--kb-color-text-secondary)`,fontSize:12},children:[`전일 대비 `,e.diff]})]}),(0,h.jsx)(`div`,{style:{marginTop:8},children:(0,h.jsx)(g,{"aria-label":`${e.title} 최근 7일`,data:e.data,valueFormat:t=>`${t.toLocaleString(`ko-KR`)}${e.unit}`})})]},e.title))})}var S=`import { Sparkline } from '@kbiz-ui/charts';
import { Card } from '@kbiz-ui/react';

const cards = [
  { title: '오늘 주문', value: '1,284건', diff: '+12.4%', up: true, data: [962, 1_040, 988, 1_120, 1_075, 1_142, 1_284], unit: '건' },
  { title: '오늘 매출', value: '3,842만 원', diff: '+5.1%', up: true, data: [3_210, 3_480, 3_390, 3_655, 3_402, 3_655, 3_842], unit: '만 원' },
  { title: '취소 요청', value: '27건', diff: '-8.0%', up: false, data: [34, 31, 38, 29, 33, 29, 27], unit: '건' },
];

export default function Basic() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, width: '100%' }}>
      {cards.map((c) => (
        <Card key={c.title} title={c.title} size="small" headingLevel={3}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 8 }}>
            <strong style={{ fontSize: 20, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{c.value}</strong>
            <span style={{ color: c.up ? 'var(--kb-color-success)' : 'var(--kb-color-text-secondary)', fontSize: 12 }}>전일 대비 {c.diff}</span>
          </div>
          <div style={{ marginTop: 8 }}>
            <Sparkline aria-label={\`\${c.title} 최근 7일\`} data={c.data} valueFormat={(v) => \`\${v.toLocaleString('ko-KR')}\${c.unit}\`} />
          </div>
        </Card>
      ))}
    </div>
  );
}
`,C=[{name:`본사 영업1팀`,total:`12억 4,200만`,trend:[8.2,9.1,9.8,10.4,11,12.4]},{name:`본사 영업2팀`,total:`9억 8,600만`,trend:[11.2,10.8,10.1,10.6,9.9,9.9]},{name:`부산 지점`,total:`4억 1,300만`,trend:[2.9,3.4,3.1,3.8,4,4.1]}],w={padding:`6px 12px`,borderBottom:`1px solid var(--kb-color-border-subtle)`};function T(){return(0,h.jsxs)(`table`,{style:{borderCollapse:`collapse`},children:[(0,h.jsx)(`thead`,{children:(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{scope:`col`,style:w,children:`부서`}),(0,h.jsx)(`th`,{scope:`col`,style:{...w,textAlign:`right`},children:`6개월 매출(원)`}),(0,h.jsx)(`th`,{scope:`col`,style:w,children:`추세`})]})}),(0,h.jsx)(`tbody`,{children:C.map(e=>(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{scope:`row`,style:{...w,fontWeight:`normal`,textAlign:`left`},children:e.name}),(0,h.jsx)(`td`,{style:{...w,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:e.total}),(0,h.jsx)(`td`,{style:w,children:(0,h.jsx)(g,{"aria-label":`${e.name} 월 매출 추세`,data:e.trend,width:96,height:20,area:!1,valueFormat:e=>`${e}억 원`})})]},e.name))})]})}var E=`import { Sparkline } from '@kbiz-ui/charts';

const rows = [
  { name: '본사 영업1팀', total: '12억 4,200만', trend: [8.2, 9.1, 9.8, 10.4, 11.0, 12.4] },
  { name: '본사 영업2팀', total: '9억 8,600만', trend: [11.2, 10.8, 10.1, 10.6, 9.9, 9.9] },
  { name: '부산 지점', total: '4억 1,300만', trend: [2.9, 3.4, 3.1, 3.8, 4.0, 4.1] },
];

const cell = { padding: '6px 12px', borderBottom: '1px solid var(--kb-color-border-subtle)' };

/** 표 셀에 넣을 때는 width를 정해 열 너비를 고정한다. */
export default function InTable() {
  return (
    <table style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th scope="col" style={cell}>
            부서
          </th>
          <th scope="col" style={{ ...cell, textAlign: 'right' }}>
            6개월 매출(원)
          </th>
          <th scope="col" style={cell}>
            추세
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name}>
            <th scope="row" style={{ ...cell, fontWeight: 'normal', textAlign: 'left' }}>
              {r.name}
            </th>
            <td style={{ ...cell, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.total}</td>
            <td style={cell}>
              <Sparkline aria-label={\`\${r.name} 월 매출 추세\`} data={r.trend} width={96} height={20} area={false} valueFormat={(v) => \`\${v}억 원\`} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`;function D(){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{code:S,label:`대표 예제 코드`,children:(0,h.jsx)(x,{})}),(0,h.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,h.jsx)(s,{label:`가져오기 코드`,code:`pnpm add @kbiz-ui/charts

import '@kbiz-ui/charts/styles.css';
import { Sparkline } from '@kbiz-ui/charts';`}),(0,h.jsxs)(`p`,{children:[`숫자 배열(`,(0,h.jsx)(`code`,{children:`data`}),`)을 시간 순서대로 줍니다. 요약 카드·표 셀 안에서 `,(0,h.jsx)(`strong`,{children:`최근 추세만 작게`}),` 보여 주는 그림이라 축·툴팁·범례가 없습니다. 정확한 값은 곁에 글자로 함께 보여 주세요. 값을 하나하나 읽어야 하면 `,(0,h.jsx)(r,{to:`/docs/line-chart`,children:`LineChart`}),`를 씁니다.`]}),(0,h.jsxs)(`p`,{children:[`너비를 주지 않으면 놓인 자리의 너비를 채웁니다. 선 아래 옅은 채움(`,(0,h.jsx)(`code`,{children:`area`}),`)과 마지막 점(`,(0,h.jsx)(`code`,{children:`showLast`}),`)이 기본으로 켜져 있습니다.`]})]}),(0,h.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,h.jsx)(u,{id:`card`,title:`요약 카드`,children:(0,h.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})}),(0,h.jsxs)(u,{id:`bar`,title:`막대`,children:[(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`code`,{children:`type="bar"`}),`는 일별 건수처럼 낱낱의 값을 비교할 때 씁니다. 마지막 막대만 진하게 그립니다.`]}),(0,h.jsx)(c,{code:y,label:`막대 예제 코드`,children:(0,h.jsx)(v,{})})]}),(0,h.jsxs)(u,{id:`table`,title:`표 안에 넣기`,children:[(0,h.jsxs)(`p`,{children:[`표 셀에 넣을 때는 `,(0,h.jsx)(`code`,{children:`width`}),`·`,(0,h.jsx)(`code`,{children:`height`}),`를 정해 행 높이와 열 너비가 흔들리지 않게 합니다.`]}),(0,h.jsx)(c,{code:E,label:`표 안 예제 코드`,children:(0,h.jsx)(T,{})})]})]}),(0,h.jsx)(l,{id:`accessibility`,title:`접근성`,children:(0,h.jsxs)(`ul`,{children:[(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`code`,{children:`role="img"`}),` 그림이고, 화면 낭독기는 `,(0,h.jsx)(`code`,{children:`aria-label`}),`에 최저·최고·마지막 값을 붙여 "주문 추세: 최저 962건, 최고 1,284건, 마지막 1,284건"처럼 읽습니다. 값 형식은 `,(0,h.jsx)(`code`,{children:`valueFormat`}),`으로 맞춥니다.`]}),(0,h.jsx)(`li`,{children:`포커스를 받지 않고 키보드 탐색도 없습니다. 값 하나하나가 중요하면 표나 LineChart를 함께 제공하세요.`}),(0,h.jsx)(`li`,{children:`색만으로 의미(증가·감소)를 전하지 않도록 곁의 글자에 "전일 대비 +12.4%"처럼 써 줍니다.`})]})}),(0,h.jsx)(l,{id:`api`,title:`API`,children:(0,h.jsx)(d,{component:g,element:null})})]})}export{D as default};