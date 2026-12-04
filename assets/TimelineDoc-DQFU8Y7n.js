import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Nvn as n,Pvn as r,dvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";var u={root:`kb-Timeline-root`,item:`kb-Timeline-item`,hasLabel:`kb-Timeline-hasLabel`,label:`kb-Timeline-label`,axis:`kb-Timeline-axis`,dashed:`kb-Timeline-dashed`,dot:`kb-Timeline-dot`,customDot:`kb-Timeline-customDot`,content:`kb-Timeline-content`,primary:`kb-Timeline-primary`,success:`kb-Timeline-success`,warning:`kb-Timeline-warning`,danger:`kb-Timeline-danger`,gray:`kb-Timeline-gray`,pending:`kb-Timeline-pending`,alternate:`kb-Timeline-alternate`,visuallyHidden:`kb-Timeline-visuallyHidden`},d=e(t(),1),f=n(),p={primary:u.primary,success:u.success,warning:u.warning,danger:u.danger,gray:u.gray},m=(0,d.forwardRef)(function({items:e,mode:t=`left`,pending:n,reverse:i=!1,"aria-label":a,className:o,style:s},c){let l=n!=null&&n!==!1?[...e,{key:`__pending`,children:n,pending:!0}]:e,d=i?[...l].reverse():l,m=t===`alternate`||d.some(e=>e.label!=null);return(0,f.jsx)(`ol`,{ref:c,className:r(u.root,t===`alternate`&&u.alternate,m&&u.hasLabel,o),style:s,"aria-label":a,children:d.map((e,t)=>{let n=d[t+1],a=n!=null&&(n.pending||i&&e.pending);return(0,f.jsxs)(`li`,{className:r(u.item,p[e.color??`primary`],e.pending&&u.pending,a&&u.dashed),children:[m&&(0,f.jsx)(`div`,{className:u.label,children:e.label}),(0,f.jsx)(`div`,{className:u.axis,"aria-hidden":`true`,children:e.dot==null?(0,f.jsx)(`span`,{className:u.dot}):(0,f.jsx)(`span`,{className:u.customDot,children:e.dot})}),(0,f.jsxs)(`div`,{className:u.content,children:[e.statusText&&(0,f.jsx)(`span`,{className:u.visuallyHidden,children:`${e.statusText}: `}),e.pending&&!e.statusText&&(0,f.jsx)(`span`,{className:u.visuallyHidden,children:`진행 중: `}),e.children]})]},e.key??t)})})});try{m.displayName=`Timeline`,m.__docgenInfo={description:"타임라인. 처리 이력·결재 진행·배송 추적·변경 이력처럼 시간 순서로 일어난 일을 세로로 보여 준다.\n\n순서 목록(`ol`)이며, 점 색은 장식이다. 상태는 `statusText`(숨은 글자)나 내용 글자로 함께 전한다.",displayName:`Timeline`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:`항목 목록(시간 순서대로)`,name:`items`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!0,tags:{},type:{name:`TimelineItem[]`}},mode:{defaultValue:{value:`left`},declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:"배치. `left`는 날짜 열 + 내용, `alternate`는 내용이 축 양쪽으로 번갈아 놓인다.",name:`mode`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{default:`'left'`},type:{name:`enum`,raw:`"left" | "alternate"`,value:[{value:`"left"`},{value:`"alternate"`}]}},pending:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:`주면 마지막에 진행 중 항목을 하나 덧붙인다(예: '팀장 승인 대기 중').`,name:`pending`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{},type:{name:`ReactNode`}},reverse:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:`순서를 거꾸로(최신이 위) 표시한다. 진행 중 항목은 맨 위로 간다.`,name:`reverse`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:`목록의 접근성 이름(예: '결재 이력')`,name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Timeline/Timeline.tsx`,name:`TimelineProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var h={color:`var(--kb-color-text-secondary)`,fontSize:`var(--kb-font-size-sm)`};function g(){return(0,f.jsx)(m,{"aria-label":`결재 진행`,style:{width:`100%`,maxWidth:520},items:[{label:`2026.12.01 09:12`,color:`gray`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`strong`,{children:`기안`}),` 김민준 사원 · 영업1팀`]})},{label:`2026.12.01 13:40`,color:`success`,statusText:`승인`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`strong`,{children:`승인`}),` 이서연 팀장`]})},{label:`2026.12.02 10:05`,color:`danger`,statusText:`반려`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`strong`,{children:`반려`}),` 정하준 본부장`,(0,f.jsx)(`div`,{style:h,children:`견적서 첨부 누락. 보완 후 재상신 바랍니다.`})]})},{label:`2026.12.02 16:30`,color:`warning`,statusText:`대기`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`strong`,{children:`재상신 · 승인 대기`}),` 정하준 본부장`]})}]})}var _=`import { Timeline } from '@kbiz-ui/react';

