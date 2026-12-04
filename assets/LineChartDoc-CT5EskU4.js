import{t as e}from"./CartesianChart-DnfdZUnN.js";import{Nvn as t}from"./index-BxVuiEI_.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a,t as o}from"./DocPage-CAHIGnGl.js";import{t as s}from"./PropsTable-B0MEPH69.js";var c=t();function l({series:t,...n}){return(0,c.jsx)(e,{...n,series:t,kind:`line`})}try{l.displayName=`LineChart`,l.__docgenInfo={description:`선 차트. 일별 접속자·월별 추이처럼 시간에 따른 변화를 볼 때 쓴다.`,displayName:`LineChart`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,methods:[],props:{series:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`}],description:`계열(선). 값이 비어 있으면 선이 끊긴다.`,name:`series`,parent:{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`},required:!0,tags:{},type:{name:`Omit<ChartSeries<T>, "type" | "stack">[]`}},curve:{defaultValue:{value:`'linear'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`}],description:"선 모양. `smooth`는 부드러운 곡선.",name:`curve`,parent:{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`},required:!1,tags:{default:`'linear'`},type:{name:`enum`,raw:`"linear" | "smooth"`,value:[{value:`"linear"`},{value:`"smooth"`}]}},showDots:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`}],description:`점 표시. 기본은 항목이 24개 이하일 때. 마우스·키보드로 고른 항목은 늘 보인다.`,name:`showDots`,parent:{fileName:`kbiz-ui/packages/charts/src/LineChart/LineChart.tsx`,name:`LineChartProps`},required:!1,tags:{},type:{name:`boolean`}},data:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`행 데이터. 한 행이 x축 항목 하나다.`,name:`data`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`T[]`}},xKey:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`x축 항목 이름이 들어 있는 필드`,name:`xKey`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`string`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`차트 이름. 화면 낭독기가 읽고 표로 보기의 제목이 된다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`string`}},height:{defaultValue:{value:`280`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`그림 영역 높이(px).`,name:`height`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`280`},type:{name:`number`}},stacked:{defaultValue:{value:`false`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`모든 막대(영역)를 쌓는다.`,name:`stacked`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},valueFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"툴팁·표의 값 형식. 기본은 콤마 숫자 + `unit`",name:`valueFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},unit:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"값 단위. 기본 값 형식 뒤에 붙는다. 예: `'원'`, `'건'`",name:`unit`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`string`}},axisFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`왼쪽 축 눈금 형식. 기본은 한국식 줄임(1,250만·3.4억)`,name:`axisFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},rightAxisFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`오른쪽 축 눈금 형식`,name:`rightAxisFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},xFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`x축 항목 표시 형식`,name:`xFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: unknown) => string)`}},categoryLabel:{defaultValue:{value:`'항목'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`표로 보기의 첫 열 머리글.`,name:`categoryLabel`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`'항목'`},type:{name:`string`}},showLegend:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`범례. 기본은 계열이 둘 이상일 때 보인다. 범례 항목을 누르면 계열을 숨기거나 보인다.`,name:`showLegend`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`boolean`}},legendPosition:{defaultValue:{value:`'top'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`범례 위치.`,name:`legendPosition`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`'top'`},type:{name:`enum`,raw:`"top" | "bottom"`,value:[{value:`"top"`},{value:`"bottom"`}]}},showGrid:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`가로 눈금선.`,name:`showGrid`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},showValues:{defaultValue:{value:`false`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`막대·점 위에 값을 쓴다.`,name:`showValues`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},includeZero:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"값 축에 0을 포함한다. 선 차트에서 변화폭을 크게 보려면 `false`.",name:`includeZero`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},yMin:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`값 축 최솟값·최댓값을 고정한다.`,name:`yMin`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`number`}},yMax:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`yMax`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`number`}},showTable:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`표로 보기(접힌 표).`,name:`showTable`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`차트 아래 설명(출처·기준일 등)`,name:`description`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`ReactNode`}},onItemClick:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`항목을 누르거나 키보드로 고르고 Enter를 누를 때`,name:`onItemClick`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((datum: T, index: number) => void)`}},emptyText:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`데이터가 없을 때 보일 글자`,name:`emptyText`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var u=[412,398,455,470,502,488,531,560,547,590,612,640],d=[380,371,402,415,433,429,451,470,462,488,503,521],f=u.map((e,t)=>({month:`${t+1}월`,thisYear:e,lastYear:d[t]}));function p(){return(0,c.jsx)(`div`,{style:{width:`100%`},children:(0,c.jsx)(l,{"aria-label":`월별 신규 계약 건수(올해·작년)`,data:f,xKey:`month`,unit:`건`,categoryLabel:`월`,series:[{key:`thisYear`,name:`2026년`},{key:`lastYear`,name:`2025년`}]})})}var m=`import { LineChart } from '@kbiz-ui/charts';

