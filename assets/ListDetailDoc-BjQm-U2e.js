import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Section-_1ZBZSJE.js";import{Ivn as n,Mvn as r,Nvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";import{t as u}from"./DataGrid-BOnCjuG-.js";import{t as d}from"./FormField-BWWF_SX6.js";import{t as f}from"./Input-BSSgULh0.js";import{t as p}from"./NumberInput-DC4fGqeb.js";import{t as m}from"./Select-e8mAPbHN.js";var h={root:`kb-ListDetail-root`,horizontal:`kb-ListDetail-horizontal`,vertical:`kb-ListDetail-vertical`,fill:`kb-ListDetail-fill`},g=i();function _({listTitle:e,list:n,listCount:r,listExtra:i,detailTitle:a,detail:o,detailExtra:s,layout:c=`horizontal`,listWidth:l,height:u,headingLevel:d=2,className:f,style:p}){let m={};return l!==void 0&&(m[`--kb-list-width`]=typeof l==`number`?`${l}px`:l),(0,g.jsxs)(`div`,{className:[h.root,h[c],u!==void 0&&h.fill,f].filter(Boolean).join(` `),style:{...m,...p,...u===void 0?{}:{height:u}},children:[(0,g.jsx)(t,{title:e,count:r,extra:i,level:d,children:n}),(0,g.jsx)(t,{title:a,extra:s,level:d,children:o})]})}try{_.displayName=`ListDetail`,_.__docgenInfo={description:`목록-상세 화면. 왼쪽(또는 위)의 목록에서 행을 고르면 오른쪽(또는 아래)에 상세를 보여 준다.`,displayName:`ListDetail`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,methods:[],props:{listTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`목록 제목`,name:`listTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},list:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`목록 영역. 보통 DataGrid를 넣는다.`,name:`list`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},listCount:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`목록 건수. 주면 제목 옆에 "총 N건"을 보인다.`,name:`listCount`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`number`}},listExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`목록 도구 영역(행 추가·삭제·엑셀 버튼 등)`,name:`listExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},detailTitle:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`상세 제목`,name:`detailTitle`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detail:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`상세 영역. 보통 FormField로 만든 폼을 넣는다.`,name:`detail`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!0,tags:{},type:{name:`ReactNode`}},detailExtra:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`상세 도구 영역`,name:`detailExtra`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`ReactNode`}},layout:{defaultValue:{value:`horizontal`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:"배치. `horizontal`은 목록 왼쪽·상세 오른쪽, `vertical`은 위아래. 좁은 화면에서는 항상 위아래.",name:`layout`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{default:`'horizontal'`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},listWidth:{defaultValue:{value:`'3fr'(목록:상세 = 3:2)`},declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:"가로 배치일 때 목록 너비. 예: `'60%'`, `640`",name:`listWidth`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{default:`'3fr'(목록:상세 = 3:2)`},type:{name:`string | number`}},height:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:'전체 높이. 주면 두 영역이 이 높이를 나눠 쓰고, 안의 그리드는 `height="100%"`로 채운다.',name:`height`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`string | number`}},headingLevel:{defaultValue:{value:2},declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:`영역 제목의 수준. 화면 제목(h1) 아래면 2.`,name:`headingLevel`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{default:`2`},type:{name:`enum`,raw:`HeadingLevel`,value:[{value:`3`},{value:`2`},{value:`4`}]}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/patterns/src/ListDetail/ListDetail.tsx`,name:`ListDetailProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}var v=e(n(),1),y=[{value:`B`,label:`매입처`},{value:`S`,label:`매출처`}],b=[{key:`code`,title:`코드`,width:80},{key:`name`,title:`거래처명`,width:140},{key:`kind`,title:`구분`,type:`select`,options:y,width:80},{key:`limit`,title:`여신한도`,type:`number`,width:110}],x=[{code:`C-001`,name:`(주)한빛상사`,kind:`B`,manager:`김민수`,limit:125e5},{code:`C-002`,name:`대성물산(주)`,kind:`S`,manager:`이서연`,limit:328e4},{code:`C-003`,name:`가람유통`,kind:`S`,manager:`박지훈`,limit:5e5}];function S(){let e=(0,v.useRef)(null),[t,n]=(0,v.useState)(null),[i,a]=(0,v.useState)(``),o=r=>{t&&(e.current?.updateRow(t.key,r),n({...t,row:{...t.row,...r}}))};return(0,g.jsx)(_,{listTitle:`거래처 목록`,listCount:x.length,list:(0,g.jsx)(u,{ref:e,"aria-label":`거래처 목록`,columns:b,data:x,rowKey:`code`,height:200,rowStatus:!0,onActiveRowChange:(e,t)=>n(e&&t?{key:t,row:e}:null)}),detailTitle:`거래처 상세`,detailExtra:(0,g.jsx)(r,{size:`small`,onClick:()=>a(JSON.stringify(e.current?.getChanges().updated.map(e=>e.code))),children:`변경 확인`}),detail:t?(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,g.jsx)(d,{label:`거래처명`,layout:`horizontal`,labelWidth:72,required:!0,children:(0,g.jsx)(f,{value:t.row.name,onChange:e=>o({name:e.target.value})})}),(0,g.jsx)(d,{label:`구분`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(m,{value:t.row.kind,options:y,onChange:e=>o({kind:e??``})})}),(0,g.jsx)(d,{label:`담당자`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(f,{value:t.row.manager,onChange:e=>o({manager:e.target.value})})}),(0,g.jsx)(d,{label:`여신한도`,layout:`horizontal`,labelWidth:72,children:(0,g.jsx)(p,{value:t.row.limit,min:0,suffix:`원`,onChange:e=>o({limit:e??0})})}),(0,g.jsx)(`p`,{role:`status`,style:{margin:0},children:i&&(0,g.jsxs)(g.Fragment,{children:[`수정된 행: `,(0,g.jsx)(`code`,{children:i})]})})]}):(0,g.jsx)(`p`,{children:`목록에서 거래처를 고르세요.`})})}var C=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button, FormField, Input, NumberInput, Select } from '@kbiz-ui/react';
import { ListDetail } from '@kbiz-ui/patterns';
import { useRef, useState } from 'react';

