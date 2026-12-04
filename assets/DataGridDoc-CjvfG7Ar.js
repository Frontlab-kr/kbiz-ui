import{t as e}from"./DataGrid-DJjO9buN.js";import{t}from"./CodeBlock-ClsOJKUk.js";import{n,t as r}from"./PropsTable-CrTzBior.js";import{n as i,r as a,t as o}from"./DocPage-D1rRlwbM.js";import{C as s,D as c,k as l,w as u}from"./index-ChPfsWow.js";var d=[`한빛상사`,`대성물산`,`가람유통`,`세움정밀`,`누리테크`,`동해수산`,`미래건설`,`하나식품`,`서진전자`,`태양산업`],f=[`김민준`,`이서연`,`박지호`,`최수아`,`정도윤`];function p(e){return Array.from({length:e},(e,t)=>({code:`C-${String(t+1).padStart(5,`0`)}`,name:`${d[t%d.length]}${t>=d.length?` ${Math.floor(t/d.length)+1}`:``}`,kind:t%3==0?`S`:`B`,owner:f[t%f.length],limit:t*7919%50*1e6+5e6,balance:t*104729%9e3*1e3,since:`2026-${String(t%12+1).padStart(2,`0`)}-${String(t%28+1).padStart(2,`0`)}`,active:t%7!=0}))}var m=[{value:`B`,label:`매입`},{value:`S`,label:`매출`}],h=[{key:`code`,title:`거래처코드`,width:110,fixed:`left`},{key:`name`,title:`거래처명`,width:160,fixed:`left`},{title:`거래 정보`,children:[{key:`kind`,title:`구분`,width:80,type:`select`,options:m},{key:`owner`,title:`담당자`,width:90}]},{title:`금액(원)`,children:[{key:`limit`,title:`여신한도`,width:150,type:`number`,summary:`sum`},{key:`balance`,title:`미수금`,width:150,type:`number`,summary:`sum`}]},{key:`since`,title:`등록일`,width:110,type:`date`},{key:`active`,title:`사용`,width:64,type:`checkbox`}],g=u(),_=p(30);function v(){return(0,g.jsx)(e,{"aria-label":`거래처 목록`,columns:h,data:_,rowKey:`code`,rowNumber:!0,summary:!0,height:360})}var y=`import { DataGrid } from '@kbiz-ui/grid';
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
`,b=l(c(),1),x=[{key:`code`,title:`거래처코드`,width:110},{key:`name`,title:`거래처명`,width:160,editable:!0,required:!0},{key:`kind`,title:`구분`,width:90,type:`select`,options:m,editable:!0},{key:`limit`,title:`여신한도`,width:130,type:`number`,editable:!0,summary:`sum`},{key:`since`,title:`등록일`,width:120,type:`date`,editable:!0},{key:`active`,title:`사용`,width:64,type:`checkbox`,editable:!0}],S=p(6);function C(){let t=(0,b.useRef)(null),[n,r]=(0,b.useState)(``);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,g.jsx)(s,{onClick:()=>t.current.addRow(),children:`행 추가`}),(0,g.jsx)(s,{danger:!0,onClick:()=>t.current.deleteRows(),children:`행 삭제`}),(0,g.jsx)(s,{onClick:()=>t.current.revert(),children:`취소`}),(0,g.jsx)(s,{type:`primary`,onClick:()=>{let e=t.current.validate();if(e.length){r(`입력 오류 ${e.length}건: ${e[0].message}`);return}let n=t.current.getChanges();r(JSON.stringify(n,null,2)),t.current.commit()},children:`저장`})]}),(0,g.jsx)(e,{ref:t,"aria-label":`거래처 편집`,columns:x,data:S,rowKey:`code`,rowSelection:!0,summary:!0,height:300,newRow:()=>({code:`(자동)`,kind:`B`,limit:0,active:!0})}),(0,g.jsx)(`pre`,{role:`status`,style:{margin:0,maxHeight:200,overflow:`auto`,fontSize:12},children:n})]})}var w=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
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
`,T=p(20);function E(){let t=(0,b.useRef)(null),n=(0,b.useRef)(null),[r,i]=(0,b.useState)(``);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,g.jsx)(s,{onClick:()=>t.current.exportExcel({fileName:`거래처목록`,sheetName:`거래처`}),children:`엑셀 다운로드`}),(0,g.jsx)(s,{onClick:()=>n.current.click(),children:`엑셀 업로드`}),(0,g.jsx)(`input`,{ref:n,type:`file`,accept:`.xlsx`,hidden:!0,"aria-label":`엑셀 파일 선택`,onChange:async e=>{let n=e.target.files?.[0];if(e.target.value=``,n)try{let e=await t.current.importExcel(n);i(`${e}건을 신규 행으로 넣었습니다.`)}catch(e){i(e.message)}}})]}),(0,g.jsx)(e,{ref:t,"aria-label":`거래처 엑셀`,columns:h,data:T,rowKey:`code`,height:300}),(0,g.jsx)(`p`,{role:`status`,style:{margin:0},children:r})]})}var D=`import { DataGrid, type DataGridRef } from '@kbiz-ui/grid';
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
`,O=p(5e4);function k(){return(0,g.jsx)(e,{"aria-label":`거래처 5만 건`,columns:h,data:O,rowKey:`code`,rowNumber:!0,summary:!0,height:360})}var A=`import { DataGrid } from '@kbiz-ui/grid';
import { customerColumns, makeCustomers } from './data';

