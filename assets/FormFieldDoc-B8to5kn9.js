import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./FormField-BWWF_SX6.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a}from"./DocPage-CAHIGnGl.js";import{t as o}from"./PropsTable-B0MEPH69.js";import{t as s}from"./Input-BSSgULh0.js";import{Ivn as c,Mvn as l,Nvn as u}from"./index-BxVuiEI_.js";import{t as d}from"./NumberInput-DC4fGqeb.js";import{t as f}from"./Textarea-BzSWdm4z.js";var p=u();function m(){return(0,p.jsx)(`div`,{style:{maxWidth:320},children:(0,p.jsx)(t,{label:`사용자 ID`,disabled:!0,help:`ID는 바꿀 수 없습니다.`,children:(0,p.jsx)(s,{defaultValue:`hong.gildong`})})})}var h=`import { FormField, Input } from '@kbiz-ui/react';

export default function Disabled() {
  return (
    <div style={{ maxWidth: 320 }}>
      <FormField label="사용자 ID" disabled help="ID는 바꿀 수 없습니다.">
        <Input defaultValue="hong.gildong" />
      </FormField>
    </div>
  );
}
`;function g(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:480},children:[(0,p.jsx)(t,{label:`거래처코드`,layout:`horizontal`,labelWidth:96,children:(0,p.jsx)(s,{defaultValue:`C-0001`,readOnly:!0})}),(0,p.jsx)(t,{label:`거래처명`,layout:`horizontal`,labelWidth:96,required:!0,children:(0,p.jsx)(s,{})}),(0,p.jsx)(t,{label:`여신 한도`,layout:`horizontal`,labelWidth:96,children:(0,p.jsx)(d,{min:0,suffix:`원`})}),(0,p.jsx)(t,{label:`비고`,layout:`horizontal`,labelWidth:96,children:(0,p.jsx)(f,{rows:2})})]})}var _=`import { FormField, Input, NumberInput, Textarea } from '@kbiz-ui/react';

export default function Horizontal() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
      <FormField label="거래처코드" layout="horizontal" labelWidth={96}>
        <Input defaultValue="C-0001" readOnly />
      </FormField>
      <FormField label="거래처명" layout="horizontal" labelWidth={96} required>
        <Input />
      </FormField>
      <FormField label="여신 한도" layout="horizontal" labelWidth={96}>
        <NumberInput min={0} suffix="원" />
      </FormField>
      <FormField label="비고" layout="horizontal" labelWidth={96}>
        <Textarea rows={2} />
      </FormField>
    </div>
  );
}
`,v=e(c(),1);function y(){let[e,n]=(0,v.useState)(``),[r,i]=(0,v.useState)();return(0,p.jsxs)(`form`,{onSubmit:t=>{t.preventDefault(),e?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)?i(void 0):i(`이메일 형식이 올바르지 않습니다.`):i(`이메일을 입력하세요.`)},noValidate:!0,style:{display:`grid`,gap:12,maxWidth:320},children:[(0,p.jsx)(t,{label:`담당자 이메일`,required:!0,error:r,help:`세금계산서를 받을 주소`,children:(0,p.jsx)(s,{type:`email`,value:e,onChange:e=>n(e.target.value)})}),(0,p.jsx)(`div`,{children:(0,p.jsx)(l,{type:`primary`,htmlType:`submit`,children:`확인`})})]})}var b=`import { Button, FormField, Input } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Validation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) setError('이메일을 입력하세요.');
    else if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) setError('이메일 형식이 올바르지 않습니다.');
    else setError(undefined);
  };

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <FormField label="담당자 이메일" required error={error} help="세금계산서를 받을 주소">
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          확인
        </Button>
      </div>
    </form>
  );
}
`;function x(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:16,maxWidth:320},children:[(0,p.jsx)(t,{label:`거래처명`,required:!0,children:(0,p.jsx)(s,{})}),(0,p.jsx)(t,{label:`여신 한도`,help:`0이면 한도 없음`,children:(0,p.jsx)(d,{min:0,suffix:`원`})})]})}var S=`import { FormField, Input, NumberInput } from '@kbiz-ui/react';

export default function Vertical() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
      <FormField label="거래처명" required>
        <Input />
      </FormField>
      <FormField label="여신 한도" help="0이면 한도 없음">
        <NumberInput min={0} suffix="원" />
      </FormField>
    </div>
  );
}
`;function C(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:420},children:[(0,p.jsx)(t,{label:`거래처명`,layout:`horizontal`,labelAlign:`right`,labelWidth:100,colon:!0,required:!0,children:(0,p.jsx)(s,{})}),(0,p.jsx)(t,{label:`여신 한도`,layout:`horizontal`,labelAlign:`right`,labelWidth:100,colon:!0,tooltip:`외상으로 거래할 수 있는 최대 금액입니다.`,children:(0,p.jsx)(d,{suffix:`원`})})]})}var w=`import { FormField, Input, NumberInput } from '@kbiz-ui/react';

export default function LabelAlign() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <FormField label="거래처명" layout="horizontal" labelAlign="right" labelWidth={100} colon required>
        <Input />
      </FormField>
      <FormField
        label="여신 한도"
        layout="horizontal"
        labelAlign="right"
        labelWidth={100}
        colon
        tooltip="외상으로 거래할 수 있는 최대 금액입니다."
      >
        <NumberInput suffix="원" />
      </FormField>
    </div>
  );
}
`,T=`import { useFormField } from '@kbiz-ui/react';

function MyInput() {
  const field = useFormField();
  return (
    <input
      id={field?.id}
      aria-describedby={field?.describedBy}
      aria-invalid={field?.invalid || undefined}
      aria-required={field?.required || undefined}
      disabled={field?.disabled}
    />
  );
}`;function E(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{code:_,label:`상세 폼 예제 코드`,children:(0,p.jsx)(g,{})}),(0,p.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(n,{label:`가져오기 코드`,code:`import { FormField } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`입력 요소 하나를 감싸면 라벨(`,(0,p.jsx)(`code`,{children:`htmlFor`}),`), 필수(`,(0,p.jsx)(`code`,{children:`aria-required`}),`), 오류(`,(0,p.jsx)(`code`,{children:`aria-invalid`}),`), 도움말·오류 메시지(`,(0,p.jsx)(`code`,{children:`aria-describedby`}),`)를 자동으로 연결합니다. id를 직접 만들 필요가 없습니다.`]})]}),(0,p.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,p.jsxs)(a,{id:`vertical`,title:`세로 배치`,children:[(0,p.jsx)(`p`,{children:`기본 배치입니다. 등록 화면이나 팝업 폼에 씁니다.`}),(0,p.jsx)(r,{code:S,label:`세로 배치 예제 코드`,children:(0,p.jsx)(x,{})})]}),(0,p.jsxs)(a,{id:`horizontal`,title:`가로 배치`,children:[(0,p.jsxs)(`p`,{children:[`조회조건·상세 폼처럼 라벨이 왼쪽에 오는 화면은 `,(0,p.jsx)(`code`,{children:`layout="horizontal"`}),`을 씁니다. `,(0,p.jsx)(`code`,{children:`labelWidth`}),`를 같게 주면 입력 칸이 세로로 맞습니다. 좁은 화면에서는 세로 배치로 바뀝니다.`]}),(0,p.jsx)(r,{code:_,label:`가로 배치 예제 코드`,children:(0,p.jsx)(g,{})})]}),(0,p.jsxs)(a,{id:`validation`,title:`검증 오류`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`error`}),`에 메시지를 주면 입력이 오류 상태가 되고 메시지가 연결됩니다. 빈 칸으로 "확인"을 눌러 보세요.`]}),(0,p.jsx)(r,{code:b,label:`검증 오류 예제 코드`,children:(0,p.jsx)(y,{})})]}),(0,p.jsx)(a,{id:`disabled`,title:`비활성`,children:(0,p.jsx)(r,{code:h,label:`비활성 예제 코드`,children:(0,p.jsx)(m,{})})}),(0,p.jsxs)(a,{id:`custom`,title:`직접 만든 입력 연결`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`useFormField`}),`로 연결 정보를 받아 이 시스템에 없는 입력 요소도 FormField에 넣을 수 있습니다.`]}),(0,p.jsx)(n,{label:`직접 만든 입력 연결 코드`,code:T})]}),(0,p.jsxs)(a,{id:`label-align`,title:`라벨 정렬·도움말 아이콘`,children:[(0,p.jsxs)(`p`,{children:[`가로 배치에서 `,(0,p.jsx)(`code`,{children:`labelAlign="right"`}),`는 라벨 끝을 입력 상자에 붙이고, `,(0,p.jsx)(`code`,{children:`colon`}),`은 쌍점을 붙입니다. `,(0,p.jsx)(`code`,{children:`tooltip`}),`을 주면 라벨 옆에 도움말 아이콘이 생기고 마우스를 올리거나 포커스하면 설명이 뜹니다. 꼭 알아야 하는 내용은 `,(0,p.jsx)(`code`,{children:`help`}),`로 화면에 보입니다.`]}),(0,p.jsx)(r,{code:w,label:`라벨 정렬 예제 코드`,children:(0,p.jsx)(C,{})})]})]}),(0,p.jsx)(i,{id:`accessibility`,title:`접근성`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsxs)(`li`,{children:[`필수 표시 `,(0,p.jsx)(`code`,{children:`*`}),`는 화면 읽기 프로그램에 숨기고, 대신 입력 요소의 `,(0,p.jsx)(`code`,{children:`aria-required`}),`로 "필수"를 알립니다.`]}),(0,p.jsx)(`li`,{children:`오류 메시지는 색만이 아니라 글자로 보여 줍니다.`}),(0,p.jsx)(`li`,{children:`입력 요소에 포커스하면 라벨, 필수 여부, 오류·도움말 순서로 읽힙니다.`})]})}),(0,p.jsx)(i,{id:`api`,title:`API`,children:(0,p.jsx)(o,{component:t,element:null})})]})}export{E as default};