interface Customer {
  code: string;
  name: string;
  kind: string;
  manager: string;
  limit: number;
}

const kinds = [
  { value: 'B', label: '매입처' },
  { value: 'S', label: '매출처' },
];

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '코드', width: 80 },
  { key: 'name', title: '거래처명', width: 140 },
  { key: 'kind', title: '구분', type: 'select', options: kinds, width: 80 },
  { key: 'limit', title: '여신한도', type: 'number', width: 110 },
];

const data: Customer[] = [
  { code: 'C-001', name: '(주)한빛상사', kind: 'B', manager: '김민수', limit: 12500000 },
  { code: 'C-002', name: '대성물산(주)', kind: 'S', manager: '이서연', limit: 3280000 },
  { code: 'C-003', name: '가람유통', kind: 'S', manager: '박지훈', limit: 500000 },
];

export default function Basic() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const [current, setCurrent] = useState<{ key: string; row: Customer } | null>(null);
  const [changes, setChanges] = useState('');

  // 상세 폼을 고치면 그리드 행도 고친다(행 상태가 '수정'이 된다).
  const change = (patch: Partial<Customer>) => {
    if (!current) return;
    grid.current?.updateRow(current.key, patch);
    setCurrent({ ...current, row: { ...current.row, ...patch } });
  };

  return (
    <ListDetail
      listTitle="거래처 목록"
      listCount={data.length}
      list={
        <DataGrid
          ref={grid}
          aria-label="거래처 목록"
          columns={columns}
          data={data}
          rowKey="code"
          height={200}
          rowStatus
          onActiveRowChange={(row, key) => setCurrent(row && key ? { key, row } : null)}
        />
      }
      detailTitle="거래처 상세"
      detailExtra={
        <Button size="small" onClick={() => setChanges(JSON.stringify(grid.current?.getChanges().updated.map((c) => c.code)))}>
          변경 확인
        </Button>
      }
      detail={
        current ? (
          <div style={{ display: 'grid', gap: 8 }}>
            <FormField label="거래처명" layout="horizontal" labelWidth={72} required>
              <Input value={current.row.name} onChange={(e) => change({ name: e.target.value })} />
            </FormField>
            <FormField label="구분" layout="horizontal" labelWidth={72}>
              <Select value={current.row.kind} options={kinds} onChange={(kind) => change({ kind: kind ?? '' })} />
            </FormField>
            <FormField label="담당자" layout="horizontal" labelWidth={72}>
              <Input value={current.row.manager} onChange={(e) => change({ manager: e.target.value })} />
            </FormField>
            <FormField label="여신한도" layout="horizontal" labelWidth={72}>
              <NumberInput value={current.row.limit} min={0} suffix="원" onChange={(limit) => change({ limit: limit ?? 0 })} />
            </FormField>
            <p role="status" style={{ margin: 0 }}>
              {changes && <>수정된 행: <code>{changes}</code></>}
            </p>
          </div>
        ) : (
          <p>목록에서 거래처를 고르세요.</p>
        )
      }
    />
  );
}
`,w={padding:16,border:`1px dashed var(--kb-color-border)`,borderRadius:4};function T(){return(0,g.jsx)(_,{layout:`vertical`,listTitle:`공지 목록`,list:(0,g.jsx)(`div`,{style:w,children:`목록 영역`}),detailTitle:`공지 내용`,detail:(0,g.jsx)(`div`,{style:w,children:`상세 영역`})})}var E=`import { ListDetail } from '@kbiz-ui/patterns';

