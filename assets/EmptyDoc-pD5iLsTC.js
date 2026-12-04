import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Empty-D_OON_no.js";import{t as n}from"./CodeBlock-DwlOXqPB.js";import{t as r}from"./Demo-Cm1eP0ie.js";import{n as i,r as a}from"./DocPage-CAHIGnGl.js";import{t as o}from"./PropsTable-B0MEPH69.js";import{$ as s,$Gt as c,Ivn as l,Mvn as u,Nvn as d,Ydt as f}from"./index-BxVuiEI_.js";import{t as p}from"./DataGrid-BOnCjuG-.js";import{t as m}from"./Input-BSSgULh0.js";import{t as h}from"./Select-e8mAPbHN.js";var g=d();function _(){return(0,g.jsx)(t,{})}var v=`import { Empty } from '@kbiz-ui/react';

export default function Basic() {
  return <Empty />;
}
`;function y(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:16,width:`100%`},children:[(0,g.jsx)(t,{description:`조회 조건에 맞는 거래처가 없습니다. 조건을 바꿔 다시 조회하세요.`,children:(0,g.jsx)(u,{type:`primary`,children:`거래처 등록`})}),(0,g.jsx)(`div`,{style:{border:`1px solid var(--kb-color-border-subtle)`,borderRadius:4},children:(0,g.jsx)(t,{size:`small`,description:`첨부 파일이 없습니다.`})}),(0,g.jsx)(t,{image:null,size:`small`,description:`검색 결과가 없습니다.`})]})}var b=[{key:`name`,title:`파일명`,width:220},{key:`size`,title:`크기(KB)`,type:`number`,width:100},{key:`uploadedAt`,title:`등록일`,type:`date`,width:120}];function x(){return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:480},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,g.jsx)(`strong`,{children:`첨부 파일`}),(0,g.jsx)(u,{size:`small`,icon:(0,g.jsx)(s,{size:16}),children:`파일 추가`})]}),(0,g.jsx)(p,{"aria-label":`첨부 파일`,columns:b,data:[],rowKey:`name`,height:200,emptyText:(0,g.jsx)(t,{size:`small`,description:`등록한 첨부 파일이 없습니다. 위의 ‘파일 추가’로 올리세요.`})})]})}var S=`import { DataGrid, type GridColumn } from '@kbiz-ui/grid';
import { Button, Empty } from '@kbiz-ui/react';
import { Add } from '@kbiz-ui/icons';

interface Attachment {
  name: string;
  size: number;
  uploadedAt: string;
}

const columns: GridColumn<Attachment>[] = [
  { key: 'name', title: '파일명', width: 220 },
  { key: 'size', title: '크기(KB)', type: 'number', width: 100 },
  { key: 'uploadedAt', title: '등록일', type: 'date', width: 120 },
];

/**
 * 그리드 안 빈 상태. emptyText에 작은 Empty를 넣는다.
 * 버튼은 그리드 칸 안이 아니라 위 도구 영역에 둔다(그리드 안은 방향키로 칸을 옮기는 영역이다).
 */
export default function InGrid() {
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong>첨부 파일</strong>
        <Button size="small" icon={<Add size={16} />}>
          파일 추가
        </Button>
      </div>
      <DataGrid
        aria-label="첨부 파일"
        columns={columns}
        data={[]}
        rowKey="name"
        height={200}
        emptyText={<Empty size="small" description="등록한 첨부 파일이 없습니다. 위의 ‘파일 추가’로 올리세요." />}
      />
    </div>
  );
}
`;function C(){return(0,g.jsx)(t,{image:(0,g.jsx)(f,{size:40}),description:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`strong`,{children:`급여 대장을 볼 권한이 없습니다.`}),(0,g.jsx)(`br`,{}),`인사팀 관리자에게 ‘급여 조회’ 권한을 요청하세요.`]}),children:(0,g.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,g.jsx)(u,{href:`#no-permission`,children:`이전 화면`}),(0,g.jsx)(u,{type:`primary`,children:`권한 신청`})]})})}var w=`import { Button, Empty } from '@kbiz-ui/react';
import { Lock } from '@kbiz-ui/icons';

