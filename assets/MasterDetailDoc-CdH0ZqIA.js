import{t as e}from"./Section-qlaklhoM.js";import{E as t,M as n,T as r,k as i}from"./index-cDs8Bd_N.js";import{t as a}from"./CodeBlock-Cou2sLg2.js";import{t as o}from"./Demo-B-jSWmGw.js";import{n as s,r as c}from"./DocPage-Bk6Ypg_Y.js";import{t as l}from"./PropsTable-TFjqyjjH.js";import{t as u}from"./DataGrid-OPxhUFuJ.js";var d={root:`kb-MasterDetail-root`,fill:`kb-MasterDetail-fill`},f=t();function p({masterTitle:t,master:n,masterCount:r,masterExtra:i,detailTitle:a,detail:o,detailCount:s,detailExtra:c,height:l,ratio:u=[1,1],headingLevel:p=2,className:m,style:h}){let g=l!==void 0,_=g?{"--kb-master-ratio":`${u[0]}fr`,"--kb-detail-ratio":`${u[1]}fr`,height:l}:{};return(0,f.jsxs)(`div`,{className:[d.root,g&&d.fill,m].filter(Boolean).join(` `),style:{..._,...h},children:[(0,f.jsx)(e,{title:t,count:r,extra:i,level:p,children:n}),(0,f.jsx)(e,{title:a,count:s,extra:c,level:p,children:o})]})}try{p.displayName=`MasterDetail`,p.__docgenInfo={description:`마스터-디테일 화면. 위 그리드(마스터)에서 행을 고르면 아래 그리드(디테일)에 하위 데이터를 보여 준다.`,displayName:`MasterDetail`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,methods:[],props:{masterTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 제목. 예: 주문 목록`,name:`masterTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},master:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 영역. 보통 DataGrid를 넣는다.`,name:`master`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},masterCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 건수. 주면 "총 N건"을 보인다.`,name:`masterCount`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`number`}},masterExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 도구 영역`,name:`masterExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},detailTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 제목. 예: 주문 품목`,name:`detailTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detail:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 영역. 마스터에서 고른 행의 하위 데이터를 보여 주는 DataGrid`,name:`detail`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detailCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 건수`,name:`detailCount`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`number`}},detailExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 도구 영역(행 추가·삭제 등)`,name:`detailExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},height:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:'전체 높이. 주면 `ratio`대로 나눠 쓰고, 안의 그리드는 `height="100%"`로 채운다. 없으면 각 그리드의 `height`를 따른다.',name:`height`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`string | number`}},ratio:{defaultValue:{value:`[1, 1]`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:"`height`가 있을 때 마스터:디테일 높이 비율",name:`ratio`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{default:`[1, 1]`},type:{name:`[number, number]`}},headingLevel:{defaultValue:{value:2},declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`영역 제목의 수준`,name:`headingLevel`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{default:`2`},type:{name:`enum`,raw:`HeadingLevel`,value:[{value:`3`},{value:`2`},{value:`4`}]}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var m=n(i(),1),h=[{key:`no`,title:`주문번호`,width:120},{key:`customer`,title:`거래처`,width:160},{key:`date`,title:`주문일`,type:`date`,width:110},{key:`amount`,title:`주문금액`,type:`number`,width:130}],g=[{key:`seq`,title:`순번`,type:`number`,width:60},{key:`product`,title:`품목`,width:180,editable:!0,required:!0},{key:`qty`,title:`수량`,type:`number`,width:80,editable:!0,summary:`sum`},{key:`price`,title:`단가`,type:`number`,width:110,editable:!0}],_=[{no:`SO-2612-001`,customer:`(주)한빛상사`,date:`2026-12-01`,amount:183e4},{no:`SO-2612-002`,customer:`대성물산(주)`,date:`2026-12-02`,amount:42e4}],v={"SO-2612-001":[{seq:1,product:`A4 복사용지`,qty:30,price:25e3},{seq:2,product:`토너 카트리지`,qty:12,price:9e4}],"SO-2612-002":[{seq:1,product:`사무용 의자`,qty:2,price:21e4}]},y=[];function b(){let e=(0,m.useRef)(null),[t,n]=(0,m.useState)(y);return(0,f.jsx)(p,{masterTitle:`주문 목록`,masterCount:_.length,master:(0,f.jsx)(u,{"aria-label":`주문 목록`,columns:h,data:_,rowKey:`no`,height:150,onActiveRowChange:(e,t)=>n(t&&v[t]||y)}),detailTitle:`주문 품목`,detailCount:t.length,detailExtra:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{size:`small`,onClick:()=>e.current?.addRow({seq:t.length+1,qty:1,price:0}),children:`행 추가`}),(0,f.jsx)(r,{size:`small`,onClick:()=>e.current?.deleteRows(),children:`행 삭제`})]}),detail:(0,f.jsx)(u,{ref:e,"aria-label":`주문 품목`,columns:g,data:t,rowKey:e=>String(e.seq),rowSelection:!0,summary:!0,height:180})})}var x=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Order {
  no: string;
  customer: string;
  date: string;
  amount: number;
}

