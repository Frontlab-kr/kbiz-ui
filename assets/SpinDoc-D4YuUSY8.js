import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{n as t}from"./Spin-D9fXhO4Q.js";import{Ivn as n,Mvn as r,Nvn as i,dvn as a,kBt as o}from"./index-BxVuiEI_.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";import{t as f}from"./Descriptions-DLMdl9IC.js";import{t as p}from"./Card-Dq4vzCgq.js";import{t as m}from"./IconButton-DAHxcHt8.js";var h=i();function g(){return(0,h.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:24},children:[(0,h.jsx)(t,{size:`small`}),(0,h.jsx)(t,{}),(0,h.jsx)(t,{size:`large`}),(0,h.jsx)(t,{tip:`조회 중입니다`})]})}var _=`import { Spin } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Spin size="small" />
      <Spin />
      <Spin size="large" />
      <Spin tip="조회 중입니다" />
    </div>
  );
}
`,v=e(n(),1);function y(){let[e,n]=(0,v.useState)(!1);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,h.jsx)(`div`,{children:(0,h.jsx)(r,{onClick:()=>{n(!0),setTimeout(()=>n(!1),1500)},loading:e,children:`다시 조회`})}),(0,h.jsx)(t,{spinning:e,delay:200,tip:`불러오는 중`,children:(0,h.jsx)(f,{"aria-label":`거래처 요약`,column:2,items:[{label:`거래처명`,children:`(주)한빛상사`},{label:`담당자`,children:`김민준`},{label:`미수금`,children:`3,200,000원`},{label:`최근 거래일`,children:`2026.12.03`}]})})]})}var b=`import { Button, Descriptions, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

/** 내용을 감싸면 그 위에 덮어 표시한다. delay로 빠른 응답의 깜박임을 막는다. */
export default function Wrapper() {
  const [loading, setLoading] = useState(false);
  const reload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div>
        <Button onClick={reload} loading={loading}>
          다시 조회
        </Button>
      </div>
      <Spin spinning={loading} delay={200} tip="불러오는 중">
        <Descriptions
          aria-label="거래처 요약"
          column={2}
          items={[
            { label: '거래처명', children: '(주)한빛상사' },
            { label: '담당자', children: '김민준' },
            { label: '미수금', children: '3,200,000원' },
            { label: '최근 거래일', children: '2026.12.03' },
          ]}
        />
      </Spin>
    </div>
  );
}
`,x=[{title:`이번 달 매출`,rows:[[`매출액`,`1,284,500,000원`],[`전월 대비`,`+8.2%`]]},{title:`미수금`,rows:[[`미수 잔액`,`312,700,000원`],[`30일 초과`,`14건`]]}];function S({panel:e}){let[n,r]=(0,v.useState)(!1);return(0,h.jsx)(p,{title:e.title,headingLevel:4,size:`small`,extra:(0,h.jsx)(m,{size:`small`,type:`text`,icon:(0,h.jsx)(o,{size:16}),label:`${e.title} 새로 고침`,onClick:()=>{n||(r(!0),setTimeout(()=>r(!1),1500))}}),children:(0,h.jsx)(t,{spinning:n,size:`small`,delay:150,children:(0,h.jsx)(`dl`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`4px 12px`,margin:0},children:e.rows.map(([e,t])=>(0,h.jsxs)(`div`,{style:{display:`contents`},children:[(0,h.jsx)(`dt`,{style:{color:`var(--kb-color-text-secondary)`},children:e}),(0,h.jsx)(`dd`,{style:{margin:0,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:t})]},e))})})})}function C(){return(0,h.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:12,width:`100%`,maxWidth:520},children:x.map(e=>(0,h.jsx)(S,{panel:e},e.title))})}var w=`import { Refresh } from '@kbiz-ui/icons';
import { Card, IconButton, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

type Panel = { title: string; rows: Array<[string, string]> };

const panels: Panel[] = [
  {
    title: '이번 달 매출',
    rows: [
      ['매출액', '1,284,500,000원'],
      ['전월 대비', '+8.2%'],
    ],
  },
  {
    title: '미수금',
    rows: [
      ['미수 잔액', '312,700,000원'],
      ['30일 초과', '14건'],
    ],
  },
];

/** 대시보드 카드마다 따로 새로 고친다. 카드 하나만 덮어 다른 카드는 계속 볼 수 있다. */
function PanelCard({ panel }: { panel: Panel }) {
  const [loading, setLoading] = useState(false);
  return (
    <Card
      title={panel.title}
      headingLevel={4}
      size="small"
      extra={
        <IconButton
          size="small"
          type="text"
          icon={<Refresh size={16} />}
          label={\`\${panel.title} 새로 고침\`}
          onClick={() => {
            if (loading) return; // disabled로 막으면 포커스를 잃으므로 처리 중에는 무시만 한다.
            setLoading(true);
            setTimeout(() => setLoading(false), 1500);
          }}
        />
      }
    >
      <Spin spinning={loading} size="small" delay={150}>
        <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', margin: 0 }}>
          {panel.rows.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt style={{ color: 'var(--kb-color-text-secondary)' }}>{k}</dt>
              <dd style={{ margin: 0, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</dd>
            </div>
          ))}
        </dl>
      </Spin>
    </Card>
  );
}

export default function CardLoading() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, width: '100%', maxWidth: 520 }}>
      {panels.map((p) => (
        <PanelCard key={p.title} panel={p} />
      ))}
    </div>
  );
}
`;function T(){let[e,n]=(0,v.useState)(!1),[i,a]=(0,v.useState)(`조회 전`),o=t=>{e||(n(!0),setTimeout(()=>{n(!1),a(`${(t/1e3).toFixed(1)}초 만에 32건을 조회했습니다.`)},t))};return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,h.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,h.jsx)(r,{onClick:()=>o(200),children:`빠른 조회(0.2초)`}),(0,h.jsx)(r,{onClick:()=>o(2e3),children:`느린 조회(2초)`})]}),(0,h.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,minHeight:24},children:[(0,h.jsx)(t,{spinning:e,delay:500,size:`small`}),(0,h.jsx)(`span`,{children:e?``:i})]})]})}var E=`import { Button, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

/**
 * delay를 주면 그보다 빨리 끝나는 요청에서는 아예 표시하지 않는다.
 * 0.2초 응답은 깜박임 없이 결과만 바뀌고, 2초 응답일 때만 0.5초 뒤부터 회전 아이콘이 보인다.
 */
export default function Delay() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('조회 전');

  const search = (ms: number) => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResult(\`\${(ms / 1000).toFixed(1)}초 만에 32건을 조회했습니다.\`);
    }, ms);
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => search(200)}>
          빠른 조회(0.2초)
        </Button>
        <Button onClick={() => search(2000)}>
          느린 조회(2초)
        </Button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 24 }}>
        <Spin spinning={loading} delay={500} size="small" />
        <span>{loading ? '' : result}</span>
      </div>
    </div>
  );
}
`,D=[[`2026.12.01`,`(주)한빛상사`,`4,850,000`],[`2026.12.02`,`대성물산(주)`,`1,320,000`],[`2026.12.03`,`우리유통`,`760,000`]];function O(){let[e,n]=(0,v.useState)(!1),[i,a]=(0,v.useState)(``);return(0,h.jsx)(t,{spinning:e,size:`large`,tip:`11월 마감 처리 중입니다. 창을 닫지 마세요.`,style:{width:`100%`,maxWidth:560},children:(0,h.jsxs)(`div`,{style:{display:`grid`,gap:12,padding:16,borderRadius:`var(--kb-radius-xl)`,background:`var(--kb-color-bg-muted)`},children:[(0,h.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,h.jsx)(`strong`,{style:{fontSize:`var(--kb-font-size-lg)`},children:`월 마감`}),(0,h.jsx)(r,{type:`primary`,loading:e,onClick:()=>{a(``),n(!0),setTimeout(()=>{n(!1),a(`11월 마감을 끝냈습니다.`)},2500)},children:`11월 마감 실행`})]}),(0,h.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,background:`var(--kb-color-bg)`,borderRadius:`var(--kb-radius-md)`},children:[(0,h.jsx)(`caption`,{style:{textAlign:`left`,paddingBottom:8,color:`var(--kb-color-text-secondary)`},children:`마감 대상 매출 전표`}),(0,h.jsx)(`thead`,{children:(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,padding:`8px 12px`},children:`일자`}),(0,h.jsx)(`th`,{scope:`col`,style:{textAlign:`left`,padding:`8px 12px`},children:`거래처`}),(0,h.jsx)(`th`,{scope:`col`,style:{textAlign:`right`,padding:`8px 12px`},children:`금액(원)`})]})}),(0,h.jsx)(`tbody`,{children:D.map(([e,t,n])=>(0,h.jsxs)(`tr`,{children:[(0,h.jsx)(`td`,{style:{padding:`8px 12px`,borderTop:`1px solid var(--kb-color-border-subtle)`},children:e}),(0,h.jsx)(`td`,{style:{padding:`8px 12px`,borderTop:`1px solid var(--kb-color-border-subtle)`},children:t}),(0,h.jsx)(`td`,{style:{padding:`8px 12px`,borderTop:`1px solid var(--kb-color-border-subtle)`,textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:n})]},e))})]}),(0,h.jsx)(`span`,{role:`status`,children:i})]})})}var k=`import { Button, Spin } from '@kbiz-ui/react';
import { useState } from 'react';

const rows = [
  ['2026.12.01', '(주)한빛상사', '4,850,000'],
  ['2026.12.02', '대성물산(주)', '1,320,000'],
  ['2026.12.03', '우리유통', '760,000'],
];

/**
 * 월 마감처럼 끝날 때까지 다른 일을 하면 안 되는 처리는 화면(업무 영역) 전체를 덮는다.
 * 실제 화면에서는 레이아웃의 본문 영역을 Spin으로 감싼다. 덮인 내용은 마우스로 누를 수 없지만
 * 키보드 포커스는 막지 않으므로, 처리 중에는 실행 버튼을 loading으로 막는다(포커스는 그대로 남는다).
 */
export default function FullScreen() {
  const [closing, setClosing] = useState(false);
  const [message, setMessage] = useState('');

  const close = () => {
    setMessage('');
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setMessage('11월 마감을 끝냈습니다.');
    }, 2500);
  };

  return (
    <Spin spinning={closing} size="large" tip="11월 마감 처리 중입니다. 창을 닫지 마세요." style={{ width: '100%', maxWidth: 560 }}>
      <div style={{ display: 'grid', gap: 12, padding: 16, borderRadius: 'var(--kb-radius-xl)', background: 'var(--kb-color-bg-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <strong style={{ fontSize: 'var(--kb-font-size-lg)' }}>월 마감</strong>
          <Button type="primary" loading={closing} onClick={close}>
            11월 마감 실행
          </Button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--kb-color-bg)', borderRadius: 'var(--kb-radius-md)' }}>
          <caption style={{ textAlign: 'left', paddingBottom: 8, color: 'var(--kb-color-text-secondary)' }}>마감 대상 매출 전표</caption>
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'left', padding: '8px 12px' }}>일자</th>
              <th scope="col" style={{ textAlign: 'left', padding: '8px 12px' }}>거래처</th>
              <th scope="col" style={{ textAlign: 'right', padding: '8px 12px' }}>금액(원)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([d, c, a]) => (
              <tr key={d}>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)' }}>{d}</td>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)' }}>{c}</td>
                <td style={{ padding: '8px 12px', borderTop: '1px solid var(--kb-color-border-subtle)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <span role="status">{message}</span>
      </div>
    </Spin>
  );
}
`;function A(){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{code:_,label:`대표 예제 코드`,children:(0,h.jsx)(g,{})}),(0,h.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,h.jsx)(s,{label:`가져오기 코드`,code:`import { Spin } from '@kbiz-ui/react';`}),(0,h.jsxs)(`p`,{children:[`혼자 쓰면 회전 아이콘만, 내용을 감싸면 내용 위에 덮어 "불러오는 중"을 표시합니다. 버튼 안 로딩은 Button의 `,(0,h.jsx)(`code`,{children:`loading`}),`, 그리드는 DataGrid의 `,(0,h.jsx)(`code`,{children:`loading`}),`을 씁니다. 모양이 정해진 영역은 `,(0,h.jsx)(a,{to:`/docs/skeleton`,children:`Skeleton`}),`이 덜 어수선합니다.`]})]}),(0,h.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,h.jsxs)(u,{id:`wrapper`,title:`내용 덮기`,children:[(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`code`,{children:`delay`}),`(ms)보다 빨리 끝나면 표시하지 않아 빠른 응답에서 화면이 깜박이지 않습니다. 덮는 동안 아래 내용은 클릭되지 않습니다.`]}),(0,h.jsx)(c,{code:b,label:`내용 덮기 예제 코드`,align:`start`,children:(0,h.jsx)(y,{})})]}),(0,h.jsxs)(u,{id:`card`,title:`카드 영역 로딩`,children:[(0,h.jsxs)(`p`,{children:[`대시보드처럼 영역마다 따로 불러오면 카드 본문마다 Spin을 감쌉니다. 덮이는 곳이 작으므로 `,(0,h.jsx)(`code`,{children:`size="small"`}),`을 쓰고, 다른 카드는 그대로 볼 수 있습니다.`]}),(0,h.jsx)(c,{code:w,label:`카드 영역 로딩 예제 코드`,children:(0,h.jsx)(C,{})})]}),(0,h.jsxs)(u,{id:`delay`,title:`늦을 때만 표시(delay)`,children:[(0,h.jsxs)(`p`,{children:[`내용을 감싸지 않고 혼자 쓸 때도 `,(0,h.jsx)(`code`,{children:`spinning`}),`과 `,(0,h.jsx)(`code`,{children:`delay`}),`를 쓸 수 있습니다. 빠른 조회는 아이콘 없이 결과만 바뀌고, 0.5초를 넘길 때만 아이콘이 나타납니다.`]}),(0,h.jsx)(c,{code:E,label:`지연 표시 예제 코드`,align:`start`,children:(0,h.jsx)(T,{})})]}),(0,h.jsxs)(u,{id:`full`,title:`업무 영역 전체 덮기`,children:[(0,h.jsxs)(`p`,{children:[`월 마감처럼 끝날 때까지 다른 일을 하면 안 되는 처리는 본문 영역 전체를 감싸고 `,(0,h.jsx)(`code`,{children:`size="large"`}),`와 `,(0,h.jsx)(`code`,{children:`tip`}),`으로 무엇을 하는 중인지 적습니다. 시간이 오래 걸리고 진행률을 알 수 있으면 `,(0,h.jsx)(a,{to:`/docs/progress`,children:`Progress`}),`를 함께 보여 줍니다.`]}),(0,h.jsx)(c,{code:k,label:`전체 덮기 예제 코드`,align:`start`,children:(0,h.jsx)(O,{})})]})]}),(0,h.jsx)(l,{id:`accessibility`,title:`접근성`,children:(0,h.jsxs)(`ul`,{children:[(0,h.jsxs)(`li`,{children:[`표시되는 동안 `,(0,h.jsx)(`code`,{children:`role="status"`}),`로 "불러오는 중"(또는 `,(0,h.jsx)(`code`,{children:`tip`}),`)을 알립니다. 감싼 내용에는 `,(0,h.jsx)(`code`,{children:`aria-busy="true"`}),`를 답니다.`]}),(0,h.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 회전을 느리게 합니다.`}),(0,h.jsxs)(`li`,{children:[`덮인 내용은 마우스로 누를 수 없지만 키보드 포커스는 막지 않습니다. 처리 중에 다시 실행되면 안 되는 버튼은 `,(0,h.jsx)(`code`,{children:`loading`}),`으로 막습니다.`,(0,h.jsx)(`code`,{children:`disabled`}),`로 막으면 누른 버튼에서 포커스가 빠져 나갑니다.`]}),(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`code`,{children:`tip`}),`에는 “11월 마감 처리 중”처럼 무엇을 하는지 적습니다. 끝난 결과(“마감을 끝냈습니다”)는 Spin이 사라지면서 읽히지 않으므로 따로`,` `,(0,h.jsx)(`code`,{children:`role="status"`}),` 영역에 알립니다.`]}),(0,h.jsx)(`li`,{children:`한 화면에 여러 Spin이 동시에 돌면 “불러오는 중”이 여러 번 읽힙니다. 꼭 필요한 영역에만 씁니다.`})]})}),(0,h.jsx)(l,{id:`api`,title:`API`,children:(0,h.jsx)(d,{component:t,element:null})})]})}export{A as default};