import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Segmented-BWacmY1r.js";import{Ivn as n,Nvn as r,dvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";import{t as d}from"./FormField-BWWF_SX6.js";var f=e(n(),1),p=r();function m(){let[e,n]=(0,f.useState)(`월`);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,justifyItems:`start`},children:[(0,p.jsx)(t,{"aria-label":`조회 단위`,options:[`일`,`주`,`월`,`분기`,`연`],value:e,onChange:n}),(0,p.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,p.jsx)(`code`,{children:e})]})]})}var h=`import { Segmented } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [unit, setUnit] = useState('월');
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <Segmented aria-label="조회 단위" options={['일', '주', '월', '분기', '연']} value={unit} onChange={setUnit} />
      <p style={{ margin: 0 }}>
        값: <code>{unit}</code>
      </p>
    </div>
  );
}
`,g=()=>(0,p.jsx)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,focusable:`false`,children:(0,p.jsx)(`path`,{d:`M2 3.5h10M2 7h10M2 10.5h10`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})}),_=()=>(0,p.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,focusable:`false`,children:[(0,p.jsx)(`rect`,{x:`2`,y:`2`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,p.jsx)(`rect`,{x:`8`,y:`2`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,p.jsx)(`rect`,{x:`2`,y:`8`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`}),(0,p.jsx)(`rect`,{x:`8`,y:`8`,width:`4`,height:`4`,rx:`1`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`})]});function v(){return(0,p.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`,flexWrap:`wrap`},children:[(0,p.jsx)(t,{"aria-label":`보기 방식`,options:[{value:`list`,label:`목록`,icon:(0,p.jsx)(g,{})},{value:`card`,label:`카드`,icon:(0,p.jsx)(_,{})}]}),(0,p.jsx)(t,{"aria-label":`보기 방식`,options:[{value:`list`,label:``,icon:(0,p.jsx)(g,{}),"aria-label":`목록 보기`},{value:`card`,label:``,icon:(0,p.jsx)(_,{}),"aria-label":`카드 보기`}]})]})}var y=`import { Segmented } from '@kbiz-ui/react';

const ListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <path d="M2 3.5h10M2 7h10M2 10.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const CardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="2" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="2" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <rect x="8" y="8" width="4" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export default function Icons() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '목록', icon: <ListIcon /> },
          { value: 'card', label: '카드', icon: <CardIcon /> },
        ]}
      />
      {/* 아이콘만 쓸 때는 선택지마다 aria-label을 준다 */}
      <Segmented
        aria-label="보기 방식"
        options={[
          { value: 'list', label: '', icon: <ListIcon />, 'aria-label': '목록 보기' },
          { value: 'card', label: '', icon: <CardIcon />, 'aria-label': '카드 보기' },
        ]}
      />
    </div>
  );
}
`,b=[`전체`,`진행`,`완료`,{label:`보류`,value:`보류`,disabled:!0}];function x(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,p.jsx)(t,{"aria-label":`작게`,size:`small`,options:b}),(0,p.jsx)(t,{"aria-label":`기본`,options:b}),(0,p.jsx)(t,{"aria-label":`크게`,size:`large`,options:b}),(0,p.jsx)(d,{label:`처리 상태 (block)`,children:(0,p.jsx)(t,{block:!0,options:b,defaultValue:`진행`})}),(0,p.jsx)(t,{"aria-label":`비활성`,options:b,disabled:!0})]})}var S=`import { FormField, Segmented } from '@kbiz-ui/react';

const options = ['전체', '진행', '완료', { label: '보류', value: '보류', disabled: true }];

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 360 }}>
      <Segmented aria-label="작게" size="small" options={options} />
      <Segmented aria-label="기본" options={options} />
      <Segmented aria-label="크게" size="large" options={options} />
      <FormField label="처리 상태 (block)">
        <Segmented block options={options} defaultValue="진행" />
      </FormField>
      <Segmented aria-label="비활성" options={options} disabled />
    </div>
  );
}
`;function C(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{code:h,label:`대표 예제 코드`,children:(0,p.jsx)(m,{})}),(0,p.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(a,{label:`가져오기 코드`,code:`import { Segmented } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`선택지 2~5개 중 하나를 버튼 묶음 모양으로 고릅니다. 조회 단위(일·주·월), 보기 방식(목록·카드), 그리드 위 상태 필터처럼 누르는 즉시 화면이 바뀌는 전환에 씁니다. 폼에서 값을 입력받는 용도라면 `,(0,p.jsx)(i,{to:`/docs/radio`,children:`Radio`}),`가 더 익숙합니다.`]}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`options`}),`는 문자열 배열이나 `,(0,p.jsx)(`code`,{children:`{ label, value, disabled, icon }`}),` 목록입니다. 값을 주지 않으면 첫 번째 선택지가 선택됩니다. `,(0,p.jsx)(`code`,{children:`onChange`}),`는 값을 받습니다.`]})]}),(0,p.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,p.jsx)(c,{id:`basic`,title:`기본`,children:(0,p.jsx)(o,{code:h,label:`기본 예제 코드`,children:(0,p.jsx)(m,{})})}),(0,p.jsxs)(c,{id:`icons`,title:`아이콘`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`icon`}),`을 주면 이름 앞에 붙습니다. 아이콘만 쓸 때는 선택지마다 `,(0,p.jsx)(`code`,{children:`aria-label`}),`로 이름을 줘야 합니다.`]}),(0,p.jsx)(o,{code:y,label:`아이콘 예제 코드`,children:(0,p.jsx)(v,{})})]}),(0,p.jsxs)(c,{id:`sizes`,title:`크기·꽉 채우기·비활성`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`block`}),`을 주면 부모 너비를 채우고 칸을 같은 너비로 나눕니다. FormField 안에서는 라벨이 묶음 이름이 됩니다.`]}),(0,p.jsx)(o,{code:S,label:`크기 예제 코드`,children:(0,p.jsx)(x,{})})]})]}),(0,p.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,p.jsxs)(`p`,{children:[`라디오 묶음과 같은 의미입니다. 묶음은 `,(0,p.jsx)(`code`,{children:`role="radiogroup"`}),`, 칸은 `,(0,p.jsx)(`code`,{children:`role="radio"`}),`와 `,(0,p.jsx)(`code`,{children:`aria-checked`}),`로 선택 여부를 알립니다.`]}),(0,p.jsx)(l,{rows:[[`Tab`,`묶음으로 들어갑니다. 선택된 칸에 포커스가 가고, 다시 Tab을 누르면 묶음을 빠져나갑니다.`],[`← → ↑ ↓`,`이전·다음 칸으로 옮기며 바로 선택합니다. 끝에서는 처음으로 돌아갑니다.`],[`Home / End`,`첫 칸·마지막 칸을 선택합니다.`],[`Space / Enter`,`포커스된 칸을 선택합니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`비활성 칸은 방향키 이동에서 건너뜁니다.`}),(0,p.jsx)(`li`,{children:`선택된 칸은 흰 바탕·굵은 글씨로 구분하고, 글자색 대비는 4.5:1 이상입니다.`})]})]}),(0,p.jsx)(s,{id:`api`,title:`API`,children:(0,p.jsx)(u,{component:t,element:null})})]})}export{C as default};