const note = {
  color: 'var(--kb-color-text-secondary)',
  fontSize: 'var(--kb-font-size-sm)',
};

export default function Approval() {
  return (
    <Timeline
      aria-label="결재 진행"
      style={{ width: '100%', maxWidth: 520 }}
      items={[
        {
          label: '2026.12.01 09:12',
          color: 'gray',
          children: (
            <>
              <strong>기안</strong> 김민준 사원 · 영업1팀
            </>
          ),
        },
        {
          label: '2026.12.01 13:40',
          color: 'success',
          statusText: '승인',
          children: (
            <>
              <strong>승인</strong> 이서연 팀장
            </>
          ),
        },
        {
          label: '2026.12.02 10:05',
          color: 'danger',
          statusText: '반려',
          children: (
            <>
              <strong>반려</strong> 정하준 본부장
              <div style={note}>견적서 첨부 누락. 보완 후 재상신 바랍니다.</div>
            </>
          ),
        },
        {
          label: '2026.12.02 16:30',
          color: 'warning',
          statusText: '대기',
          children: (
            <>
              <strong>재상신 · 승인 대기</strong> 정하준 본부장
            </>
          ),
        },
      ]}
    />
  );
}
`;function v(){return(0,f.jsx)(m,{"aria-label":`주문 처리 이력`,style:{width:320},items:[{children:`주문 접수`},{children:`결제 확인`},{children:`상품 준비 완료`},{children:`출고 완료 — CJ대한통운 6012-3456-7890`}]})}var y=`import { Timeline } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <Timeline
      aria-label="주문 처리 이력"
      style={{ width: 320 }}
      items={[
        { children: '주문 접수' },
        { children: '결제 확인' },
        { children: '상품 준비 완료' },
        { children: '출고 완료 — CJ대한통운 6012-3456-7890' },
      ]}
    />
  );
}
`,b={color:`var(--kb-color-text-secondary)`,fontSize:`var(--kb-font-size-sm)`};function x(){return(0,f.jsx)(m,{"aria-label":`문의 처리 이력(최신순)`,reverse:!0,style:{width:`100%`,maxWidth:560},items:[{label:`2026.12.02 09:03`,color:`gray`,children:(0,f.jsxs)(f.Fragment,{children:[`문의 접수 — 세금계산서 재발행 요청`,(0,f.jsx)(`div`,{style:b,children:`고객 · (주)한빛상사 최지우`})]})},{label:`2026.12.02 09:40`,children:(0,f.jsxs)(f.Fragment,{children:[`담당자 배정 — 재무팀 한도윤`,(0,f.jsx)(`div`,{style:b,children:`자동 배정`})]})},{label:`2026.12.02 14:15`,children:(0,f.jsxs)(f.Fragment,{children:[`고객 답변 — 사업자등록번호 변경분 확인 요청`,(0,f.jsx)(`div`,{style:b,children:`재무팀 한도윤`})]})},{label:`2026.12.03 11:02`,color:`success`,statusText:`처리 완료`,children:(0,f.jsxs)(f.Fragment,{children:[`처리 완료 — 수정 세금계산서 발행`,(0,f.jsx)(`div`,{style:b,children:`재무팀 한도윤`})]})}]})}var S=`import { Timeline } from '@kbiz-ui/react';

const meta = {
  color: 'var(--kb-color-text-secondary)',
  fontSize: 'var(--kb-font-size-sm)',
};

