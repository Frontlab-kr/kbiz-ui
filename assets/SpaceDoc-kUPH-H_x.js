import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";var u={root:`kb-Space-root`,vertical:`kb-Space-vertical`,wrap:`kb-Space-wrap`,block:`kb-Space-block`,"align-start":`kb-Space-align-start`,"align-center":`kb-Space-align-center`,"align-end":`kb-Space-align-end`,"align-baseline":`kb-Space-align-baseline`,"align-stretch":`kb-Space-align-stretch`,"justify-start":`kb-Space-justify-start`,"justify-center":`kb-Space-justify-center`,"justify-end":`kb-Space-justify-end`,"justify-between":`kb-Space-justify-between`,split:`kb-Space-split`},d=e(t(),1),f=r(),p={small:`var(--kb-space-xs)`,middle:`var(--kb-space-sm)`,large:`var(--kb-space-lg)`};function m({size:e=`middle`,direction:t=`horizontal`,align:n,justify:r,wrap:a=!1,block:o=!1,split:s,className:c,style:l,children:m,...h}){let g=d.Children.toArray(m).filter(e=>e!==``),_=typeof e==`number`?`${e}px`:p[e],v=n??(t===`horizontal`?`center`:void 0);return(0,f.jsx)(`div`,{...h,className:i(u.root,t===`vertical`&&u.vertical,a&&u.wrap,o&&u.block,v&&u[`align-${v}`],r&&u[`justify-${r}`],c),style:{...l,"--kb-space-gap":_},children:g.map((e,t)=>(0,f.jsxs)(d.Fragment,{children:[t>0&&s!=null&&(0,f.jsx)(`span`,{className:u.split,"aria-hidden":`true`,children:s}),e]},(0,d.isValidElement)(e)&&e.key!=null?e.key:t))})}try{m.displayName=`Space`,m.__docgenInfo={description:'버튼·입력 같은 요소를 일정한 간격으로 늘어놓는다.\n\n그리드 위 툴바, 폼 하단 버튼 줄처럼 간격을 매번 CSS로 주던 곳에 쓴다. 비어 있는 항목(`null`·`false`)은 건너뛴다.\n의미 없는 묶음이라 역할이 없는 `div`로 그린다. 버튼 묶음에 이름이 필요하면 `role="group"`과 `aria-label`을 준다.',displayName:`Space`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Space/Space.tsx`,methods:[],props:{size:{defaultValue:{value:`middle`},declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:"간격. `small` 4px · `middle` 6px · `large` 12px 또는 px 숫자.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{default:`'middle'`},type:{name:`SpaceSize`}},direction:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:`늘어놓는 방향.`,name:`direction`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},align:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:"교차축 정렬. 가로 배치면 기본이 `center`다.",name:`align`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{},type:{name:`enum`,raw:`"center" | "start" | "end" | "baseline" | "stretch"`,value:[{value:`"center"`},{value:`"start"`},{value:`"end"`},{value:`"baseline"`},{value:`"stretch"`}]}},justify:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:"주축 정렬. 툴바 버튼을 오른쪽에 몰 때 `end`.",name:`justify`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{},type:{name:`enum`,raw:`"center" | "start" | "end" | "between"`,value:[{value:`"center"`},{value:`"start"`},{value:`"end"`},{value:`"between"`}]}},wrap:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:`자리가 모자라면 다음 줄로 넘긴다.`,name:`wrap`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},block:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:`부모 너비를 꽉 채운다.`,name:`block`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{},type:{name:`boolean`}},split:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`}],description:"항목 사이에 넣을 요소(구분선 등). 장식이면 `aria-hidden`이 붙는다.",name:`split`,parent:{fileName:`kbiz-ui/packages/react/src/Space/Space.tsx`,name:`SpaceProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}function h(){return(0,f.jsxs)(m,{direction:`vertical`,size:`large`,children:[(0,f.jsxs)(m,{size:`small`,children:[(0,f.jsx)(n,{children:`small`}),(0,f.jsx)(n,{children:`4px`})]}),(0,f.jsxs)(m,{children:[(0,f.jsx)(n,{children:`middle`}),(0,f.jsx)(n,{children:`6px`})]}),(0,f.jsxs)(m,{size:`large`,children:[(0,f.jsx)(n,{children:`large`}),(0,f.jsx)(n,{children:`12px`})]}),(0,f.jsxs)(m,{size:24,children:[(0,f.jsx)(n,{children:`숫자`}),(0,f.jsx)(n,{children:`24px`})]})]})}var g=`import { Button, Space } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <Space direction="vertical" size="large">
      <Space size="small">
        <Button>small</Button>
        <Button>4px</Button>
      </Space>
      <Space>
        <Button>middle</Button>
        <Button>6px</Button>
      </Space>
      <Space size="large">
        <Button>large</Button>
        <Button>12px</Button>
      </Space>
      <Space size={24}>
        <Button>숫자</Button>
        <Button>24px</Button>
      </Space>
    </Space>
  );
}
`;function _(){return(0,f.jsxs)(m,{split:`|`,size:`middle`,children:[(0,f.jsx)(`a`,{href:`#split`,children:`공지사항`}),(0,f.jsx)(`a`,{href:`#split`,children:`사용 안내`}),(0,f.jsx)(`a`,{href:`#split`,children:`문의하기`})]})}var v=`import { Space } from '@kbiz-ui/react';

export default function Split() {
  return (
    <Space split="|" size="middle">
      <a href="#split">공지사항</a>
      <a href="#split">사용 안내</a>
      <a href="#split">문의하기</a>
    </Space>
  );
}
`;function y(){return(0,f.jsxs)(m,{block:!0,justify:`between`,wrap:!0,children:[(0,f.jsx)(`span`,{style:{fontWeight:600},children:`거래처 목록 (총 320건)`}),(0,f.jsxs)(m,{role:`group`,"aria-label":`목록 편집`,children:[(0,f.jsx)(n,{size:`small`,children:`행 추가`}),(0,f.jsx)(n,{size:`small`,danger:!0,children:`행 삭제`}),(0,f.jsx)(n,{size:`small`,children:`엑셀 다운로드`})]})]})}var b=`import { Button, Space } from '@kbiz-ui/react';

export default function Toolbar() {
  return (
    <Space block justify="between" wrap>
      <span style={{ fontWeight: 600 }}>거래처 목록 (총 320건)</span>
      <Space role="group" aria-label="목록 편집">
        <Button size="small">행 추가</Button>
        <Button size="small" danger>
          행 삭제
        </Button>
        <Button size="small">엑셀 다운로드</Button>
      </Space>
    </Space>
  );
}
`,x=`<Space>
  <Button type="primary">저장</Button>
  <Button>취소</Button>
</Space>`;function S(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{code:x,label:`대표 예제 코드`,children:(0,f.jsxs)(m,{children:[(0,f.jsx)(n,{type:`primary`,children:`저장`}),(0,f.jsx)(n,{children:`취소`})]})}),(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { Space } from '@kbiz-ui/react';`}),(0,f.jsxs)(`p`,{children:[`버튼·입력을 같은 간격으로 늘어놓습니다. 그리드 위 툴바, 폼 아래 버튼 줄처럼 간격을 매번 CSS로 주던 곳에 씁니다. `,(0,f.jsx)(`code`,{children:`null`}),`·`,(0,f.jsx)(`code`,{children:`false`}),` 항목은 건너뛰므로 권한에 따라 버튼을 빼도 간격이 어긋나지 않습니다.`]})]}),(0,f.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,f.jsxs)(c,{id:`toolbar`,title:`목록 툴바`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`block`}),`과 `,(0,f.jsx)(`code`,{children:`justify="between"`}),`으로 제목은 왼쪽, 버튼은 오른쪽에 둡니다. 좁아지면 `,(0,f.jsx)(`code`,{children:`wrap`}),`으로 다음 줄로 넘깁니다.`]}),(0,f.jsx)(o,{code:b,label:`목록 툴바 예제 코드`,align:`start`,children:(0,f.jsx)(y,{})})]}),(0,f.jsxs)(c,{id:`sizes`,title:`간격·방향`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`size`}),`는 `,(0,f.jsx)(`code`,{children:`small`}),`(4px)·`,(0,f.jsx)(`code`,{children:`middle`}),`(6px)·`,(0,f.jsx)(`code`,{children:`large`}),`(12px) 또는 px 숫자입니다. `,(0,f.jsx)(`code`,{children:`direction="vertical"`}),`은 세로로 쌓습니다.`]}),(0,f.jsx)(o,{code:g,label:`간격 예제 코드`,children:(0,f.jsx)(h,{})})]}),(0,f.jsxs)(c,{id:`split`,title:`구분 기호`,children:[(0,f.jsxs)(`p`,{children:[(0,f.jsx)(`code`,{children:`split`}),`은 항목 사이에만 들어가고, 장식이라 화면 낭독기는 읽지 않습니다.`]}),(0,f.jsx)(o,{code:v,label:`구분 기호 예제 코드`,children:(0,f.jsx)(_,{})})]})]}),(0,f.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`역할이 없는 `,(0,f.jsx)(`code`,{children:`div`}),`로 그립니다. 관련 버튼 묶음에 이름을 붙이려면 `,(0,f.jsx)(`code`,{children:`role="group"`}),`과 `,(0,f.jsx)(`code`,{children:`aria-label`}),`을 줍니다.`]}),(0,f.jsxs)(`li`,{children:[`화면에 보이는 순서와 Tab 순서가 같도록 `,(0,f.jsx)(`code`,{children:`flex-direction`}),`을 뒤집지 않습니다.`]})]})}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(l,{component:m,element:`div`})})]})}export{S as default};