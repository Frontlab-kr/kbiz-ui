import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,DR as n,Ivn as r,Mvn as i,Nvn as a,Pvn as o,lln as s,pN as c}from"./index-BxVuiEI_.js";import{t as l}from"./CodeBlock-DwlOXqPB.js";import{t as u}from"./Demo-Cm1eP0ie.js";import{n as d,r as f}from"./DocPage-CAHIGnGl.js";import{t as p}from"./PropsTable-B0MEPH69.js";import{t as m}from"./FormField-BWWF_SX6.js";import{t as h}from"./Input-BSSgULh0.js";var g={horizontal:`kb-Divider-horizontal`,vertical:`kb-Divider-vertical`,withText:`kb-Divider-withText`,left:`kb-Divider-left`,text:`kb-Divider-text`,dashed:`kb-Divider-dashed`},_=e(r(),1),v=a(),y=(0,_.forwardRef)(function({type:e=`horizontal`,orientation:t=`center`,dashed:n=!1,children:r,className:i,style:a},s){return e===`vertical`?(0,v.jsx)(`span`,{ref:s,role:`separator`,"aria-orientation":`vertical`,className:o(g.vertical,n&&g.dashed,i),style:a}):r==null?(0,v.jsx)(`div`,{ref:s,role:`separator`,className:o(g.horizontal,n&&g.dashed,i),style:a}):(0,v.jsx)(`div`,{ref:s,className:o(g.withText,t===`left`&&g.left,n&&g.dashed,i),style:a,children:(0,v.jsx)(`span`,{className:g.text,children:r})})});try{y.displayName=`Divider`,y.__docgenInfo={description:`구분선. 폼 영역을 나누거나(글자 포함), 버튼 묶음 사이에 세로 줄을 넣는다.`,displayName:`Divider`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Divider/Divider.tsx`,methods:[],props:{type:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:"방향. `vertical`은 버튼·링크 사이에 끼우는 세로 줄이다.",name:`type`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},orientation:{defaultValue:{value:`center`},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:`가로 구분선 가운데 글자 위치.`,name:`orientation`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{default:`'center'`},type:{name:`enum`,raw:`"left" | "center"`,value:[{value:`"left"`},{value:`"center"`}]}},dashed:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:`점선`,name:`dashed`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:"가로 구분선에 넣을 글자. 글자가 있으면 줄은 장식으로 숨기고 글자만 읽힌다.\n영역 제목이면 `<h3>` 같은 제목 요소를 넣는다.",name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function b(){return(0,v.jsxs)(`article`,{style:{width:`100%`,maxWidth:480},children:[(0,v.jsx)(`h3`,{style:{margin:`0 0 6px`,fontWeight:700},children:`[공지] 2026년 연말정산 서류 제출 안내`}),(0,v.jsxs)(`p`,{style:{margin:0,color:`var(--kb-color-text-secondary)`,fontVariantNumeric:`tabular-nums`},children:[(0,v.jsx)(`span`,{children:`인사팀 김민준`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(`span`,{children:`2026.12.04(금)`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(`span`,{children:`조회 1,284`})]})]})}var x=`import { Divider } from '@kbiz-ui/react';

/** 게시글·문서 머리글의 작성 정보. 짧은 항목 사이에 세로 줄을 넣는다. */
export default function Meta() {
  return (
    <article style={{ width: '100%', maxWidth: 480 }}>
      <h3 style={{ margin: '0 0 6px', fontWeight: 700 }}>[공지] 2026년 연말정산 서류 제출 안내</h3>
      <p style={{ margin: 0, color: 'var(--kb-color-text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
        <span>인사팀 김민준</span>
        <Divider type="vertical" />
        <span>2026.12.04(금)</span>
        <Divider type="vertical" />
        <span>조회 1,284</span>
      </p>
    </article>
  );
}
`,S=e=>`${e.toLocaleString(`ko-KR`)}원`,C=183e4,w=C/10,T={display:`flex`,justifyContent:`space-between`},E={display:`grid`,gap:4,margin:0};function D(){return(0,v.jsxs)(`div`,{style:{width:280,padding:16,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-muted)`,fontVariantNumeric:`tabular-nums`},children:[(0,v.jsxs)(`dl`,{style:E,children:[(0,v.jsxs)(`div`,{style:T,children:[(0,v.jsx)(`dt`,{children:`공급가액`}),(0,v.jsx)(`dd`,{style:{margin:0},children:S(C)})]}),(0,v.jsxs)(`div`,{style:T,children:[(0,v.jsx)(`dt`,{children:`부가세`}),(0,v.jsx)(`dd`,{style:{margin:0},children:S(w)})]})]}),(0,v.jsx)(y,{dashed:!0}),(0,v.jsx)(`dl`,{style:E,children:(0,v.jsxs)(`div`,{style:{...T,fontWeight:700},children:[(0,v.jsx)(`dt`,{children:`합계`}),(0,v.jsx)(`dd`,{style:{margin:0},children:S(2013e3)})]})})]})}var O=`import { Divider } from '@kbiz-ui/react';

const won = (n: number) => \`\${n.toLocaleString('ko-KR')}원\`;
const supply = 1830000;
const vat = supply / 10;

const row = { display: 'flex', justifyContent: 'space-between' } as const;
const dl = { display: 'grid', gap: 4, margin: 0 } as const;

/** 금액 요약. 항목과 합계 사이를 점선으로 나눈다. (dl 안에는 구분선을 넣을 수 없어 목록을 둘로 나눈다.) */
export default function Summary() {
  return (
    <div
      style={{
        width: 280,
        padding: 16,
        borderRadius: 'var(--kb-radius-lg)',
        background: 'var(--kb-color-bg-muted)',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <dl style={dl}>
        <div style={row}>
          <dt>공급가액</dt>
          <dd style={{ margin: 0 }}>{won(supply)}</dd>
        </div>
        <div style={row}>
          <dt>부가세</dt>
          <dd style={{ margin: 0 }}>{won(vat)}</dd>
        </div>
      </dl>
      <Divider dashed />
      <dl style={dl}>
        <div style={{ ...row, fontWeight: 700 }}>
          <dt>합계</dt>
          <dd style={{ margin: 0 }}>{won(supply + vat)}</dd>
        </div>
      </dl>
    </div>
  );
}
`;function k(){return(0,v.jsxs)(`div`,{style:{width:360},children:[(0,v.jsx)(y,{orientation:`left`,children:(0,v.jsx)(`h3`,{children:`기본 정보`})}),(0,v.jsx)(m,{label:`거래처명`,layout:`horizontal`,children:(0,v.jsx)(h,{})}),(0,v.jsx)(y,{orientation:`left`,children:(0,v.jsx)(`h3`,{children:`담당자`})}),(0,v.jsx)(m,{label:`이름`,layout:`horizontal`,children:(0,v.jsx)(h,{})}),(0,v.jsx)(y,{dashed:!0}),(0,v.jsx)(`p`,{style:{margin:0},children:`가운데 글자는 orientation을 주지 않으면 됩니다.`}),(0,v.jsx)(y,{children:`또는`})]})}var A=`import { Divider, FormField, Input } from '@kbiz-ui/react';

export default function Text() {
  return (
    <div style={{ width: 360 }}>
      <Divider orientation="left">
        <h3>기본 정보</h3>
      </Divider>
      <FormField label="거래처명" layout="horizontal">
        <Input />
      </FormField>
      <Divider orientation="left">
        <h3>담당자</h3>
      </Divider>
      <FormField label="이름" layout="horizontal">
        <Input />
      </FormField>
      <Divider dashed />
      <p style={{ margin: 0 }}>가운데 글자는 orientation을 주지 않으면 됩니다.</p>
      <Divider>또는</Divider>
    </div>
  );
}
`;function j(){return(0,v.jsxs)(`div`,{role:`toolbar`,"aria-label":`거래처 목록 도구`,style:{display:`flex`,alignItems:`center`,gap:4,flexWrap:`wrap`},children:[(0,v.jsxs)(`span`,{style:{marginRight:`auto`,fontVariantNumeric:`tabular-nums`},children:[`총 `,(0,v.jsx)(`strong`,{children:`128`}),`건`]}),(0,v.jsx)(i,{size:`small`,icon:(0,v.jsx)(t,{size:16}),children:`행 추가`}),(0,v.jsx)(i,{size:`small`,icon:(0,v.jsx)(c,{size:16}),children:`행 삭제`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(i,{size:`small`,icon:(0,v.jsx)(s,{size:16}),children:`엑셀 업로드`}),(0,v.jsx)(i,{size:`small`,icon:(0,v.jsx)(n,{size:16}),children:`엑셀 다운로드`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(i,{size:`small`,type:`primary`,children:`저장`})]})}var M=`import { Button, Divider } from '@kbiz-ui/react';
import { Add, Delete, Download, Upload } from '@kbiz-ui/icons';

/** 그리드 위 도구 영역. 성격이 다른 버튼 묶음(행 편집 / 엑셀 / 저장) 사이에 세로 줄을 넣는다. */
export default function Toolbar() {
  return (
    <div role="toolbar" aria-label="거래처 목록 도구" style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
      <span style={{ marginRight: 'auto', fontVariantNumeric: 'tabular-nums' }}>
        총 <strong>128</strong>건
      </span>
      <Button size="small" icon={<Add size={16} />}>
        행 추가
      </Button>
      <Button size="small" icon={<Delete size={16} />}>
        행 삭제
      </Button>
      <Divider type="vertical" />
      <Button size="small" icon={<Upload size={16} />}>
        엑셀 업로드
      </Button>
      <Button size="small" icon={<Download size={16} />}>
        엑셀 다운로드
      </Button>
      <Divider type="vertical" />
      <Button size="small" type="primary">
        저장
      </Button>
    </div>
  );
}
`;function N(){return(0,v.jsxs)(`p`,{style:{margin:0},children:[(0,v.jsx)(`a`,{href:`#vertical`,children:`수정`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(`a`,{href:`#vertical`,children:`삭제`}),(0,v.jsx)(y,{type:`vertical`}),(0,v.jsx)(`a`,{href:`#vertical`,children:`이력 보기`})]})}var P=`import { Divider } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <p style={{ margin: 0 }}>
      <a href="#vertical">수정</a>
      <Divider type="vertical" />
      <a href="#vertical">삭제</a>
      <Divider type="vertical" />
      <a href="#vertical">이력 보기</a>
    </p>
  );
}
`;function F(){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(u,{code:A,label:`글자 구분선 예제 코드`,children:(0,v.jsx)(k,{})}),(0,v.jsxs)(d,{id:`usage`,title:`사용법`,children:[(0,v.jsx)(l,{label:`가져오기 코드`,code:`import { Divider } from '@kbiz-ui/react';`}),(0,v.jsx)(`p`,{children:`폼 영역을 나누거나, 링크·버튼 사이에 세로 줄을 넣습니다.`})]}),(0,v.jsxs)(d,{id:`examples`,title:`예제`,children:[(0,v.jsxs)(f,{id:`text`,title:`글자가 있는 구분선`,children:[(0,v.jsxs)(`p`,{children:[(0,v.jsx)(`code`,{children:`children`}),`으로 글자를 넣고 `,(0,v.jsx)(`code`,{children:`orientation="left"`}),`로 왼쪽에 붙입니다. 영역 제목이면 제목 요소(`,(0,v.jsx)(`code`,{children:`h3`}),` 등)를 넣습니다.`]}),(0,v.jsx)(u,{code:A,label:`글자 구분선 예제 코드`,children:(0,v.jsx)(k,{})})]}),(0,v.jsx)(f,{id:`vertical`,title:`세로 구분선`,children:(0,v.jsx)(u,{code:P,label:`세로 구분선 예제 코드`,children:(0,v.jsx)(N,{})})}),(0,v.jsxs)(f,{id:`toolbar`,title:`그리드 도구 영역`,children:[(0,v.jsxs)(`p`,{children:[`성격이 다른 버튼 묶음(행 편집 · 엑셀 · 저장) 사이에 세로 구분선을 넣어 묶음을 나눕니다. 버튼 묶음은 `,(0,v.jsx)(`code`,{children:`role="toolbar"`}),`와 이름을 줍니다.`]}),(0,v.jsx)(u,{code:M,label:`도구 영역 예제 코드`,align:`start`,children:(0,v.jsx)(j,{})})]}),(0,v.jsxs)(f,{id:`meta`,title:`작성 정보`,children:[(0,v.jsx)(`p`,{children:`작성자 · 작성일 · 조회수처럼 짧은 정보를 한 줄에 늘어놓을 때 세로 줄로 나눕니다.`}),(0,v.jsx)(u,{code:x,label:`작성 정보 예제 코드`,align:`start`,children:(0,v.jsx)(b,{})})]}),(0,v.jsxs)(f,{id:`summary`,title:`금액 요약 점선`,children:[(0,v.jsxs)(`p`,{children:[(0,v.jsx)(`code`,{children:`dashed`}),`는 합계처럼 같은 영역 안을 가볍게 나눌 때 씁니다. `,(0,v.jsx)(`code`,{children:`dl`}),` 안에는 구분선을 넣을 수 없으므로 목록을 둘로 나눠 그 사이에 둡니다.`]}),(0,v.jsx)(u,{code:O,label:`금액 요약 예제 코드`,align:`start`,children:(0,v.jsx)(D,{})})]})]}),(0,v.jsx)(d,{id:`accessibility`,title:`접근성`,children:(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[`글자가 없는 구분선은 `,(0,v.jsx)(`code`,{children:`role="separator"`}),`입니다. 세로 구분선은 `,(0,v.jsx)(`code`,{children:`aria-orientation="vertical"`}),`을 함께 둡니다.`]}),(0,v.jsx)(`li`,{children:`글자가 있으면 separator 역할을 주지 않습니다. separator의 자식은 화면 낭독기가 읽지 않으므로, 글자가 그대로 읽히도록 줄만 장식으로 그립니다.`}),(0,v.jsx)(`li`,{children:`구분선은 포커스를 받지 않습니다. 툴바 안에 넣어도 Tab 순서에 영향이 없습니다.`}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`code`,{children:`ul`}),`·`,(0,v.jsx)(`code`,{children:`ol`}),`·`,(0,v.jsx)(`code`,{children:`dl`}),`·`,(0,v.jsx)(`code`,{children:`table`}),`의 바로 안에는 넣지 않습니다. 목록 구조가 깨지므로 목록을 나누거나 목록 바깥에 둡니다.`]})]})}),(0,v.jsx)(d,{id:`api`,title:`API`,children:(0,v.jsx)(p,{component:y,element:null})})]})}export{F as default};