const rows = makeCustomers(50_000);

export default function Virtual() {
  return <DataGrid aria-label="거래처 5만 건" columns={customerColumns} data={rows} rowKey="code" rowNumber summary height={360} />;
}
`,j=`import type { GridColumn } from '@kbiz-ui/grid';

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
`,M=`pnpm add @kbiz-ui/grid @kbiz-ui/react @kbiz-ui/tokens`,N=`import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import '@kbiz-ui/grid/styles.css';`,P=`const grid = useRef<DataGridRef<Customer>>(null);

async function save() {
  if (grid.current.validate().length) return;      // 필수·검사 오류가 있으면 첫 칸으로 이동
  const { created, updated, deleted } = grid.current.getChanges();
  await api.saveCustomers({ created, updated, deleted });
  grid.current.commit();                            // 저장 완료: 상태 표시를 지운다
}`,F=[[`getChanges()`,`신규·수정·삭제 행을 { created, updated, deleted }로 나눠 준다`],[`hasChanges()`,`저장하지 않은 변경이 있는지`],[`addRow(data?, { at })`,`행을 추가하고 첫 편집 칸으로 포커스를 옮긴다. 키를 돌려준다`],[`deleteRows(keys?)`,`체크한 행(또는 키) 삭제. 신규 행은 바로 빠지고 나머지는 삭제(D) 표시`],[`restoreRows(keys?)`,`삭제 표시를 되돌린다`],[`updateRow(key, patch)`,`행 값을 바꾼다(상세 폼 연결)`],[`commit()`,`저장 완료 처리. 현재 값을 원본으로 삼는다`],[`revert()`,`모든 변경을 취소한다`],[`validate()`,`필수·검사 함수로 확인하고 오류 목록을 돌려준다`],[`getData() · getRows()`,`현재 데이터 · 상태를 포함한 행`],[`getSelectedRows() · setSelectedKeys(keys)`,`체크한 행 읽기·바꾸기`],[`focusCell(rowKey, columnKey)`,`칸으로 포커스를 옮긴다`],[`exportExcel(options?)`,`xlsx 파일로 내려받는다(다단 헤더 병합, 숫자·날짜 형식 유지)`],[`importExcel(file, options?)`,`xlsx를 읽어 신규 행으로 넣는다. 머리글을 열 제목과 맞춘다`]];function I(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(n,{code:y,align:`start`,label:`기본 그리드 예제 코드`,children:(0,g.jsx)(v,{})}),(0,g.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(t,{label:`설치 명령`,code:M,language:`bash`}),(0,g.jsx)(t,{label:`가져오기 코드`,code:N}),(0,g.jsxs)(`p`,{children:[`TanStack Table 위에 SI 화면에서 쓰는 기능을 얹었습니다. 열은 `,(0,g.jsx)(`code`,{children:`columns`}),` 배열로 정의하고, 저장·삭제 같은 동작은 `,(0,g.jsx)(`code`,{children:`ref`}),`의 메서드로 합니다. 행 상태(신규 I·수정 U·삭제 D)를 그리드가 기억하므로 저장할 때 변경 행만 꺼내 보내면 됩니다.`]}),(0,g.jsx)(t,{label:`저장 흐름 코드`,code:P})]}),(0,g.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,g.jsxs)(a,{id:`basic`,title:`다단 헤더·고정·합계`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`children`}),`로 다단 헤더를, `,(0,g.jsx)(`code`,{children:`fixed`}),`로 왼쪽·오른쪽 고정을, `,(0,g.jsx)(`code`,{children:`summary`}),`로 합계 행을 만듭니다. 헤더를 누르면 정렬하고 (Shift를 누르면 여러 열), 헤더 경계를 끌면 너비가 바뀝니다(두 번 누르면 원래대로).`]}),(0,g.jsx)(n,{code:y,align:`start`,label:`다단 헤더 예제 코드`,children:(0,g.jsx)(v,{})}),(0,g.jsx)(t,{label:`예제 데이터와 열 정의`,code:j})]}),(0,g.jsxs)(a,{id:`editing`,title:`편집과 행 상태`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`editable`}),`인 칸은 글자를 치거나 Enter·F2·두 번 누르기로 편집합니다. 값을 바꾸면 상태 열에 `,(0,g.jsx)(`strong`,{children:`수정`}),`, 추가한 행은`,` `,(0,g.jsx)(`strong`,{children:`신규`}),`, 삭제한 행은 `,(0,g.jsx)(`strong`,{children:`삭제`}),`로 표시되고 줄이 그어집니다. 값을 원래대로 돌리면 수정 표시도 사라집니다. 거래처명을 비우고 저장을 눌러 보세요.`]}),(0,g.jsx)(n,{code:w,align:`start`,label:`편집 예제 코드`,children:(0,g.jsx)(C,{})})]}),(0,g.jsxs)(a,{id:`virtual`,title:`가상 스크롤 (5만 건)`,children:[(0,g.jsxs)(`p`,{children:[`행이 `,(0,g.jsx)(`code`,{children:`virtualThreshold`}),`(기본 100)보다 많으면 보이는 행만 그립니다. 5만 건도 스크롤과 키보드 이동이 끊기지 않습니다. 합계는 전체 행으로 계산합니다.`]}),(0,g.jsx)(n,{code:A,align:`start`,label:`가상 스크롤 예제 코드`,children:(0,g.jsx)(k,{})})]}),(0,g.jsxs)(a,{id:`excel`,title:`엑셀 다운로드·업로드`,children:[(0,g.jsx)(`p`,{children:`외부 라이브러리 없이 브라우저 기능만으로 xlsx를 만들고 읽습니다(망분리 환경에서도 동작). 다운로드는 다단 헤더를 병합하고 숫자는 천 단위 형식, 날짜는 엑셀 날짜로 저장합니다. 업로드는 첫 줄의 머리글을 열 제목과 맞춰 신규 행으로 넣습니다. 다운로드한 파일을 다시 올려 보세요.`}),(0,g.jsx)(n,{code:D,align:`start`,label:`엑셀 예제 코드`,children:(0,g.jsx)(E,{})})]})]}),(0,g.jsxs)(i,{id:`accessibility`,title:`접근성`,children:[(0,g.jsxs)(`p`,{children:[`WAI-ARIA `,(0,g.jsx)(`code`,{children:`grid`}),` 패턴을 따릅니다. 그리드 전체가 Tab 한 번에 들어오고, 안에서는 방향키로 칸을 옮깁니다. 정렬 상태는`,` `,(0,g.jsx)(`code`,{children:`aria-sort`}),`, 행 수는 `,(0,g.jsx)(`code`,{children:`aria-rowcount`}),`로 알려 주므로 가상 스크롤 중에도 전체 건수를 읽습니다.`]}),(0,g.jsx)(o,{rows:[[`방향키`,`칸 이동 (Ctrl과 함께 누르면 끝까지)`],[`Home / End`,`행의 처음·끝 칸 (Ctrl과 함께 누르면 첫 행·마지막 행)`],[`PageUp / PageDown`,`한 화면만큼 이동`],[`Enter / F2`,`편집 시작. 편집 중 Enter는 확정 후 아래 칸으로`],[`글자 입력`,`바로 편집 시작(한글 포함)`],[`Tab / Shift+Tab`,`편집 중: 확정 후 오른쪽·왼쪽 칸으로`],[`Esc`,`편집 취소`],[`Delete`,`칸 값 지우기`],[`Space`,`행 체크(선택 열이 있을 때) · 체크 열 값 바꾸기`],[`헤더에서 Enter`,`정렬 (Shift와 함께 누르면 여러 열)`],[`헤더에서 Alt + ← / →`,`열 너비 줄이기·늘리기`]]}),(0,g.jsxs)(`ul`,{children:[(0,g.jsx)(`li`,{children:`행 상태는 색만이 아니라 "신규·수정·삭제" 글자로 보여 줍니다.`}),(0,g.jsx)(`li`,{children:`필수 열 헤더의 *는 화면 읽기 프로그램에 "(필수)"로 읽힙니다. 오류 칸은 aria-invalid와 오류 문구를 가집니다.`}),(0,g.jsxs)(`li`,{children:[`그리드 이름은 `,(0,g.jsx)(`code`,{children:`aria-label`}),`이나 `,(0,g.jsx)(`code`,{children:`aria-labelledby`}),`로 꼭 줍니다.`]})]})]}),(0,g.jsxs)(i,{id:`api`,title:`API`,children:[(0,g.jsx)(r,{component:e,element:null}),(0,g.jsx)(a,{id:`ref-api`,title:`ref 메서드`,children:(0,g.jsx)(`div`,{className:`table-wrap`,role:`region`,"aria-label":`DataGrid ref 메서드`,tabIndex:0,children:(0,g.jsxs)(`table`,{className:`doc-table`,children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{scope:`col`,children:`메서드`}),(0,g.jsx)(`th`,{scope:`col`,children:`설명`})]})}),(0,g.jsx)(`tbody`,{children:F.map(([e,t])=>(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{scope:`row`,children:(0,g.jsx)(`code`,{children:e})}),(0,g.jsx)(`td`,{children:t})]},e))})]})})})]})]})}export{I as default};