const thisYear = [412, 398, 455, 470, 502, 488, 531, 560, 547, 590, 612, 640];
const lastYear = [380, 371, 402, 415, 433, 429, 451, 470, 462, 488, 503, 521];
const data = thisYear.map((v, i) => ({ month: \`\${i + 1}월\`, thisYear: v, lastYear: lastYear[i]! }));

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <LineChart
        aria-label="월별 신규 계약 건수(올해·작년)"
        data={data}
        xKey="month"
        unit="건"
        categoryLabel="월"
        series={[
          { key: 'thisYear', name: '2026년' },
          { key: 'lastYear', name: '2025년' },
        ]}
      />
    </div>
  );
}
`,h=Array.from({length:30},(e,t)=>{let n=t+1,r=(n-1)%7,i=r===0||r===6,a=3200+t*18+Math.round(Math.sin(t*1.7)*140);return{date:`11/${n}`,visitors:i?Math.round(a*.78):a}});function g(){return(0,c.jsx)(`div`,{style:{width:`100%`},children:(0,c.jsx)(l,{"aria-label":`최근 30일 일별 접속자`,data:h,xKey:`date`,unit:`명`,categoryLabel:`날짜`,curve:`smooth`,includeZero:!1,description:`기준: 2026년 11월, 로그인한 사용자 수`,series:[{key:`visitors`,name:`접속자`}]})})}var _=`import { LineChart } from '@kbiz-ui/charts';

// 11월 한 달 일별 접속자(주말에 줄어든다)
const data = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const weekday = (day - 1) % 7; // 0 = 일요일(11월 1일)
  const weekend = weekday === 0 || weekday === 6;
  const base = 3_200 + i * 18 + Math.round(Math.sin(i * 1.7) * 140);
  return { date: \`11/\${day}\`, visitors: weekend ? Math.round(base * 0.78) : base };
});

export default function Daily() {
  return (
    <div style={{ width: '100%' }}>
      <LineChart
        aria-label="최근 30일 일별 접속자"
        data={data}
        xKey="date"
        unit="명"
        categoryLabel="날짜"
        curve="smooth"
        includeZero={false}
        description="기준: 2026년 11월, 로그인한 사용자 수"
        series={[{ key: 'visitors', name: '접속자' }]}
      />
    </div>
  );
}
`,v=[{week:`7월 4주`,rate:97.2},{week:`7월 5주`,rate:96.8},{week:`8월 1주`,rate:97.5},{week:`8월 2주`,rate:null},{week:`8월 3주`,rate:95.9},{week:`8월 4주`,rate:96.4},{week:`9월 1주`,rate:97.8}];function y(){return(0,c.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,c.jsx)(l,{"aria-label":`주별 배송 정시율`,data:v,xKey:`week`,height:220,includeZero:!1,categoryLabel:`주`,valueFormat:e=>`${e.toFixed(1)}%`,axisFormat:e=>`${e}%`,series:[{key:`rate`,name:`정시율`}]})})}var b=`import { LineChart } from '@kbiz-ui/charts';

// 8월 둘째 주는 집계 서버 점검으로 값이 없다.
const data = [
  { week: '7월 4주', rate: 97.2 },
  { week: '7월 5주', rate: 96.8 },
  { week: '8월 1주', rate: 97.5 },
  { week: '8월 2주', rate: null },
  { week: '8월 3주', rate: 95.9 },
  { week: '8월 4주', rate: 96.4 },
  { week: '9월 1주', rate: 97.8 },
];

export default function Gaps() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <LineChart
        aria-label="주별 배송 정시율"
        data={data}
        xKey="week"
        height={220}
        includeZero={false}
        categoryLabel="주"
        valueFormat={(v) => \`\${v.toFixed(1)}%\`}
        axisFormat={(v) => \`\${v}%\`}
        series={[{ key: 'rate', name: '정시율' }]}
      />
    </div>
  );
}
`;function x(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{code:m,label:`대표 예제 코드`,children:(0,c.jsx)(p,{})}),(0,c.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,c.jsx)(n,{label:`가져오기 코드`,code:`pnpm add @kbiz-ui/charts

import '@kbiz-ui/charts/styles.css';
import { LineChart } from '@kbiz-ui/charts';`}),(0,c.jsxs)(`p`,{children:[`일별 접속자·월별 추이처럼 시간에 따른 변화를 볼 때 씁니다. 행 배열(`,(0,c.jsx)(`code`,{children:`data`}),`)과 x축 항목 필드(`,(0,c.jsx)(`code`,{children:`xKey`}),`), 값 계열(`,(0,c.jsx)(`code`,{children:`series`}),`)을 주는 방식은 `,(0,c.jsx)(`code`,{children:`BarChart`}),`와 같습니다. 항목이 많아 x축 글자가 겹치면 몇 개씩 건너뛰어 쓰고, 툴팁과 표에는 모든 항목이 나옵니다.`]})]}),(0,c.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,c.jsxs)(a,{id:`multi`,title:`여러 계열`,children:[(0,c.jsx)(`p`,{children:`올해·작년처럼 같은 단위의 값을 겹쳐 비교합니다. 범례 항목을 누르면 그 계열을 숨기거나 다시 보입니다.`}),(0,c.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})]}),(0,c.jsxs)(a,{id:`smooth`,title:`부드러운 곡선·0 제외`,children:[(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`curve="smooth"`}),`는 점 사이를 곡선으로 잇습니다. 값이 없는 곳으로 튀어 오르지 않는 보간을 써서 최고·최저를 넘지 않습니다. 변화폭이 작은 값은 `,(0,c.jsxs)(`code`,{children:[`includeZero=`,`{false}`]}),`로 축을 값 범위에 맞추면 흐름이 잘 보입니다. 이때 축이 0에서 시작하지 않는다는 점이 드러나도록 눈금 글자를 지우지 마세요. 항목이 24개를 넘으면 점은 고른 항목에만 찍습니다(`,(0,c.jsx)(`code`,{children:`showDots`}),`로 바꿀 수 있습니다).`]}),(0,c.jsx)(r,{code:_,label:`일별 접속자 예제 코드`,children:(0,c.jsx)(g,{})})]}),(0,c.jsxs)(a,{id:`gaps`,title:`빈 값`,children:[(0,c.jsxs)(`p`,{children:[`값이 `,(0,c.jsx)(`code`,{children:`null`}),`·`,(0,c.jsx)(`code`,{children:`undefined`}),`인 항목에서는 선을 끊습니다. 0으로 잇지 않으므로 "집계 없음"과 "0"이 구분됩니다. 툴팁·표·화면 낭독기에는`,` `,(0,c.jsx)(`code`,{children:`-`}),`로 나옵니다.`]}),(0,c.jsx)(r,{code:b,label:`빈 값 예제 코드`,children:(0,c.jsx)(y,{})})]})]}),(0,c.jsxs)(i,{id:`accessibility`,title:`접근성`,children:[(0,c.jsx)(o,{rows:[[`Tab`,`차트로 포커스를 옮깁니다. 화면 낭독기는 차트 이름과 요약(항목 수, 계열별 최저·최고)을 읽습니다.`],[`← → / ↑ ↓`,`항목을 옮기며 툴팁을 보여 주고 값을 읽어 줍니다.`],[`Home / End`,`처음·마지막 항목`],[`Enter`,`항목을 고릅니다(onItemClick).`],[`Esc`,`툴팁을 닫습니다.`]]}),(0,c.jsxs)(`ul`,{children:[(0,c.jsx)(`li`,{children:`색만으로 계열을 구분하지 않도록 범례·툴팁·표에 이름을 함께 보여 줍니다. 계열 색은 흰 바탕 위 3:1 이상 대비(WCAG 1.4.11)입니다.`}),(0,c.jsxs)(`li`,{children:[`"표로 보기"를 펼치면 같은 값을 표(`,(0,c.jsx)(`code`,{children:`th scope`}),` 포함)로 읽을 수 있습니다. 끄려면 `,(0,c.jsxs)(`code`,{children:[`showTable=`,`{false}`]}),`를 주되, 그때는 같은 값을 화면 다른 곳에 글이나 표로 제공하세요.`]}),(0,c.jsxs)(`li`,{children:[`범례 버튼은 `,(0,c.jsx)(`code`,{children:`aria-pressed`}),`로 보임 상태를 알립니다. 마지막 하나 남은 계열은 끌 수 없습니다.`]})]})]}),(0,c.jsx)(i,{id:`api`,title:`API`,children:(0,c.jsx)(s,{component:l,element:null})})]})}export{x as default};