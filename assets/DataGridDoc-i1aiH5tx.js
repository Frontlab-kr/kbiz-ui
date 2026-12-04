import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./DataGrid-BOnCjuG-.js";import{Ivn as n,Mvn as r,Nvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./CodeBlock-DwlOXqPB.js";import{t as s}from"./Demo-Cm1eP0ie.js";import{n as c,r as l,t as u}from"./DocPage-CAHIGnGl.js";import{t as d}from"./PropsTable-B0MEPH69.js";var f=[`한빛상사`,`대성물산`,`가람유통`,`세움정밀`,`누리테크`,`동해수산`,`미래건설`,`하나식품`,`서진전자`,`태양산업`],p=[`김민준`,`이서연`,`박지호`,`최수아`,`정도윤`];function m(e){return Array.from({length:e},(e,t)=>({code:`C-${String(t+1).padStart(5,`0`)}`,name:`${f[t%f.length]}${t>=f.length?` ${Math.floor(t/f.length)+1}`:``}`,kind:t%3==0?`S`:`B`,owner:p[t%p.length],limit:t*7919%50*1e6+5e6,balance:t*104729%9e3*1e3,since:`2026-${String(t%12+1).padStart(2,`0`)}-${String(t%28+1).padStart(2,`0`)}`,active:t%7!=0}))}var h=[{value:`B`,label:`매입`},{value:`S`,label:`매출`}],g=[{key:`code`,title:`거래처코드`,width:110,fixed:`left`},{key:`name`,title:`거래처명`,width:160,fixed:`left`},{title:`거래 정보`,children:[{key:`kind`,title:`구분`,width:80,type:`select`,options:h},{key:`owner`,title:`담당자`,width:90}]},{title:`금액(원)`,children:[{key:`limit`,title:`여신한도`,width:150,type:`number`,summary:`sum`},{key:`balance`,title:`미수금`,width:150,type:`number`,summary:`sum`}]},{key:`since`,title:`등록일`,width:110,type:`date`},{key:`active`,title:`사용`,width:64,type:`checkbox`}],_=i(),v=m(30);function y(){return(0,_.jsx)(t,{"aria-label":`거래처 목록`,columns:g,data:v,rowKey:`code`,rowNumber:!0,summary:!0,height:360})}var b=e(n(),1),x=m(8),S=[{key:`code`,title:`거래처코드`,width:110},{key:`name`,title:`거래처명`,width:150,editable:!0},{key:`kind`,title:`구분`,width:80,type:`select`,options:h,editable:!0},{key:`limit`,title:`여신한도`,width:140,type:`number`,editable:!0},{key:`since`,title:`등록일`,width:110,type:`date`,editable:!0}];function C(){let[e,n]=(0,b.useState)([]);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,_.jsx)(t,{"aria-label":`거래처 목록 (복사·붙여넣기)`,columns:S,data:x,rowKey:`code`,rowSelection:!0,rowNumber:!0,height:320,onCellChange:e=>n(t=>[`${e.rowKey} ${e.columnKey}: ${String(e.oldValue)} → ${String(e.value)}`,...t].slice(0,5))}),(0,_.jsx)(`pre`,{style:{margin:0,minHeight:60,fontSize:12},"aria-label":`최근 변경`,children:e.join(`
`)||`엑셀에서 두세 칸을 복사해 거래처명 칸에 붙여 넣어 보세요.`})]})}var w=`import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { useState } from 'react';
import { kindOptions, makeCustomers, type Customer } from './data';

const rows = makeCustomers(8);

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110 },
  { key: 'name', title: '거래처명', width: 150, editable: true },
  { key: 'kind', title: '구분', width: 80, type: 'select', options: kindOptions, editable: true },
  { key: 'limit', title: '여신한도', width: 140, type: 'number', editable: true },
  { key: 'since', title: '등록일', width: 110, type: 'date', editable: true },
];

/**
 * Ctrl+C: 현재 칸(행을 체크했으면 체크한 행 전체를 머리글과 함께) 복사.
 * Ctrl+V: 엑셀에서 복사한 범위를 현재 칸부터 붙여 넣는다. 편집할 수 없거나 형식이 틀린 칸은 건너뛴다.
 */
export default function Clipboard() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DataGrid
        aria-label="거래처 목록 (복사·붙여넣기)"
        columns={columns}
        data={rows}
        rowKey="code"
        rowSelection
        rowNumber
        height={320}
        onCellChange={(c) => setLog((l) => [\`\${c.rowKey} \${c.columnKey}: \${String(c.oldValue)} → \${String(c.value)}\`, ...l].slice(0, 5))}
      />
      <pre style={{ margin: 0, minHeight: 60, fontSize: 12 }} aria-label="최근 변경">
        {log.join('\\n') || '엑셀에서 두세 칸을 복사해 거래처명 칸에 붙여 넣어 보세요.'}
      </pre>
    </div>
  );
}
`,T=m(40);function E(){return(0,_.jsx)(t,{"aria-label":`거래처 목록 (열 설정)`,columns:g,data:T,rowKey:`code`,rowNumber:!0,columnSettings:!0,defaultColumnVisibility:{balance:!1},stateKey:`docs-data-grid-column-settings`,height:360})}var D=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(40);

