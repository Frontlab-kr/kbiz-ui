import{t as e}from"./CartesianChart-DnfdZUnN.js";import{Nvn as t}from"./index-BxVuiEI_.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a,t as o}from"./DocPage-CAHIGnGl.js";import{t as s}from"./PropsTable-B0MEPH69.js";var c=t();function l({series:t,...n}){return(0,c.jsx)(e,{...n,series:t,kind:`bar`})}try{l.displayName=`BarChart`,l.__docgenInfo={description:`막대 차트. 월별 매출, 부서별 건수처럼 항목끼리 크기를 비교할 때 쓴다.`,displayName:`BarChart`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/charts/src/BarChart/BarChart.tsx`,methods:[],props:{series:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/BarChart/BarChart.tsx`,name:`BarChartProps`}],description:"계열(막대 묶음). 여러 개면 나란히, `stacked`면 쌓는다.",name:`series`,parent:{fileName:`kbiz-ui/packages/charts/src/BarChart/BarChart.tsx`,name:`BarChartProps`},required:!0,tags:{},type:{name:`Omit<ChartSeries<T>, "type">[]`}},horizontal:{defaultValue:{value:`false`},declarations:[{fileName:`kbiz-ui/packages/charts/src/BarChart/BarChart.tsx`,name:`BarChartProps`}],description:`가로 막대. 항목 이름이 길거나(부서·상품명) 순위를 보일 때.`,name:`horizontal`,parent:{fileName:`kbiz-ui/packages/charts/src/BarChart/BarChart.tsx`,name:`BarChartProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},data:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`행 데이터. 한 행이 x축 항목 하나다.`,name:`data`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`T[]`}},xKey:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`x축 항목 이름이 들어 있는 필드`,name:`xKey`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`string`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`차트 이름. 화면 낭독기가 읽고 표로 보기의 제목이 된다.`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!0,tags:{},type:{name:`string`}},height:{defaultValue:{value:`280`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`그림 영역 높이(px).`,name:`height`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`280`},type:{name:`number`}},stacked:{defaultValue:{value:`false`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`모든 막대(영역)를 쌓는다.`,name:`stacked`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},valueFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"툴팁·표의 값 형식. 기본은 콤마 숫자 + `unit`",name:`valueFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},unit:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"값 단위. 기본 값 형식 뒤에 붙는다. 예: `'원'`, `'건'`",name:`unit`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`string`}},axisFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`왼쪽 축 눈금 형식. 기본은 한국식 줄임(1,250만·3.4억)`,name:`axisFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},rightAxisFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`오른쪽 축 눈금 형식`,name:`rightAxisFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: number) => string)`}},xFormat:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`x축 항목 표시 형식`,name:`xFormat`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((value: unknown) => string)`}},categoryLabel:{defaultValue:{value:`'항목'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`표로 보기의 첫 열 머리글.`,name:`categoryLabel`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`'항목'`},type:{name:`string`}},showLegend:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`범례. 기본은 계열이 둘 이상일 때 보인다. 범례 항목을 누르면 계열을 숨기거나 보인다.`,name:`showLegend`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`boolean`}},legendPosition:{defaultValue:{value:`'top'`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`범례 위치.`,name:`legendPosition`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`'top'`},type:{name:`enum`,raw:`"top" | "bottom"`,value:[{value:`"top"`},{value:`"bottom"`}]}},showGrid:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`가로 눈금선.`,name:`showGrid`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},showValues:{defaultValue:{value:`false`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`막대·점 위에 값을 쓴다.`,name:`showValues`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},includeZero:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:"값 축에 0을 포함한다. 선 차트에서 변화폭을 크게 보려면 `false`.",name:`includeZero`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},yMin:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`값 축 최솟값·최댓값을 고정한다.`,name:`yMin`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`number`}},yMax:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`yMax`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`number`}},showTable:{defaultValue:{value:`true`},declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`표로 보기(접힌 표).`,name:`showTable`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},description:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`차트 아래 설명(출처·기준일 등)`,name:`description`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`ReactNode`}},onItemClick:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`항목을 누르거나 키보드로 고르고 Enter를 누를 때`,name:`onItemClick`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`((datum: T, index: number) => void)`}},emptyText:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:`데이터가 없을 때 보일 글자`,name:`emptyText`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/charts/src/cartesian/CartesianChart.tsx`,name:`CartesianBaseProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var u=[{month:`1월`,sales:182e6,cost:121e6},{month:`2월`,sales:165e6,cost:118e6},{month:`3월`,sales:214e6,cost:132e6},{month:`4월`,sales:198e6,cost:127e6},{month:`5월`,sales:236e6,cost:141e6},{month:`6월`,sales:251e6,cost:15e7}];function d(){return(0,c.jsx)(`div`,{style:{width:`100%`},children:(0,c.jsx)(l,{"aria-label":`월별 매출·비용`,data:u,xKey:`month`,unit:`원`,categoryLabel:`월`,series:[{key:`sales`,name:`매출`},{key:`cost`,name:`비용`}]})})}var f=`import { BarChart } from '@kbiz-ui/charts';

