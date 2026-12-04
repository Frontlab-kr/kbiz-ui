import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./DateRangePicker-m3osjPkl.js";import{t as n}from"./FormField-BWWF_SX6.js";import{Ivn as r,Mvn as i,Nvn as a,dvn as o}from"./index-BxVuiEI_.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u,t as d}from"./DocPage-CAHIGnGl.js";import{t as f}from"./PropsTable-B0MEPH69.js";import{g as p,r as m}from"./date-BybbysdN.js";var h=e(r(),1),g=a();function _(){let[e,n]=(0,h.useState)([`2026-11-04`,`2026-12-04`]);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,g.jsx)(t,{"aria-label":`조회기간`,value:e,onChange:n}),(0,g.jsxs)(`p`,{style:{margin:0},children:[`값: `,(0,g.jsx)(`code`,{children:JSON.stringify(e)})]})]})}var v=`import { DateRangePicker, type DateRange } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [range, setRange] = useState<DateRange>(['2026-11-04', '2026-12-04']);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DateRangePicker aria-label="조회기간" value={range} onChange={setRange} />
      <p style={{ margin: 0 }}>
        값: <code>{JSON.stringify(range)}</code>
      </p>
    </div>
  );
}
`;function y(){let[e,r]=(0,h.useState)(``);return(0,g.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),r(new URLSearchParams(new FormData(e.currentTarget)).toString())},style:{display:`grid`,gap:12},children:[(0,g.jsx)(n,{label:`등록일`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(t,{name:[`regFrom`,`regTo`],defaultValue:[`2026-12-01`,`2026-12-04`]})}),(0,g.jsx)(`div`,{children:(0,g.jsx)(i,{type:`primary`,htmlType:`submit`,children:`조회`})}),(0,g.jsx)(`p`,{role:`status`,style:{margin:0},children:e&&(0,g.jsxs)(g.Fragment,{children:[`전송 값: `,(0,g.jsx)(`code`,{children:e})]})})]})}var b=`import { Button, DateRangePicker, FormField } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';

export default function Form() {
  const [sent, setSent] = useState('');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString());
  };
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
      <FormField label="등록일" layout="horizontal" labelWidth={72}>
        <DateRangePicker name={['regFrom', 'regTo']} defaultValue={['2026-12-01', '2026-12-04']} />
      </FormField>
      <div>
        <Button type="primary" htmlType="submit">
          조회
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
`,x={label:`이번 달`,range:()=>{let e=p();return[`${e.slice(0,8)}01`,e]}},S={label:`6개월`,range:()=>[m(p(),-6),p()]};function C(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,g.jsx)(t,{"aria-label":`결재일`,presets:[x,S]}),(0,g.jsx)(t,{"aria-label":`계약기간`,presets:!1})]})}var w=`import { addMonths, DateRangePicker, todayISO, type DateRangePreset } from '@kbiz-ui/react';

/** 이번 달 1일 ~ 오늘 */
const thisMonth: DateRangePreset = {
  label: '이번 달',
  range: () => {
    const today = todayISO();
    return [\`\${today.slice(0, 8)}01\`, today];
  },
};

const sixMonths: DateRangePreset = { label: '6개월', range: () => [addMonths(todayISO(), -6), todayISO()] };

export default function Presets() {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DateRangePicker aria-label="결재일" presets={[thisMonth, sixMonths]} />
      <DateRangePicker aria-label="계약기간" presets={false} />
    </div>
  );
}
`,T=`<FormField label="조회기간" layout="horizontal" labelWidth={72}>
  <DateRangePicker />
</FormField>`;function E(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(c,{code:T,label:`대표 예제 코드`,children:(0,g.jsx)(n,{label:`조회기간`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(t,{})})}),(0,g.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(s,{label:`가져오기 코드`,code:`import { DateRangePicker } from '@kbiz-ui/react';`}),(0,g.jsxs)(`p`,{children:[`값은 `,(0,g.jsx)(`code`,{children:`[시작일, 종료일]`}),`이고 각각 `,(0,g.jsx)(`code`,{children:`'YYYY-MM-DD'`}),` 또는 `,(0,g.jsx)(`code`,{children:`null`}),`입니다. 입력 방식·표시 형식·날짜 제한은`,` `,(0,g.jsx)(o,{to:`/docs/date-picker`,children:`DatePicker`}),`와 같습니다.`]}),(0,g.jsx)(`p`,{children:`시작일이 종료일보다 늦으면 자동으로 서로 바꿉니다. 조회 화면에서 "종료일이 시작일보다 빠릅니다" 같은 오류를 따로 띄우지 않아도 됩니다.`})]}),(0,g.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,g.jsxs)(u,{id:`basic`,title:`기본`,children:[(0,g.jsx)(`p`,{children:`달력에서는 시작일과 종료일을 차례로 누릅니다. 빠른 선택은 오늘에서 거꾸로 셉니다(1주 = 7일 전 ~ 오늘, 1개월 = 한 달 전 같은 날 ~ 오늘). 현재 값과 같은 버튼은 눌린 상태로 보입니다.`}),(0,g.jsx)(c,{code:v,label:`기본 예제 코드`,children:(0,g.jsx)(_,{})})]}),(0,g.jsxs)(u,{id:`presets`,title:`빠른 선택 바꾸기`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`presets`}),`로 버튼을 바꾸거나 `,(0,g.jsx)(`code`,{children:`false`}),`로 숨깁니다. 계산한 기간은 `,(0,g.jsx)(`code`,{children:`min`}),`·`,(0,g.jsx)(`code`,{children:`max`}),` 안으로 맞춥니다.`]}),(0,g.jsx)(c,{code:w,label:`빠른 선택 예제 코드`,children:(0,g.jsx)(C,{})})]}),(0,g.jsxs)(u,{id:`form`,title:`폼 제출`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`name`}),`에 두 이름을 주면 시작일·종료일이 각각 `,(0,g.jsx)(`code`,{children:`YYYY-MM-DD`}),`로 전송됩니다.`]}),(0,g.jsx)(c,{code:b,label:`폼 제출 예제 코드`,children:(0,g.jsx)(y,{})})]})]}),(0,g.jsxs)(l,{id:`accessibility`,title:`접근성`,children:[(0,g.jsx)(`p`,{children:`달력 키보드 동작은 DatePicker와 같습니다.`}),(0,g.jsx)(d,{rows:[[`Tab`,`시작일 → 종료일 → 달력 버튼 → 빠른 선택 버튼 순서로 이동합니다.`],[`Alt + ↓`,`입력에서 달력을 엽니다.`],[`Enter`,`입력한 날짜를 확정합니다.`]]}),(0,g.jsxs)(`ul`,{children:[(0,g.jsxs)(`li`,{children:[`두 입력의 이름은 FormField 라벨과 합쳐 "조회기간 시작일", "조회기간 종료일"로 읽힙니다. FormField 없이 쓸 때는 `,(0,g.jsx)(`code`,{children:`aria-label`}),`을 주면 같은 방식으로 붙습니다.`]}),(0,g.jsx)(`li`,{children:`달력 대화상자 이름이 "시작일 선택"에서 "종료일 선택"으로 바뀌어 지금 무엇을 고르는지 알려 줍니다.`}),(0,g.jsxs)(`li`,{children:[`빠른 선택 버튼은 `,(0,g.jsx)(`code`,{children:`aria-pressed`}),`로 현재 기간과 같은지 알려 줍니다.`]})]})]}),(0,g.jsx)(l,{id:`api`,title:`API`,children:(0,g.jsx)(f,{component:t,element:null})})]})}export{E as default};