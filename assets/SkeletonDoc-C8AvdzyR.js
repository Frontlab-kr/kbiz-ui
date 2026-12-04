import{t as e}from"./Spin-BysjnTqv.js";import{E as t,M as n,T as r,i,k as a}from"./index-cDs8Bd_N.js";import{t as o}from"./CodeBlock-Cou2sLg2.js";import{t as s}from"./Demo-B-jSWmGw.js";import{n as c,r as l}from"./DocPage-Bk6Ypg_Y.js";import{t as u}from"./PropsTable-TFjqyjjH.js";var d=t();function f(){return(0,d.jsx)(`div`,{style:{width:`100%`,maxWidth:420},children:(0,d.jsx)(e,{rows:3})})}var p=`import { Skeleton } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Skeleton rows={3} />
    </div>
  );
}
`,m=n(a(),1);function h(){let[t,n]=(0,m.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:420},children:[(0,d.jsx)(`div`,{children:(0,d.jsx)(r,{size:`small`,onClick:()=>n(e=>!e),children:t?`불러오기 끝내기`:`다시 불러오기`})}),(0,d.jsx)(e,{loading:t,rows:2,children:(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`strong`,{children:`공지`}),(0,d.jsx)(`p`,{style:{margin:`4px 0 0`},children:`12월 마감은 12월 26일(금)입니다. 거래처별 미수금을 확인해 주세요.`})]})})]})}var g=`import { Button, Skeleton } from '@kbiz-ui/react';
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
`;function _(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(s,{code:p,label:`대표 예제 코드`,children:(0,d.jsx)(f,{})}),(0,d.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(o,{label:`가져오기 코드`,code:`import { Skeleton } from '@kbiz-ui/react';`}),(0,d.jsxs)(`p`,{children:[`처음 불러오는 동안 내용 자리를 회색 막대로 잡아 둡니다. 다시 조회처럼 이미 내용이 있을 때는 `,(0,d.jsx)(i,{to:`/docs/spin`,children:`Spin`}),`으로 덮는 편이 낫습니다. `,(0,d.jsx)(`code`,{children:`loading`}),`이 `,(0,d.jsx)(`code`,{children:`false`}),`가 되면 `,(0,d.jsx)(`code`,{children:`children`}),`을 그립니다.`]})]}),(0,d.jsx)(c,{id:`examples`,title:`예제`,children:(0,d.jsx)(l,{id:`loaded`,title:`불러온 뒤 내용 보이기`,children:(0,d.jsx)(s,{code:g,label:`불러온 뒤 예제 코드`,align:`start`,children:(0,d.jsx)(h,{})})})}),(0,d.jsx)(c,{id:`accessibility`,title:`접근성`,children:(0,d.jsxs)(`ul`,{children:[(0,d.jsxs)(`li`,{children:[`막대는 화면 낭독기에서 숨기고, `,(0,d.jsx)(`code`,{children:`role="status"`}),`로 "불러오는 중"만 읽어 줍니다. 영역에는 `,(0,d.jsx)(`code`,{children:`aria-busy="true"`}),`를 답니다.`]}),(0,d.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 반짝이는 애니메이션을 끕니다.`})]})}),(0,d.jsx)(c,{id:`api`,title:`API`,children:(0,d.jsx)(u,{component:e,element:null})})]})}export{_ as default};