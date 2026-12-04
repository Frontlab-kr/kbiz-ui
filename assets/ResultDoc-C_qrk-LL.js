import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";var u={root:`kb-Result-root`,icon:`kb-Result-icon`,ssuccess:`kb-Result-ssuccess`,serror:`kb-Result-serror`,sinfo:`kb-Result-sinfo`,swarning:`kb-Result-swarning`,s403:`kb-Result-s403`,s404:`kb-Result-s404`,s500:`kb-Result-s500`,code:`kb-Result-code`,title:`kb-Result-title`,subTitle:`kb-Result-subTitle`,content:`kb-Result-content`,extra:`kb-Result-extra`},d=e(t(),1),f=r(),p={403:`접근 권한이 없습니다`,404:`페이지를 찾을 수 없습니다`,500:`서버에 오류가 발생했습니다`},m=(0,d.forwardRef)(function({status:e=`info`,title:t,subTitle:n,extra:r,icon:a,headingLevel:o=2,children:s,className:c,...l},d){let m=`h${o}`,g=t===void 0?p[e]:t,_=a===void 0?(0,f.jsx)(h,{status:e}):a;return(0,f.jsxs)(`div`,{ref:d,className:i(u.root,u[`s${e}`],c),...l,children:[_!=null&&(0,f.jsx)(`div`,{className:u.icon,"aria-hidden":`true`,children:_}),g!=null&&(0,f.jsx)(m,{className:u.title,children:g}),n!=null&&(0,f.jsx)(`div`,{className:u.subTitle,children:n}),s!=null&&(0,f.jsx)(`div`,{className:u.content,children:s}),r!=null&&(0,f.jsx)(`div`,{className:u.extra,children:r})]})});function h({status:e}){return e===`403`||e===`404`||e===`500`?(0,f.jsx)(`span`,{className:u.code,children:e}):(0,f.jsxs)(`svg`,{className:u.mark,viewBox:`0 0 56 56`,width:`56`,height:`56`,focusable:`false`,children:[(0,f.jsx)(`circle`,{cx:`28`,cy:`28`,r:`28`,fill:`currentColor`}),e===`success`&&(0,f.jsx)(`path`,{d:`m17 28.5 7.5 7.5L39.5 21`,fill:`none`,stroke:`#fff`,strokeWidth:`4`,strokeLinecap:`round`,strokeLinejoin:`round`}),e===`error`&&(0,f.jsx)(`path`,{d:`m20 20 16 16m0-16L20 36`,fill:`none`,stroke:`#fff`,strokeWidth:`4`,strokeLinecap:`round`}),e===`info`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`circle`,{cx:`28`,cy:`18.5`,r:`2.75`,fill:`#fff`}),(0,f.jsx)(`path`,{d:`M28 26v13`,stroke:`#fff`,strokeWidth:`4`,strokeLinecap:`round`})]}),e===`warning`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`path`,{d:`M28 16v14`,stroke:`#fff`,strokeWidth:`4`,strokeLinecap:`round`}),(0,f.jsx)(`circle`,{cx:`28`,cy:`38.5`,r:`2.75`,fill:`#fff`})]})]})}try{m.displayName=`Result`,m.__docgenInfo={description:`처리 결과·오류 화면. 저장 완료, 처리 실패, 권한 없음(403), 페이지 없음(404), 서버 오류(500)처럼
화면 하나 또는 큰 영역을 결과 안내로 채울 때 쓴다. 짧은 알림은 Toast, 화면 안의 고정 안내는 Alert를 쓴다.`,displayName:`Result`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Result/Result.tsx`,methods:[],props:{status:{defaultValue:{value:`info`},declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:"결과 종류. `403`·`404`·`500`은 큰 숫자를 보이고 제목을 주지 않으면 기본 문구를 쓴다.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{default:`'info'`},type:{name:`enum`,raw:`ResultStatus`,value:[{value:`"error"`},{value:`"warning"`},{value:`"info"`},{value:`"success"`},{value:`"403"`},{value:`"404"`},{value:`"500"`}]}},title:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:"제목(굵게). `403`·`404`·`500`은 기본 문구가 있다. `null`이면 숨긴다.",name:`title`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`ReactNode`}},subTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:`제목 아래 설명(예: 처리 건수, 다음에 할 일)`,name:`subTitle`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`ReactNode`}},extra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:`아래 버튼 영역(예: 목록으로, 다시 시도)`,name:`extra`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`ReactNode`}},icon:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:"상태 아이콘을 바꾼다. `null`이면 아이콘을 숨긴다. 아이콘은 장식(aria-hidden)이다.",name:`icon`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`ReactNode`}},headingLevel:{defaultValue:{value:2},declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:`제목의 heading 수준(h1~h6). 화면 구조에 맞춘다.`,name:`headingLevel`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{default:`2`},type:{name:`enum`,raw:`1 | 3 | 2 | 4 | 5 | 6`,value:[{value:`1`},{value:`3`},{value:`2`},{value:`4`},{value:`5`},{value:`6`}]}},role:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:"동작 결과로 화면 안에 새로 나타날 때 화면 낭독기가 바로 읽게 하려면 `status`(성공·안내) 또는 `alert`(오류)를 준다.\n페이지 전체가 결과 화면(404 등)이면 주지 않는다.",name:`role`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`AriaRole`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`}],description:`추가 내용(예: 오류 코드 상자, 처리 내역). 회색 면 상자 안에 보인다.`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Result/Result.tsx`,name:`ResultProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}function g(){let[e,t]=(0,d.useState)(1);return(0,f.jsx)(m,{status:`error`,role:`alert`,title:`전표를 저장하지 못했습니다`,subTitle:`ERP 연계 서버가 응답하지 않습니다. 잠시 후 다시 시도해 주세요. 계속 실패하면 오류 코드를 정보시스템팀에 알려 주세요.`,extra:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{children:`입력 화면으로`}),(0,f.jsx)(n,{type:`primary`,onClick:()=>t(e=>e+1),children:`다시 시도`})]}),children:(0,f.jsxs)(`dl`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`,gap:`4px 16px`,margin:0},children:[(0,f.jsx)(`dt`,{children:`오류 코드`}),(0,f.jsx)(`dd`,{style:{margin:0,fontFamily:`var(--kb-font-mono)`,color:`var(--kb-color-text)`},children:`ERP-TIMEOUT-504`}),(0,f.jsx)(`dt`,{children:`발생 시각`}),(0,f.jsx)(`dd`,{style:{margin:0,fontVariantNumeric:`tabular-nums`},children:`2026.12.05 14:32:08`}),(0,f.jsx)(`dt`,{children:`시도 횟수`}),(0,f.jsxs)(`dd`,{style:{margin:0,fontVariantNumeric:`tabular-nums`},children:[e,`회`]})]})})}var _=`import { Button, Result } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Failure() {
  const [tries, setTries] = useState(1);
  return (
    <Result
      status="error"
      // 저장 버튼을 누른 뒤 이 영역이 새로 나타나면 화면 낭독기가 바로 읽도록 role="alert"를 준다.
      role="alert"
      title="전표를 저장하지 못했습니다"
      subTitle="ERP 연계 서버가 응답하지 않습니다. 잠시 후 다시 시도해 주세요. 계속 실패하면 오류 코드를 정보시스템팀에 알려 주세요."
      extra={
        <>
          <Button>입력 화면으로</Button>
          <Button type="primary" onClick={() => setTries((n) => n + 1)}>
            다시 시도
          </Button>
        </>
      }
    >
      <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 16px', margin: 0 }}>
        <dt>오류 코드</dt>
        <dd style={{ margin: 0, fontFamily: 'var(--kb-font-mono)', color: 'var(--kb-color-text)' }}>ERP-TIMEOUT-504</dd>
        <dt>발생 시각</dt>
        <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>2026.12.05 14:32:08</dd>
        <dt>시도 횟수</dt>
        <dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>{tries}회</dd>
      </dl>
    </Result>
  );
}
`;function v(){return(0,f.jsx)(m,{status:`403`,subTitle:`인사 정보 조회는 인사팀 권한이 있어야 볼 수 있습니다. 권한이 필요하면 부서 관리자에게 신청하세요.`,extra:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{children:`이전 화면`}),(0,f.jsx)(n,{type:`primary`,children:`권한 신청`})]})})}var y=`import { Button, Result } from '@kbiz-ui/react';

export default function Forbidden() {
  return (
    <Result
      status="403"
      subTitle="인사 정보 조회는 인사팀 권한이 있어야 볼 수 있습니다. 권한이 필요하면 부서 관리자에게 신청하세요."
      extra={
        <>
          <Button>이전 화면</Button>
          <Button type="primary">권한 신청</Button>
        </>
      }
    />
  );
}
`;function b(){return(0,f.jsx)(m,{status:`404`,subTitle:`주소가 바뀌었거나 삭제된 메뉴입니다. 메뉴에서 다시 찾아 주세요.`,extra:(0,f.jsx)(n,{type:`primary`,children:`메인으로`})})}var x=`import { Button, Result } from '@kbiz-ui/react';

export default function NotFound() {
  return (
    <Result
      status="404"
      subTitle="주소가 바뀌었거나 삭제된 메뉴입니다. 메뉴에서 다시 찾아 주세요."
      extra={<Button type="primary">메인으로</Button>}
    />
  );
}
`;function S(){return(0,f.jsx)(m,{status:`500`,title:`일시적인 오류가 발생했습니다`,subTitle:`불편을 드려 죄송합니다. 잠시 후 새로 고침해 주세요.`,extra:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{children:`메인으로`}),(0,f.jsx)(n,{type:`primary`,onClick:()=>window.location.reload(),children:`새로 고침`})]})})}var C=`import { Button, Result } from '@kbiz-ui/react';

export default function ServerError() {
  return (
    <Result
      status="500"
      title="일시적인 오류가 발생했습니다"
      subTitle="불편을 드려 죄송합니다. 잠시 후 새로 고침해 주세요."
      extra={
        <>
          <Button>메인으로</Button>
          <Button type="primary" onClick={() => window.location.reload()}>
            새로 고침
          </Button>
        </>
      }
    />
  );
}
`;function w(){return(0,f.jsx)(m,{status:`success`,title:`거래처를 등록했습니다`,subTitle:`(주)한빛상사 · 거래처 코드 C-20261205-014`,extra:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{children:`목록으로`}),(0,f.jsx)(n,{type:`primary`,children:`상세 보기`})]})})}var T=`import { Button, Result } from '@kbiz-ui/react';

export default function Success() {
  return (
    <Result
      status="success"
      title="거래처를 등록했습니다"
      subTitle="(주)한빛상사 · 거래처 코드 C-20261205-014"
      extra={
        <>
          <Button>목록으로</Button>
          <Button type="primary">상세 보기</Button>
        </>
      }
    />
  );
}
`;function E(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:T,label:`대표 예제 코드`,children:(0,f.jsx)(w,{})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Result } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`저장 완료·처리 실패·권한 없음처럼 화면 하나 또는 큰 영역을 결과 안내로 채울 때 씁니다. `,(0,f.jsx)(`code`,{children:`status`}),`로 아이콘을 고르고, 제목·설명·버튼을 넣습니다. 잠깐 보였다 사라지는 알림은 Toast, 화면 안에 고정으로 두는 안내는 Alert를 씁니다.`]}),(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`403`}),`·`,(0,f.jsx)(`code`,{children:`404`}),`·`,(0,f.jsx)(`code`,{children:`500`}),`은 큰 숫자를 보이고, `,(0,f.jsx)(`code`,{children:`title`}),`을 주지 않으면 기본 문구(접근 권한이 없습니다 등)를 씁니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsx)(c,{id:`success`,title:`저장 완료`,children:(0,f.jsx)(o,{code:T,label:`저장 완료 예제 코드`,children:(0,f.jsx)(w,{})})}),(0,f.jsxs)(c,{id:`failure`,title:`처리 실패(오류 코드와 다시 시도)`,children:[(0,f.jsxs)(`p`,{children:[`오류 코드·발생 시각처럼 문의할 때 필요한 정보는 children으로 넣으면 회색 상자 안에 보입니다. 동작 뒤에 나타나는 결과이므로`,` `,(0,f.jsx)(`code`,{children:`role="alert"`}),`를 줍니다.`]}),(0,f.jsx)(o,{code:_,label:`처리 실패 예제 코드`,children:(0,f.jsx)(g,{})})]}),(0,f.jsx)(c,{id:`403`,title:`권한 없음(403)`,children:(0,f.jsx)(o,{code:y,label:`권한 없음 예제 코드`,children:(0,f.jsx)(v,{})})}),(0,f.jsx)(c,{id:`404`,title:`페이지 없음(404)`,children:(0,f.jsx)(o,{code:x,label:`페이지 없음 예제 코드`,children:(0,f.jsx)(b,{})})}),(0,f.jsxs)(c,{id:`500`,title:`서버 오류(500)`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`title`}),`을 주면 기본 문구 대신 씁니다.`]}),(0,f.jsx)(o,{code:C,label:`서버 오류 예제 코드`,children:(0,f.jsx)(S,{})})]})]}),(0,f.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`제목은 heading입니다(기본 `,(0,f.jsx)(`code`,{children:`h2`}),`). 결과가 페이지 전체라면 `,(0,f.jsxs)(`code`,{children:[`headingLevel=`,`{1}`]}),`처럼 화면 구조에 맞춥니다.`]}),(0,f.jsx)(`li`,{children:`상태 아이콘과 큰 숫자는 장식(aria-hidden)입니다. 뜻은 제목 글자로 전합니다.`}),(0,f.jsxs)(`li`,{children:[`저장 버튼을 누른 뒤처럼 결과가 화면 안에 새로 나타날 때는 `,(0,f.jsx)(`code`,{children:`role="status"`}),`(성공·안내) 또는 `,(0,f.jsx)(`code`,{children:`role="alert"`}),`(오류)를 주어 화면 낭독기가 바로 읽게 합니다. 페이지 전체가 결과 화면(404 등)이면 주지 않습니다.`]}),(0,f.jsx)(`li`,{children:`버튼은 다음 할 일(다시 시도, 목록으로)을 분명히 적고, 주요 동작 하나만 primary로 둡니다.`})]})}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(l,{component:m,element:`div`})})]})}export{E as default};