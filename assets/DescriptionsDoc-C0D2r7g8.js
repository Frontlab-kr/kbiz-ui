import{t as e}from"./Descriptions-DLMdl9IC.js";import{Mvn as t,Nvn as n,dvn as r}from"./index-BxVuiEI_.js";import{t as i}from"./CodeBlock-DwlOXqPB.js";import{t as a}from"./Demo-Cm1eP0ie.js";import{n as o,r as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";var l=n(),u=[{label:`거래처코드`,children:`C-00042`},{label:`거래처명`,children:`(주)한빛상사`},{label:`대표자`,children:`김민준`},{label:`구분`,children:`매출`},{label:`여신 한도`,children:`150,000,000원`},{label:`등록일`,children:`2026.12.04`},{label:`주소`,children:`서울특별시 중구 세종대로 110`,span:2},{label:`비고`,children:null}];function d(){return(0,l.jsx)(e,{title:`거래처 상세`,items:u,labelWidth:96,extra:(0,l.jsx)(t,{size:`small`,type:`default`,children:`수정`}),style:{width:`100%`,maxWidth:640}})}var f=`import { Button, Descriptions, type DescriptionsItem } from '@kbiz-ui/react';

const items: DescriptionsItem[] = [
  { label: '거래처코드', children: 'C-00042' },
  { label: '거래처명', children: '(주)한빛상사' },
  { label: '대표자', children: '김민준' },
  { label: '구분', children: '매출' },
  { label: '여신 한도', children: '150,000,000원' },
  { label: '등록일', children: '2026.12.04' },
  { label: '주소', children: '서울특별시 중구 세종대로 110', span: 2 },
  { label: '비고', children: null },
];

export default function Basic() {
  return (
    <Descriptions
      title="거래처 상세"
      items={items}
      labelWidth={96}
      extra={
        <Button size="small" type="default">
          수정
        </Button>
      }
      style={{ width: '100%', maxWidth: 640 }}
    />
  );
}
`;function p(){return(0,l.jsx)(e,{"aria-label":`삭제할 거래처`,bordered:!1,column:1,items:[{label:`거래처명`,children:`(주)한빛상사`},{label:`미수금`,children:`0원`},{label:`최근 거래일`,children:`2026.11.28`}]})}var m=`import { Descriptions } from '@kbiz-ui/react';

/** 테두리 없이 쓰면 "라벨: 값" 모양이 된다. 확인 팝업의 요약에 알맞다. */
export default function Borderless() {
  return (
    <Descriptions
      aria-label="삭제할 거래처"
      bordered={false}
      column={1}
      items={[
        { label: '거래처명', children: '(주)한빛상사' },
        { label: '미수금', children: '0원' },
        { label: '최근 거래일', children: '2026.11.28' },
      ]}
    />
  );
}
`,h=[{label:`주문번호`,children:`SO-2026-1204-001`},{label:`주문일`,children:`2026.12.04`},{label:`납기일`,children:`2026.12.18`},{label:`담당자`,children:`이서연`},{label:`주문 금액`,children:`12,500,000원`},{label:`결제 조건`,children:`월말 마감 30일`}];function g(){return(0,l.jsx)(e,{"aria-label":`주문 요약`,items:h,column:3,size:`small`,style:{width:`100%`}})}var _=`import { Descriptions } from '@kbiz-ui/react';

const items = [
  { label: '주문번호', children: 'SO-2026-1204-001' },
  { label: '주문일', children: '2026.12.04' },
  { label: '납기일', children: '2026.12.18' },
  { label: '담당자', children: '이서연' },
  { label: '주문 금액', children: '12,500,000원' },
  { label: '결제 조건', children: '월말 마감 30일' },
];

/** column으로 한 줄의 항목 수를 정한다. 넓은 화면은 3~4, 팝업은 1~2 */
export default function Columns() {
  return <Descriptions aria-label="주문 요약" items={items} column={3} size="small" style={{ width: '100%' }} />;
}
`;function v(){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{code:f,label:`대표 예제 코드`,align:`start`,children:(0,l.jsx)(d,{})}),(0,l.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,l.jsx)(i,{label:`가져오기 코드`,code:`import { Descriptions } from '@kbiz-ui/react';`}),(0,l.jsxs)(`p`,{children:[`조회 화면의 상세 정보처럼 고칠 수 없는 "라벨 | 값"을 표로 보여 줍니다. `,(0,l.jsx)(`code`,{children:`items`}),`에 `,(0,l.jsx)(`code`,{children:`{ label, children, span }`}),`을 넘기고, `,(0,l.jsx)(`code`,{children:`column`}),`으로 한 줄에 놓을 쌍의 수를 정합니다. 줄의 마지막 항목은 남은 칸을 모두 차지합니다.`]}),(0,l.jsxs)(`p`,{children:[`고칠 수 있는 상세 폼은 `,(0,l.jsx)(r,{to:`/docs/form-field`,children:`FormField`}),`를 씁니다. 값이 비면 `,(0,l.jsx)(`code`,{children:`emptyText`}),`(기본 `,(0,l.jsx)(`code`,{children:`-`}),`)를 보여 줍니다.`]})]}),(0,l.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,l.jsx)(s,{id:`columns`,title:`한 줄 항목 수`,children:(0,l.jsx)(a,{code:_,label:`한 줄 항목 수 예제 코드`,align:`start`,children:(0,l.jsx)(g,{})})}),(0,l.jsx)(s,{id:`borderless`,title:`테두리 없음`,children:(0,l.jsx)(a,{code:m,label:`테두리 없음 예제 코드`,align:`start`,children:(0,l.jsx)(p,{})})})]}),(0,l.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,l.jsxs)(`ul`,{children:[(0,l.jsxs)(`li`,{children:[`표(`,(0,l.jsx)(`code`,{children:`table`}),`)로 그리고 라벨은 `,(0,l.jsx)(`code`,{children:`<th scope="row">`}),`, 값은 `,(0,l.jsx)(`code`,{children:`<td>`}),`입니다. 화면 낭독기가 값을 읽을 때 라벨을 함께 알려 줍니다.`]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`code`,{children:`title`}),`이 표의 이름이 됩니다. 제목이 없으면 `,(0,l.jsx)(`code`,{children:`aria-label`}),`로 이름을 줍니다.`]})]})}),(0,l.jsxs)(o,{id:`api`,title:`API`,children:[(0,l.jsx)(c,{component:e,element:null}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`code`,{children:`items`}),` 항목: `,(0,l.jsx)(`code`,{children:`label`}),`(이름), `,(0,l.jsx)(`code`,{children:`children`}),`(값), `,(0,l.jsx)(`code`,{children:`span`}),`(차지하는 칸 수, 기본 1), `,(0,l.jsx)(`code`,{children:`key`}),`.`]})]})]})}export{v as default};