const data = [
  { month: '1월', sales: 182_000_000, cost: 121_000_000 },
  { month: '2월', sales: 165_000_000, cost: 118_000_000 },
  { month: '3월', sales: 214_000_000, cost: 132_000_000 },
  { month: '4월', sales: 198_000_000, cost: 127_000_000 },
  { month: '5월', sales: 236_000_000, cost: 141_000_000 },
  { month: '6월', sales: 251_000_000, cost: 150_000_000 },
];

export default function Basic() {
  return (
    <div style={{ width: '100%' }}>
      <BarChart
        aria-label="월별 매출·비용"
        data={data}
        xKey="month"
        unit="원"
        categoryLabel="월"
        series={[
          { key: 'sales', name: '매출' },
          { key: 'cost', name: '비용' },
        ]}
      />
    </div>
  );
}
`,p=[{dept:`영업1팀`,count:128},{dept:`영업2팀`,count:104},{dept:`고객지원팀`,count:96},{dept:`물류운영팀`,count:71},{dept:`경영기획팀`,count:38}];function m(){return(0,c.jsx)(`div`,{style:{width:`100%`,maxWidth:560},children:(0,c.jsx)(l,{"aria-label":`부서별 처리 건수`,data:p,xKey:`dept`,horizontal:!0,showValues:!0,height:220,unit:`건`,categoryLabel:`부서`,series:[{key:`count`,name:`처리 건수`}]})})}var h=`import { BarChart } from '@kbiz-ui/charts';

const data = [
  { dept: '영업1팀', count: 128 },
  { dept: '영업2팀', count: 104 },
  { dept: '고객지원팀', count: 96 },
  { dept: '물류운영팀', count: 71 },
  { dept: '경영기획팀', count: 38 },
];

export default function Horizontal() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <BarChart
        aria-label="부서별 처리 건수"
        data={data}
        xKey="dept"
        horizontal
        showValues
        height={220}
        unit="건"
        categoryLabel="부서"
        series={[{ key: 'count', name: '처리 건수' }]}
      />
    </div>
  );
}
`,g=[{quarter:`1분기`,online:1240,store:860,phone:310},{quarter:`2분기`,online:1420,store:790,phone:280},{quarter:`3분기`,online:1610,store:820,phone:240},{quarter:`4분기`,online:1880,store:910,phone:220}];function _(){return(0,c.jsx)(`div`,{style:{width:`100%`},children:(0,c.jsx)(l,{"aria-label":`분기별 주문 경로`,data:g,xKey:`quarter`,unit:`건`,stacked:!0,showValues:!0,series:[{key:`online`,name:`온라인`},{key:`store`,name:`매장`},{key:`phone`,name:`전화`}]})})}var v=`import { BarChart } from '@kbiz-ui/charts';

const data = [
  { quarter: '1분기', online: 1_240, store: 860, phone: 310 },
  { quarter: '2분기', online: 1_420, store: 790, phone: 280 },
  { quarter: '3분기', online: 1_610, store: 820, phone: 240 },
  { quarter: '4분기', online: 1_880, store: 910, phone: 220 },
];

export default function Stacked() {
  return (
    <div style={{ width: '100%' }}>
      <BarChart
        aria-label="분기별 주문 경로"
        data={data}
        xKey="quarter"
        unit="건"
        stacked
        showValues
        series={[
          { key: 'online', name: '온라인' },
          { key: 'store', name: '매장' },
          { key: 'phone', name: '전화' },
        ]}
      />
    </div>
  );
}
`;function y(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{code:f,label:`대표 예제 코드`,children:(0,c.jsx)(d,{})}),(0,c.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,c.jsx)(n,{label:`가져오기 코드`,code:`pnpm add @kbiz-ui/charts