/** 권한 없음. 기본 상자 그림 대신 자물쇠를 쓰고, 누구에게 무엇을 요청하면 되는지 알려 준다. */
export default function NoPermission() {
  return (
    <Empty
      image={<Lock size={40} />}
      description={
        <>
          <strong>급여 대장을 볼 권한이 없습니다.</strong>
          <br />
          인사팀 관리자에게 ‘급여 조회’ 권한을 요청하세요.
        </>
      }
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <Button href="#no-permission">이전 화면</Button>
        <Button type="primary">권한 신청</Button>
      </div>
    </Empty>
  );
}
`,T=e(l(),1),E=[{name:`(주)한빛상사`,region:`SEOUL`},{name:`대성물산(주)`,region:`BUSAN`},{name:`미래정밀`,region:`SEOUL`}],D=[{value:`ALL`,label:`전체`},{value:`SEOUL`,label:`서울`},{value:`BUSAN`,label:`부산`},{value:`DAEGU`,label:`대구`}];function O(){let[e,n]=(0,T.useState)(`정밀`),[r,i]=(0,T.useState)(`BUSAN`),[a,o]=(0,T.useState)({keyword:`정밀`,region:`BUSAN`}),s=E.filter(e=>e.name.includes(a.keyword)&&(a.region===`ALL`||e.region===a.region));return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,width:`100%`,maxWidth:520},children:[(0,g.jsxs)(`form`,{onSubmit:t=>{t.preventDefault(),o({keyword:e.trim(),region:r??`ALL`})},role:`search`,"aria-label":`거래처 조회`,style:{display:`flex`,gap:8},children:[(0,g.jsx)(m,{"aria-label":`거래처명`,value:e,onChange:e=>n(e.target.value),placeholder:`거래처명`}),(0,g.jsx)(h,{"aria-label":`지역`,options:D,value:r,onChange:i}),(0,g.jsx)(u,{type:`primary`,htmlType:`submit`,icon:(0,g.jsx)(c,{size:16}),children:`조회`})]}),(0,g.jsxs)(`p`,{role:`status`,style:{margin:0,fontVariantNumeric:`tabular-nums`},children:[`총 `,s.length,`건`]}),(0,g.jsx)(`div`,{style:{borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-muted)`},children:s.length>0?(0,g.jsx)(`ul`,{style:{margin:0,padding:16,listStyle:`none`,display:`grid`,gap:6},children:s.map(e=>(0,g.jsx)(`li`,{children:e.name},e.name))}):(0,g.jsx)(t,{description:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(`strong`,{children:[`‘`,a.keyword||`전체`,`’`]}),`, `,D.find(e=>e.value===a.region)?.label,` 조건에 맞는 거래처가 없습니다.`,(0,g.jsx)(`br`,{}),`검색어를 줄이거나 조건을 바꿔 보세요.`]}),children:(0,g.jsx)(u,{onClick:()=>{n(``),i(`ALL`),o({keyword:``,region:`ALL`})},children:`조건 초기화`})})})]})}var k=`import { Button, Empty, Input, Select } from '@kbiz-ui/react';
import { Search } from '@kbiz-ui/icons';
import { useState, type FormEvent } from 'react';

const customers = [
  { name: '(주)한빛상사', region: 'SEOUL' },
  { name: '대성물산(주)', region: 'BUSAN' },
  { name: '미래정밀', region: 'SEOUL' },
];
const regions = [
  { value: 'ALL', label: '전체' },
  { value: 'SEOUL', label: '서울' },
  { value: 'BUSAN', label: '부산' },
  { value: 'DAEGU', label: '대구' },
];

/** 조회 결과가 없으면 조건을 보여 주고, 조건 초기화 버튼으로 바로 다시 조회하게 한다. */
export default function NoResult() {
  const [keyword, setKeyword] = useState('정밀');
  const [region, setRegion] = useState<string | null>('BUSAN');
  const [query, setQuery] = useState({ keyword: '정밀', region: 'BUSAN' });

  const rows = customers.filter(
    (c) => c.name.includes(query.keyword) && (query.region === 'ALL' || c.region === query.region),
  );
  const search = (e: FormEvent) => {
    e.preventDefault();
    setQuery({ keyword: keyword.trim(), region: region ?? 'ALL' });
  };
  const reset = () => {
    setKeyword('');
    setRegion('ALL');
    setQuery({ keyword: '', region: 'ALL' });
  };

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 520 }}>
      <form onSubmit={search} role="search" aria-label="거래처 조회" style={{ display: 'flex', gap: 8 }}>
        <Input aria-label="거래처명" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="거래처명" />
        <Select aria-label="지역" options={regions} value={region} onChange={setRegion} />
        <Button type="primary" htmlType="submit" icon={<Search size={16} />}>
          조회
        </Button>
      </form>
      {/* 조회 뒤 건수를 화면 낭독기에 알린다. Empty 자체는 알림 영역이 아니다. */}
      <p role="status" style={{ margin: 0, fontVariantNumeric: 'tabular-nums' }}>
        총 {rows.length}건
      </p>
      <div style={{ borderRadius: 'var(--kb-radius-lg)', background: 'var(--kb-color-bg-muted)' }}>
        {rows.length > 0 ? (
          <ul style={{ margin: 0, padding: 16, listStyle: 'none', display: 'grid', gap: 6 }}>
            {rows.map((r) => (
              <li key={r.name}>{r.name}</li>
            ))}
          </ul>
        ) : (
          <Empty
            description={
              <>
                <strong>‘{query.keyword || '전체'}’</strong>, {regions.find((r) => r.value === query.region)?.label} 조건에 맞는 거래처가 없습니다.
                <br />
                검색어를 줄이거나 조건을 바꿔 보세요.
              </>
            }
          >
            <Button onClick={reset}>조건 초기화</Button>
          </Empty>
        )}
      </div>
    </div>
  );
}
`,A=`import { Button, Empty } from '@kbiz-ui/react';

export default function Custom() {
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%' }}>
      <Empty description="조회 조건에 맞는 거래처가 없습니다. 조건을 바꿔 다시 조회하세요.">
        <Button type="primary">거래처 등록</Button>
      </Empty>
      <div style={{ border: '1px solid var(--kb-color-border-subtle)', borderRadius: 4 }}>
        <Empty size="small" description="첨부 파일이 없습니다." />
      </div>
      <Empty image={null} size="small" description="검색 결과가 없습니다." />
    </div>
  );
}
`;function j(){return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{code:v,label:`기본 예제 코드`,children:(0,g.jsx)(_,{})}),(0,g.jsxs)(i,{id:`usage`,title:`사용법`,children:[(0,g.jsx)(n,{label:`가져오기 코드`,code:`import { Empty } from '@kbiz-ui/react';`}),(0,g.jsx)(`p`,{children:`조회 결과가 없거나 아직 등록한 항목이 없을 때 빈 영역에 둡니다. 다음에 할 일이 있으면 버튼을 함께 넣습니다.`})]}),(0,g.jsxs)(i,{id:`examples`,title:`예제`,children:[(0,g.jsx)(a,{id:`basic`,title:`기본`,children:(0,g.jsx)(r,{code:v,label:`기본 예제 코드`,children:(0,g.jsx)(_,{})})}),(0,g.jsxs)(a,{id:`custom`,title:`글·크기·동작 바꾸기`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`description`}),`으로 글을 바꾸고, `,(0,g.jsx)(`code`,{children:`size="small"`}),`은 그리드·목록 안처럼 좁은 곳에 씁니다. `,(0,g.jsxs)(`code`,{children:[`image=`,`{null}`]}),`이면 그림을 숨깁니다.`]}),(0,g.jsx)(r,{code:A,label:`바꾸기 예제 코드`,children:(0,g.jsx)(y,{})})]}),(0,g.jsxs)(a,{id:`no-result`,title:`조회 결과 없음 · 조건 초기화`,children:[(0,g.jsxs)(`p`,{children:[`어떤 조건으로 찾았는지 글에 함께 보여 주고, `,(0,g.jsx)(`code`,{children:`children`}),`에 조건 초기화 버튼을 둬 바로 다시 조회하게 합니다. 건수 글은`,` `,(0,g.jsx)(`code`,{children:`role="status"`}),`로 두어 조회 뒤 결과를 화면 낭독기에 알립니다.`]}),(0,g.jsx)(r,{code:k,label:`조회 결과 없음 예제 코드`,align:`start`,children:(0,g.jsx)(O,{})})]}),(0,g.jsxs)(a,{id:`in-grid`,title:`그리드 안 빈 상태`,children:[(0,g.jsxs)(`p`,{children:[`DataGrid의 `,(0,g.jsx)(`code`,{children:`emptyText`}),`에 `,(0,g.jsx)(`code`,{children:`size="small"`}),` Empty를 넣습니다. 그리드 칸 안은 방향키로 옮기는 영역이라 버튼을 넣지 않고, 다음 할 일 버튼은 그리드 위 도구 영역에 둡니다.`]}),(0,g.jsx)(r,{code:S,label:`그리드 빈 상태 예제 코드`,align:`start`,children:(0,g.jsx)(x,{})})]}),(0,g.jsxs)(a,{id:`no-permission`,title:`권한 없음`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`code`,{children:`image`}),`로 그림을 바꿉니다(아이콘은 장식이라 읽히지 않습니다). 왜 볼 수 없는지와 누구에게 무엇을 요청하면 되는지를 함께 씁니다.`]}),(0,g.jsx)(r,{code:w,label:`권한 없음 예제 코드`,children:(0,g.jsx)(C,{})})]})]}),(0,g.jsx)(i,{id:`accessibility`,title:`접근성`,children:(0,g.jsxs)(`ul`,{children:[(0,g.jsxs)(`li`,{children:[`그림은 장식이라 화면 낭독기가 읽지 않고, 안내 글만 읽습니다. `,(0,g.jsx)(`code`,{children:`image`}),`로 바꾼 그림도 `,(0,g.jsx)(`code`,{children:`aria-hidden`}),`이거나 이름 없는 장식 그림이어야 합니다(`,(0,g.jsx)(`code`,{children:`@kbiz-ui/icons`}),` 아이콘은 `,(0,g.jsx)(`code`,{children:`title`}),`을 주지 않으면 읽히지 않습니다).`]}),(0,g.jsx)(`li`,{children:`"데이터가 없습니다"만 쓰기보다 왜 비었는지(조건·권한·미등록)와 다음에 할 일을 글로 씁니다. 그림만으로 뜻을 전하지 않습니다.`}),(0,g.jsxs)(`li`,{children:[`조회 뒤 결과가 없다는 것을 바로 알려야 하면 바깥 영역에 `,(0,g.jsx)(`code`,{children:`role="status"`}),`를 두거나 Toast로 알립니다(Empty 자체는 알림 영역이 아닙니다).`]})]})}),(0,g.jsx)(i,{id:`api`,title:`API`,children:(0,g.jsx)(o,{component:t,element:null})})]})}export{j as default};