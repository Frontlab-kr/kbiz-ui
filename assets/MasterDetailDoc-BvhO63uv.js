import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Section-_1ZBZSJE.js";import{Ivn as n,Mvn as r,Nvn as i,fvn as a,pvn as o}from"./index-BxVuiEI_.js";import{t as s}from"./CodeBlock-DwlOXqPB.js";import{t as c}from"./Demo-Cm1eP0ie.js";import{n as l,r as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";import{t as f}from"./DataGrid-BOnCjuG-.js";import{t as p}from"./Empty-D_OON_no.js";var m={root:`kb-MasterDetail-root`,fill:`kb-MasterDetail-fill`},h=i();function g({masterTitle:e,master:n,masterCount:r,masterExtra:i,detailTitle:a,detail:o,detailCount:s,detailExtra:c,height:l,ratio:u=[1,1],headingLevel:d=2,className:f,style:p}){let g=l!==void 0,_=g?{"--kb-master-ratio":`${u[0]}fr`,"--kb-detail-ratio":`${u[1]}fr`,height:l}:{};return(0,h.jsxs)(`div`,{className:[m.root,g&&m.fill,f].filter(Boolean).join(` `),style:{..._,...p},children:[(0,h.jsx)(t,{title:e,count:r,extra:i,level:d,children:n}),(0,h.jsx)(t,{title:a,count:s,extra:c,level:d,children:o})]})}try{g.displayName=`MasterDetail`,g.__docgenInfo={description:`마스터-디테일 화면. 위 그리드(마스터)에서 행을 고르면 아래 그리드(디테일)에 하위 데이터를 보여 준다.`,displayName:`MasterDetail`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,methods:[],props:{masterTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 제목. 예: 주문 목록`,name:`masterTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},master:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 영역. 보통 DataGrid를 넣는다.`,name:`master`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},masterCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 건수. 주면 "총 N건"을 보인다.`,name:`masterCount`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`number`}},masterExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`마스터 도구 영역`,name:`masterExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},detailTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 제목. 예: 주문 품목`,name:`detailTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detail:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 영역. 마스터에서 고른 행의 하위 데이터를 보여 주는 DataGrid`,name:`detail`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detailCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 건수`,name:`detailCount`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`number`}},detailExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`디테일 도구 영역(행 추가·삭제 등)`,name:`detailExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},height:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:'전체 높이. 주면 `ratio`대로 나눠 쓰고, 안의 그리드는 `height="100%"`로 채운다. 없으면 각 그리드의 `height`를 따른다.',name:`height`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`string | number`}},ratio:{defaultValue:{value:`[1, 1]`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:"`height`가 있을 때 마스터:디테일 높이 비율",name:`ratio`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{default:`[1, 1]`},type:{name:`[number, number]`}},headingLevel:{defaultValue:{value:2},declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:`영역 제목의 수준`,name:`headingLevel`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{default:`2`},type:{name:`enum`,raw:`HeadingLevel`,value:[{value:`3`},{value:`2`},{value:`4`}]}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/patterns/src/MasterDetail/MasterDetail.tsx`,name:`MasterDetailProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var _=e(n(),1),v=[{key:`no`,title:`주문번호`,width:120},{key:`customer`,title:`거래처`,width:160},{key:`date`,title:`주문일`,type:`date`,width:110},{key:`amount`,title:`주문금액`,type:`number`,width:130}],y=[{key:`seq`,title:`순번`,type:`number`,width:60},{key:`product`,title:`품목`,width:180,editable:!0,required:!0},{key:`qty`,title:`수량`,type:`number`,width:80,editable:!0,summary:`sum`},{key:`price`,title:`단가`,type:`number`,width:110,editable:!0}],b=[{no:`SO-2612-001`,customer:`(주)한빛상사`,date:`2026-12-01`,amount:183e4},{no:`SO-2612-002`,customer:`대성물산(주)`,date:`2026-12-02`,amount:42e4}],x={"SO-2612-001":[{seq:1,product:`A4 복사용지`,qty:30,price:25e3},{seq:2,product:`토너 카트리지`,qty:12,price:9e4}],"SO-2612-002":[{seq:1,product:`사무용 의자`,qty:2,price:21e4}]},S=[];function C(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(S);return(0,h.jsx)(g,{masterTitle:`주문 목록`,masterCount:b.length,master:(0,h.jsx)(f,{"aria-label":`주문 목록`,columns:v,data:b,rowKey:`no`,height:150,onActiveRowChange:(e,t)=>n(t&&x[t]||S)}),detailTitle:`주문 품목`,detailCount:t.length,detailExtra:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{size:`small`,onClick:()=>e.current?.addRow({seq:t.length+1,qty:1,price:0}),children:`행 추가`}),(0,h.jsx)(r,{size:`small`,onClick:()=>e.current?.deleteRows(),children:`행 삭제`})]}),detail:(0,h.jsx)(f,{ref:e,"aria-label":`주문 품목`,columns:y,data:t,rowKey:e=>String(e.seq),rowSelection:!0,summary:!0,height:180})})}var w=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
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
`,T=[{key:`id`,title:`사번`,width:100},{key:`name`,title:`이름`,width:100},{key:`dept`,title:`부서`,width:140}],E=[{key:`name`,title:`자격증`,width:200},{key:`issuer`,title:`발급 기관`,width:160},{key:`date`,title:`취득일`,type:`date`,width:110}],D=[{id:`2019031`,name:`김민준`,dept:`정보전략팀`},{id:`2021007`,name:`이서연`,dept:`인사팀`}],O={2019031:[{name:`정보처리기사`,issuer:`한국산업인력공단`,date:`2018-11-23`},{name:`SQLD`,issuer:`한국데이터산업진흥원`,date:`2020-04-10`}],2021007:[]};function k(){let[e,t]=(0,_.useState)([]),[n,i]=(0,_.useState)(null),[a,o]=(0,_.useState)([]),s=n?(0,h.jsx)(p,{size:`small`,description:`${n.name} 님은 등록한 자격증이 없습니다.`}):(0,h.jsx)(p,{size:`small`,image:null,description:`위 사원 목록에서 사원을 고르면 자격증이 보입니다.`});return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,h.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,h.jsx)(r,{type:`primary`,onClick:()=>t(D),children:`조회`}),(0,h.jsx)(r,{onClick:()=>t([]),children:`결과 비우기`})]}),(0,h.jsx)(g,{masterTitle:`사원 목록`,masterCount:e.length,master:(0,h.jsx)(f,{"aria-label":`사원 목록`,columns:T,data:e,rowKey:`id`,height:130,emptyText:(0,h.jsx)(p,{size:`small`,image:null,description:`조회 버튼을 눌러 사원을 불러오세요.`}),onActiveRowChange:e=>{i(e),o(e?O[e.id]??[]:[])}}),detailTitle:n?`자격증 — ${n.name}`:`자격증`,detailCount:n?a.length:void 0,detailExtra:(0,h.jsx)(r,{size:`small`,disabled:!n,children:`자격증 추가`}),detail:(0,h.jsx)(f,{"aria-label":`자격증`,columns:E,data:a,rowKey:`name`,height:150,emptyText:s})})]})}var A=`import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { Button, Empty } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useState } from 'react';

