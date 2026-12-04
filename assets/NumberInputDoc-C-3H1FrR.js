import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./FormField-BWWF_SX6.js";import{t as n}from"./NumberInput-DC4fGqeb.js";import{Ivn as r,Mvn as i,Nvn as a,dvn as o}from"./index-BxVuiEI_.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u,t as d}from"./DocPage-CAHIGnGl.js";import{t as f}from"./PropsTable-B0MEPH69.js";var p=e(r(),1),m=a();function h(){let[e,t]=(0,p.useState)(15e5);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:280},children:[(0,m.jsx)(n,{"aria-label":`공급가액`,value:e,onChange:t,min:0,suffix:`원`}),(0,m.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,m.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var g=`import { NumberInput } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [amount, setAmount] = useState<number | null>(1500000);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="공급가액" value={amount} onChange={setAmount} min={0} suffix="원" />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(amount)}</code>
      </p>
    </div>
  );
}
`;function _(){let[e,r]=(0,p.useState)(``);return(0,m.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),r(new URLSearchParams(new FormData(e.currentTarget)).toString())},style:{display:`grid`,gap:12,maxWidth:280},children:[(0,m.jsx)(t,{label:`단가`,children:(0,m.jsx)(n,{name:`price`,defaultValue:12e3,min:0,suffix:`원`})}),(0,m.jsx)(`div`,{children:(0,m.jsx)(i,{type:`primary`,htmlType:`submit`,children:`전송`})}),(0,m.jsx)(`p`,{role:`status`,style:{margin:0},children:e&&(0,m.jsxs)(m.Fragment,{children:[`전송 값: `,(0,m.jsx)(`code`,{children:e})]})})]})}var v=`import { Button, FormField, NumberInput } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Form() {
  const [sent, setSent] = useState('');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString());
  };
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 280 }}>
      <FormField label="단가">
        <NumberInput name="price" defaultValue={12000} min={0} suffix="원" />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          전송
        </Button>
      </div>
      <p role="status" style={{ margin: 0 }}>
        {sent && (
          <>
            전송 값: <code>{sent}</code>
          </>
        )}
      </p>
    </form>
  );
}
`;function y(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:280},children:[(0,m.jsx)(n,{"aria-label":`환율`,precision:2,defaultValue:1385.5,suffix:`원/USD`}),(0,m.jsx)(n,{"aria-label":`할인율`,precision:1,min:0,max:100,step:.5,defaultValue:12.5,suffix:`%`})]})}var b=`import { NumberInput } from '@kbiz-ui/react';

export default function Precision() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="환율" precision={2} defaultValue={1385.5} suffix="원/USD" />
      <NumberInput aria-label="할인율" precision={1} min={0} max={100} step={0.5} defaultValue={12.5} suffix="%" />
    </div>
  );
}
`;function x(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:280},children:[(0,m.jsx)(n,{"aria-label":`수량`,min:1,max:999,defaultValue:10,suffix:`개`}),(0,m.jsx)(n,{"aria-label":`재고 조정`,defaultValue:-20,suffix:`개`})]})}var S=`import { NumberInput } from '@kbiz-ui/react';

export default function Range() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 280 }}>
      <NumberInput aria-label="수량" min={1} max={999} defaultValue={10} suffix="개" />
      <NumberInput aria-label="재고 조정" defaultValue={-20} suffix="개" />
    </div>
  );
}
`;function C(){return(0,m.jsx)(`div`,{style:{maxWidth:200},children:(0,m.jsx)(t,{label:`발주 수량`,children:(0,m.jsx)(n,{controls:!0,min:0,max:999,defaultValue:10,suffix:`개`})})})}var w=`import { FormField, NumberInput } from '@kbiz-ui/react';

export default function Controls() {
  return (
    <div style={{ maxWidth: 200 }}>
      <FormField label="발주 수량">
        <NumberInput controls min={0} max={999} defaultValue={10} suffix="개" />
      </FormField>
    </div>
  );
}
`,T=`<FormField label="공급가액" required>
  <NumberInput defaultValue={1500000} min={0} suffix="원" />
</FormField>`;function E(){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{code:T,label:`대표 예제 코드`,children:(0,m.jsx)(`div`,{style:{maxWidth:280},children:(0,m.jsx)(t,{label:`공급가액`,required:!0,children:(0,m.jsx)(n,{defaultValue:15e5,min:0,suffix:`원`})})})}),(0,m.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,m.jsx)(s,{label:`가져오기 코드`,code:`import { NumberInput } from '@kbiz-ui/react';`}),(0,m.jsxs)(`p`,{children:[`화면에는 `,(0,m.jsx)(`code`,{children:`1,500,000`}),`, 값은 숫자 `,(0,m.jsx)(`code`,{children:`1500000`}),`입니다. 비어 있으면 `,(0,m.jsx)(`code`,{children:`null`}),`입니다. `,(0,m.jsx)(`code`,{children:`onChange`}),`는 이벤트가 아니라 값을 받습니다.`]}),(0,m.jsxs)(`p`,{children:[`브라우저의 `,(0,m.jsx)(`code`,{children:`type="number"`}),`는 콤마를 넣을 수 없고 마우스 휠로 값이 바뀌는 문제가 있어, 텍스트 입력 위에 숫자 동작을 직접 구현했습니다. 스타일과 다른 props는 `,(0,m.jsx)(o,{to:`/docs/input`,children:`Input`}),`과 같습니다.`]})]}),(0,m.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,m.jsxs)(u,{id:`basic`,title:`기본`,children:[(0,m.jsx)(`p`,{children:`입력하는 동안 콤마가 들어가고, 숫자 중간을 고쳐도 커서가 제자리에 있습니다. "₩1,000원"처럼 붙여 넣어도 숫자만 남습니다.`}),(0,m.jsx)(c,{code:g,label:`기본 예제 코드`,children:(0,m.jsx)(h,{})})]}),(0,m.jsxs)(u,{id:`precision`,title:`소수 자릿수`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`precision`}),`은 소수점 아래 자릿수입니다. 입력 중에는 그 이상 받지 않고, 포커스를 잃으면 자릿수를 채웁니다(`,(0,m.jsx)(`code`,{children:`1,385.5`}),` →`,` `,(0,m.jsx)(`code`,{children:`1,385.50`}),`).`]}),(0,m.jsx)(c,{code:b,label:`소수 자릿수 예제 코드`,children:(0,m.jsx)(y,{})})]}),(0,m.jsxs)(u,{id:`range`,title:`범위와 음수`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`min`}),`·`,(0,m.jsx)(`code`,{children:`max`}),`를 벗어난 값은 포커스를 잃을 때 범위 안으로 맞춥니다. `,(0,m.jsx)(`code`,{children:`min`}),`이 0 이상이면 음수 기호를 받지 않습니다.`]}),(0,m.jsx)(c,{code:S,label:`범위 예제 코드`,children:(0,m.jsx)(x,{})})]}),(0,m.jsxs)(u,{id:`form`,title:`폼 제출`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`name`}),`을 주면 숨은 입력으로 콤마 없는 값이 전송됩니다.`]}),(0,m.jsx)(c,{code:v,label:`폼 제출 예제 코드`,children:(0,m.jsx)(_,{})})]}),(0,m.jsxs)(u,{id:`controls`,title:`늘리기·줄이기 버튼`,children:[(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`code`,{children:`controls`}),`를 주면 오른쪽에 ▲▼ 버튼이 생깁니다. 키보드는 ↑↓(Shift와 함께 10배)로 같은 일을 하므로 버튼은 Tab 순서에서 빠집니다. 범위 끝에서는 해당 버튼이 막힙니다.`]}),(0,m.jsx)(c,{code:w,label:`늘리기·줄이기 예제 코드`,children:(0,m.jsx)(C,{})})]})]}),(0,m.jsxs)(l,{id:`accessibility`,title:`접근성`,children:[(0,m.jsxs)(`p`,{children:[`역할은 `,(0,m.jsx)(`code`,{children:`spinbutton`}),`이고 현재 값(`,(0,m.jsx)(`code`,{children:`aria-valuenow`}),`)과 범위(`,(0,m.jsx)(`code`,{children:`aria-valuemin`}),`, `,(0,m.jsx)(`code`,{children:`aria-valuemax`}),`)를 알려 줍니다. 화면 읽기 프로그램은 콤마가 들어간 표시 값을 읽습니다.`]}),(0,m.jsx)(d,{rows:[[`↑ / ↓`,`값을 step만큼 늘리거나 줄입니다.`],[`Shift + ↑ / ↓`,`step의 10배만큼 바꿉니다.`]]}),(0,m.jsxs)(`ul`,{children:[(0,m.jsxs)(`li`,{children:[`모바일에서는 `,(0,m.jsx)(`code`,{children:`inputmode`}),`로 숫자 키패드가 뜹니다(소수가 있으면 소수점 포함).`]}),(0,m.jsx)(`li`,{children:`금액·수량은 오른쪽 정렬, 고정폭 숫자로 자릿수가 세로로 맞습니다.`})]})]}),(0,m.jsx)(l,{id:`api`,title:`API`,children:(0,m.jsx)(f,{component:n,element:`input`})})]})}export{E as default};