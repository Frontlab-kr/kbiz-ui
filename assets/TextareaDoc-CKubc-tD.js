import{n as e}from"./Input.module-CyAYmz7I.js";import{t}from"./Textarea-mV98pZvQ.js";import{t as n}from"./CodeBlock-BNxXb9et.js";import{n as r,t as i}from"./PropsTable-BgtXlbCp.js";import{n as a,r as o}from"./DocPage-Dk8id7RB.js";import{a as s}from"./index-a0QvDAKb.js";var c=s();function l(){return(0,c.jsx)(t,{"aria-label":`비고`,placeholder:`비고를 입력하세요`,style:{maxWidth:480}})}var u=`import { Textarea } from '@kbiz-ui/react';

export default function Basic() {
  return <Textarea aria-label="비고" placeholder="비고를 입력하세요" style={{ maxWidth: 480 }} />;
}
`;function d(){return(0,c.jsx)(t,{"aria-label":`반려 사유`,showCount:!0,maxLength:200,rows:4,defaultValue:`납기일 변경 요청`,style:{maxWidth:480}})}var f=`import { Textarea } from '@kbiz-ui/react';

export default function Count() {
  return <Textarea aria-label="반려 사유" showCount maxLength={200} rows={4} defaultValue="납기일 변경 요청" style={{ maxWidth: 480 }} />;
}
`;function p(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:480},children:[(0,c.jsx)(t,{"aria-label":`오류 상태`,status:`error`,rows:2}),(0,c.jsx)(t,{"aria-label":`읽기 전용`,readOnly:!0,rows:2,defaultValue:`결재 완료된 문서는 고칠 수 없습니다.`}),(0,c.jsx)(t,{"aria-label":`크기 고정`,resizable:!1,rows:2,placeholder:`크기 조절 손잡이 없음`})]})}var m=`import { Textarea } from '@kbiz-ui/react';

export default function Status() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
      <Textarea aria-label="오류 상태" status="error" rows={2} />
      <Textarea aria-label="읽기 전용" readOnly rows={2} defaultValue="결재 완료된 문서는 고칠 수 없습니다." />
      <Textarea aria-label="크기 고정" resizable={false} rows={2} placeholder="크기 조절 손잡이 없음" />
    </div>
  );
}
`,h=`<FormField label="비고" help="거래처에 전달되지 않는 내부 메모입니다.">
  <Textarea showCount maxLength={500} />
</FormField>`;function g(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{code:h,label:`대표 예제 코드`,children:(0,c.jsx)(`div`,{style:{maxWidth:480},children:(0,c.jsx)(e,{label:`비고`,help:`거래처에 전달되지 않는 내부 메모입니다.`,children:(0,c.jsx)(t,{showCount:!0,maxLength:500})})})}),(0,c.jsxs)(a,{id:`usage`,title:`사용법`,children:[(0,c.jsx)(n,{label:`가져오기 코드`,code:`import { Textarea } from '@kbiz-ui/react';`}),(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`className`}),`과 `,(0,c.jsx)(`code`,{children:`style`}),`은 바깥 상자에, 나머지 속성과 `,(0,c.jsx)(`code`,{children:`ref`}),`는 `,(0,c.jsx)(`code`,{children:`<textarea>`}),`에 들어갑니다. 기본`,` `,(0,c.jsx)(`code`,{children:`rows`}),`는 3입니다.`]})]}),(0,c.jsxs)(a,{id:`examples`,title:`예제`,children:[(0,c.jsx)(o,{id:`basic`,title:`기본`,children:(0,c.jsx)(r,{code:u,label:`기본 예제 코드`,children:(0,c.jsx)(l,{})})}),(0,c.jsxs)(o,{id:`count`,title:`글자 수`,children:[(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`showCount`}),`로 글자 수를 보여 줍니다. `,(0,c.jsx)(`code`,{children:`maxLength`}),`가 있으면 그 이상 입력되지 않습니다.`]}),(0,c.jsx)(r,{code:f,label:`글자 수 예제 코드`,children:(0,c.jsx)(d,{})})]}),(0,c.jsx)(o,{id:`status`,title:`상태`,children:(0,c.jsx)(r,{code:m,label:`상태 예제 코드`,children:(0,c.jsx)(p,{})})})]}),(0,c.jsx)(a,{id:`accessibility`,title:`접근성`,children:(0,c.jsxs)(`ul`,{children:[(0,c.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,c.jsxs)(`li`,{children:[`글자 수 표시는 입력할 때마다 읽히면 방해가 되므로 화면 읽기 프로그램에는 숨깁니다. 제한은 `,(0,c.jsx)(`code`,{children:`maxLength`}),`로 브라우저가 알려 줍니다.`]})]})}),(0,c.jsx)(a,{id:`api`,title:`API`,children:(0,c.jsx)(i,{component:t,element:`textarea`})})]})}export{g as default};