/**
 * '열 설정'에서 열을 숨기고 순서를 바꾼다. stateKey를 주면 너비·순서·숨김을 브라우저에 저장해
 * 새로 고침해도 유지된다(화면마다 다른 이름을 쓴다).
 */
export default function ColumnSettings() {
  return (
    <DataGrid
      aria-label="거래처 목록 (열 설정)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      columnSettings
      defaultColumnVisibility={{ balance: false }}
      stateKey="docs-data-grid-column-settings"
      height={360}
    />
  );
}
`,O=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(30);

export default function Basic() {
  return (
    <DataGrid
      aria-label="거래처 목록"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      height={360}
    />
  );
}
`,k=[{key:`code`,title:`거래처코드`,width:110},{key:`name`,title:`거래처명`,width:160,editable:!0,required:!0},{key:`kind`,title:`구분`,width:90,type:`select`,options:h,editable:!0},{key:`limit`,title:`여신한도`,width:130,type:`number`,editable:!0,summary:`sum`},{key:`since`,title:`등록일`,width:120,type:`date`,editable:!0},{key:`active`,title:`사용`,width:64,type:`checkbox`,editable:!0}],A=m(6);function j(){let e=(0,b.useRef)(null),[n,i]=(0,b.useState)(``);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,_.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,_.jsx)(r,{onClick:()=>e.current.addRow(),children:`행 추가`}),(0,_.jsx)(r,{danger:!0,onClick:()=>e.current.deleteRows(),children:`행 삭제`}),(0,_.jsx)(r,{onClick:()=>e.current.revert(),children:`취소`}),(0,_.jsx)(r,{type:`primary`,onClick:()=>{let t=e.current.validate();if(t.length){i(`입력 오류 ${t.length}건: ${t[0].message}`);return}let n=e.current.getChanges();i(JSON.stringify(n,null,2)),e.current.commit()},children:`저장`})]}),(0,_.jsx)(t,{ref:e,"aria-label":`거래처 편집`,columns:k,data:A,rowKey:`code`,rowSelection:!0,summary:!0,height:300,newRow:()=>({code:`(자동)`,kind:`B`,limit:0,active:!0})}),(0,_.jsx)(`pre`,{role:`status`,style:{margin:0,maxHeight:200,overflow:`auto`,fontSize:12},children:n})]})}var M=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { useRef, useState } from 'react';
import { kindOptions, makeCustomers, type Customer } from './data';

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110 },
  { key: 'name', title: '거래처명', width: 160, editable: true, required: true },
  { key: 'kind', title: '구분', width: 90, type: 'select', options: kindOptions, editable: true },
  { key: 'limit', title: '여신한도', width: 130, type: 'number', editable: true, summary: 'sum' },
  { key: 'since', title: '등록일', width: 120, type: 'date', editable: true },
  { key: 'active', title: '사용', width: 64, type: 'checkbox', editable: true },
];

const initial = makeCustomers(6);

