import{D as e,E as t,M as n,k as r}from"./index-DXQk-iWm.js";import{t as i}from"./CodeBlock-BH7WoZxT.js";import{t as a}from"./Demo-B2TfUjEN.js";import{n as o,r as s}from"./DocPage-BsOCh5pe.js";import{t as c}from"./PropsTable-DhWz6E_a.js";import{t as l}from"./FormField-BJ82M1Ky.js";import{t as u}from"./Input-42cWgrPv.js";var d={horizontal:`kb-Divider-horizontal`,vertical:`kb-Divider-vertical`,withText:`kb-Divider-withText`,left:`kb-Divider-left`,text:`kb-Divider-text`,dashed:`kb-Divider-dashed`},f=n(r(),1),p=t(),m=(0,f.forwardRef)(function({type:t=`horizontal`,orientation:n=`center`,dashed:r=!1,children:i,className:a,style:o},s){return t===`vertical`?(0,p.jsx)(`span`,{ref:s,role:`separator`,"aria-orientation":`vertical`,className:e(d.vertical,r&&d.dashed,a),style:o}):i==null?(0,p.jsx)(`div`,{ref:s,role:`separator`,className:e(d.horizontal,r&&d.dashed,a),style:o}):(0,p.jsx)(`div`,{ref:s,className:e(d.withText,n===`left`&&d.left,r&&d.dashed,a),style:o,children:(0,p.jsx)(`span`,{className:d.text,children:i})})});try{m.displayName=`Divider`,m.__docgenInfo={description:`구분선. 폼 영역을 나누거나(글자 포함), 버튼 묶음 사이에 세로 줄을 넣는다.`,displayName:`Divider`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Divider/Divider.tsx`,methods:[],props:{type:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:"방향. `vertical`은 버튼·링크 사이에 끼우는 세로 줄이다.",name:`type`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},orientation:{defaultValue:{value:`center`},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:`가로 구분선 가운데 글자 위치.`,name:`orientation`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{default:`'center'`},type:{name:`enum`,raw:`"left" | "center"`,value:[{value:`"left"`},{value:`"center"`}]}},dashed:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:`점선`,name:`dashed`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:"가로 구분선에 넣을 글자. 글자가 있으면 줄은 장식으로 숨기고 글자만 읽힌다.\n영역 제목이면 `<h3>` 같은 제목 요소를 넣는다.",name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Divider/Divider.tsx`,name:`DividerProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function h(){return(0,p.jsxs)(`div`,{style:{width:360},children:[(0,p.jsx)(m,{orientation:`left`,children:(0,p.jsx)(`h3`,{children:`기본 정보`})}),(0,p.jsx)(l,{label:`거래처명`,layout:`horizontal`,children:(0,p.jsx)(u,{})}),(0,p.jsx)(m,{orientation:`left`,children:(0,p.jsx)(`h3`,{children:`담당자`})}),(0,p.jsx)(l,{label:`이름`,layout:`horizontal`,children:(0,p.jsx)(u,{})}),(0,p.jsx)(m,{dashed:!0}),(0,p.jsx)(`p`,{style:{margin:0},children:`가운데 글자는 orientation을 주지 않으면 됩니다.`}),(0,p.jsx)(m,{children:`또는`})]})}var g=`import { Divider, FormField, Input } from '@kbiz-ui/react';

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
`;function _(){return(0,p.jsxs)(`p`,{style:{margin:0},children:[(0,p.jsx)(`a`,{href:`#vertical`,children:`수정`}),(0,p.jsx)(m,{type:`vertical`}),(0,p.jsx)(`a`,{href:`#vertical`,children:`삭제`}),(0,p.jsx)(m,{type:`vertical`}),(0,p.jsx)(`a`,{href:`#vertical`,children:`이력 보기`})]})}var v=`import { Divider } from '@kbiz-ui/react';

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
`;function y(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{code:g,label:`글자 구분선 예제 코드`,children:(0,p.jsx)(h,{})}),(0,p.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(i,{label:`가져오기 코드`,code:`import { Divider } from '@kbiz-ui/react';`}),(0,p.jsx)(`p`,{children:`폼 영역을 나누거나, 링크·버튼 사이에 세로 줄을 넣습니다.`})]}),(0,p.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,p.jsxs)(s,{id:`text`,title:`글자가 있는 구분선`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`children`}),`으로 글자를 넣고 `,(0,p.jsx)(`code`,{children:`orientation="left"`}),`로 왼쪽에 붙입니다. 영역 제목이면 제목 요소(`,(0,p.jsx)(`code`,{children:`h3`}),` 등)를 넣습니다.`]}),(0,p.jsx)(a,{code:g,label:`글자 구분선 예제 코드`,children:(0,p.jsx)(h,{})})]}),(0,p.jsx)(s,{id:`vertical`,title:`세로 구분선`,children:(0,p.jsx)(a,{code:v,label:`세로 구분선 예제 코드`,children:(0,p.jsx)(_,{})})})]}),(0,p.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsxs)(`li`,{children:[`글자가 없는 구분선은 `,(0,p.jsx)(`code`,{children:`role="separator"`}),`입니다. 세로 구분선은 `,(0,p.jsx)(`code`,{children:`aria-orientation="vertical"`}),`을 함께 둡니다.`]}),(0,p.jsx)(`li`,{children:`글자가 있으면 separator 역할을 주지 않습니다. separator의 자식은 화면 낭독기가 읽지 않으므로, 글자가 그대로 읽히도록 줄만 장식으로 그립니다.`})]})}),(0,p.jsx)(o,{id:`api`,title:`API`,children:(0,p.jsx)(c,{component:m,element:null})})]})}export{y as default};