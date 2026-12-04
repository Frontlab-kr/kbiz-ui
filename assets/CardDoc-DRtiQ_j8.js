import{D as e,E as t,T as n,i as r,j as i,k as a}from"./index-NJ5gCM_t.js";import{t as o}from"./CodeBlock-CrX0svZm.js";import{n as s,t as c}from"./PropsTable-B-9Ox79T.js";import{n as l,r as u}from"./DocPage-CWQaoFlt.js";var d={root:`kb-Card-root`,bordered:`kb-Card-bordered`,small:`kb-Card-small`,header:`kb-Card-header`,title:`kb-Card-title`,extra:`kb-Card-extra`,body:`kb-Card-body`,flush:`kb-Card-flush`},f=i(a(),1),p=t(),m=(0,f.forwardRef)(function({title:t,extra:n,headingLevel:r=3,bordered:i=!0,size:a=`default`,bodyPadding:o=!0,children:s,id:c,className:l,style:u},m){let h=`kb-card-${(0,f.useId)()}`,g=`h${r}`,_=t!=null||n!=null;return(0,p.jsxs)(t==null?`div`:`section`,{ref:m,id:c,"aria-labelledby":t==null?void 0:h,className:e(d.root,i&&d.bordered,a===`small`&&d.small,l),style:u,children:[_&&(0,p.jsxs)(`div`,{className:d.header,children:[t!=null&&(0,p.jsx)(g,{id:h,className:d.title,children:t}),n!=null&&(0,p.jsx)(`div`,{className:d.extra,children:n})]}),(0,p.jsx)(`div`,{className:e(d.body,!o&&d.flush),children:s})]})});try{m.displayName=`Card`,m.__docgenInfo={description:`제목이 있는 내용 묶음 상자. 상세 폼·요약 정보·그리드를 화면 안에서 구역으로 나눌 때 쓴다.

제목이 있으면 \`<section aria-labelledby>\`로 그려 화면 낭독기의 영역 목록에 나온다.`,displayName:`Card`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Card/Card.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:"제목. 주면 `<section>`이 되고 제목이 영역 이름이 된다.",name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},extra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:`제목 오른쪽 영역(버튼·링크 등)`,name:`extra`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},headingLevel:{defaultValue:{value:3},declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:`제목의 제목 수준(h2~h6). 화면의 제목 구조에 맞춘다.`,name:`headingLevel`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`3`},type:{name:`enum`,raw:`3 | 2 | 4 | 5 | 6`,value:[{value:`3`},{value:`2`},{value:`4`},{value:`5`},{value:`6`}]}},bordered:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:`테두리`,name:`bordered`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:"크기. `small`은 머리글과 안쪽 여백이 작다.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`'default'`},type:{name:`enum`,raw:`"small" | "default"`,value:[{value:`"small"`},{value:`"default"`}]}},bodyPadding:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:"본문 안쪽 여백. 그리드·표를 꽉 채워 넣을 때 `false`로 끈다.",name:`bodyPadding`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:`본문`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function h(){return(0,p.jsx)(m,{title:`거래처 기본 정보`,extra:(0,p.jsx)(n,{size:`small`,type:`default`,children:`수정`}),style:{width:360},children:`(주)한빛상사 · 대표 김민준 · 02-1234-5678`})}var g=`import { Button, Card } from '@kbiz-ui/react';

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
`,_=[[`2026.12.01`,`매출`,`1,500,000`],[`2026.12.03`,`수금`,`-1,000,000`],[`2026.12.04`,`매출`,`320,000`]];function v(){return(0,p.jsx)(m,{title:`최근 거래`,size:`small`,bodyPadding:!1,extra:(0,p.jsx)(n,{size:`small`,type:`text`,children:`전체 보기`}),style:{width:360},children:(0,p.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`},children:[(0,p.jsx)(`thead`,{children:(0,p.jsx)(`tr`,{children:[`일자`,`구분`,`금액(원)`].map(e=>(0,p.jsx)(`th`,{scope:`col`,style:{padding:`6px 12px`,textAlign:e===`금액(원)`?`right`:`left`,background:`var(--kb-color-bg-subtle)`},children:e},e))})}),(0,p.jsx)(`tbody`,{children:_.map(([e,t,n])=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{style:{padding:`6px 12px`},children:e}),(0,p.jsx)(`td`,{style:{padding:`6px 12px`},children:t}),(0,p.jsx)(`td`,{style:{padding:`6px 12px`,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:n})]},e))})]})})}var y=`import { Button, Card } from '@kbiz-ui/react';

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
`;function b(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,p.jsx)(m,{title:`작게 (size=small)`,size:`small`,children:`머리글과 안쪽 여백이 작습니다.`}),(0,p.jsx)(m,{title:`테두리 없음 (bordered=false)`,bordered:!1,style:{background:`var(--kb-color-bg-subtle)`},children:`배경색이 있는 영역 안에 둘 때 씁니다.`}),(0,p.jsx)(m,{children:`제목 없는 상자`})]})}var x=`import { Card } from '@kbiz-ui/react';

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
`;function S(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{code:g,label:`대표 예제 코드`,children:(0,p.jsx)(h,{})}),(0,p.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(o,{label:`가져오기 코드`,code:`import { Card } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`화면 안에서 내용을 구역으로 나눌 때 씁니다. 제목 오른쪽 `,(0,p.jsx)(`code`,{children:`extra`}),`에 그 구역의 버튼을 둡니다. 라벨-값 상세 정보는`,` `,(0,p.jsx)(r,{to:`/docs/descriptions`,children:`Descriptions`}),`와 함께 씁니다.`]})]}),(0,p.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,p.jsx)(u,{id:`sizes`,title:`크기·테두리`,children:(0,p.jsx)(s,{code:x,label:`크기 예제 코드`,children:(0,p.jsx)(b,{})})}),(0,p.jsxs)(u,{id:`flush`,title:`표 꽉 채우기`,children:[(0,p.jsxs)(`p`,{children:[`그리드나 표를 넣을 때는 `,(0,p.jsxs)(`code`,{children:[`bodyPadding=`,`{false}`]}),`로 본문 여백을 없앱니다.`]}),(0,p.jsx)(s,{code:y,label:`표 꽉 채우기 예제 코드`,children:(0,p.jsx)(v,{})})]})]}),(0,p.jsx)(l,{id:`accessibility`,title:`접근성`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsxs)(`li`,{children:[`제목이 있으면 `,(0,p.jsx)(`code`,{children:`<section aria-labelledby>`}),`로 그려 화면 낭독기의 영역 목록에 제목으로 나옵니다. 제목이 없으면 그냥 상자입니다.`]}),(0,p.jsxs)(`li`,{children:[`제목은 기본 `,(0,p.jsx)(`code`,{children:`h3`}),`입니다. 화면의 제목 구조에 맞게 `,(0,p.jsx)(`code`,{children:`headingLevel`}),`로 바꿉니다.`]})]})}),(0,p.jsx)(l,{id:`api`,title:`API`,children:(0,p.jsx)(c,{component:m,element:null})})]})}export{S as default};