export default function Editing() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const [result, setResult] = useState('');

  const save = () => {
    const errors = grid.current!.validate();
    if (errors.length) {
      setResult(\`입력 오류 \${errors.length}건: \${errors[0]!.message}\`);
      return;
    }
    const changes = grid.current!.getChanges();
    setResult(JSON.stringify(changes, null, 2));
    grid.current!.commit(); // 서버 저장이 끝났다고 가정
  };

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <div style={{ display: 'flex', gap: 4 }}>
        <Button onClick={() => grid.current!.addRow()}>행 추가</Button>
        <Button danger onClick={() => grid.current!.deleteRows()}>
          행 삭제
        </Button>
        <Button onClick={() => grid.current!.revert()}>취소</Button>
        <Button type="primary" onClick={save}>
          저장
        </Button>
      </div>
      <DataGrid
        ref={grid}
        aria-label="거래처 편집"
        columns={columns}
        data={initial}
        rowKey="code"
        rowSelection
        summary
        height={300}
        newRow={() => ({ code: '(자동)', kind: 'B' as const, limit: 0, active: true })}
      />
      <pre role="status" style={{ margin: 0, maxHeight: 200, overflow: 'auto', fontSize: 12 }}>
        {result}
      </pre>
    </div>
  );
}
`,N=m(20);function P(){let e=(0,b.useRef)(null),n=(0,b.useRef)(null),[i,a]=(0,b.useState)(``);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,_.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,_.jsx)(r,{onClick:()=>e.current.exportExcel({fileName:`거래처목록`,sheetName:`거래처`}),children:`엑셀 다운로드`}),(0,_.jsx)(r,{onClick:()=>n.current.click(),children:`엑셀 업로드`}),(0,_.jsx)(`input`,{ref:n,type:`file`,accept:`.xlsx`,hidden:!0,"aria-label":`엑셀 파일 선택`,onChange:async t=>{let n=t.target.files?.[0];if(t.target.value=``,n)try{let t=await e.current.importExcel(n);a(`${t}건을 신규 행으로 넣었습니다.`)}catch(e){a(e.message)}}})]}),(0,_.jsx)(t,{ref:e,"aria-label":`거래처 엑셀`,columns:g,data:N,rowKey:`code`,height:300}),(0,_.jsx)(`p`,{role:`status`,style:{margin:0},children:i})]})}var F=m(120);function I(){return(0,_.jsx)(t,{"aria-label":`거래처 목록 (필터)`,columns:g,data:F,rowKey:`code`,rowNumber:!0,summary:!0,filterable:!0,height:400})}var ee=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(120);

