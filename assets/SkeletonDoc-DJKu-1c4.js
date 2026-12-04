import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Spin-D9fXhO4Q.js";import{Ivn as n,Mvn as r,Nvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";var d=i();function f(){return(0,d.jsx)(`div`,{style:{width:`100%`,maxWidth:420},children:(0,d.jsx)(t,{rows:3})})}var p=`import { Skeleton } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Skeleton rows={3} />
    </div>
  );
}
`,m=e(n(),1);function h(){let[e,n]=(0,m.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:420},children:[(0,d.jsx)(`div`,{children:(0,d.jsx)(r,{size:`small`,onClick:()=>n(e=>!e),children:e?`불러오기 끝내기`:`다시 불러오기`})}),(0,d.jsx)(t,{loading:e,rows:2,children:(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`strong`,{children:`공지`}),(0,d.jsx)(`p`,{style:{margin:`4px 0 0`},children:`12월 마감은 12월 26일(금)입니다. 거래처별 미수금을 확인해 주세요.`})]})})]})}var g=`import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

/** loading이 false가 되면 children을 그린다 */
export default function Loaded() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 420 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <Skeleton loading={loading} rows={2}>
        <div>
          <strong>공지</strong>
          <p style={{ margin: '4px 0 0' }}>12월 마감은 12월 26일(금)입니다. 거래처별 미수금을 확인해 주세요.</p>
        </div>
      </Skeleton>
    </div>
  );
}
`,_=[{label:`오늘 수주`,value:`42건`,sub:`전일 대비 +6건`},{label:`출고 대기`,value:`17건`,sub:`오전 마감 9건`},{label:`미수금`,value:`3.1억 원`,sub:`30일 초과 14건`}],v={padding:16,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-subtle)`,minHeight:96};function y(){let[e,n]=(0,m.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:560},children:[(0,d.jsx)(`div`,{children:(0,d.jsx)(r,{size:`small`,onClick:()=>n(e=>!e),children:e?`불러오기 끝내기`:`다시 불러오기`})}),(0,d.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, minmax(0, 1fr))`,gap:12},children:_.map(n=>(0,d.jsx)(`div`,{style:v,children:(0,d.jsxs)(t,{loading:e,rows:1,children:[(0,d.jsx)(`div`,{style:{color:`var(--kb-color-text-secondary)`},children:n.label}),(0,d.jsx)(`div`,{style:{fontSize:`var(--kb-font-size-xl)`,fontWeight:700,fontVariantNumeric:`tabular-nums`},children:n.value}),(0,d.jsx)(`div`,{style:{color:`var(--kb-color-text-secondary)`,fontSize:`var(--kb-font-size-sm)`},children:n.sub})]})},n.label))})]})}var b=`import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const kpis = [
  { label: '오늘 수주', value: '42건', sub: '전일 대비 +6건' },
  { label: '출고 대기', value: '17건', sub: '오전 마감 9건' },
  { label: '미수금', value: '3.1억 원', sub: '30일 초과 14건' },
];

const card = { padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-subtle)', minHeight: 96 };

/**
 * 요약 카드 자리표시. 카드 틀(면 색·크기)은 그대로 두고 안쪽 글자만 막대로 바꿔 자리가 흔들리지 않게 한다.
 * 막대는 --kb-color-bg-muted 색이라 카드 면은 그보다 밝은 --kb-color-bg-subtle을 쓴다.
 * 카드마다 Skeleton을 두면 "불러오는 중"이 카드 수만큼 읽힌다. 카드를 따로 불러오는 화면이 아니라면 카드 수를 3~4개로 줄여 쓴다.
 */
export default function Cards() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 560 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
        {kpis.map((k) => (
          <div key={k.label} style={card}>
            <Skeleton loading={loading} rows={1}>
              <div style={{ color: 'var(--kb-color-text-secondary)' }}>{k.label}</div>
              <div style={{ fontSize: 'var(--kb-font-size-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{k.value}</div>
              <div style={{ color: 'var(--kb-color-text-secondary)', fontSize: 'var(--kb-font-size-sm)' }}>{k.sub}</div>
            </Skeleton>
          </div>
        ))}
      </div>
    </div>
  );
}
`,x=[[`거래처명`,`(주)한빛상사`],[`사업자번호`,`214-86-12345`],[`대표자`,`정우성`],[`담당자`,`김민준 (010-1234-5678)`],[`결제 조건`,`월말 마감 익월 25일`],[`주소`,`서울특별시 중구 세종대로 110`]];function S(){let[e,n]=(0,m.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,d.jsx)(`div`,{children:(0,d.jsx)(r,{size:`small`,onClick:()=>n(e=>!e),children:e?`불러오기 끝내기`:`다시 불러오기`})}),(0,d.jsxs)(`section`,{"aria-label":`거래처 상세`,style:{display:`grid`,gridTemplateColumns:`96px 1fr`,gap:`0 16px`,padding:16,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-subtle)`},children:[(0,d.jsx)(`div`,{style:{display:`grid`,gap:12,color:`var(--kb-color-text-secondary)`},"aria-hidden":`true`,children:x.map(([e])=>(0,d.jsx)(`div`,{children:e},e))}),(0,d.jsx)(t,{loading:e,title:!1,rows:x.length,active:!1,children:(0,d.jsx)(`dl`,{style:{display:`grid`,gap:12,margin:0},children:x.map(([e,t])=>(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`dt`,{style:{position:`absolute`,width:1,height:1,overflow:`hidden`,clip:`rect(0 0 0 0)`},children:e}),(0,d.jsx)(`dd`,{style:{margin:0},children:t})]},e))})})]})]})}var C=`import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const fields: Array<[string, string]> = [
  ['거래처명', '(주)한빛상사'],
  ['사업자번호', '214-86-12345'],
  ['대표자', '정우성'],
  ['담당자', '김민준 (010-1234-5678)'],
  ['결제 조건', '월말 마감 익월 25일'],
  ['주소', '서울특별시 중구 세종대로 110'],
];

/**
 * 상세 폼 자리표시. 항목 이름(라벨)은 미리 알고 있으므로 그대로 보여 주고, 값 자리만 막대로 잡는다.
 * 보이는 라벨 열은 aria-hidden으로 숨기고, 화면 낭독기에는 값 옆의 숨긴 dt로 이름을 읽어 준다.
 * 값 칸마다 Skeleton을 두면 "불러오는 중"이 항목 수만큼 읽히므로, 값 열 전체를 Skeleton 하나로 감싼다.
 * 상세처럼 오래 볼 화면은 active={false}로 반짝임을 꺼서 덜 어수선하게 한다.
 */
export default function DetailForm() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <section
        aria-label="거래처 상세"
        style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: '0 16px', padding: 16, borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-subtle)' }}
      >
        <div style={{ display: 'grid', gap: 12, color: 'var(--kb-color-text-secondary)' }} aria-hidden="true">
          {fields.map(([label]) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        <Skeleton loading={loading} title={false} rows={fields.length} active={false}>
          <dl style={{ display: 'grid', gap: 12, margin: 0 }}>
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{label}</dt>
                <dd style={{ margin: 0 }}>{value}</dd>
              </div>
            ))}
          </dl>
        </Skeleton>
      </section>
    </div>
  );
}
`,w=[{title:`12월 마감 일정 안내`,date:`2026.12.04`,writer:`재무팀`},{title:`연말정산 서류 제출 기한`,date:`2026.12.02`,writer:`인사팀`},{title:`그룹웨어 점검(12/13 22시~24시)`,date:`2026.11.30`,writer:`정보전략팀`},{title:`법인카드 사용 기준 변경`,date:`2026.11.27`,writer:`재무팀`}];function T(){let[e,n]=(0,m.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,d.jsx)(`strong`,{children:`공지사항`}),(0,d.jsx)(r,{size:`small`,onClick:()=>n(e=>!e),children:e?`불러오기 끝내기`:`다시 불러오기`})]}),(0,d.jsx)(t,{loading:e,title:!1,rows:w.length,children:(0,d.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`},children:w.map(e=>(0,d.jsxs)(`li`,{style:{display:`flex`,justifyContent:`space-between`,gap:12,padding:`8px 0`,borderBottom:`1px solid var(--kb-color-border-subtle)`},children:[(0,d.jsx)(`span`,{children:e.title}),(0,d.jsxs)(`span`,{style:{color:`var(--kb-color-text-secondary)`,fontVariantNumeric:`tabular-nums`,whiteSpace:`nowrap`},children:[e.writer,` · `,e.date]})]},e.title))})})]})}var E=`import { Button, Skeleton } from '@kbiz-ui/react';
import { useState } from 'react';

const notices = [
  { title: '12월 마감 일정 안내', date: '2026.12.04', writer: '재무팀' },
  { title: '연말정산 서류 제출 기한', date: '2026.12.02', writer: '인사팀' },
  { title: '그룹웨어 점검(12/13 22시~24시)', date: '2026.11.30', writer: '정보전략팀' },
  { title: '법인카드 사용 기준 변경', date: '2026.11.27', writer: '재무팀' },
];

/**
 * 목록 자리표시. 목록 전체를 Skeleton 하나로 잡아 "불러오는 중"이 한 번만 읽히게 한다.
 * 제목 막대 없이(title={false}) 줄 수를 실제 목록 건수와 비슷하게 맞추면 다 불러온 뒤에도 화면이 덜 튄다.
 */
export default function List() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong>공지사항</strong>
        <Button size="small" onClick={() => setLoading((v) => !v)}>
          {loading ? '불러오기 끝내기' : '다시 불러오기'}
        </Button>
      </div>
      <Skeleton loading={loading} title={false} rows={notices.length}>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {notices.map((n) => (
            <li
              key={n.title}
              style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--kb-color-border-subtle)' }}
            >
              <span>{n.title}</span>
              <span style={{ color: 'var(--kb-color-text-secondary)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                {n.writer} · {n.date}
              </span>
            </li>
          ))}
        </ul>
      </Skeleton>
    </div>
  );
}
`;function D(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{code:p,label:`대표 예제 코드`,children:(0,d.jsx)(f,{})}),(0,d.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(o,{label:`가져오기 코드`,code:`import { Skeleton } from '@kbiz-ui/react';`}),(0,d.jsxs)(`p`,{children:[`처음 불러오는 동안 내용 자리를 회색 막대로 잡아 둡니다. 다시 조회처럼 이미 내용이 있을 때는 `,(0,d.jsx)(a,{to:`/docs/spin`,children:`Spin`}),`으로 덮는 편이 낫습니다. `,(0,d.jsx)(`code`,{children:`loading`}),`이 `,(0,d.jsx)(`code`,{children:`false`}),`가 되면 `,(0,d.jsx)(`code`,{children:`children`}),`을 그립니다.`]})]}),(0,d.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,d.jsx)(l,{id:`loaded`,title:`불러온 뒤 내용 보이기`,children:(0,d.jsx)(s,{code:g,label:`불러온 뒤 예제 코드`,align:`start`,children:(0,d.jsx)(h,{})})}),(0,d.jsxs)(l,{id:`list`,title:`목록 자리표시`,children:[(0,d.jsxs)(`p`,{children:[`목록은 `,(0,d.jsx)(`code`,{children:`title={false}`}),`로 제목 막대를 빼고 `,(0,d.jsx)(`code`,{children:`rows`}),`를 한 페이지 건수와 비슷하게 맞춥니다. 다 불러온 뒤 높이가 크게 바뀌지 않아 화면이 덜 튑니다. 목록 전체를 Skeleton 하나로 감싸 “불러오는 중”이 한 번만 읽히게 합니다.`]}),(0,d.jsx)(s,{code:E,label:`목록 자리표시 예제 코드`,align:`start`,children:(0,d.jsx)(T,{})})]}),(0,d.jsxs)(l,{id:`cards`,title:`요약 카드 자리표시`,children:[(0,d.jsxs)(`p`,{children:[`카드 틀은 그대로 두고 안쪽만 Skeleton으로 바꿉니다. `,(0,d.jsx)(`code`,{children:`rows={1}`}),`이면 제목 막대 하나와 본문 막대 하나가 그려져 “이름 + 숫자” 모양과 맞습니다. 막대가 `,(0,d.jsx)(`code`,{children:`--kb-color-bg-muted`}),` 색이므로 카드 면은 더 밝은 `,(0,d.jsx)(`code`,{children:`--kb-color-bg-subtle`}),`이나 흰 바탕을 씁니다.`]}),(0,d.jsx)(s,{code:b,label:`카드 자리표시 예제 코드`,align:`start`,children:(0,d.jsx)(y,{})})]}),(0,d.jsxs)(l,{id:`detail-form`,title:`상세 폼 자리표시`,children:[(0,d.jsxs)(`p`,{children:[`항목 이름은 미리 알고 있으므로 그대로 보여 주고 값 자리만 막대로 잡습니다. 오래 머무는 상세 화면은 `,(0,d.jsx)(`code`,{children:`active={false}`}),`로 반짝임을 꺼서 덜 어수선하게 합니다.`]}),(0,d.jsx)(s,{code:C,label:`상세 폼 자리표시 예제 코드`,align:`start`,children:(0,d.jsx)(S,{})})]})]}),(0,d.jsx)(c,{id:`accessibility`,title:`접근성`,children:(0,d.jsxs)(`ul`,{children:[(0,d.jsxs)(`li`,{children:[`막대는 화면 낭독기에서 숨기고, `,(0,d.jsx)(`code`,{children:`role="status"`}),`로 "불러오는 중"만 읽어 줍니다. 영역에는 `,(0,d.jsx)(`code`,{children:`aria-busy="true"`}),`를 답니다.`]}),(0,d.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 반짝이는 애니메이션을 끕니다.`}),(0,d.jsx)(`li`,{children:`Skeleton마다 “불러오는 중”을 한 번씩 읽으므로, 한 번에 불러오는 영역은 Skeleton 하나로 감쌉니다. 값 칸마다 따로 두면 항목 수만큼 반복해 읽힙니다.`}),(0,d.jsxs)(`li`,{children:[`다 불러온 뒤에는 `,(0,d.jsx)(`code`,{children:`children`}),`이 그대로 그려질 뿐 따로 알리지 않습니다. 사용자가 직접 조회한 결과라면 “32건을 불러왔습니다”처럼`,` `,(0,d.jsx)(`code`,{children:`role="status"`}),` 영역에 알립니다.`]}),(0,d.jsx)(`li`,{children:`Skeleton은 자리만 잡을 뿐 내용이 없으므로, 불러오는 동안 포커스를 그 안으로 옮기지 않습니다.`})]})}),(0,d.jsx)(c,{id:`api`,title:`API`,children:(0,d.jsx)(u,{component:t,element:null})})]})}export{D as default};