const box = { padding: 16, border: '1px dashed var(--kb-color-border)', borderRadius: 4 } as const;

export default function Vertical() {
  return (
    <ListDetail
      layout="vertical"
      listTitle="공지 목록"
      list={<div style={box}>목록 영역</div>}
      detailTitle="공지 내용"
      detail={<div style={box}>상세 영역</div>}
    />
  );
}
`;function D(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(a,{label:`가져오기 코드`,code:`import { ListDetail } from '@kbiz-ui/patterns';`}),(0,g.jsxs)(`p`,{children:[`목록(`,(0,g.jsx)(`code`,{children:`list`}),`)과 상세(`,(0,g.jsx)(`code`,{children:`detail`}),`) 두 구역의 배치와 제목만 맡습니다. 둘을 잇는 일은 쓰는 쪽에서 합니다. 보통 DataGrid의`,` `,(0,g.jsx)(`code`,{children:`onActiveRowChange`}),`로 고른 행을 상세 폼에 넣고, 폼을 고치면 `,(0,g.jsx)(`code`,{children:`ref.updateRow()`}),`로 그리드 행을 고칩니다.`]})]}),(0,g.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,g.jsxs)(c,{id:`basic`,title:`목록 + 상세 폼`,children:[(0,g.jsx)(`p`,{children:`목록에서 행을 고르고 상세를 고쳐 보세요. 그리드의 상태 열에 "수정"이 표시되고, 저장할 때 변경 행만 꺼낼 수 있습니다.`}),(0,g.jsx)(o,{code:C,label:`목록 + 상세 폼 예제 코드`,children:(0,g.jsx)(S,{})})]}),(0,g.jsxs)(c,{id:`vertical`,title:`위아래 배치`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`layout="vertical"`}),`은 목록 아래에 상세를 둡니다. 가로 배치도 좁은 화면(960px 이하)에서는 위아래로 바뀝니다.`]}),(0,g.jsx)(o,{code:E,label:`위아래 배치 예제 코드`,children:(0,g.jsx)(T,{})})]})]}),(0,g.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,g.jsxs)(`ul`,{children:[(0,g.jsxs)(`li`,{children:[`두 구역은 제목(`,(0,g.jsx)(`code`,{children:`h2`}),`)으로 이름 붙인 `,(0,g.jsx)(`code`,{children:`<section>`}),`이라 제목·영역 단위로 이동할 수 있습니다. 화면 구조에 맞게`,` `,(0,g.jsx)(`code`,{children:`headingLevel`}),`을 바꿉니다.`]}),(0,g.jsx)(`li`,{children:`건수("총 N건")는 제목 옆 글자로 보여 줍니다.`})]})}),(0,g.jsx)(s,{id:`api`,title:`API`,children:(0,g.jsx)(l,{component:_,element:null})})]})}export{D as default};