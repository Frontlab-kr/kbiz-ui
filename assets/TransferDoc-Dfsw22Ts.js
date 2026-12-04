import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i,dvn as a}from"./index-BxVuiEI_.js";import{t as o}from"./Checkbox-DW5Jp64G.js";import{t as s}from"./IconButton-DAHxcHt8.js";import{t as c}from"./Input-BSSgULh0.js";import{t as l}from"./CodeBlock-DwlOXqPB.js";import{t as u}from"./Demo-Cm1eP0ie.js";import{n as d,r as f,t as p}from"./DocPage-CAHIGnGl.js";import{t as m}from"./PropsTable-B0MEPH69.js";var h={root:`kb-Transfer-root`,list:`kb-Transfer-list`,header:`kb-Transfer-header`,title:`kb-Transfer-title`,count:`kb-Transfer-count`,search:`kb-Transfer-search`,body:`kb-Transfer-body`,items:`kb-Transfer-items`,item:`kb-Transfer-item`,checked:`kb-Transfer-checked`,option:`kb-Transfer-option`,text:`kb-Transfer-text`,name:`kb-Transfer-name`,desc:`kb-Transfer-desc`,empty:`kb-Transfer-empty`,operations:`kb-Transfer-operations`,srOnly:`kb-Transfer-srOnly`},g=e(t(),1),_=r();function v(e){let t=e.trim().slice(-1).charCodeAt(0);if(t>=44032&&t<=55203){let e=(t-44032)%28;return e===0||e===8?`로`:`으로`}return`(으)로`}var y=(e,t)=>typeof e==`string`||typeof e==`number`?String(e):t,b=(e,t)=>{let n=e.trim().toLocaleLowerCase();return!n||t.title.toLocaleLowerCase().includes(n)||(t.description?.toLocaleLowerCase().includes(n)??!1)};function x({dir:e}){return(0,_.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:(0,_.jsx)(`path`,{d:e===`right`?`m6 3.5 4.5 4.5L6 12.5`:`M10 3.5 5.5 8l4.5 4.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}function S({side:e,title:t,titleText:n,items:r,checked:a,onToggle:s,showSearch:l,searchPlaceholder:u,filterOption:d,render:f,listHeight:p,disabled:m,allRef:v}){let y=`kb-transfer-${e}-${(0,g.useId)()}`,[b,x]=(0,g.useState)(``),S=b?r.filter(e=>d(b,e)):r,C=S.filter(e=>!e.disabled),w=r.filter(e=>a.has(e.key)).length,T=C.length>0&&C.every(e=>a.has(e.key)),E=!T&&C.some(e=>a.has(e.key));return(0,_.jsxs)(`div`,{role:`group`,"aria-labelledby":y,className:h.list,children:[(0,_.jsxs)(`div`,{className:h.header,children:[(0,_.jsx)(o,{ref:v,"aria-label":`${n} 전체 선택`,checked:T,indeterminate:E,disabled:m||C.length===0,onChange:e=>s(C.map(e=>e.key),e)}),(0,_.jsx)(`span`,{id:y,className:h.title,children:t}),(0,_.jsxs)(`span`,{className:h.count,children:[(0,_.jsxs)(`span`,{"aria-hidden":`true`,children:[w>0&&`${w} / `,r.length]}),(0,_.jsxs)(`span`,{className:h.srOnly,children:[`전체 `,r.length,`개`,w>0?`, ${w}개 선택됨`:``]})]})]}),l&&(0,_.jsx)(`div`,{className:h.search,children:(0,_.jsx)(c,{type:`search`,size:`small`,"aria-label":`${n} 검색`,placeholder:u,value:b,allowClear:!0,disabled:m,onChange:e=>x(e.target.value)})}),(0,_.jsx)(`div`,{className:h.body,style:{height:p},children:S.length===0?(0,_.jsx)(`p`,{className:h.empty,children:b?`검색 결과가 없습니다`:`항목이 없습니다`}):(0,_.jsx)(`ul`,{className:h.items,children:S.map(e=>(0,_.jsx)(`li`,{className:i(h.item,a.has(e.key)&&h.checked),children:(0,_.jsx)(o,{className:h.option,checked:a.has(e.key),disabled:m||e.disabled,onChange:t=>s([e.key],t),children:f?f(e):(0,_.jsxs)(`span`,{className:h.text,children:[(0,_.jsx)(`span`,{className:h.name,children:e.title}),e.description&&(0,_.jsx)(`span`,{className:h.desc,children:e.description})]})})},e.key))})})]})}var C=(0,g.forwardRef)(function({dataSource:e,targetKeys:t,defaultTargetKeys:n,onChange:r,titles:a=[`전체`,`선택됨`],showSearch:o=!1,searchPlaceholder:c=`이름으로 검색`,filterOption:l=b,render:u,listHeight:d=240,disabled:f=!1,className:p,style:m,id:C,...w},T){let[E,D]=(0,g.useState)(n??[]),O=t??E,[k,A]=(0,g.useState)(()=>new Set),[j,M]=(0,g.useState)(``),N=(0,g.useRef)({left:null,right:null}),P=(0,g.useMemo)(()=>new Map(e.map(e=>[e.key,e])),[e]),F=new Set(O),I=e.filter(e=>!F.has(e.key)),L=O.map(e=>P.get(e)).filter(e=>e!==void 0),R=[y(a[0],`왼쪽 목록`),y(a[1],`오른쪽 목록`)],z=I.filter(e=>k.has(e.key)&&!e.disabled).map(e=>e.key),B=L.filter(e=>k.has(e.key)&&!e.disabled).map(e=>e.key),V=(e,t)=>A(n=>{let r=new Set(n);return e.forEach(e=>t?r.add(e):r.delete(e)),r}),H=e=>{let n=e===`right`?z:B;if(n.length===0)return;let i=new Set(n),a=e===`right`?[...O,...n]:O.filter(e=>!i.has(e));t===void 0&&D(a),A(e=>new Set([...e].filter(e=>!i.has(e))));let o=e===`right`?R[1]:R[0];M(`${n.length}개를 ${o}${v(o)} 옮겼습니다`),r?.(a,e,n);let s=e===`right`?`left`:`right`;requestAnimationFrame(()=>{let t=N.current[s];t&&!t.disabled?t.focus():N.current[e]?.focus()})},U={checked:k,onToggle:V,showSearch:o,searchPlaceholder:c,filterOption:l,render:u,listHeight:d,disabled:f};return(0,_.jsxs)(`div`,{ref:T,id:C,role:`group`,"aria-label":w[`aria-label`],"aria-labelledby":w[`aria-labelledby`],className:i(h.root,f&&h.disabled,p),style:m,children:[(0,_.jsx)(S,{...U,side:`left`,title:a[0],titleText:R[0],items:I,allRef:e=>{N.current.left=e}}),(0,_.jsxs)(`div`,{className:h.operations,children:[(0,_.jsx)(s,{icon:(0,_.jsx)(x,{dir:`right`}),label:`선택한 항목을 오른쪽으로 이동`,type:z.length?`primary`:`default`,disabled:f||z.length===0,onClick:()=>H(`right`)}),(0,_.jsx)(s,{icon:(0,_.jsx)(x,{dir:`left`}),label:`선택한 항목을 왼쪽으로 이동`,type:B.length?`primary`:`default`,disabled:f||B.length===0,onClick:()=>H(`left`)})]}),(0,_.jsx)(S,{...U,side:`right`,title:a[1],titleText:R[1],items:L,allRef:e=>{N.current.right=e}}),(0,_.jsx)(`div`,{className:h.srOnly,role:`status`,"aria-live":`polite`,children:j})]})});try{C.displayName=`Transfer`,C.__docgenInfo={description:`두 목록 사이로 항목을 옮겨 고른다. 권한 부여, 사용자 그룹 배정, 보여 줄 컬럼 고르기에 쓴다.

왼쪽에서 체크하고 가운데 버튼으로 오른쪽(선택됨)에 옮긴다. 옮긴 결과는 화면 낭독기에 바로 알려 준다.`,displayName:`Transfer`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,methods:[],props:{dataSource:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:"전체 항목. `{ key, title, description, disabled }` 목록.",name:`dataSource`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!0,tags:{},type:{name:`TransferItem[]`}},targetKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`오른쪽(선택됨) 목록에 있는 키(제어). 이 순서대로 보인다.`,name:`targetKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string[]`}},defaultTargetKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`처음 오른쪽 목록에 있는 키(비제어).`,name:`defaultTargetKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string[]`}},onChange:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`항목을 옮겼을 때. 바뀐 오른쪽 키 목록, 옮긴 방향, 옮긴 키를 받는다.`,name:`onChange`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`((targetKeys: string[], direction: TransferDirection, moveKeys: string[]) => void)`}},titles:{defaultValue:{value:`['전체', '선택됨']`},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`왼쪽·오른쪽 목록 제목.`,name:`titles`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{default:`['전체', '선택됨']`},type:{name:`[ReactNode, ReactNode]`}},showSearch:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`목록마다 검색 입력을 둔다. 이름과 설명에서 찾는다.`,name:`showSearch`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`boolean`}},searchPlaceholder:{defaultValue:{value:`이름으로 검색`},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`검색 입력 안내 글자.`,name:`searchPlaceholder`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{default:`'이름으로 검색'`},type:{name:`string`}},filterOption:{defaultValue:{value:`(q: string, item: TransferItem) => {
  const s = q.trim().toLocaleLowerCase();
  return !s || item.title.toLocaleLowerCase().includes(s) || (item.description?.toLocaleLowerCase().includes(s) ?? false);
}`},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`검색 조건을 바꾼다. 없으면 이름·설명에 검색어가 들어 있는지 본다.`,name:`filterOption`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`((inputValue: string, item: TransferItem) => boolean)`}},render:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`항목 내용을 직접 그린다. 없으면 이름과 설명을 보여 준다.`,name:`render`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`((item: TransferItem) => ReactNode)`}},listHeight:{defaultValue:{value:240},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`목록 높이(px). 넘치면 목록 안에서 스크롤된다.`,name:`listHeight`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{default:`240`},type:{name:`number`}},disabled:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:`모두 비활성`,name:`disabled`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`CSSProperties`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:"전체 묶음 이름. 예: `권한 부여`",name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Transfer/Transfer.tsx`,name:`TransferProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}var w=[{key:`code`,title:`거래처코드`},{key:`name`,title:`거래처명`},{key:`ceo`,title:`대표자`},{key:`bizNo`,title:`사업자번호`},{key:`tel`,title:`전화번호`},{key:`addr`,title:`주소`},{key:`manager`,title:`담당자`},{key:`regDate`,title:`등록일`}];function T(){return(0,_.jsx)(C,{"aria-label":`엑셀 다운로드 컬럼`,dataSource:w,titles:[`전체 컬럼`,`내려받을 컬럼`],defaultTargetKeys:[`code`,`name`],listHeight:220})}var E=`import { Transfer } from '@kbiz-ui/react';

const columns = [
  { key: 'code', title: '거래처코드' },
  { key: 'name', title: '거래처명' },
  { key: 'ceo', title: '대표자' },
  { key: 'bizNo', title: '사업자번호' },
  { key: 'tel', title: '전화번호' },
  { key: 'addr', title: '주소' },
  { key: 'manager', title: '담당자' },
  { key: 'regDate', title: '등록일' },
];

export default function Basic() {
  return (
    <Transfer
      aria-label="엑셀 다운로드 컬럼"
      dataSource={columns}
      titles={['전체 컬럼', '내려받을 컬럼']}
      defaultTargetKeys={['code', 'name']}
      listHeight={220}
    />
  );
}
`,D=[{key:`seoul`,title:`서울 본사`},{key:`pangyo`,title:`판교 연구소`},{key:`busan`,title:`부산 지사`},{key:`daegu`,title:`대구 지사`},{key:`gwangju`,title:`광주 지사`},{key:`ochang`,title:`오창 공장`}];function O(){let[e,t]=(0,g.useState)([`seoul`]),[r,i]=(0,g.useState)(``);return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,_.jsx)(C,{"aria-label":`출입 허용 사업장`,dataSource:D,titles:[`사업장`,`출입 허용`],targetKeys:e,onChange:(e,n,r)=>{t(e),i(`${n===`right`?`추가`:`제외`}: ${r.join(`, `)}`)},listHeight:200}),(0,_.jsxs)(`div`,{style:{display:`flex`,gap:8,alignItems:`center`,flexWrap:`wrap`},children:[(0,_.jsx)(n,{size:`small`,onClick:()=>t(D.map(e=>e.key)),children:`모두 허용`}),(0,_.jsx)(n,{size:`small`,onClick:()=>t([]),children:`모두 해제`}),(0,_.jsxs)(`span`,{children:[`targetKeys: `,(0,_.jsx)(`code`,{children:JSON.stringify(e)})]}),r&&(0,_.jsxs)(`span`,{children:[`마지막 변경 — `,r]})]})]})}var k=`import { Button, Transfer, type TransferDirection } from '@kbiz-ui/react';
import { useState } from 'react';

const sites = [
  { key: 'seoul', title: '서울 본사' },
  { key: 'pangyo', title: '판교 연구소' },
  { key: 'busan', title: '부산 지사' },
  { key: 'daegu', title: '대구 지사' },
  { key: 'gwangju', title: '광주 지사' },
  { key: 'ochang', title: '오창 공장' },
];

export default function Controlled() {
  const [targetKeys, setTargetKeys] = useState<string[]>(['seoul']);
  const [last, setLast] = useState('');

  const handleChange = (keys: string[], direction: TransferDirection, moveKeys: string[]) => {
    setTargetKeys(keys);
    setLast(\`\${direction === 'right' ? '추가' : '제외'}: \${moveKeys.join(', ')}\`);
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Transfer
        aria-label="출입 허용 사업장"
        dataSource={sites}
        titles={['사업장', '출입 허용']}
        targetKeys={targetKeys}
        onChange={handleChange}
        listHeight={200}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button size="small" onClick={() => setTargetKeys(sites.map((s) => s.key))}>
          모두 허용
        </Button>
        <Button size="small" onClick={() => setTargetKeys([])}>
          모두 해제
        </Button>
        <span>
          targetKeys: <code>{JSON.stringify(targetKeys)}</code>
        </span>
        {last && <span>마지막 변경 — {last}</span>}
      </div>
    </div>
  );
}
`,A=[{key:`USER_READ`,title:`사용자 조회`,description:`사용자 목록과 상세 정보를 봅니다.`},{key:`USER_WRITE`,title:`사용자 등록·수정`,description:`사용자를 추가하고 정보를 고칩니다.`},{key:`ROLE_ADMIN`,title:`권한 그룹 관리`,description:`권한 그룹을 만들고 메뉴 권한을 부여합니다.`},{key:`CODE_ADMIN`,title:`공통코드 관리`,description:`코드 그룹과 코드를 관리합니다.`},{key:`EXCEL_DOWN`,title:`엑셀 다운로드`,description:`조회 결과를 엑셀로 내려받습니다.`},{key:`PRIVACY`,title:`개인정보 열람`,description:`주민·연락처 등 가려진 정보를 봅니다. 결재 후 부여됩니다.`,disabled:!0},{key:`AUDIT_LOG`,title:`접속 기록 조회`,description:`사용자 접속·변경 기록을 조회합니다.`}];function j(){return(0,_.jsx)(C,{"aria-label":`관리자 권한 부여`,dataSource:A,titles:[`부여 가능 권한`,`부여된 권한`],defaultTargetKeys:[`USER_READ`,`PRIVACY`],listHeight:300})}var M=`import { Transfer, type TransferItem } from '@kbiz-ui/react';

const permissions: TransferItem[] = [
  { key: 'USER_READ', title: '사용자 조회', description: '사용자 목록과 상세 정보를 봅니다.' },
  { key: 'USER_WRITE', title: '사용자 등록·수정', description: '사용자를 추가하고 정보를 고칩니다.' },
  { key: 'ROLE_ADMIN', title: '권한 그룹 관리', description: '권한 그룹을 만들고 메뉴 권한을 부여합니다.' },
  { key: 'CODE_ADMIN', title: '공통코드 관리', description: '코드 그룹과 코드를 관리합니다.' },
  { key: 'EXCEL_DOWN', title: '엑셀 다운로드', description: '조회 결과를 엑셀로 내려받습니다.' },
  { key: 'PRIVACY', title: '개인정보 열람', description: '주민·연락처 등 가려진 정보를 봅니다. 결재 후 부여됩니다.', disabled: true },
  { key: 'AUDIT_LOG', title: '접속 기록 조회', description: '사용자 접속·변경 기록을 조회합니다.' },
];

export default function Permission() {
  return (
    <Transfer
      aria-label="관리자 권한 부여"
      dataSource={permissions}
      titles={['부여 가능 권한', '부여된 권한']}
      defaultTargetKeys={['USER_READ', 'PRIVACY']}
      listHeight={300}
    />
  );
}
`,N=[{key:`E1001`,title:`김민준`,description:`영업1팀 · 과장`},{key:`E1002`,title:`이서연`,description:`인사팀 · 대리`},{key:`E1003`,title:`박지호`,description:`영업1팀 · 사원`},{key:`E1004`,title:`최수아`,description:`재무팀 · 차장`},{key:`E1005`,title:`정예준`,description:`영업2팀 · 대리`},{key:`E1006`,title:`강하은`,description:`총무팀 · 사원`},{key:`E1007`,title:`조도윤`,description:`해외영업팀 · 과장`},{key:`E1008`,title:`윤지우`,description:`영업2팀 · 사원`,disabled:!0},{key:`E1009`,title:`장시우`,description:`기술연구소 · 책임`},{key:`E1010`,title:`임서준`,description:`기술연구소 · 선임`}];function P(){return(0,_.jsx)(C,{"aria-label":`영업팀 그룹 배정`,dataSource:N,titles:[`사용자`,`그룹 구성원`],showSearch:!0,searchPlaceholder:`이름·부서로 검색`,render:e=>`${e.title} (${e.description})`})}var F=`import { Transfer, type TransferItem } from '@kbiz-ui/react';

const users: TransferItem[] = [
  { key: 'E1001', title: '김민준', description: '영업1팀 · 과장' },
  { key: 'E1002', title: '이서연', description: '인사팀 · 대리' },
  { key: 'E1003', title: '박지호', description: '영업1팀 · 사원' },
  { key: 'E1004', title: '최수아', description: '재무팀 · 차장' },
  { key: 'E1005', title: '정예준', description: '영업2팀 · 대리' },
  { key: 'E1006', title: '강하은', description: '총무팀 · 사원' },
  { key: 'E1007', title: '조도윤', description: '해외영업팀 · 과장' },
  { key: 'E1008', title: '윤지우', description: '영업2팀 · 사원', disabled: true },
  { key: 'E1009', title: '장시우', description: '기술연구소 · 책임' },
  { key: 'E1010', title: '임서준', description: '기술연구소 · 선임' },
];

export default function Search() {
  return (
    <Transfer
      aria-label="영업팀 그룹 배정"
      dataSource={users}
      titles={['사용자', '그룹 구성원']}
      showSearch
      searchPlaceholder="이름·부서로 검색"
      render={(u) => \`\${u.title} (\${u.description})\`}
    />
  );
}
`;function I(){return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(u,{code:M,label:`대표 예제 코드`,children:(0,_.jsx)(j,{})}),(0,_.jsxs)(d,{id:`usage`,title:`사용법`,children:[(0,_.jsx)(l,{label:`가져오기 코드`,code:`import { Transfer } from '@kbiz-ui/react';`}),(0,_.jsxs)(`p`,{children:[`왼쪽 목록에서 체크한 항목을 가운데 버튼으로 오른쪽 목록에 옮겨 고릅니다. 권한 부여, 사용자 그룹 배정, 내려받을 컬럼 고르기처럼 고른 결과를 한눈에 보여 줘야 할 때 씁니다. 고를 항목이 몇 개 안 되면 `,(0,_.jsx)(a,{to:`/docs/checkbox`,children:`Checkbox`}),` 묶음이 더 간단합니다.`]}),(0,_.jsxs)(`p`,{children:[`항목은 `,(0,_.jsx)(`code`,{children:`{ key, title, description, disabled }`}),` 목록인 `,(0,_.jsx)(`code`,{children:`dataSource`}),`로 주고, 오른쪽에 있는 키는`,` `,(0,_.jsx)(`code`,{children:`targetKeys`}),`(제어) 또는 `,(0,_.jsx)(`code`,{children:`defaultTargetKeys`}),`(비제어)로 줍니다. 옮길 때마다`,` `,(0,_.jsx)(`code`,{children:`onChange(targetKeys, direction, moveKeys)`}),`가 불립니다. 오른쪽 목록은 `,(0,_.jsx)(`code`,{children:`targetKeys`}),` 순서대로 보입니다.`]})]}),(0,_.jsxs)(d,{id:`examples`,title:`예제`,children:[(0,_.jsxs)(f,{id:`basic`,title:`기본`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`titles`}),`로 두 목록의 제목을 바꿉니다. 머리줄의 전체 선택 체크 상자는 보이는 항목 중 옮길 수 있는 것만 고릅니다.`]}),(0,_.jsx)(u,{code:E,label:`기본 예제 코드`,children:(0,_.jsx)(T,{})})]}),(0,_.jsxs)(f,{id:`search`,title:`검색`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`showSearch`}),`를 주면 목록마다 검색 입력이 생기고 이름과 설명에서 찾습니다. 검색 조건은 `,(0,_.jsx)(`code`,{children:`filterOption`}),`으로, 항목 모양은 `,(0,_.jsx)(`code`,{children:`render`}),`로 바꿀 수 있습니다.`]}),(0,_.jsx)(u,{code:F,label:`검색 예제 코드`,children:(0,_.jsx)(P,{})})]}),(0,_.jsxs)(f,{id:`permission`,title:`관리자 권한 부여(설명 표시)`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`description`}),`이 이름 아래에 보입니다. `,(0,_.jsx)(`code`,{children:`disabled`}),` 항목은 어느 쪽에 있든 옮길 수 없습니다(예: 결재가 필요한 권한).`]}),(0,_.jsx)(u,{code:M,label:`권한 부여 예제 코드`,children:(0,_.jsx)(j,{})})]}),(0,_.jsxs)(f,{id:`controlled`,title:`제어형`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`code`,{children:`targetKeys`}),`와 `,(0,_.jsx)(`code`,{children:`onChange`}),`로 값을 직접 관리합니다. 바깥 버튼으로 한 번에 바꾸는 것도 가능합니다.`]}),(0,_.jsx)(u,{code:k,label:`제어형 예제 코드`,children:(0,_.jsx)(O,{})})]})]}),(0,_.jsxs)(d,{id:`accessibility`,title:`접근성`,children:[(0,_.jsxs)(`p`,{children:[`두 목록은 각각 제목을 이름으로 가진 `,(0,_.jsx)(`code`,{children:`role="group"`}),`이고, 항목과 전체 선택은 `,(0,_.jsx)(a,{to:`/docs/checkbox`,children:`Checkbox`}),`를 그대로 써서 체크 상태(`,(0,_.jsx)(`code`,{children:`aria-checked`}),`, 일부 선택은 `,(0,_.jsx)(`code`,{children:`mixed`}),`)를 알립니다. 머리줄의 개수는 “전체 8개, 2개 선택됨”처럼 읽힙니다.`]}),(0,_.jsx)(p,{rows:[[`Tab`,`전체 선택 → 검색 → 항목 → 이동 버튼 → 오른쪽 목록 순서로 옮깁니다.`],[`Space`,`포커스된 체크 상자를 바꿉니다.`],[`Enter / Space`,`이동 버튼으로 체크한 항목을 옮깁니다.`]]}),(0,_.jsxs)(`ul`,{children:[(0,_.jsx)(`li`,{children:`이동 버튼의 이름은 “선택한 항목을 오른쪽으로 이동”, “선택한 항목을 왼쪽으로 이동”이고, 옮길 항목이 없으면 비활성입니다.`}),(0,_.jsx)(`li`,{children:`옮긴 뒤에는 “3개를 선택됨으로 옮겼습니다”처럼 결과를 화면 낭독기에 알립니다(aria-live).`}),(0,_.jsx)(`li`,{children:`누른 버튼이 비활성이 되므로, 포커스는 원래 목록의 전체 선택으로 옮겨 이어서 고를 수 있게 합니다.`})]})]}),(0,_.jsx)(d,{id:`api`,title:`API`,children:(0,_.jsx)(m,{component:C,element:null})})]})}export{I as default};