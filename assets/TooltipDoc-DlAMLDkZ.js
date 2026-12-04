import{n as e,t}from"./FormField-BWWF_SX6.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a,t as o}from"./DocPage-CAHIGnGl.js";import{t as s}from"./PropsTable-B0MEPH69.js";import{Mvn as c,Nvn as l}from"./index-BxVuiEI_.js";import{t as u}from"./NumberInput-DC4fGqeb.js";var d=l();function f(){return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,d.jsx)(e,{title:`조회 결과를 엑셀 파일로 내려받습니다.`,children:(0,d.jsx)(c,{children:`엑셀`})}),(0,d.jsx)(e,{title:`마지막 조회 조건으로 다시 조회합니다.`,children:(0,d.jsx)(c,{children:`새로 고침`})})]})}var p=`import { Button, Tooltip } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tooltip title="조회 결과를 엑셀 파일로 내려받습니다.">
        <Button>엑셀</Button>
      </Tooltip>
      <Tooltip title="마지막 조회 조건으로 다시 조회합니다.">
        <Button>새로 고침</Button>
      </Tooltip>
    </div>
  );
}
`;function m(){return(0,d.jsx)(`div`,{style:{maxWidth:320},children:(0,d.jsx)(t,{label:(0,d.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:4},children:[`여신 한도`,(0,d.jsx)(e,{title:`거래처에 외상으로 줄 수 있는 최대 금액입니다. 0이면 한도가 없습니다.`,children:(0,d.jsx)(`button`,{type:`button`,"aria-label":`여신 한도 설명`,style:{width:18,height:18,padding:0,border:`1px solid currentColor`,borderRadius:`50%`,background:`none`,color:`inherit`,font:`inherit`,fontSize:11,lineHeight:1,cursor:`help`},children:`?`})})]}),children:(0,d.jsx)(u,{min:0,suffix:`원`})})})}var h=`import { FormField, NumberInput, Tooltip } from '@kbiz-ui/react';

export default function Help() {
  return (
    <div style={{ maxWidth: 320 }}>
      <FormField
        label={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            여신 한도
            <Tooltip title="거래처에 외상으로 줄 수 있는 최대 금액입니다. 0이면 한도가 없습니다.">
              <button
                type="button"
                aria-label="여신 한도 설명"
                style={{ width: 18, height: 18, padding: 0, border: '1px solid currentColor', borderRadius: '50%', background: 'none', color: 'inherit', font: 'inherit', fontSize: 11, lineHeight: 1, cursor: 'help' }}
              >
                ?
              </button>
            </Tooltip>
          </span>
        }
      >
        <NumberInput min={0} suffix="원" />
      </FormField>
    </div>
  );
}
`;function g(){return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,d.jsx)(e,{title:`위`,placement:`top`,children:(0,d.jsx)(c,{children:`top`})}),(0,d.jsx)(e,{title:`아래`,placement:`bottom`,children:(0,d.jsx)(c,{children:`bottom`})}),(0,d.jsx)(e,{title:`왼쪽`,placement:`left`,children:(0,d.jsx)(c,{children:`left`})}),(0,d.jsx)(e,{title:`오른쪽`,placement:`right`,children:(0,d.jsx)(c,{children:`right`})})]})}var _=`import { Button, Tooltip } from '@kbiz-ui/react';

export default function Placement() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Tooltip title="위" placement="top">
        <Button>top</Button>
      </Tooltip>
      <Tooltip title="아래" placement="bottom">
        <Button>bottom</Button>
      </Tooltip>
      <Tooltip title="왼쪽" placement="left">
        <Button>left</Button>
      </Tooltip>
      <Tooltip title="오른쪽" placement="right">
        <Button>right</Button>
      </Tooltip>
    </div>
  );
}
`;function v(){return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,d.jsx)(e,{title:`마감된 전표는 삭제할 수 없습니다`,children:(0,d.jsx)(c,{danger:!0,disabled:!0,children:`삭제`})}),(0,d.jsx)(`span`,{style:{fontSize:13},children:`마감된 전표는 삭제할 수 없습니다.`})]})}var y=`import { Button, Tooltip } from '@kbiz-ui/react';

