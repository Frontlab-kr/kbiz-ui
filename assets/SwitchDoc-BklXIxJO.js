import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-hbbor-jL.js";import{Ivn as n,Nvn as r,dvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";import{t as d}from"./FormField-BWWF_SX6.js";var f=e(n(),1),p=r();function m(){let[e,n]=(0,f.useState)(!0);return(0,p.jsxs)(t,{checked:e,onChange:n,children:[`메일 알림 `,e?`켜짐`:`꺼짐`]})}var h=`import { Switch } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [on, setOn] = useState(true);
  return (
    <Switch checked={on} onChange={setOn}>
      메일 알림 {on ? '켜짐' : '꺼짐'}
    </Switch>
  );
}
`;function g(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:420},children:[(0,p.jsx)(d,{label:`사용 여부`,layout:`horizontal`,children:(0,p.jsx)(t,{defaultChecked:!0})}),(0,p.jsx)(d,{label:`전자결재 연동`,layout:`horizontal`,help:`관리자만 바꿀 수 있습니다.`,disabled:!0,children:(0,p.jsx)(t,{})})]})}var _=`import { FormField, Switch } from '@kbiz-ui/react';

export default function Field() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <FormField label="사용 여부" layout="horizontal">
        <Switch defaultChecked />
      </FormField>
      <FormField label="전자결재 연동" layout="horizontal" help="관리자만 바꿀 수 있습니다." disabled>
        <Switch />
      </FormField>
    </div>
  );
}
`;function v(){return(0,p.jsxs)(`div`,{style:{display:`flex`,gap:24,alignItems:`center`,flexWrap:`wrap`},children:[(0,p.jsx)(t,{defaultChecked:!0,children:`기본`}),(0,p.jsx)(t,{size:`small`,defaultChecked:!0,children:`작게`}),(0,p.jsx)(t,{disabled:!0,children:`비활성`}),(0,p.jsx)(t,{disabled:!0,defaultChecked:!0,children:`켜짐 비활성`})]})}var y=`import { Switch } from '@kbiz-ui/react';

export default function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <Switch defaultChecked>기본</Switch>
      <Switch size="small" defaultChecked>
        작게
      </Switch>
      <Switch disabled>비활성</Switch>
      <Switch disabled defaultChecked>
        켜짐 비활성
      </Switch>
    </div>
  );
}
`;function b(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{code:_,label:`설정 폼 예제 코드`,children:(0,p.jsx)(g,{})}),(0,p.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(a,{label:`가져오기 코드`,code:`import { Switch } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`누르는 즉시 적용되는 설정에 씁니다. 저장 버튼을 눌러야 반영되는 폼 항목은 `,(0,p.jsx)(i,{to:`/docs/checkbox`,children:`Checkbox`}),`가 더 알맞습니다.`,` `,(0,p.jsx)(`code`,{children:`onChange`}),`는 켜짐 여부(`,(0,p.jsx)(`code`,{children:`boolean`}),`)를 받습니다.`]})]}),(0,p.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,p.jsx)(c,{id:`basic`,title:`기본`,children:(0,p.jsx)(o,{code:h,label:`기본 예제 코드`,children:(0,p.jsx)(m,{})})}),(0,p.jsx)(c,{id:`sizes`,title:`크기·상태`,children:(0,p.jsx)(o,{code:y,label:`크기 예제 코드`,children:(0,p.jsx)(v,{})})}),(0,p.jsxs)(c,{id:`form-field`,title:`FormField와 함께`,children:[(0,p.jsx)(`p`,{children:`라벨 없이 FormField 안에 두면 FormField 라벨이 스위치 이름이 됩니다.`}),(0,p.jsx)(o,{code:_,label:`FormField 예제 코드`,children:(0,p.jsx)(g,{})})]})]}),(0,p.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,p.jsx)(l,{rows:[[`Tab`,`스위치로 포커스를 옮깁니다.`],[`Space / Enter`,`켜고 끕니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsxs)(`li`,{children:[`역할은 `,(0,p.jsx)(`code`,{children:`switch`}),`이고 상태는 `,(0,p.jsx)(`code`,{children:`aria-checked`}),`로 알립니다. 색만이 아니라 손잡이 위치로도 상태를 구분합니다.`]}),(0,p.jsx)(`li`,{children:`움직임 줄이기 설정을 켠 사용자에게는 손잡이 이동 애니메이션을 끕니다.`})]})]}),(0,p.jsx)(s,{id:`api`,title:`API`,children:(0,p.jsx)(u,{component:t,element:null})})]})}export{b as default};