export default function Inquiry() {
  return (
    <Timeline
      aria-label="문의 처리 이력(최신순)"
      reverse
      style={{ width: '100%', maxWidth: 560 }}
      items={[
        {
          label: '2026.12.02 09:03',
          color: 'gray',
          children: (
            <>
              문의 접수 — 세금계산서 재발행 요청
              <div style={meta}>고객 · (주)한빛상사 최지우</div>
            </>
          ),
        },
        {
          label: '2026.12.02 09:40',
          children: (
            <>
              담당자 배정 — 재무팀 한도윤
              <div style={meta}>자동 배정</div>
            </>
          ),
        },
        {
          label: '2026.12.02 14:15',
          children: (
            <>
              고객 답변 — 사업자등록번호 변경분 확인 요청
              <div style={meta}>재무팀 한도윤</div>
            </>
          ),
        },
        {
          label: '2026.12.03 11:02',
          color: 'success',
          statusText: '처리 완료',
          children: (
            <>
              처리 완료 — 수정 세금계산서 발행
              <div style={meta}>재무팀 한도윤</div>
            </>
          ),
        },
      ]}
    />
  );
}
`;function C(){return(0,f.jsx)(m,{"aria-label":`배송 추적`,style:{width:`100%`,maxWidth:520},items:[{label:`2026.12.03 14:21`,children:`집하 — 서울 송파 집배점`},{label:`2026.12.03 22:48`,children:`간선 상차 — 옥천 허브`},{label:`2026.12.04 06:10`,children:`간선 하차 — 대전 유성 터미널`},{label:`2026.12.04 09:35`,children:`배송 출발 — 담당 기사 박서준(010-****-1234)`},{label:`2026.12.04 15:02`,children:`배송 완료 — 문 앞 보관`,color:`success`,statusText:`완료`}]})}var w=`import { Timeline } from '@kbiz-ui/react';

export default function Label() {
  return (
    <Timeline
      aria-label="배송 추적"
      style={{ width: '100%', maxWidth: 520 }}
      items={[
        { label: '2026.12.03 14:21', children: '집하 — 서울 송파 집배점' },
        { label: '2026.12.03 22:48', children: '간선 상차 — 옥천 허브' },
        { label: '2026.12.04 06:10', children: '간선 하차 — 대전 유성 터미널' },
        {
          label: '2026.12.04 09:35',
          children: '배송 출발 — 담당 기사 박서준(010-****-1234)',
        },
        {
          label: '2026.12.04 15:02',
          children: '배송 완료 — 문 앞 보관',
          color: 'success',
          statusText: '완료',
        },
      ]}
    />
  );
}
`;function T(){return(0,f.jsx)(m,{"aria-label":`구매 요청 처리 이력`,style:{width:`100%`,maxWidth:520},pending:`구매팀 발주 처리 중`,items:[{label:`2026.12.04 10:00`,children:`구매 요청 등록 — 노트북 3대`},{label:`2026.12.04 11:20`,children:`팀장 승인`,color:`success`,statusText:`승인`},{label:`2026.12.04 15:45`,children:`예산 확인 완료 — 2026년 IT 장비 예산`}]})}var E=`import { Timeline } from '@kbiz-ui/react';

