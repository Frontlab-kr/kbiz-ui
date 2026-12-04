import{t as e}from"./Card-Dq4vzCgq.js";import{Mvn as t,Nvn as n,dvn as r}from"./index-BxVuiEI_.js";import{t as i}from"./CodeBlock-DwlOXqPB.js";import{t as a}from"./Demo-Cm1eP0ie.js";import{n as o,r as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";var l=n();function u(){return(0,l.jsx)(e,{title:`거래처 기본 정보`,extra:(0,l.jsx)(t,{size:`small`,type:`default`,children:`수정`}),style:{width:360},children:`(주)한빛상사 · 대표 김민준 · 02-1234-5678`})}var d=`import { Button, Card } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Card
      title="거래처 기본 정보"
      extra={
        <Button size="small" type="default">
          수정
        </Button>
      }
      style={{ width: 360 }}
    >
      (주)한빛상사 · 대표 김민준 · 02-1234-5678
    </Card>
  );
}
`,f=[[`2026.12.01`,`매출`,`1,500,000`],[`2026.12.03`,`수금`,`-1,000,000`],[`2026.12.04`,`매출`,`320,000`]];function p(){return(0,l.jsx)(e,{title:`최근 거래`,size:`small`,bodyPadding:!1,extra:(0,l.jsx)(t,{size:`small`,type:`text`,children:`전체 보기`}),style:{width:360},children:(0,l.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`},children:[(0,l.jsx)(`thead`,{children:(0,l.jsx)(`tr`,{children:[`일자`,`구분`,`금액(원)`].map(e=>(0,l.jsx)(`th`,{scope:`col`,style:{padding:`6px 12px`,textAlign:e===`금액(원)`?`right`:`left`,background:`var(--kb-color-bg-subtle)`},children:e},e))})}),(0,l.jsx)(`tbody`,{children:f.map(([e,t,n])=>(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`td`,{style:{padding:`6px 12px`},children:e}),(0,l.jsx)(`td`,{style:{padding:`6px 12px`},children:t}),(0,l.jsx)(`td`,{style:{padding:`6px 12px`,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:n})]},e))})]})})}var m=`import { Button, Card } from '@kbiz-ui/react';

const rows = [
  ['2026.12.01', '매출', '1,500,000'],
  ['2026.12.03', '수금', '-1,000,000'],
  ['2026.12.04', '매출', '320,000'],
];

/** 표·그리드를 꽉 채워 넣을 때는 bodyPadding={false} */
export default function Flush() {
  return (
    <Card
      title="최근 거래"
      size="small"
      bodyPadding={false}
      extra={
        <Button size="small" type="text">
          전체 보기
        </Button>
      }
      style={{ width: 360 }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['일자', '구분', '금액(원)'].map((h) => (
              <th key={h} scope="col" style={{ padding: '6px 12px', textAlign: h === '금액(원)' ? 'right' : 'left', background: 'var(--kb-color-bg-subtle)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([d, k, v]) => (
            <tr key={d}>
              <td style={{ padding: '6px 12px' }}>{d}</td>
              <td style={{ padding: '6px 12px' }}>{k}</td>
              <td style={{ padding: '6px 12px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
`;function h(){return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,l.jsx)(e,{title:`작게 (size=small)`,size:`small`,children:`머리글과 안쪽 여백이 작습니다.`}),(0,l.jsx)(e,{title:`테두리 없음 (bordered=false)`,bordered:!1,style:{background:`var(--kb-color-bg-subtle)`},children:`배경색이 있는 영역 안에 둘 때 씁니다.`}),(0,l.jsx)(e,{children:`제목 없는 상자`})]})}var g=`import { Card } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 360 }}>
      <Card title="작게 (size=small)" size="small">
        머리글과 안쪽 여백이 작습니다.
      </Card>
      <Card title="테두리 없음 (bordered=false)" bordered={false} style={{ background: 'var(--kb-color-bg-subtle)' }}>
        배경색이 있는 영역 안에 둘 때 씁니다.
      </Card>
      <Card>제목 없는 상자</Card>
    </div>
  );
}
`;function _(){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{code:d,label:`대표 예제 코드`,children:(0,l.jsx)(u,{})}),(0,l.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,l.jsx)(i,{label:`가져오기 코드`,code:`import { Card } from '@kbiz-ui/react';`}),(0,l.jsxs)(`p`,{children:[`화면 안에서 내용을 구역으로 나눌 때 씁니다. 제목 오른쪽 `,(0,l.jsx)(`code`,{children:`extra`}),`에 그 구역의 버튼을 둡니다. 라벨-값 상세 정보는`,` `,(0,l.jsx)(r,{to:`/docs/descriptions`,children:`Descriptions`}),`와 함께 씁니다.`]})]}),(0,l.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,l.jsx)(s,{id:`sizes`,title:`크기·테두리`,children:(0,l.jsx)(a,{code:g,label:`크기 예제 코드`,children:(0,l.jsx)(h,{})})}),(0,l.jsxs)(s,{id:`flush`,title:`표 꽉 채우기`,children:[(0,l.jsxs)(`p`,{children:[`그리드나 표를 넣을 때는 `,(0,l.jsxs)(`code`,{children:[`bodyPadding=`,`{false}`]}),`로 본문 여백을 없앱니다.`]}),(0,l.jsx)(a,{code:m,label:`표 꽉 채우기 예제 코드`,children:(0,l.jsx)(p,{})})]})]}),(0,l.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,l.jsxs)(`ul`,{children:[(0,l.jsxs)(`li`,{children:[`제목이 있으면 `,(0,l.jsx)(`code`,{children:`<section aria-labelledby>`}),`로 그려 화면 낭독기의 영역 목록에 제목으로 나옵니다. 제목이 없으면 그냥 상자입니다.`]}),(0,l.jsxs)(`li`,{children:[`제목은 기본 `,(0,l.jsx)(`code`,{children:`h3`}),`입니다. 화면의 제목 구조에 맞게 `,(0,l.jsx)(`code`,{children:`headingLevel`}),`로 바꿉니다.`]})]})}),(0,l.jsx)(o,{id:`api`,title:`API`,children:(0,l.jsx)(c,{component:e,element:null})})]})}export{_ as default};