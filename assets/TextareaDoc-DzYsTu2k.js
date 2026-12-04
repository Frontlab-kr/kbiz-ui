import{t as e}from"./FormField-BWWF_SX6.js";import{t}from"./Textarea-BzSWdm4z.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a}from"./DocPage-CAHIGnGl.js";import{t as o}from"./PropsTable-B0MEPH69.js";import{Nvn as s}from"./index-BxVuiEI_.js";var c=s();function l(){return(0,c.jsx)(t,{"aria-label":`비고`,placeholder:`비고를 입력하세요`,style:{maxWidth:480}})}var u=`import { Textarea } from '@kbiz-ui/react';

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
`;function h(){return(0,c.jsx)(`div`,{style:{maxWidth:480},children:(0,c.jsx)(e,{label:`처리 내용`,children:(0,c.jsx)(t,{autoSize:{minRows:2,maxRows:6},placeholder:`줄을 바꾸면 6줄까지 늘어납니다`})})})}var g=`import { FormField, Textarea } from '@kbiz-ui/react';

export default function AutoSize() {
  return (
    <div style={{ maxWidth: 480 }}>
      <FormField label="처리 내용">
        <Textarea autoSize={{ minRows: 2, maxRows: 6 }} placeholder="줄을 바꾸면 6줄까지 늘어납니다" />
      </FormField>
    </div>
  );
}
`,_=`<FormField label="비고" help="거래처에 전달되지 않는 내부 메모입니다.">
  <Textarea showCount maxLength={500} />
</FormField>`;function v(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{code:_,label:`대표 예제 코드`,children:(0,c.jsx)(`div`,{style:{maxWidth:480},children:(0,c.jsx)(e,{label:`비고`,help:`거래처에 전달되지 않는 내부 메모입니다.`,children:(0,c.jsx)(t,{showCount:!0,maxLength:500})})})}),(0,c.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,c.jsx)(n,{label:`가져오기 코드`,code:`import { Textarea } from '@kbiz-ui/react';`}),(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`className`}),`과 `,(0,c.jsx)(`code`,{children:`style`}),`은 바깥 상자에, 나머지 속성과 `,(0,c.jsx)(`code`,{children:`ref`}),`는 `,(0,c.jsx)(`code`,{children:`<textarea>`}),`에 들어갑니다. 기본`,` `,(0,c.jsx)(`code`,{children:`rows`}),`는 3입니다.`]})]}),(0,c.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,c.jsx)(a,{id:`basic`,title:`기본`,children:(0,c.jsx)(r,{code:u,label:`기본 예제 코드`,children:(0,c.jsx)(l,{})})}),(0,c.jsxs)(a,{id:`count`,title:`글자 수`,children:[(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`showCount`}),`로 글자 수를 보여 줍니다. `,(0,c.jsx)(`code`,{children:`maxLength`}),`가 있으면 그 이상 입력되지 않습니다.`]}),(0,c.jsx)(r,{code:f,label:`글자 수 예제 코드`,children:(0,c.jsx)(d,{})})]}),(0,c.jsx)(a,{id:`status`,title:`상태`,children:(0,c.jsx)(r,{code:m,label:`상태 예제 코드`,children:(0,c.jsx)(p,{})})}),(0,c.jsxs)(a,{id:`auto-size`,title:`높이 자동 조절`,children:[(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`autoSize`}),`를 주면 내용에 맞춰 높이가 늘어납니다. `,(0,c.jsx)(`code`,{children:`{ minRows, maxRows }`}),`로 줄 수를 제한하고, 넘치면 스크롤됩니다. 이때 크기 조절 손잡이는 꺼집니다. `,(0,c.jsx)(`code`,{children:`showCount`}),`에 `,(0,c.jsx)(`code`,{children:`maxLength`}),`가 있으면 최대 글자 수를 설명으로 연결합니다.`]}),(0,c.jsx)(r,{code:g,label:`높이 자동 조절 예제 코드`,children:(0,c.jsx)(h,{})})]})]}),(0,c.jsx)(i,{id:`accessibility`,title:`접근성`,children:(0,c.jsxs)(`ul`,{children:[(0,c.jsx)(`li`,{children:`FormField 안에 두면 라벨·필수·오류·도움말이 자동으로 연결됩니다.`}),(0,c.jsxs)(`li`,{children:[`글자 수 표시는 입력할 때마다 읽히면 방해가 되므로 화면 읽기 프로그램에는 숨깁니다. 제한은 `,(0,c.jsx)(`code`,{children:`maxLength`}),`로 브라우저가 알려 줍니다.`]})]})}),(0,c.jsx)(i,{id:`api`,title:`API`,children:(0,c.jsx)(o,{component:t,element:`textarea`})})]})}export{v as default};