/** 헤더 아래 필터 줄. 글자·숫자·날짜는 포함 검색, 구분·사용은 목록에서 고른다. */
export default function Filter() {
  return (
    <DataGrid
      aria-label="거래처 목록 (필터)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      filterable
      height={400}
    />
  );
}
`,L=m(235);function R(){return(0,_.jsx)(t,{"aria-label":`거래처 목록 (페이지)`,columns:g,data:L,rowKey:`code`,rowNumber:!0,summary:!0,height:420,pagination:{defaultPageSize:20,showQuickJumper:!0}})}var z=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(235);

/** 받은 데이터를 화면에서 나눈다(클라이언트 모드). 정렬은 전체에 적용되고 행 번호는 이어진다. */
export default function Paging() {
  return (
    <DataGrid
      aria-label="거래처 목록 (페이지)"
      columns={customerColumns}
      data={rows}
      rowKey="code"
      rowNumber
      summary
      height={420}
      pagination={{ defaultPageSize: 20, showQuickJumper: true }}
    />
  );
}
`,B=m(1234);function V(e,t){return new Promise(n=>setTimeout(()=>n({rows:B.slice((e-1)*t,e*t),total:B.length}),300))}function H(){let[e,n]=(0,b.useState)({page:1,size:20}),[r,i]=(0,b.useState)({rows:[],total:0}),[a,o]=(0,b.useState)(!1);return(0,b.useEffect)(()=>{let t=!0;return o(!0),V(e.page,e.size).then(e=>{t&&(i(e),o(!1))}),()=>{t=!1}},[e]),(0,_.jsx)(t,{"aria-label":`거래처 목록 (서버 페이지)`,columns:g,data:r.rows,rowKey:`code`,rowNumber:!0,loading:a,height:420,pagination:{current:e.page,pageSize:e.size,total:r.total,onChange:(e,t)=>n({page:e,size:t})}})}var U=`import { DataGrid } from '@kbiz-ui/grid';
import { useEffect, useState } from 'react';
import { customerColumns, makeCustomers, type Customer } from './data';

// 서버 대신 쓰는 예제 함수: 한 페이지만 돌려준다.
const all = makeCustomers(1234);
function fetchPage(page: number, size: number): Promise<{ rows: Customer[]; total: number }> {
  return new Promise((resolve) => setTimeout(() => resolve({ rows: all.slice((page - 1) * size, page * size), total: all.length }), 300));
}

/** 서버 모드: total을 주면 data에는 현재 페이지만 넣고, onChange에서 다시 조회한다. */
export default function ServerPaging() {
  const [query, setQuery] = useState({ page: 1, size: 20 });
  const [result, setResult] = useState<{ rows: Customer[]; total: number }>({ rows: [], total: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchPage(query.page, query.size).then((r) => {
      if (!alive) return;
      setResult(r);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [query]);

  return (
    <DataGrid
      aria-label="거래처 목록 (서버 페이지)"
      columns={customerColumns}
      data={result.rows}
      rowKey="code"
      rowNumber
      loading={loading}
      height={420}
      pagination={{
        current: query.page,
        pageSize: query.size,
        total: result.total,
        onChange: (page, size) => setQuery({ page, size }),
      }}
    />
  );
}
`,W=`import { DataGrid, type DataGridRef } from '@kbiz-ui/grid';
import { Button } from '@kbiz-ui/react';
import { useRef, useState } from 'react';
import { customerColumns, makeCustomers, type Customer } from './data';

const rows = makeCustomers(20);

export default function Excel() {
  const grid = useRef<DataGridRef<Customer>>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%' }}>
      <div style={{ display: 'flex', gap: 4 }}>
        <Button onClick={() => grid.current!.exportExcel({ fileName: '거래처목록', sheetName: '거래처' })}>엑셀 다운로드</Button>
        <Button onClick={() => fileInput.current!.click()}>엑셀 업로드</Button>
        <input
          ref={fileInput}
          type="file"
          accept=".xlsx"
          hidden
          aria-label="엑셀 파일 선택"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            try {
              const count = await grid.current!.importExcel(file);
              setMessage(\`\${count}건을 신규 행으로 넣었습니다.\`);
            } catch (err) {
              setMessage((err as Error).message);
            }
          }}
        />
      </div>
      <DataGrid ref={grid} aria-label="거래처 엑셀" columns={customerColumns} data={rows} rowKey="code" height={300} />
      <p role="status" style={{ margin: 0 }}>
        {message}
      </p>
    </div>
  );
}
`,G=m(5e4);function K(){return(0,_.jsx)(t,{"aria-label":`거래처 5만 건`,columns:g,data:G,rowKey:`code`,rowNumber:!0,summary:!0,height:360})}var q=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(50_000);

export default function Virtual() {
  return <DataGrid aria-label="거래처 5만 건" columns={customerColumns} data={rows} rowKey="code" rowNumber summary height={360} />;
}
`,J=`import type { GridColumn } from '@kbiz-ui/grid';

export interface Customer {
  code: string;
  name: string;
  kind: 'B' | 'S';
  owner: string;
  limit: number;
  balance: number;
  since: string;
  active: boolean;
}

const names = ['한빛상사', '대성물산', '가람유통', '세움정밀', '누리테크', '동해수산', '미래건설', '하나식품', '서진전자', '태양산업'];
const owners = ['김민준', '이서연', '박지호', '최수아', '정도윤'];