interface Employee {
  id: string;
  name: string;
  dept: string;
}

interface Certificate {
  name: string;
  issuer: string;
  date: string;
}

const employeeColumns: GridColumn<Employee>[] = [
  { key: 'id', title: '사번', width: 100 },
  { key: 'name', title: '이름', width: 100 },
  { key: 'dept', title: '부서', width: 140 },
];

const certColumns: GridColumn<Certificate>[] = [
  { key: 'name', title: '자격증', width: 200 },
  { key: 'issuer', title: '발급 기관', width: 160 },
  { key: 'date', title: '취득일', type: 'date', width: 110 },
];

const employees: Employee[] = [
  { id: '2019031', name: '김민준', dept: '정보전략팀' },
  { id: '2021007', name: '이서연', dept: '인사팀' },
];
const certsById: Record<string, Certificate[]> = {
  '2019031': [
    { name: '정보처리기사', issuer: '한국산업인력공단', date: '2018-11-23' },
    { name: 'SQLD', issuer: '한국데이터산업진흥원', date: '2020-04-10' },
  ],
  '2021007': [],
};

/** 조회 전이나 조회 결과가 0건이면 마스터 행이 없다. 디테일은 무엇을 해야 하는지 안내하고 편집 버튼을 막는다. */
export default function NoSelection() {
  const [list, setList] = useState<Employee[]>([]);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [certs, setCerts] = useState<Certificate[]>([]);

  const detailEmpty = selected ? (
    <Empty size="small" description={\`\${selected.name} 님은 등록한 자격증이 없습니다.\`} />
  ) : (
    <Empty size="small" image={null} description="위 사원 목록에서 사원을 고르면 자격증이 보입니다." />
  );

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button type="primary" onClick={() => setList(employees)}>
          조회
        </Button>
        <Button onClick={() => setList([])}>결과 비우기</Button>
      </div>
      <MasterDetail
        masterTitle="사원 목록"
        masterCount={list.length}
        master={
          <DataGrid
            aria-label="사원 목록"
            columns={employeeColumns}
            data={list}
            rowKey="id"
            height={130}
            emptyText={<Empty size="small" image={null} description="조회 버튼을 눌러 사원을 불러오세요." />}
            onActiveRowChange={(row) => {
              setSelected(row);
              setCerts(row ? (certsById[row.id] ?? []) : []);
            }}
          />
        }
        detailTitle={selected ? \`자격증 — \${selected.name}\` : '자격증'}
        detailCount={selected ? certs.length : undefined}
        detailExtra={
          <Button size="small" disabled={!selected}>
            자격증 추가
          </Button>
        }
        detail={<DataGrid aria-label="자격증" columns={certColumns} data={certs} rowKey="name" height={150} emptyText={detailEmpty} />}
      />
    </div>
  );
}
`,j=[{key:`no`,title:`입고번호`,width:130},{key:`supplier`,title:`공급처`,width:160},{key:`date`,title:`입고일`,type:`date`,width:110}],M=[{key:`seq`,title:`순번`,type:`number`,width:60},{key:`product`,title:`품목`,width:170,editable:!0,required:!0},{key:`qty`,title:`입고 수량`,type:`number`,width:100,editable:!0,required:!0,summary:`sum`},{key:`location`,title:`적치 위치`,width:110,editable:!0}],N=[{no:`GR-2612-0101`,supplier:`동아제지(주)`,date:`2026-12-03`},{no:`GR-2612-0102`,supplier:`세진전자`,date:`2026-12-04`}],P={"GR-2612-0101":[{seq:1,product:`A4 복사용지 80g`,qty:120,location:`A-01-03`},{seq:2,product:`A3 복사용지 80g`,qty:40,location:`A-01-04`}],"GR-2612-0102":[{seq:1,product:`무선 마우스`,qty:30,location:`C-02-01`}]};function F(){let e=o(),t=(0,_.useRef)(null),[n,i]=(0,_.useState)(null),[a,s]=(0,_.useState)([]),[c,l]=(0,_.useState)(0),u=t=>{c>0&&e.warning(`저장하지 않은 변경 ${c}건을 버렸습니다.`),i(t),s(t?P[t]??[]:[])};return(0,h.jsx)(g,{masterTitle:`입고 목록`,masterCount:N.length,master:(0,h.jsx)(f,{"aria-label":`입고 목록`,columns:j,data:N,rowKey:`no`,height:130,onActiveRowChange:(e,t)=>u(t)}),detailTitle:n?`입고 품목 (${n})`:`입고 품목`,detailCount:a.length,detailExtra:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{size:`small`,onClick:()=>{let e=Math.max(0,...(t.current?.getData()??[]).map(e=>e.seq));t.current?.addRow({seq:e+1,qty:0,location:``})},children:`행 추가`}),(0,h.jsx)(r,{size:`small`,onClick:()=>t.current?.deleteRows(),children:`행 삭제`}),(0,h.jsx)(r,{size:`small`,disabled:c===0,onClick:()=>t.current?.revert(),children:`취소`}),(0,h.jsxs)(r,{size:`small`,type:`primary`,onClick:()=>{let r=t.current;if(!r||!n)return;if(!r.hasChanges()){e.info(`변경한 내용이 없습니다.`);return}let i=r.validate();if(i.length>0){e.error(`${i.length}개 칸을 확인하세요.`,{description:`${i[0].title}: ${i[0].message}`});return}let{created:a,updated:o,deleted:s}=r.getChanges();P[n]=r.getData(),r.commit(),e.success(`신규 ${a.length}건, 수정 ${o.length}건, 삭제 ${s.length}건을 저장했습니다.`)},children:[`저장`,c>0?` (${c})`:``]})]}),detail:(0,h.jsx)(f,{ref:t,"aria-label":`입고 품목`,columns:M,data:a,rowKey:e=>String(e.seq),rowSelection:!0,summary:!0,height:190,onRowsChange:e=>l(e.filter(e=>e.status).length)})})}function I(){return(0,h.jsx)(a,{children:(0,h.jsx)(F,{})})}var L=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button, ToastProvider, useToast } from '@kbiz-ui/react';
import { MasterDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Receipt {
  no: string;
  supplier: string;
  date: string;
}

interface ReceiptItem {
  seq: number;
  product: string;
  qty: number;
  location: string;
}

const receiptColumns: GridColumn<Receipt>[] = [
  { key: 'no', title: '입고번호', width: 130 },
  { key: 'supplier', title: '공급처', width: 160 },
  { key: 'date', title: '입고일', type: 'date', width: 110 },
];

const itemColumns: GridColumn<ReceiptItem>[] = [
  { key: 'seq', title: '순번', type: 'number', width: 60 },
  { key: 'product', title: '품목', width: 170, editable: true, required: true },
  { key: 'qty', title: '입고 수량', type: 'number', width: 100, editable: true, required: true, summary: 'sum' },
  { key: 'location', title: '적치 위치', width: 110, editable: true },
];

const receipts: Receipt[] = [
  { no: 'GR-2612-0101', supplier: '동아제지(주)', date: '2026-12-03' },
  { no: 'GR-2612-0102', supplier: '세진전자', date: '2026-12-04' },
];

/** 서버라고 생각한다. 저장하면 여기에 반영된다. */
const server: Record<string, ReceiptItem[]> = {
  'GR-2612-0101': [
    { seq: 1, product: 'A4 복사용지 80g', qty: 120, location: 'A-01-03' },
    { seq: 2, product: 'A3 복사용지 80g', qty: 40, location: 'A-01-04' },
  ],
  'GR-2612-0102': [{ seq: 1, product: '무선 마우스', qty: 30, location: 'C-02-01' }],
};

function Screen() {
  const toast = useToast();
  const detail = useRef<DataGridRef<ReceiptItem>>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [items, setItems] = useState<ReceiptItem[]>([]);
  const [dirty, setDirty] = useState(0);

  const changeMaster = (key: string | null) => {
    // 실제 화면에서는 Dialog로 "저장하지 않은 변경이 있습니다. 이동할까요?"를 묻는다.
    if (dirty > 0) toast.warning(\`저장하지 않은 변경 \${dirty}건을 버렸습니다.\`);
    setCurrent(key);
    setItems(key ? (server[key] ?? []) : []);
  };

  const addRow = () => {
    const max = Math.max(0, ...(detail.current?.getData() ?? []).map((r) => r.seq));
    detail.current?.addRow({ seq: max + 1, qty: 0, location: '' });
  };

  const save = () => {
    const grid = detail.current;
    if (!grid || !current) return;
    if (!grid.hasChanges()) {
      toast.info('변경한 내용이 없습니다.');
      return;
    }
    // 1) 검사: 오류가 있으면 첫 오류 칸으로 포커스가 간다.
    const errors = grid.validate();
    if (errors.length > 0) {
      toast.error(\`\${errors.length}개 칸을 확인하세요.\`, { description: \`\${errors[0]!.title}: \${errors[0]!.message}\` });
      return;
    }
    // 2) 변경분만 서버로 보낸다(신규·수정·삭제).
    const { created, updated, deleted } = grid.getChanges();
    server[current] = grid.getData();
    // 3) 저장이 끝나면 현재 값을 원본으로 삼는다.
    grid.commit();
    toast.success(\`신규 \${created.length}건, 수정 \${updated.length}건, 삭제 \${deleted.length}건을 저장했습니다.\`);
  };

  return (
    <MasterDetail
      masterTitle="입고 목록"
      masterCount={receipts.length}
      master={
        <DataGrid
          aria-label="입고 목록"
          columns={receiptColumns}
          data={receipts}
          rowKey="no"
          height={130}
          onActiveRowChange={(_, key) => changeMaster(key)}
        />
      }
      detailTitle={current ? \`입고 품목 (\${current})\` : '입고 품목'}
      detailCount={items.length}
      detailExtra={
        <>
          <Button size="small" onClick={addRow}>
            행 추가
          </Button>
          <Button size="small" onClick={() => detail.current?.deleteRows()}>
            행 삭제
          </Button>
          <Button size="small" disabled={dirty === 0} onClick={() => detail.current?.revert()}>
            취소
          </Button>
          <Button size="small" type="primary" onClick={save}>
            저장{dirty > 0 ? \` (\${dirty})\` : ''}
          </Button>
        </>
      }
      detail={
        <DataGrid
          ref={detail}
          aria-label="입고 품목"
          columns={itemColumns}
          data={items}
          rowKey={(r) => String(r.seq)}
          rowSelection
          summary
          height={190}
          onRowsChange={(rows) => setDirty(rows.filter((r) => r.status).length)}
        />
      }
    />
  );
}

export default function SaveFlow() {
  return (
    <ToastProvider>
      <Screen />
    </ToastProvider>
  );
}
`;function R(){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(l,{id:`usage`,title:`사용법`,children:[(0,h.jsx)(s,{label:`가져오기 코드`,code:`import { MasterDetail } from '@kbiz-ui/patterns';`}),(0,h.jsxs)(`p`,{children:[`위에 마스터 그리드, 아래에 디테일 그리드를 둡니다. 마스터 그리드의 `,(0,h.jsx)(`code`,{children:`onActiveRowChange`}),`에서 하위 데이터를 조회해 디테일 그리드의`,` `,(0,h.jsx)(`code`,{children:`data`}),`를 바꿉니다. 새 `,(0,h.jsx)(`code`,{children:`data`}),`가 들어가면 디테일 그리드의 변경 상태는 처음부터 다시 시작합니다.`]}),(0,h.jsxs)(`p`,{children:[`높이는 보통 각 그리드의 `,(0,h.jsx)(`code`,{children:`height`}),`로 정합니다. 화면 높이를 꽉 채우려면 `,(0,h.jsx)(`code`,{children:`height`}),`와 `,(0,h.jsx)(`code`,{children:`ratio`}),`를 주고 두 그리드에`,` `,(0,h.jsx)(`code`,{children:`height="100%"`}),`를 줍니다.`]})]}),(0,h.jsxs)(l,{id:`examples`,title:`예제`,children:[(0,h.jsxs)(u,{id:`basic`,title:`주문 · 주문 품목`,children:[(0,h.jsx)(`p`,{children:`주문을 고르면 아래에 품목이 바뀝니다. 키보드로 위 그리드에서 ↑↓를 눌러도 같습니다.`}),(0,h.jsx)(c,{code:w,label:`주문 · 주문 품목 예제 코드`,children:(0,h.jsx)(C,{})})]}),(0,h.jsxs)(u,{id:`save-flow`,title:`디테일 행 추가 · 저장`,children:[(0,h.jsxs)(`p`,{children:[`디테일 그리드의 ref로 `,(0,h.jsx)(`code`,{children:`addRow()`}),`·`,(0,h.jsx)(`code`,{children:`deleteRows()`}),`를 부르고, 저장할 때는 `,(0,h.jsx)(`code`,{children:`validate()`}),`로 검사한 뒤`,` `,(0,h.jsx)(`code`,{children:`getChanges()`}),`로 신규·수정·삭제 행만 서버에 보냅니다. 저장이 끝나면 `,(0,h.jsx)(`code`,{children:`commit()`}),`으로 상태 표시를 지우고, 취소는`,` `,(0,h.jsx)(`code`,{children:`revert()`}),`입니다.`]}),(0,h.jsxs)(`p`,{children:[`마스터 행을 바꾸면 디테일 `,(0,h.jsx)(`code`,{children:`data`}),`가 바뀌어 저장하지 않은 변경이 사라집니다. `,(0,h.jsx)(`code`,{children:`onRowsChange`}),`로 변경 건수를 세어 두고, 실제 화면에서는 이동 전에 Dialog로 확인합니다(예제는 Toast로 알리기만 합니다).`]}),(0,h.jsx)(c,{code:L,label:`디테일 저장 예제 코드`,children:(0,h.jsx)(I,{})})]}),(0,h.jsxs)(u,{id:`no-selection`,title:`마스터 선택이 없을 때`,children:[(0,h.jsxs)(`p`,{children:[`조회 전이거나 조회 결과가 0건이면 고른 마스터 행이 없습니다(`,(0,h.jsx)(`code`,{children:`onActiveRowChange`}),`가 `,(0,h.jsx)(`code`,{children:`null`}),`을 줍니다). 디테일 그리드의`,` `,(0,h.jsx)(`code`,{children:`emptyText`}),`에 무엇을 하면 되는지 안내하고, 행 추가 같은 편집 버튼은 막습니다. "고른 행이 없음"과 "고른 행의 하위 데이터가 0건"은 글을 다르게 씁니다.`]}),(0,h.jsx)(c,{code:A,label:`마스터 선택 없음 예제 코드`,children:(0,h.jsx)(k,{})})]})]}),(0,h.jsx)(l,{id:`accessibility`,title:`접근성`,children:(0,h.jsxs)(`ul`,{children:[(0,h.jsxs)(`li`,{children:[`두 구역은 제목(`,(0,h.jsx)(`code`,{children:`h2`}),`)으로 이름 붙인 `,(0,h.jsx)(`code`,{children:`<section>`}),`입니다. 그리드에도 같은 이름을 `,(0,h.jsx)(`code`,{children:`aria-label`}),`로 줍니다.`]}),(0,h.jsx)(`li`,{children:`마스터 행이 바뀌어도 포커스는 마스터 그리드에 남습니다. Tab으로 디테일 그리드로 넘어갑니다.`}),(0,h.jsx)(`li`,{children:`디테일 제목에 고른 마스터를 넣으면(예: "입고 품목 (GR-2612-0101)") 디테일 영역으로 옮겨 갔을 때 어떤 행의 하위 데이터인지 바로 들립니다.`}),(0,h.jsxs)(`li`,{children:[`저장 결과·검사 오류는 Toast로 알립니다. 검사 오류가 있으면 `,(0,h.jsx)(`code`,{children:`validate()`}),`가 첫 오류 칸으로 포커스를 옮깁니다.`]}),(0,h.jsxs)(`li`,{children:[`마스터 행이 없을 때 막은 버튼은 `,(0,h.jsx)(`code`,{children:`disabled`}),`로 두어 Tab 순서에서 빠지고, 빈 상태 안내 글로 이유를 알립니다.`]})]})}),(0,h.jsx)(l,{id:`api`,title:`API`,children:(0,h.jsx)(d,{component:g,element:null})})]})}export{R as default};