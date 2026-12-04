import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c,t as l}from"./DocPage-CAHIGnGl.js";import{t as u}from"./PropsTable-B0MEPH69.js";var d={root:`kb-Tree-root`,scroll:`kb-Tree-scroll`,group:`kb-Tree-group`,item:`kb-Tree-item`,row:`kb-Tree-row`,selected:`kb-Tree-selected`,disabled:`kb-Tree-disabled`,switcher:`kb-Tree-switcher`,open:`kb-Tree-open`,check:`kb-Tree-check`,checkOn:`kb-Tree-checkOn`,icon:`kb-Tree-icon`,title:`kb-Tree-title`,showLine:`kb-Tree-showLine`},f=e(t(),1),p=r(),m=e=>e.isLeaf!==!0&&(e.children?.length??0)>0;function h(e){let t=new Map,n=(e,r,i)=>{for(let a of e)t.set(a.key,{node:a,parent:r,level:i,hasChildren:m(a),index:t.size}),a.children&&n(a.children,a.key,i+1)};return n(e,null,1),t}function g(e,t){let n=new Set,r=new Set,i=new Set(t),a=(e,t)=>{let r=!e.disabled&&(t||i.has(e.key));(r||e.disabled&&i.has(e.key))&&n.add(e.key),e.children?.forEach(e=>a(e,r))};e.forEach(e=>a(e,!1));let o=e=>{if(!e.children?.length||(e.children.forEach(o),e.disabled))return;let t=e.children.filter(e=>!e.disabled);t.length!==0&&(t.every(e=>n.has(e.key))?(n.add(e.key),r.delete(e.key)):(n.delete(e.key),t.some(e=>n.has(e.key)||r.has(e.key))&&r.add(e.key)))};return e.forEach(o),{checked:n,half:r}}function _(e){let t=[],n=e=>e.forEach(e=>{m(e)&&t.push(e.key),e.children&&n(e.children)});return n(e),t}var v=e=>typeof e==`string`||typeof e==`number`?String(e):``;function y(){return(0,p.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,children:(0,p.jsx)(`path`,{d:`m4.5 2.5 3.5 3.5-3.5 3.5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var b=(0,f.forwardRef)(function({treeData:e,checkable:t=!1,checkedKeys:n,defaultCheckedKeys:r,onCheck:a,expandedKeys:o,defaultExpandedKeys:s,defaultExpandAll:c=!1,onExpand:l,selectable:u=!0,multiple:b=!1,selectedKeys:x,defaultSelectedKeys:S,onSelect:C,showLine:w=!1,height:T,className:E,style:D,id:O,...k},A){let j=(0,f.useMemo)(()=>h(e),[e]),M=`kb-tree-${(0,f.useId)()}`,[N,P]=(0,f.useState)(()=>c?_(e):s??[]),F=(0,f.useMemo)(()=>new Set(o??N),[o,N]),[I,L]=(0,f.useState)(S??[]),R=x??I,[z,B]=(0,f.useState)(r??[]),V=(0,f.useMemo)(()=>g(e,n??z),[e,n,z]),[H,U]=(0,f.useState)(null),W=(0,f.useRef)(new Map),G=(0,f.useRef)({text:``,time:0}),K=(0,f.useMemo)(()=>{let t=[],n=e=>e.forEach(e=>{t.push(e.key),m(e)&&F.has(e.key)&&n(e.children)});return n(e),t},[e,F]),q=H&&K.includes(H)&&H||R.find(e=>K.includes(e))||K[0],J=e=>{e&&(U(e),W.current.get(e)?.focus())},Y=(e,t)=>{if(F.has(e.key)===t)return;let n=t?[...F,e.key]:[...F].filter(t=>t!==e.key);o===void 0&&P(n),l?.(n,{node:e,expanded:t})},X=e=>{if(!u||e.disabled)return;let t=R.includes(e.key),n=t?R.filter(t=>t!==e.key):b?[...R,e.key]:[e.key];x===void 0&&L(n),C?.(n,{node:e,selected:!t})},Z=r=>{if(!t||r.disabled)return;let i=!V.checked.has(r.key),o=new Set(V.checked),s=e=>{e.disabled||(i?o.add(e.key):o.delete(e.key),e.children?.forEach(s))};s(r);for(let e=j.get(r.key)?.parent;e;e=j.get(e)?.parent??null)j.get(e).node.disabled||o.delete(e);let c=g(e,o),l=[...c.checked];n===void 0&&B(l),a?.(l,{node:r,checked:i,halfCheckedKeys:[...c.half]})},Q=(e,n)=>{t&&(n===` `||!u)?Z(e):X(e)},ee=t=>{let n=t.target.closest(`[role="treeitem"]`),r=n?.dataset.key;if(!r||t.target!==n)return;let i=j.get(r),a=K.indexOf(r),s=i.hasChildren&&F.has(r),c=!0;switch(t.key){case`ArrowDown`:J(K[a+1]);break;case`ArrowUp`:J(K[a-1]);break;case`ArrowRight`:i.hasChildren&&!s?Y(i.node,!0):s&&J(i.node.children[0].key);break;case`ArrowLeft`:s?Y(i.node,!1):J(i.parent??void 0);break;case`Home`:J(K[0]);break;case`End`:J(K[K.length-1]);break;case`Enter`:case` `:Q(i.node,t.key);break;case`*`:{let t=(i.parent?j.get(i.parent).node.children:e).filter(e=>m(e)&&!F.has(e.key));if(t.length){let e=[...F,...t.map(e=>e.key)];o===void 0&&P(e),t.forEach(t=>l?.(e,{node:t,expanded:!0}))}break}default:if(c=!1,t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey){let e=Date.now(),n=G.current;n.text=e-n.time<600?n.text+t.key:t.key,n.time=e;let r=n.text.toLocaleLowerCase(),i=n.text.length===1?a+1:a;for(let e=0;e<K.length;e++){let t=K[(i+e)%K.length];if(v(j.get(t).node.title).toLocaleLowerCase().startsWith(r)){J(t);break}}c=!0}}c&&(t.preventDefault(),t.stopPropagation())},$=(e,n)=>e.map((r,a)=>{let o=j.get(r.key),s=o.hasChildren&&F.has(r.key),c=V.checked.has(r.key),l=!c&&V.half.has(r.key),f=R.includes(r.key);return(0,p.jsxs)(`li`,{ref:e=>{e?W.current.set(r.key,e):W.current.delete(r.key)},role:`treeitem`,"data-key":r.key,"aria-labelledby":`${M}-${o.index}`,"aria-level":n,"aria-setsize":e.length,"aria-posinset":a+1,"aria-expanded":o.hasChildren?s:void 0,"aria-selected":u?f:void 0,"aria-checked":t?l?`mixed`:c:void 0,"aria-disabled":r.disabled||void 0,tabIndex:r.key===q?0:-1,className:d.item,onFocus:e=>{e.target===e.currentTarget&&U(r.key)},children:[(0,p.jsxs)(`div`,{className:i(d.row,f&&d.selected,r.disabled&&d.disabled),style:{"--_level":n-1},onClick:e=>{e.stopPropagation(),J(r.key),t&&!u?Z(r):X(r)},children:[(0,p.jsx)(`span`,{className:i(d.switcher,s&&d.open),"aria-hidden":`true`,onClick:e=>{o.hasChildren&&(e.stopPropagation(),J(r.key),Y(r,!s))},children:o.hasChildren&&(0,p.jsx)(y,{})}),t&&(0,p.jsx)(`span`,{className:i(d.check,(c||l)&&d.checkOn),"aria-hidden":`true`,onClick:e=>{e.stopPropagation(),J(r.key),Z(r)},children:c?(0,p.jsx)(`svg`,{viewBox:`0 0 12 12`,focusable:`false`,children:(0,p.jsx)(`path`,{d:`m2.5 6.2 2.3 2.3 4.7-4.9`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})}):l?(0,p.jsx)(`svg`,{viewBox:`0 0 12 12`,focusable:`false`,children:(0,p.jsx)(`path`,{d:`M3 6h6`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`})}):null}),r.icon!=null&&(0,p.jsx)(`span`,{className:d.icon,"aria-hidden":`true`,children:r.icon}),(0,p.jsx)(`span`,{id:`${M}-${o.index}`,className:d.title,children:r.title})]}),s&&(0,p.jsx)(`ul`,{role:`group`,className:d.group,style:{"--_level":n-1},children:$(r.children,n+1)})]},r.key)});return(0,p.jsx)(`ul`,{ref:A,role:`tree`,id:O,"aria-label":k[`aria-label`],"aria-labelledby":k[`aria-labelledby`],"aria-describedby":k[`aria-describedby`],"aria-multiselectable":u&&b?!0:void 0,className:i(d.root,w&&d.showLine,T!==void 0&&d.scroll,E),style:T===void 0?D:{...D,height:T},onKeyDown:ee,children:$(e,1)})});try{b.displayName=`Tree`,b.__docgenInfo={description:`계층 목록. 메뉴 권한 트리, 부서 조직도, 코드 분류 트리에 쓴다.

WAI-ARIA tree 패턴을 따른다. 트리 전체가 Tab 한 번에 들어가고 나오며, 안에서는 방향키로 움직인다.`,displayName:`Tree`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Tree/Tree.tsx`,methods:[],props:{treeData:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:"트리 데이터. `{ key, title, children, disabled, isLeaf, icon }` 목록.",name:`treeData`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!0,tags:{},type:{name:`TreeNode[]`}},checkable:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`노드 앞에 체크 상자를 둔다. 부모와 자식 체크가 서로 연동되고, 일부만 체크된 부모는 –로 보인다.`,name:`checkable`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`boolean`}},checkedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`체크된 키(제어). 부모 키만 주면 하위도 모두 체크된 것으로 본다.`,name:`checkedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},defaultCheckedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`처음 체크된 키(비제어).`,name:`defaultCheckedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},onCheck:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`체크가 바뀔 때. 완전히 체크된 노드 키(부모 포함)를 받는다.`,name:`onCheck`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`((checkedKeys: string[], info: TreeCheckInfo) => void)`}},expandedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`펼쳐진 키(제어).`,name:`expandedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},defaultExpandedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`처음 펼쳐진 키(비제어).`,name:`defaultExpandedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},defaultExpandAll:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`처음에 모든 노드를 펼친다(비제어).`,name:`defaultExpandAll`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`boolean`}},onExpand:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`펼침이 바뀔 때.`,name:`onExpand`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`((expandedKeys: string[], info: { node: TreeNode; expanded: boolean; }) => void)`}},selectable:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`노드를 골라 강조할 수 있다.`,name:`selectable`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},multiple:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`여러 노드를 고를 수 있다.`,name:`multiple`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`boolean`}},selectedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`선택된 키(제어).`,name:`selectedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},defaultSelectedKeys:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`처음 선택된 키(비제어).`,name:`defaultSelectedKeys`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string[]`}},onSelect:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`선택이 바뀔 때. 이미 선택된 노드를 다시 누르면 선택이 풀린다.`,name:`onSelect`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`((selectedKeys: string[], info: { node: TreeNode; selected: boolean; }) => void)`}},showLine:{defaultValue:{value:!1},declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`단계를 잇는 세로 안내선을 그린다.`,name:`showLine`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`boolean`}},height:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:`높이(px). 주면 이 높이 안에서 스크롤되고, 없으면 내용만큼 늘어난다.`,name:`height`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`number`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`CSSProperties`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string`}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:"트리 이름(필수 권장). 예: `메뉴 권한`",name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string`}},"aria-describedby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`}],description:``,name:`aria-describedby`,parent:{fileName:`kbiz-ui/packages/react/src/Tree/Tree.tsx`,name:`TreeProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}var x=[{key:`A`,title:`자재`,children:[{key:`A01`,title:`원자재`,children:[{key:`A0101`,title:`철강`},{key:`A0102`,title:`합성수지`}]},{key:`A02`,title:`부자재`}]},{key:`B`,title:`제품`,children:[{key:`B01`,title:`완제품`},{key:`B02`,title:`반제품`}]},{key:`C`,title:`소모품`},{key:`Z`,title:`폐기 분류(사용 안 함)`,disabled:!0}];function S(){return(0,p.jsx)(b,{"aria-label":`품목 분류`,treeData:x,defaultExpandedKeys:[`A`,`A01`],style:{maxWidth:320}})}var C=`import { Tree, type TreeNode } from '@kbiz-ui/react';

const codes: TreeNode[] = [
  {
    key: 'A',
    title: '자재',
    children: [
      { key: 'A01', title: '원자재', children: [{ key: 'A0101', title: '철강' }, { key: 'A0102', title: '합성수지' }] },
      { key: 'A02', title: '부자재' },
    ],
  },
  {
    key: 'B',
    title: '제품',
    children: [
      { key: 'B01', title: '완제품' },
      { key: 'B02', title: '반제품' },
    ],
  },
  { key: 'C', title: '소모품' },
  { key: 'Z', title: '폐기 분류(사용 안 함)', disabled: true },
];

export default function Basic() {
  return <Tree aria-label="품목 분류" treeData={codes} defaultExpandedKeys={['A', 'A01']} style={{ maxWidth: 320 }} />;
}
`,w=[{key:`1`,title:`자산`,children:[{key:`11`,title:`유동자산`,children:[{key:`111`,title:`현금및현금성자산`},{key:`112`,title:`매출채권`}]},{key:`12`,title:`비유동자산`,children:[{key:`121`,title:`유형자산`},{key:`122`,title:`무형자산`}]}]},{key:`2`,title:`부채`,children:[{key:`21`,title:`유동부채`,children:[{key:`211`,title:`매입채무`}]},{key:`22`,title:`비유동부채`}]},{key:`3`,title:`자본`}],T=[`1`,`11`,`12`,`2`,`21`];function E(){let[e,t]=(0,f.useState)([`1`]);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,maxWidth:360},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,p.jsx)(n,{size:`small`,onClick:()=>t(T),children:`모두 펼치기`}),(0,p.jsx)(n,{size:`small`,onClick:()=>t([]),children:`모두 접기`})]}),(0,p.jsx)(b,{"aria-label":`계정과목`,treeData:w,expandedKeys:e,onExpand:t})]})}var D=`import { Button, Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const accounts: TreeNode[] = [
  {
    key: '1',
    title: '자산',
    children: [
      { key: '11', title: '유동자산', children: [{ key: '111', title: '현금및현금성자산' }, { key: '112', title: '매출채권' }] },
      { key: '12', title: '비유동자산', children: [{ key: '121', title: '유형자산' }, { key: '122', title: '무형자산' }] },
    ],
  },
  {
    key: '2',
    title: '부채',
    children: [
      { key: '21', title: '유동부채', children: [{ key: '211', title: '매입채무' }] },
      { key: '22', title: '비유동부채' },
    ],
  },
  { key: '3', title: '자본' },
];

const parents = ['1', '11', '12', '2', '21'];

export default function ControlledExpand() {
  const [expanded, setExpanded] = useState<string[]>(['1']);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="small" onClick={() => setExpanded(parents)}>
          모두 펼치기
        </Button>
        <Button size="small" onClick={() => setExpanded([])}>
          모두 접기
        </Button>
      </div>
      <Tree aria-label="계정과목" treeData={accounts} expandedKeys={expanded} onExpand={setExpanded} />
    </div>
  );
}
`,O=[{key:`sys`,title:`시스템 관리`,children:[{key:`sys-user`,title:`사용자 관리`},{key:`sys-role`,title:`권한 그룹 관리`},{key:`sys-code`,title:`공통코드 관리`},{key:`sys-log`,title:`접속 기록 조회(관리자 전용)`,disabled:!0}]},{key:`sales`,title:`영업 관리`,children:[{key:`sales-client`,title:`거래처 관리`},{key:`sales-order`,title:`수주 관리`,children:[{key:`sales-order-reg`,title:`수주 등록`},{key:`sales-order-list`,title:`수주 현황`}]}]},{key:`board`,title:`공지사항`}];function k(){let[e,t]=(0,f.useState)([`sales-order-list`,`board`]),[n,r]=(0,f.useState)([]);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,gridTemplateColumns:`minmax(260px, 340px) 1fr`,alignItems:`start`},children:[(0,p.jsx)(b,{"aria-label":`메뉴 권한`,treeData:O,checkable:!0,selectable:!1,defaultExpandAll:!0,showLine:!0,checkedKeys:e,onCheck:(e,n)=>{t(e),r(n.halfCheckedKeys)}}),(0,p.jsxs)(`dl`,{style:{margin:0,display:`grid`,gap:4},children:[(0,p.jsxs)(`dt`,{children:[`체크된 키 (`,e.length,`)`]}),(0,p.jsx)(`dd`,{style:{margin:0},children:(0,p.jsx)(`code`,{children:e.join(`, `)||`없음`})}),(0,p.jsx)(`dt`,{children:`일부 선택된 키`}),(0,p.jsx)(`dd`,{style:{margin:0},children:(0,p.jsx)(`code`,{children:n.join(`, `)||`없음`})})]})]})}var A=`import { Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const menus: TreeNode[] = [
  {
    key: 'sys',
    title: '시스템 관리',
    children: [
      { key: 'sys-user', title: '사용자 관리' },
      { key: 'sys-role', title: '권한 그룹 관리' },
      { key: 'sys-code', title: '공통코드 관리' },
      { key: 'sys-log', title: '접속 기록 조회(관리자 전용)', disabled: true },
    ],
  },
  {
    key: 'sales',
    title: '영업 관리',
    children: [
      { key: 'sales-client', title: '거래처 관리' },
      {
        key: 'sales-order',
        title: '수주 관리',
        children: [
          { key: 'sales-order-reg', title: '수주 등록' },
          { key: 'sales-order-list', title: '수주 현황' },
        ],
      },
    ],
  },
  { key: 'board', title: '공지사항' },
];

export default function MenuPermission() {
  const [checked, setChecked] = useState<string[]>(['sales-order-list', 'board']);
  const [half, setHalf] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'minmax(260px, 340px) 1fr', alignItems: 'start' }}>
      <Tree
        aria-label="메뉴 권한"
        treeData={menus}
        checkable
        selectable={false}
        defaultExpandAll
        showLine
        checkedKeys={checked}
        onCheck={(keys, info) => {
          setChecked(keys);
          setHalf(info.halfCheckedKeys);
        }}
      />
      <dl style={{ margin: 0, display: 'grid', gap: 4 }}>
        <dt>체크된 키 ({checked.length})</dt>
        <dd style={{ margin: 0 }}>
          <code>{checked.join(', ') || '없음'}</code>
        </dd>
        <dt>일부 선택된 키</dt>
        <dd style={{ margin: 0 }}>
          <code>{half.join(', ') || '없음'}</code>
        </dd>
      </dl>
    </div>
  );
}
`,j=()=>(0,p.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,"aria-hidden":`true`,focusable:`false`,children:(0,p.jsx)(`path`,{d:`M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`})}),M=[{key:`ceo`,title:`대표이사`,icon:(0,p.jsx)(j,{}),children:[{key:`mgmt`,title:`경영지원본부`,icon:(0,p.jsx)(j,{}),children:[{key:`hr`,title:`인사팀`,icon:(0,p.jsx)(j,{})},{key:`fin`,title:`재무팀`,icon:(0,p.jsx)(j,{})},{key:`ga`,title:`총무팀`,icon:(0,p.jsx)(j,{})}]},{key:`sales`,title:`영업본부`,icon:(0,p.jsx)(j,{}),children:[{key:`s1`,title:`국내영업1팀`,icon:(0,p.jsx)(j,{})},{key:`s2`,title:`국내영업2팀`,icon:(0,p.jsx)(j,{})},{key:`s3`,title:`해외영업팀`,icon:(0,p.jsx)(j,{})}]},{key:`rnd`,title:`기술연구소`,icon:(0,p.jsx)(j,{})}]}],N={ceo:`대표이사`,mgmt:`경영지원본부`,hr:`인사팀`,fin:`재무팀`,ga:`총무팀`,sales:`영업본부`,s1:`국내영업1팀`,s2:`국내영업2팀`,s3:`해외영업팀`,rnd:`기술연구소`};function P(){let[e,t]=(0,f.useState)([`s1`]);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,gridTemplateColumns:`minmax(240px, 300px) 1fr`,alignItems:`start`},children:[(0,p.jsx)(b,{"aria-label":`부서 조직도`,treeData:M,defaultExpandAll:!0,height:260,selectedKeys:e,onSelect:t}),(0,p.jsxs)(`p`,{style:{margin:0},children:[`선택한 부서: `,(0,p.jsx)(`strong`,{children:e[0]?N[e[0]]:`없음`})]})]})}var F=`import { Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const Folder = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const org: TreeNode[] = [
  {
    key: 'ceo',
    title: '대표이사',
    icon: <Folder />,
    children: [
      {
        key: 'mgmt',
        title: '경영지원본부',
        icon: <Folder />,
        children: [
          { key: 'hr', title: '인사팀', icon: <Folder /> },
          { key: 'fin', title: '재무팀', icon: <Folder /> },
          { key: 'ga', title: '총무팀', icon: <Folder /> },
        ],
      },
      {
        key: 'sales',
        title: '영업본부',
        icon: <Folder />,
        children: [
          { key: 's1', title: '국내영업1팀', icon: <Folder /> },
          { key: 's2', title: '국내영업2팀', icon: <Folder /> },
          { key: 's3', title: '해외영업팀', icon: <Folder /> },
        ],
      },
      { key: 'rnd', title: '기술연구소', icon: <Folder /> },
    ],
  },
];

const names: Record<string, string> = {
  ceo: '대표이사',
  mgmt: '경영지원본부',
  hr: '인사팀',
  fin: '재무팀',
  ga: '총무팀',
  sales: '영업본부',
  s1: '국내영업1팀',
  s2: '국내영업2팀',
  s3: '해외영업팀',
  rnd: '기술연구소',
};

export default function Organization() {
  const [dept, setDept] = useState<string[]>(['s1']);
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'minmax(240px, 300px) 1fr', alignItems: 'start' }}>
      <Tree aria-label="부서 조직도" treeData={org} defaultExpandAll height={260} selectedKeys={dept} onSelect={setDept} />
      <p style={{ margin: 0 }}>
        선택한 부서: <strong>{dept[0] ? names[dept[0]] : '없음'}</strong>
      </p>
    </div>
  );
}
`;function I(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{code:A,label:`대표 예제 코드`,children:(0,p.jsx)(k,{})}),(0,p.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(a,{label:`가져오기 코드`,code:`import { Tree } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`계층이 있는 목록을 보여 주고 고르게 합니다. 메뉴 권한 트리, 부서 조직도, 품목·계정과목 같은 코드 분류 트리에 씁니다. 데이터는`,` `,(0,p.jsx)(`code`,{children:`{ key, title, children, disabled, isLeaf }`}),` 목록인 `,(0,p.jsx)(`code`,{children:`treeData`}),`로 줍니다.`]}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`checkable`}),`을 주면 체크 상자가 생기고 부모와 자식 체크가 서로 연동됩니다. 하위 일부만 체크된 부모는 –로 보이며,`,` `,(0,p.jsx)(`code`,{children:`onCheck`}),`의 `,(0,p.jsx)(`code`,{children:`info.halfCheckedKeys`}),`로 받을 수 있습니다. 펼침·선택·체크는 각각 제어형(`,(0,p.jsx)(`code`,{children:`expandedKeys`}),`,`,` `,(0,p.jsx)(`code`,{children:`selectedKeys`}),`, `,(0,p.jsx)(`code`,{children:`checkedKeys`}),`)과 비제어형(`,(0,p.jsx)(`code`,{children:`default…`}),`)을 모두 지원합니다.`]}),(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`height`}),`를 주면 그 높이 안에서 스크롤되고, 없으면 내용만큼 늘어납니다. 노드가 수천 개를 넘는 트리는 펼칠 때 하위를 불러오는 방식으로 나누는 것을 권합니다.`]})]}),(0,p.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,p.jsxs)(c,{id:`basic`,title:`기본`,children:[(0,p.jsxs)(`p`,{children:[`노드를 누르면 선택되고, 다시 누르면 선택이 풀립니다. `,(0,p.jsx)(`code`,{children:`disabled`}),` 노드는 고를 수 없지만 키보드 포커스는 받습니다.`]}),(0,p.jsx)(o,{code:C,label:`기본 예제 코드`,children:(0,p.jsx)(S,{})})]}),(0,p.jsxs)(c,{id:`menu-permission`,title:`메뉴 권한 체크 트리`,children:[(0,p.jsxs)(`p`,{children:[`권한 그룹에 메뉴를 부여하는 화면입니다. 상위 메뉴를 체크하면 하위가 모두 체크되고, 비활성 메뉴는 연동에서 빠집니다.`,` `,(0,p.jsxs)(`code`,{children:[`selectable=`,`{false}`]}),`면 행을 눌러도, Enter를 눌러도 체크가 바뀝니다. `,(0,p.jsx)(`code`,{children:`showLine`}),`으로 단계 안내선을 그립니다.`]}),(0,p.jsx)(o,{code:A,label:`메뉴 권한 예제 코드`,children:(0,p.jsx)(k,{})})]}),(0,p.jsxs)(c,{id:`organization`,title:`부서 조직도 선택`,children:[(0,p.jsxs)(`p`,{children:[`노드마다 `,(0,p.jsx)(`code`,{children:`icon`}),`을 붙이고 `,(0,p.jsx)(`code`,{children:`height`}),`로 높이를 고정했습니다. 목록-상세 화면의 왼쪽 부서 트리처럼 씁니다.`]}),(0,p.jsx)(o,{code:F,label:`부서 조직도 예제 코드`,children:(0,p.jsx)(P,{})})]}),(0,p.jsxs)(c,{id:`controlled-expand`,title:`제어형 펼치기`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`expandedKeys`}),`와 `,(0,p.jsx)(`code`,{children:`onExpand`}),`로 펼침을 직접 관리하면 모두 펼치기·접기 버튼을 둘 수 있습니다.`]}),(0,p.jsx)(o,{code:D,label:`제어형 펼치기 예제 코드`,children:(0,p.jsx)(E,{})})]})]}),(0,p.jsxs)(s,{id:`accessibility`,title:`접근성`,children:[(0,p.jsxs)(`p`,{children:[`WAI-ARIA tree 패턴을 따릅니다. 목록은 `,(0,p.jsx)(`code`,{children:`role="tree"`}),`, 노드는 `,(0,p.jsx)(`code`,{children:`role="treeitem"`}),`, 하위 묶음은`,` `,(0,p.jsx)(`code`,{children:`role="group"`}),`이고, 노드마다 `,(0,p.jsx)(`code`,{children:`aria-expanded`}),`(펼침), `,(0,p.jsx)(`code`,{children:`aria-selected`}),`(선택),`,` `,(0,p.jsx)(`code`,{children:`aria-checked`}),`(체크형, 일부 선택은 `,(0,p.jsx)(`code`,{children:`mixed`}),`), `,(0,p.jsx)(`code`,{children:`aria-level`}),`(단계)로 상태를 알립니다. 트리 이름은`,` `,(0,p.jsx)(`code`,{children:`aria-label`}),`로 꼭 주세요.`]}),(0,p.jsx)(l,{rows:[[`Tab`,`트리로 들어갑니다. 마지막에 머문 노드(없으면 선택된 노드나 첫 노드)에 포커스가 가고, 다시 Tab을 누르면 트리를 빠져나갑니다.`],[`↓ / ↑`,`보이는 다음·이전 노드로 옮깁니다.`],[`→`,`접힌 노드는 펼치고, 펼친 노드는 첫 하위로 옮깁니다.`],[`←`,`펼친 노드는 접고, 아니면 상위 노드로 옮깁니다.`],[`Home / End`,`첫 노드·마지막으로 보이는 노드로 옮깁니다.`],[`Enter`,`노드를 선택합니다. 선택이 꺼진(selectable=false) 체크 트리에서는 체크를 바꿉니다.`],[`Space`,`체크 트리에서는 체크를 바꾸고, 아니면 선택합니다.`],[`*`,`같은 단계의 노드를 모두 펼칩니다.`],[`글자 입력`,`그 글자로 시작하는 다음 노드로 옮깁니다. 빠르게 이어 치면 이어진 글자로 찾습니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`체크 상자와 펼침 표시는 마우스용 장식이고, 상태는 노드의 ARIA 속성으로 전달됩니다.`}),(0,p.jsx)(`li`,{children:`비활성 노드도 포커스를 받아 존재를 알 수 있고, 고르거나 체크할 수는 없습니다.`})]})]}),(0,p.jsx)(s,{id:`api`,title:`API`,children:(0,p.jsx)(u,{component:b,element:null})})]})}export{I as default};