/** 예제용 거래처 데이터를 만든다. */
export function makeCustomers(count: number): Customer[] {
  return Array.from({ length: count }, (_, i) => ({
    code: \`C-\${String(i + 1).padStart(5, '0')}\`,
    name: \`\${names[i % names.length]}\${i >= names.length ? \` \${Math.floor(i / names.length) + 1}\` : ''}\`,
    kind: i % 3 === 0 ? 'S' : 'B',
    owner: owners[i % owners.length]!,
    limit: ((i * 7919) % 50) * 1_000_000 + 5_000_000,
    balance: ((i * 104729) % 9_000) * 1_000,
    since: \`2026-\${String((i % 12) + 1).padStart(2, '0')}-\${String((i % 28) + 1).padStart(2, '0')}\`,
    active: i % 7 !== 0,
  }));
}

export const kindOptions = [
  { value: 'B', label: '매입' },
  { value: 'S', label: '매출' },
];

export const customerColumns: GridColumn<Customer>[] = [
  { key: 'code', title: '거래처코드', width: 110, fixed: 'left' },
  { key: 'name', title: '거래처명', width: 160, fixed: 'left' },
  {
    title: '거래 정보',
    children: [
      { key: 'kind', title: '구분', width: 80, type: 'select', options: kindOptions },
      { key: 'owner', title: '담당자', width: 90 },
    ],
  },
  {
    title: '금액(원)',
    children: [
      { key: 'limit', title: '여신한도', width: 150, type: 'number', summary: 'sum' },
      { key: 'balance', title: '미수금', width: 150, type: 'number', summary: 'sum' },
    ],
  },
  { key: 'since', title: '등록일', width: 110, type: 'date' },
  { key: 'active', title: '사용', width: 64, type: 'checkbox' },
];
`,Y=`pnpm add @kbiz-ui/grid @kbiz-ui/react @kbiz-ui/tokens`,X=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import '@kbiz-ui/grid/styles.css';`,Z=`const grid = useRef<DataGridRef<Customer>>(null);

async function save() {
  if (grid.current.validate().length) return;      // 필수·검사 오류가 있으면 첫 칸으로 이동
  const { created, updated, deleted } = grid.current.getChanges();
  await api.saveCustomers({ created, updated, deleted });
  grid.current.commit();                            // 저장 완료: 상태 표시를 지운다
}`,Q=[[`getChanges()`,`신규·수정·삭제 행을 { created, updated, deleted }로 나눠 준다`],[`hasChanges()`,`저장하지 않은 변경이 있는지`],[`addRow(data?, { at })`,`행을 추가하고 첫 편집 칸으로 포커스를 옮긴다. 키를 돌려준다`],[`deleteRows(keys?)`,`체크한 행(또는 키) 삭제. 신규 행은 바로 빠지고 나머지는 삭제(D) 표시`],[`restoreRows(keys?)`,`삭제 표시를 되돌린다`],[`updateRow(key, patch)`,`행 값을 바꾼다(상세 폼 연결)`],[`commit()`,`저장 완료 처리. 현재 값을 원본으로 삼는다`],[`revert()`,`모든 변경을 취소한다`],[`validate()`,`필수·검사 함수로 확인하고 오류 목록을 돌려준다`],[`getData() · getRows()`,`현재 데이터 · 상태를 포함한 행`],[`getSelectedRows() · setSelectedKeys(keys)`,`체크한 행 읽기·바꾸기`],[`focusCell(rowKey, columnKey)`,`칸으로 포커스를 옮긴다. 다른 페이지나 필터에 걸린 행이면 그 페이지로 가거나 필터를 지운다`],[`setPage(page)`,`페이지로 이동한다(pagination을 쓸 때)`],[`setFilters(filters) · clearFilters()`,`열 필터를 바꾸거나 모두 지운다`],[`resetColumnState()`,`열 순서·숨김·너비를 처음대로 되돌린다(stateKey 저장값도 지운다)`],[`exportExcel(options?)`,`xlsx 파일로 내려받는다(다단 헤더 병합, 숫자·날짜 형식 유지)`],[`importExcel(file, options?)`,`xlsx를 읽어 신규 행으로 넣는다. 머리글을 열 제목과 맞춘다`]];function $(){return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(s,{code:O,align:`start`,label:`기본 그리드 예제 코드`,children:(0,_.jsx)(y,{})}),(0,_.jsxs)(c,{id:`usage`,title:`사용법`,children:[(0,_.jsx)(o,{label:`설치 명령`,code:Y,language:`bash`}),(0,_.jsx)(o,{label:`가져오기 코드`,code:X}),(0,_.jsxs)(`p`,{children:[`TanStack Table 위에 SI 화면에서 쓰는 기능을 얹었습니다. 열은 `,(0,_.jsx)(`code`,{children:`columns`}),` 배열로 정의하고, 저장·삭제 같은 동작은 `,(0,_.jsx)(`code`,{children:`ref`}),`의 메서드로 합니다. 행 상태(신규 I·수정 U·삭제 D)를 그리드가 기억하므로 저장할 때 변경 행만 꺼내 보내면 됩니다.`]}),(0,_.jsx)(o,{label:`저장 흐름 코드`,code:Z})]}),(0,_.jsxs)(c,{id:`examples`,title:`예제`,children:[(0,_.jsxs)(l,{id:`basic`,title:`다단 헤더·고정·합계`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`children`}),`로 다단 헤더를, `,(0,_.jsx)(`code`,{children:`fixed`}),`로 왼쪽·오른쪽 고정을, `,(0,_.jsx)(`code`,{children:`summary`}),`로 합계 행을 만듭니다. 헤더를 누르면 정렬하고 (Shift를 누르면 여러 열), 헤더 경계를 끌면 너비가 바뀝니다(두 번 누르면 원래대로).`]}),(0,_.jsx)(s,{code:O,align:`start`,label:`다단 헤더 예제 코드`,children:(0,_.jsx)(y,{})}),(0,_.jsx)(o,{label:`예제 데이터와 열 정의`,code:J})]}),(0,_.jsxs)(l,{id:`editing`,title:`편집과 행 상태`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`editable`}),`인 칸은 글자를 치거나 Enter·F2·두 번 누르기로 편집합니다. 값을 바꾸면 상태 열에 `,(0,_.jsx)(`strong`,{children:`수정`}),`, 추가한 행은`,` `,(0,_.jsx)(`strong`,{children:`신규`}),`, 삭제한 행은 `,(0,_.jsx)(`strong`,{children:`삭제`}),`로 표시되고 줄이 그어집니다. 값을 원래대로 돌리면 수정 표시도 사라집니다. 거래처명을 비우고 저장을 눌러 보세요.`]}),(0,_.jsx)(s,{code:M,align:`start`,label:`편집 예제 코드`,children:(0,_.jsx)(j,{})})]}),(0,_.jsxs)(l,{id:`virtual`,title:`가상 스크롤 (5만 건)`,children:[(0,_.jsxs)(`p`,{children:[`행이 `,(0,_.jsx)(`code`,{children:`virtualThreshold`}),`(기본 100)보다 많으면 보이는 행만 그립니다. 5만 건도 스크롤과 키보드 이동이 끊기지 않습니다. 합계는 전체 행으로 계산합니다.`]}),(0,_.jsx)(s,{code:q,align:`start`,label:`가상 스크롤 예제 코드`,children:(0,_.jsx)(K,{})})]}),(0,_.jsxs)(l,{id:`paging`,title:`페이지 나누기`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`pagination`}),`을 주면 그리드 아래에 `,(0,_.jsx)(a,{to:`/docs/pagination`,children:`Pagination`}),`이 붙습니다. 받은 데이터를 화면에서 나누는 클라이언트 모드에서는 정렬·필터가 전체 행에 적용되고, 행 번호가 페이지를 넘어 이어지며, 다른 페이지에서 바꾼 행도 `,(0,_.jsx)(`code`,{children:`getChanges()`}),`에 들어갑니다.`,` `,(0,_.jsx)(`code`,{children:`validate()`}),`는 모든 페이지를 검사하고 오류가 있는 페이지로 옮겨 갑니다. 헤더의 전체 선택은 현재 페이지 행만 체크합니다.`]}),(0,_.jsx)(s,{code:z,align:`start`,label:`페이지 나누기 예제 코드`,children:(0,_.jsx)(R,{})})]}),(0,_.jsxs)(l,{id:`server-paging`,title:`서버 페이지`,children:[(0,_.jsxs)(`p`,{children:[`건수가 많아 한 페이지씩 조회할 때는 `,(0,_.jsx)(`code`,{children:`pagination.total`}),`에 전체 건수를 주고, `,(0,_.jsx)(`code`,{children:`data`}),`에는 현재 페이지 행만 넣습니다. 페이지나 페이지당 건수가 바뀌면 `,(0,_.jsx)(`code`,{children:`onChange`}),`에서 다시 조회합니다. 이 모드에서 필터는 받은 페이지 안에서만 거르므로, 서버에서 거르려면`,` `,(0,_.jsx)(`code`,{children:`onFilterChange`}),`로 조건을 받아 다시 조회합니다.`]}),(0,_.jsx)(s,{code:U,align:`start`,label:`서버 페이지 예제 코드`,children:(0,_.jsx)(H,{})})]}),(0,_.jsxs)(l,{id:`filter`,title:`열 필터`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`filterable`}),`을 주면 헤더 아래에 필터 줄이 생깁니다(열마다 `,(0,_.jsx)(`code`,{children:`filterable: false`}),`로 뺄 수 있습니다). 글자 열은 포함 검색이고, 숫자·날짜는 구분자 없이 쳐도 찾습니다(`,(0,_.jsx)(`code`,{children:`202603`}),` → 2026.03.xx). 한글은 조합이 끝난 뒤 거릅니다. 필터 칸에서 ↓를 누르면 첫 행으로, Esc는 칸을 비웁니다. 새로 추가한 행은 필터에 걸리지 않고, 걸러져 안 보이는 행의 수정·삭제 상태도 그대로 저장됩니다. 합계는 걸러진 행 기준입니다.`]}),(0,_.jsx)(s,{code:ee,align:`start`,label:`열 필터 예제 코드`,children:(0,_.jsx)(I,{})})]}),(0,_.jsxs)(l,{id:`column-settings`,title:`열 보이기·순서 저장`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`columnSettings`}),`를 주면 그리드 위에 '열 설정' 버튼이 생깁니다. 열을 숨기거나 앞뒤로 옮길 수 있고, 다단 헤더 묶음은 묶음째 옮깁니다.`,` `,(0,_.jsx)(`code`,{children:`stateKey`}),`를 주면 너비·순서·숨김을 브라우저(localStorage)에 저장합니다. 숨긴 열의 필수 검사는 그대로 하고, 엑셀 다운로드에서는 빠집니다. 열 보이기를 직접 관리하려면 `,(0,_.jsx)(`code`,{children:`columnVisibility`}),`·`,(0,_.jsx)(`code`,{children:`onColumnVisibilityChange`}),`를 씁니다.`]}),(0,_.jsx)(s,{code:D,align:`start`,label:`열 설정 예제 코드`,children:(0,_.jsx)(E,{})})]}),(0,_.jsxs)(l,{id:`clipboard`,title:`복사·붙여넣기`,children:[(0,_.jsxs)(`p`,{children:[`Ctrl+C(맥은 ⌘C)는 현재 칸을 복사하고, 행을 체크했으면 체크한 행 전체를 머리글과 함께 탭으로 나눈 글자(TSV)로 복사해 엑셀에 바로 붙여 넣을 수 있습니다. 숫자는 콤마 없이, 날짜는 `,(0,_.jsx)(`code`,{children:`YYYY-MM-DD`}),`로 복사합니다. Ctrl+V는 엑셀에서 복사한 범위를 현재 칸부터 오른쪽·아래로 채우고, 편집할 수 없거나 형식이 맞지 않는 칸은 건너뛴 뒤 결과를 화면 읽기 프로그램에 알려 줍니다. 행은 새로 만들지 않습니다.`]}),(0,_.jsx)(s,{code:w,align:`start`,label:`복사·붙여넣기 예제 코드`,children:(0,_.jsx)(C,{})})]}),(0,_.jsxs)(l,{id:`excel`,title:`엑셀 다운로드·업로드`,children:[(0,_.jsx)(`p`,{children:`외부 라이브러리 없이 브라우저 기능만으로 xlsx를 만들고 읽습니다(망분리 환경에서도 동작). 다운로드는 다단 헤더를 병합하고 숫자는 천 단위 형식, 날짜는 엑셀 날짜로 저장합니다. 업로드는 첫 줄의 머리글을 열 제목과 맞춰 신규 행으로 넣습니다. 다운로드한 파일을 다시 올려 보세요.`}),(0,_.jsxs)(`p`,{children:[`열의 `,(0,_.jsx)(`code`,{children:`render`}),`는 화면 표시에만 쓰이고 엑셀에는 원본 값이 나갑니다. 화면에서 가린 개인정보처럼 엑셀에도 바꾼 값을 내보내려면`,` `,(0,_.jsx)(`code`,{children:`exportValue`}),`를 함께 주고, 내보내면 안 되는 열은 `,(0,_.jsx)(`code`,{children:`exportable: false`}),`로 뺍니다. 두 설정은 복사(Ctrl+C)에도 똑같이 적용됩니다.`]}),(0,_.jsx)(s,{code:W,align:`start`,label:`엑셀 예제 코드`,children:(0,_.jsx)(P,{})})]})]}),(0,_.jsxs)(c,{id:`accessibility`,title:`접근성`,children:[(0,_.jsxs)(`p`,{children:[`WAI-ARIA `,(0,_.jsx)(`code`,{children:`grid`}),` 패턴을 따릅니다. 그리드 전체가 Tab 한 번에 들어오고, 안에서는 방향키로 칸을 옮깁니다. 정렬 상태는`,` `,(0,_.jsx)(`code`,{children:`aria-sort`}),`, 행 수는 `,(0,_.jsx)(`code`,{children:`aria-rowcount`}),`로 알려 주므로 가상 스크롤 중에도 전체 건수를 읽습니다.`]}),(0,_.jsx)(u,{rows:[[`방향키`,`칸 이동 (Ctrl과 함께 누르면 끝까지)`],[`Home / End`,`행의 처음·끝 칸 (Ctrl과 함께 누르면 첫 행·마지막 행)`],[`PageUp / PageDown`,`한 화면만큼 이동`],[`Enter / F2`,`편집 시작. 편집 중 Enter는 확정 후 아래 칸으로`],[`글자 입력`,`바로 편집 시작(한글 포함)`],[`Tab / Shift+Tab`,`편집 중: 확정 후 오른쪽·왼쪽 칸으로`],[`Esc`,`편집 취소`],[`Delete`,`칸 값 지우기`],[`Space`,`행 체크(선택 열이 있을 때) · 체크 열 값 바꾸기`],[`헤더에서 Enter`,`정렬 (Shift와 함께 누르면 여러 열)`],[`헤더에서 Alt + ← / →`,`열 너비 줄이기·늘리기`],[`Ctrl + C`,`현재 칸 복사 (체크한 행이 있으면 그 행들을 머리글과 함께)`],[`Ctrl + V`,`엑셀에서 복사한 범위를 현재 칸부터 붙여넣기`],[`필터 칸에서 ↓ / Esc`,`첫 행으로 이동 / 필터 칸 비우기`]]}),(0,_.jsxs)(`ul`,{children:[(0,_.jsx)(`li`,{children:`행 상태는 색만이 아니라 "신규·수정·삭제" 글자로 보여 줍니다.`}),(0,_.jsx)(`li`,{children:`필수 열 헤더의 *는 화면 읽기 프로그램에 "(필수)"로 읽힙니다. 오류 칸은 aria-invalid와 오류 문구를 가집니다.`}),(0,_.jsxs)(`li`,{children:[`그리드 이름은 `,(0,_.jsx)(`code`,{children:`aria-label`}),`이나 `,(0,_.jsx)(`code`,{children:`aria-labelledby`}),`로 꼭 줍니다.`]}),(0,_.jsx)(`li`,{children:`필터 칸은 "거래처명 필터"처럼 이름이 있고, 거른 결과 건수와 붙여넣기 결과는 화면 읽기 프로그램에 알립니다.`}),(0,_.jsx)(`li`,{children:`페이지 이동은 "거래처 목록 페이지 이동"처럼 그리드 이름이 붙은 탐색 영역입니다.`})]})]}),(0,_.jsxs)(c,{id:`api`,title:`API`,children:[(0,_.jsx)(d,{component:t,element:null}),(0,_.jsx)(l,{id:`ref-api`,title:`ref 메서드`,children:(0,_.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`DataGrid ref 메서드`,tabIndex:0,children:(0,_.jsxs)(`table`,{className:`doc-table`,children:[(0,_.jsx)(`thead`,{children:(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`col`,children:`메서드`}),(0,_.jsx)(`th`,{scope:`col`,children:`설명`})]})}),(0,_.jsx)(`tbody`,{children:Q.map(([e,t])=>(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{scope:`row`,children:(0,_.jsx)(`code`,{children:e})}),(0,_.jsx)(`td`,{children:t})]},e))})]})})})]})]})}export{$ as default};