interface OrderItem {
  seq: number;
  product: string;
  qty: number;
  price: number;
}

const orderColumns: GridColumn<Order>[] = [
  { key: 'no', title: '주문번호', width: 120 },
  { key: 'customer', title: '거래처', width: 160 },
  { key: 'date', title: '주문일', type: 'date', width: 110 },
  { key: 'amount', title: '주문금액', type: 'number', width: 130 },
];

const itemColumns: GridColumn<OrderItem>[] = [
  { key: 'seq', title: '순번', type: 'number', width: 60 },
  { key: 'product', title: '품목', width: 180, editable: true, required: true },
  { key: 'qty', title: '수량', type: 'number', width: 80, editable: true, summary: 'sum' },
  { key: 'price', title: '단가', type: 'number', width: 110, editable: true },
];

const orders: Order[] = [
  { no: 'SO-2612-001', customer: '(주)한빛상사', date: '2026-12-01', amount: 1830000 },
  { no: 'SO-2612-002', customer: '대성물산(주)', date: '2026-12-02', amount: 420000 },
];

// 실제 화면에서는 마스터 행이 바뀔 때 서버에서 조회한다.
const itemsByOrder: Record<string, OrderItem[]> = {
  'SO-2612-001': [
    { seq: 1, product: 'A4 복사용지', qty: 30, price: 25000 },
    { seq: 2, product: '토너 카트리지', qty: 12, price: 90000 },
  ],
  'SO-2612-002': [{ seq: 1, product: '사무용 의자', qty: 2, price: 210000 }],
};
const empty: OrderItem[] = [];

export default function Basic() {
  const detail = useRef<DataGridRef<OrderItem>>(null);
  const [items, setItems] = useState<OrderItem[]>(empty);

  return (
    <MasterDetail
      masterTitle="주문 목록"
      masterCount={orders.length}
      master={
        <DataGrid
          aria-label="주문 목록"
          columns={orderColumns}
          data={orders}
          rowKey="no"
          height={150}
          onActiveRowChange={(_, key) => setItems((key && itemsByOrder[key]) || empty)}
        />
      }
      detailTitle="주문 품목"
      detailCount={items.length}
      detailExtra={
        <>
          <Button size="small" onClick={() => detail.current?.addRow({ seq: items.length + 1, qty: 1, price: 0 })}>
            행 추가
          </Button>
          <Button size="small" onClick={() => detail.current?.deleteRows()}>
            행 삭제
          </Button>
        </>
      }
      detail={
        <DataGrid
          ref={detail}
          aria-label="주문 품목"
          columns={itemColumns}
          data={items}
          rowKey={(r) => String(r.seq)}
          rowSelection
          summary
          height={180}
        />
      }
    />
  );
}
`;function S(){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,f.jsx)(a,{label:`가져오기 코드`,code:`import { MasterDetail } from '@kbiz-ui/patterns';`}),(0,f.jsxs)(`p`,{children:[`위에 마스터 그리드, 아래에 디테일 그리드를 둡니다. 마스터 그리드의 `,(0,f.jsx)(`code`,{children:`onActiveRowChange`}),`에서 하위 데이터를 조회해 디테일 그리드의`,` `,(0,f.jsx)(`code`,{children:`data`}),`를 바꿉니다. 새 `,(0,f.jsx)(`code`,{children:`data`}),`가 들어가면 디테일 그리드의 변경 상태는 처음부터 다시 시작합니다.`]}),(0,f.jsxs)(`p`,{children:[`높이는 보통 각 그리드의 `,(0,f.jsx)(`code`,{children:`height`}),`로 정합니다. 화면 높이를 꽉 채우려면 `,(0,f.jsx)(`code`,{children:`height`}),`와 `,(0,f.jsx)(`code`,{children:`ratio`}),`를 주고 두 그리드에`,` `,(0,f.jsx)(`code`,{children:`height="100%"`}),`를 줍니다.`]})]}),(0,f.jsx)(s,{id:`examples`,title:`예제`,children:(0,f.jsxs)(c,{id:`basic`,title:`주문 · 주문 품목`,children:[(0,f.jsx)(`p`,{children:`주문을 고르면 아래에 품목이 바뀝니다. 키보드로 위 그리드에서 ↑↓를 눌러도 같습니다.`}),(0,f.jsx)(o,{code:x,label:`주문 · 주문 품목 예제 코드`,children:(0,f.jsx)(b,{})})]})}),(0,f.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,f.jsxs)(`ul`,{children:[(0,f.jsxs)(`li`,{children:[`두 구역은 제목(`,(0,f.jsx)(`code`,{children:`h2`}),`)으로 이름 붙인 `,(0,f.jsx)(`code`,{children:`<section>`}),`입니다. 그리드에도 같은 이름을 `,(0,f.jsx)(`code`,{children:`aria-label`}),`로 줍니다.`]}),(0,f.jsx)(`li`,{children:`마스터 행이 바뀌어도 포커스는 마스터 그리드에 남습니다. Tab으로 디테일 그리드로 넘어갑니다.`})]})}),(0,f.jsx)(s,{id:`api`,title:`API`,children:(0,f.jsx)(l,{component:p,element:null})})]})}export{S as default};