export default function Disabled() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Tooltip title="마감된 전표는 삭제할 수 없습니다">
        <Button danger disabled>
          삭제
        </Button>
      </Tooltip>
      <span style={{ fontSize: 13 }}>마감된 전표는 삭제할 수 없습니다.</span>
    </div>
  );
}
`;function b(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{code:p,label:`대표 예제 코드`,children:(0,d.jsx)(f,{})}),(0,d.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(n,{label:`가져오기 코드`,code:`import { Tooltip } from '@kbiz-ui/react';`}),(0,d.jsxs)(`p`,{children:[`말풍선을 띄울 요소 하나를 감싸고 `,(0,d.jsx)(`code`,{children:`title`}),`에 내용을 줍니다. 감싸는 요소는 포커스를 받을 수 있어야 합니다(버튼·링크). 그래야 키보드 사용자도 말풍선을 볼 수 있습니다.`]})]}),(0,d.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,d.jsxs)(a,{id:`basic`,title:`기본`,children:[(0,d.jsx)(`p`,{children:`마우스를 올리거나 Tab으로 포커스해 보세요.`}),(0,d.jsx)(r,{code:p,label:`기본 예제 코드`,children:(0,d.jsx)(f,{})})]}),(0,d.jsxs)(a,{id:`placement`,title:`위치`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`placement`}),`로 위치를 정합니다. 화면 끝이라 공간이 없으면 반대쪽으로 바뀝니다.`]}),(0,d.jsx)(r,{code:_,label:`위치 예제 코드`,children:(0,d.jsx)(g,{})})]}),(0,d.jsxs)(a,{id:`help`,title:`입력 항목 설명`,children:[(0,d.jsx)(`p`,{children:`라벨 옆 도움말 버튼에 씁니다. 버튼에는 무엇을 설명하는지 이름을 줍니다.`}),(0,d.jsx)(r,{code:h,label:`입력 항목 설명 예제 코드`,children:(0,d.jsx)(m,{})})]}),(0,d.jsxs)(a,{id:`disabled`,title:`비활성 버튼`,children:[(0,d.jsxs)(`p`,{children:[`비활성 버튼은 마우스 이벤트를 받지 않으므로 바깥에 `,(0,d.jsx)(`code`,{children:`span`}),`을 둘러 말풍선을 띄웁니다. 비활성 버튼은 키보드로 포커스할 수 없으니 막힌 이유는 화면에도 글로 남깁니다. `,(0,d.jsxs)(`code`,{children:[`arrow=`,`{false}`]}),`로 꼬리를 끄고, `,(0,d.jsx)(`code`,{children:`disabled`}),`로 말풍선을 끕니다.`]}),(0,d.jsx)(r,{code:y,label:`비활성 버튼 예제 코드`,children:(0,d.jsx)(v,{})})]})]}),(0,d.jsxs)(i,{id:`accessibility`,title:`접근성`,children:[(0,d.jsxs)(`p`,{children:[`말풍선 내용은 `,(0,d.jsx)(`code`,{children:`role="tooltip"`}),`이며 트리거의 설명(`,(0,d.jsx)(`code`,{children:`aria-describedby`}),`)으로 연결됩니다. 트리거의 이름을 대신하지 않으므로 아이콘만 있는 버튼에는 `,(0,d.jsx)(`code`,{children:`aria-label`}),`을 따로 줍니다.`]}),(0,d.jsx)(o,{rows:[[`Tab`,`트리거에 포커스하면 말풍선이 뜹니다.`],[`Esc`,`말풍선을 닫습니다.`]]}),(0,d.jsxs)(`ul`,{children:[(0,d.jsx)(`li`,{children:`터치 기기에서는 말풍선이 보이지 않으므로 꼭 필요한 정보는 화면에 직접 씁니다.`}),(0,d.jsx)(`li`,{children:`마우스를 말풍선 위로 옮겨도 닫히지 않아 확대 사용자도 읽을 수 있습니다.`})]})]}),(0,d.jsx)(i,{id:`api`,title:`API`,children:(0,d.jsx)(s,{component:e,element:null})})]})}export{b as default};