import '@kbiz-ui/charts/styles.css';
import { BarChart } from '@kbiz-ui/charts';`}),(0,c.jsxs)(`p`,{children:[`행 배열(`,(0,c.jsx)(`code`,{children:`data`}),`)과 x축 항목 필드(`,(0,c.jsx)(`code`,{children:`xKey`}),`), 값 계열(`,(0,c.jsx)(`code`,{children:`series`}),`)을 줍니다. 외부 차트 라이브러리 없이 SVG로 그려 망분리 환경에서도 그대로 동작합니다. 축 눈금은 1,250만·3.4억처럼 한국식으로 줄여 쓰고, 툴팁과 표에는 `,(0,c.jsx)(`code`,{children:`unit`}),`을 붙인 전체 값을 보여 줍니다.`]})]}),(0,c.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,c.jsxs)(a,{id:`basic`,title:`여러 계열`,children:[(0,c.jsx)(`p`,{children:`계열이 둘 이상이면 나란히 그리고 범례가 생깁니다. 범례 항목을 누르면 그 계열을 숨기거나 다시 보입니다.`}),(0,c.jsx)(`p`,{children:`맨 위 예제가 이 구성입니다. 같은 화면 영역이 두 번 생기지 않게 여기서는 다시 보여 주지 않습니다.`})]}),(0,c.jsxs)(a,{id:`stacked`,title:`쌓은 막대·값 표시`,children:[(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`stacked`}),`는 모든 계열을 쌓아 합계와 구성을 함께 보여 줍니다. 일부만 쌓으려면 계열마다 `,(0,c.jsx)(`code`,{children:`stack`}),`에 같은 이름을 줍니다.`,` `,(0,c.jsx)(`code`,{children:`showValues`}),`는 막대 위에 합계를 씁니다.`]}),(0,c.jsx)(r,{code:v,label:`쌓은 막대 예제 코드`,children:(0,c.jsx)(_,{})})]}),(0,c.jsxs)(a,{id:`horizontal`,title:`가로 막대`,children:[(0,c.jsx)(`p`,{children:`부서·상품명처럼 항목 이름이 길거나 순위를 보일 때 씁니다. 긴 이름은 말줄임표로 줄이고 표로 보기에는 전체 이름이 나옵니다.`}),(0,c.jsx)(r,{code:h,label:`가로 막대 예제 코드`,children:(0,c.jsx)(m,{})})]})]}),(0,c.jsxs)(i,{id:`accessibility`,title:`접근성`,children:[(0,c.jsx)(o,{rows:[[`Tab`,`차트로 포커스를 옮깁니다. 화면 낭독기는 차트 이름과 요약(항목 수, 계열별 최저·최고)을 읽습니다.`],[`← → / ↑ ↓`,`항목을 옮기며 툴팁을 보여 주고 값을 읽어 줍니다.`],[`Home / End`,`처음·마지막 항목`],[`Enter`,`항목을 고릅니다(onItemClick).`],[`Esc`,`툴팁을 닫습니다.`]]}),(0,c.jsxs)(`ul`,{children:[(0,c.jsx)(`li`,{children:`색만으로 계열을 구분하지 않도록 범례·툴팁·표에 이름을 함께 보여 줍니다. 계열 색은 흰 바탕 위 3:1 이상 대비(WCAG 1.4.11)입니다.`}),(0,c.jsxs)(`li`,{children:[`"표로 보기"를 펼치면 같은 값을 표(`,(0,c.jsx)(`code`,{children:`th scope`}),` 포함)로 읽을 수 있습니다. 끄려면 `,(0,c.jsxs)(`code`,{children:[`showTable=`,`{false}`]}),`를 주되, 그때는 같은 값을 화면 다른 곳에 글이나 표로 제공하세요.`]}),(0,c.jsxs)(`li`,{children:[`범례 버튼은 `,(0,c.jsx)(`code`,{children:`aria-pressed`}),`로 보임 상태를 알립니다.`]})]})]}),(0,c.jsx)(i,{id:`api`,title:`API`,children:(0,c.jsx)(s,{component:l,element:null})})]})}export{y as default};