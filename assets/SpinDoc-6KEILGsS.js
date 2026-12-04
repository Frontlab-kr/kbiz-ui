import{n as e}from"./Spin-g1ln1Hxd.js";import{E as t,M as n,T as r,i,k as a}from"./index-DXQk-iWm.js";import{t as o}from"./CodeBlock-BH7WoZxT.js";import{t as s}from"./Demo-B2TfUjEN.js";import{n as c,r as l}from"./DocPage-BsOCh5pe.js";import{t as u}from"./PropsTable-DhWz6E_a.js";import{t as d}from"./Descriptions-D63amX9q.js";var f=t();function p(){return(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:24},children:[(0,f.jsx)(e,{size:`small`}),(0,f.jsx)(e,{}),(0,f.jsx)(e,{size:`large`}),(0,f.jsx)(e,{tip:`조회 중입니다`})]})}var m=`import { Spin } from '@kbiz-ui/react';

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
`,h=n(a(),1);function g(){let[t,n]=(0,h.useState)(!1);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,f.jsx)(`div`,{children:(0,f.jsx)(r,{onClick:()=>{n(!0),setTimeout(()=>n(!1),1500)},loading:t,children:`다시 조회`})}),(0,f.jsx)(e,{spinning:t,delay:200,tip:`불러오는 중`,children:(0,f.jsx)(d,{"aria-label":`거래처 요약`,column:2,items:[{label:`거래처명`,children:`(주)한빛상사`},{label:`담당자`,children:`김민준`},{label:`미수금`,children:`3,200,000원`},{label:`최근 거래일`,children:`2026.12.03`}]})})]})}var _=`import { Button, Descriptions, Spin } from '@kbiz-ui/react';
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
`;function v(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{code:m,label:`대표 예제 코드`,children:(0,f.jsx)(p,{})}),(0,f.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(o,{label:`가져오기 코드`,code:`import { Spin } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`혼자 쓰면 회전 아이콘만, 내용을 감싸면 내용 위에 덮어 "불러오는 중"을 표시합니다. 버튼 안 로딩은 Button의 `,(0,f.jsx)(`code`,{children:`loading`}),`, 그리드는 DataGrid의 `,(0,f.jsx)(`code`,{children:`loading`}),`을 씁니다. 모양이 정해진 영역은 `,(0,f.jsx)(i,{to:`/docs/skeleton`,children:`Skeleton`}),`이 덜 어수선합니다.`]})]}),(0,f.jsx)(c,{id:`examples`,title:`예제`,children:(0,f.jsxs)(l,{id:`wrapper`,title:`내용 덮기`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`delay`}),`(ms)보다 빨리 끝나면 표시하지 않아 빠른 응답에서 화면이 깜박이지 않습니다. 덮는 동안 아래 내용은 클릭되지 않습니다.`]}),(0,f.jsx)(s,{code:_,label:`내용 덮기 예제 코드`,align:`start`,children:(0,f.jsx)(g,{})})]})}),(0,f.jsx)(c,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`표시되는 동안 `,(0,f.jsx)(`code`,{children:`role="status"`}),`로 "불러오는 중"(또는 `,(0,f.jsx)(`code`,{children:`tip`}),`)을 알립니다. 감싼 내용에는 `,(0,f.jsx)(`code`,{children:`aria-busy="true"`}),`를 답니다.`]}),(0,f.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 회전을 느리게 합니다.`})]})}),(0,f.jsx)(c,{id:`api`,title:`API`,children:(0,f.jsx)(u,{component:e,element:null})})]})}export{v as default};