export default function Pending() {
  return (
    <Timeline
      aria-label="구매 요청 처리 이력"
      style={{ width: '100%', maxWidth: 520 }}
      pending="구매팀 발주 처리 중"
      items={[
        { label: '2026.12.04 10:00', children: '구매 요청 등록 — 노트북 3대' },
        {
          label: '2026.12.04 11:20',
          children: '팀장 승인',
          color: 'success',
          statusText: '승인',
        },
        {
          label: '2026.12.04 15:45',
          children: '예산 확인 완료 — 2026년 IT 장비 예산',
        },
      ]}
    />
  );
}
`;function D(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:_,label:`대표 예제 코드`,children:(0,f.jsx)(g,{})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Timeline } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`처리 이력·결재 진행·배송 추적·변경 이력처럼 시간 순서로 일어난 일을 `,(0,f.jsx)(`code`,{children:`items`}),`에 순서대로 넣습니다. 정해진 단계 중 현재 위치를 보여 줄 때는 `,(0,f.jsx)(i,{to:`/docs/steps`,children:`Steps`}),`가 맞고, 실제로 일어난 기록을 쌓아 보여 줄 때는 Timeline이 맞습니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,f.jsx)(`p`,{children:`항목마다 점과 연결선이 붙습니다. 점 색은 기본 파란색입니다.`}),(0,f.jsx)(o,{code:y,label:`기본 예제 코드`,align:`start`,children:(0,f.jsx)(v,{})})]}),(0,f.jsxs)(c,{id:`label`,title:`날짜 열`,children:[(0,f.jsxs)(`p`,{children:[`항목에 `,(0,f.jsx)(`code`,{children:`label`}),`을 주면 왼쪽에 날짜 열이 생깁니다. 일시는 `,(0,f.jsx)(`code`,{children:`YYYY.MM.DD HH:mm`}),`로 적고, 숫자는 고정폭으로 맞춰 세로로 정렬됩니다. 열 너비는 CSS 변수 `,(0,f.jsx)(`code`,{children:`--kb-timeline-label-width`}),`(기본 132px)로 바꿉니다.`]}),(0,f.jsx)(o,{code:w,label:`날짜 열 예제 코드`,align:`start`,children:(0,f.jsx)(C,{})})]}),(0,f.jsxs)(c,{id:`approval`,title:`결재 진행`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`color`}),`로 승인(`,(0,f.jsx)(`code`,{children:`success`}),`)·반려(`,(0,f.jsx)(`code`,{children:`danger`}),`)·대기(`,(0,f.jsx)(`code`,{children:`warning`}),`)를 구분합니다. 색만으로는 상태를 알 수 없으므로 내용에 상태 글자를 쓰거나`,` `,(0,f.jsx)(`code`,{children:`statusText`}),`로 화면 낭독기용 상태를 함께 줍니다.`]}),(0,f.jsx)(o,{code:_,label:`결재 진행 예제 코드`,align:`start`,children:(0,f.jsx)(g,{})})]}),(0,f.jsxs)(c,{id:`pending`,title:`진행 중`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`pending`}),`에 문구를 주면 마지막에 진행 중 항목(속 빈 점)이 붙고, 그 앞 연결선이 점선이 됩니다.`]}),(0,f.jsx)(o,{code:E,label:`진행 중 예제 코드`,align:`start`,children:(0,f.jsx)(T,{})})]}),(0,f.jsxs)(c,{id:`inquiry`,title:`문의 처리 이력(최신순)`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`reverse`}),`로 최신 항목을 맨 위에 둡니다. 데이터는 시간 순서 그대로 넘기면 됩니다.`]}),(0,f.jsx)(o,{code:S,label:`문의 처리 이력 예제 코드`,align:`start`,children:(0,f.jsx)(x,{})})]})]}),(0,f.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`순서 목록(`,(0,f.jsx)(`code`,{children:`ol`}),`/`,(0,f.jsx)(`code`,{children:`li`}),`)으로 그립니다. 화면에 제목이 없으면 `,(0,f.jsx)(`code`,{children:`aria-label`}),`로 목록 이름(예: "결재 이력")을 줍니다.`]}),(0,f.jsxs)(`li`,{children:[`점과 연결선은 장식(`,(0,f.jsx)(`code`,{children:`aria-hidden`}),`)입니다. 상태는 `,(0,f.jsx)(`code`,{children:`statusText`}),`가 내용 앞에 숨은 글자로 읽힙니다. 예: "반려: 정하준 본부장".`]}),(0,f.jsx)(`li`,{children:`진행 중 항목은 "진행 중:"이 앞에 붙어 읽힙니다.`}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`mode="alternate"`}),`는 보기에만 좌우가 바뀌고 읽는 순서는 그대로입니다.`]})]})}),(0,f.jsxs)(s,{id:`api`,title:`API`,children:[(0,f.jsx)(c,{id:`api-timeline`,title:`Timeline`,children:(0,f.jsx)(l,{component:m,element:null})}),(0,f.jsx)(c,{id:`api-timelineitem`,title:`TimelineItem`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`children`}),`: 내용 · `,(0,f.jsx)(`code`,{children:`label`}),`: 날짜·시각 열 · `,(0,f.jsx)(`code`,{children:`key`}),`: React key`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`color`}),`: `,(0,f.jsx)(`code`,{children:`'primary' | 'success' | 'warning' | 'danger' | 'gray'`}),` (기본 primary)`]}),(0,f.jsxs)(`li`,{children:[(0,f.jsx)(`code`,{children:`statusText`}),`: 화면 낭독기용 상태 문구 · `,(0,f.jsx)(`code`,{children:`dot`}),`: 점 대신 넣을 아이콘 · `,(0,f.jsx)(`code`,{children:`pending`}),`: 진행 중 항목`]})]})})]})]})}export{D as default};