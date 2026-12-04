import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Nvn as n,Pvn as r}from"./index-BxVuiEI_.js";import{t as i}from"./CodeBlock-DwlOXqPB.js";import{t as a}from"./Demo-Cm1eP0ie.js";import{n as o,r as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";var l={root:`kb-Avatar-root`,small:`kb-Avatar-small`,default:`kb-Avatar-default`,large:`kb-Avatar-large`,square:`kb-Avatar-square`,image:`kb-Avatar-image`,text:`kb-Avatar-text`,icon:`kb-Avatar-icon`,gray:`kb-Avatar-gray`,blue:`kb-Avatar-blue`,green:`kb-Avatar-green`,orange:`kb-Avatar-orange`,red:`kb-Avatar-red`,group:`kb-Avatar-group`,more:`kb-Avatar-more`},u=e(t(),1),d=n(),f=[`blue`,`green`,`orange`,`red`,`gray`],p=(0,u.createContext)(null),m=/^[ㄱ-ㆎ가-힣]/;function h(e){let t=e.trim();if(!t)return``;if(m.test(t))return t.charAt(0);let n=t.split(/[\s._-]+/).filter(Boolean);return((n[0]?.charAt(0)??``)+(n.length>1?n[n.length-1].charAt(0):``)).toUpperCase()}function g(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*31+e.charCodeAt(n)|0;return f[Math.abs(t)%f.length]}function _(e){return typeof e==`number`?{style:{"--_size":`${e}px`,"--_font":`${Math.max(10,Math.round(e*.42))}px`}}:{className:l[e]}}var v=(0,u.forwardRef)(function({src:e,alt:t,name:n,size:i,shape:a,color:o=`auto`,icon:s,className:c,style:f,...m},v){let b=(0,u.useContext)(p),x=i??b?.size??`default`,S=a??b?.shape??`circle`,[C,w]=(0,u.useState)(null),T=!!e&&C!==e,E=t??n??``,D=n?h(n):``,O=o===`auto`?D?g(n):`gray`:o,k=_(x),A=r(l.root,k.className,S===`square`&&l.square,!T&&l[O],c),j={...k.style,...f};return T?(0,d.jsx)(`span`,{ref:v,className:A,style:j,...m,children:(0,d.jsx)(`img`,{className:l.image,src:e,alt:E,onError:()=>w(e),draggable:!1})}):(0,d.jsx)(`span`,{ref:v,className:A,style:j,...E?{role:`img`,"aria-label":E}:{"aria-hidden":!0},...m,children:D?(0,d.jsx)(`span`,{className:l.text,"aria-hidden":`true`,children:D}):(0,d.jsx)(`span`,{className:l.icon,"aria-hidden":`true`,children:s??(0,d.jsx)(y,{})})})});function y(){return(0,d.jsxs)(`svg`,{viewBox:`0 0 24 24`,focusable:`false`,children:[(0,d.jsx)(`circle`,{cx:`12`,cy:`8.5`,r:`4`,fill:`currentColor`}),(0,d.jsx)(`path`,{d:`M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5`,fill:`currentColor`})]})}var b=(0,u.forwardRef)(function({max:e,size:t=`default`,shape:n=`circle`,children:i,className:a,"aria-label":o,...s},c){let f=u.Children.toArray(i).filter(u.isValidElement),m=f.map(e=>{let t=e.props;return t.alt||t.name||``}),h=e!==void 0&&e>=0&&f.length>e?e:f.length,g=f.slice(0,h),v=m.slice(h).filter(Boolean),y=f.length-h,b=o??m.filter(Boolean).join(`, `),x=_(t);return(0,d.jsx)(p.Provider,{value:{size:t,shape:n},children:(0,d.jsxs)(`div`,{ref:c,className:r(l.group,a),role:`img`,"aria-label":b||void 0,...s,children:[g,y>0&&(0,d.jsx)(`span`,{className:r(l.root,l.more,x.className,n===`square`&&l.square),style:x.style,title:v.length?v.join(`, `):void 0,"aria-hidden":`true`,children:(0,d.jsxs)(`span`,{className:l.text,children:[`+`,y]})})]})})}),x=v;x.Group=b;try{h.displayName=`getAvatarInitials`,h.__docgenInfo={description:"이름에서 글자를 뽑는다. 한글 이름이면 첫 글자(성) 한 글자, 영문이면 단어 첫 글자 1~2자(대문자).\n예: `홍길동` → `홍`, `John Smith` → `JS`, `kim` → `K`.",displayName:`getAvatarInitials`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,methods:[],props:{},tags:{}}}catch{}try{b.displayName=`AvatarGroup`,b.__docgenInfo={description:`여러 사람을 겹쳐 보인다. 예: 결재선 참여자, 공동 담당자.`,displayName:`AvatarGroup`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,methods:[],props:{max:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`}],description:"보일 최대 개수. 넘는 사람은 `+N`으로 묶는다(마우스를 올리면 이름 목록).",name:`max`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`number`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`}],description:`모든 아바타의 크기.`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`'default'`},type:{name:`AvatarSize`}},shape:{defaultValue:{value:`circle`},declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`}],description:`모든 아바타의 모양.`,name:`shape`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`'circle'`},type:{name:`enum`,raw:`AvatarShape`,value:[{value:`"circle"`},{value:`"square"`}]}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`}],description:'화면 낭독기가 읽을 이름. 기본은 `max`로 가려진 사람까지 포함해 각 Avatar의 `alt`·`name`을 쉼표로 이은 목록이다.\n앞에 설명을 붙이려면 `aria-label`로 바꾼다(예: `"결재선: 김민준, 이서연"`).',name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`}],description:`Avatar 목록`,name:`children`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}try{x.displayName=`Avatar`,x.__docgenInfo={description:`담당자·작성자·결재자를 사진이나 이름 글자로 보여 준다.
사진이 없거나 불러오지 못하면 이름 글자(한글은 성), 이름도 없으면 사람 아이콘을 보인다.`,displayName:`Avatar`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,methods:[],props:{src:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:"사진 주소. 망분리 환경에서는 사내 서버 주소나 data URI를 쓴다. 불러오지 못하면 `name` 글자(없으면 `icon`)로 바뀐다.",name:`src`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{},type:{name:`string`}},alt:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:'사진·글자의 대체 텍스트. 주지 않으면 `name`을 쓴다.\n바로 옆에 이름이 글자로 보이면(담당자 셀처럼) `""`로 두어 장식으로 처리한다(이름을 두 번 읽지 않게).',name:`alt`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:`사람 이름. 사진이 없을 때 한글은 첫 글자(성), 영문은 이니셜 1~2자를 보이고, 배경 색도 이름으로 정한다.`,name:`name`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{},type:{name:`string`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:"크기. `small` 24px, `default` 32px, `large` 40px, 숫자면 px. Avatar.Group 안에서는 그룹 값을 따른다.",name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{default:`'default'`},type:{name:`AvatarSize`}},shape:{defaultValue:{value:`circle`},declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:"모양. 사람은 `circle`, 부서·시스템 계정은 `square`를 권한다.",name:`shape`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{default:`'circle'`},type:{name:`enum`,raw:`AvatarShape`,value:[{value:`"circle"`},{value:`"square"`}]}},color:{defaultValue:{value:`auto`},declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:"글자·아이콘일 때 배경 색. `auto`는 이름 해시로 옅은 색 중 하나를 고른다(글자 대비 4.5:1 이상).",name:`color`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{default:`'auto'`},type:{name:`enum`,raw:`AvatarColor`,value:[{value:`"auto"`},{value:`"gray"`},{value:`"blue"`},{value:`"green"`},{value:`"orange"`},{value:`"red"`}]}},icon:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`}],description:`사진·이름이 없을 때 보일 아이콘. 없으면 기본 사람 아이콘.`,name:`icon`,parent:{fileName:`kbiz-ui/packages/react/src/Avatar/Avatar.tsx`,name:`AvatarProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}var S=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20fill%3D%22%23c9e2ff%22%2F%3E%3Ccircle%20cx%3D%2220%22%20cy%3D%2216%22%20r%3D%227%22%20fill%3D%22%231957c2%22%2F%3E%3Cpath%20d%3D%22M6%2040c0-8%206-13%2014-13s14%205%2014%2013z%22%20fill%3D%22%231957c2%22%2F%3E%3C%2Fsvg%3E`,C=(0,d.jsx)(`svg`,{viewBox:`0 0 24 24`,children:(0,d.jsx)(`path`,{d:`M4 21V5l8-3v19M12 21V9l8 3v9M2 21h20M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})});function w(){return(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12,flexWrap:`wrap`},children:[(0,d.jsx)(x,{src:S,name:`김민준`}),(0,d.jsx)(x,{name:`이서연`}),(0,d.jsx)(x,{name:`남궁민수`}),(0,d.jsx)(x,{name:`Daniel Park`}),(0,d.jsx)(x,{src:`/no-such-photo.png`,name:`박지훈`}),(0,d.jsx)(x,{alt:`퇴사자`}),(0,d.jsx)(x,{alt:`시스템 계정`,shape:`square`,color:`gray`,icon:C})]})}var T=`import { Avatar } from '@kbiz-ui/react';

// 망분리 환경을 위해 외부 주소 대신 data URI 그림을 쓴다. 실제로는 사내 서버의 사진 주소를 넣는다.
const photo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#c9e2ff"/>' +
      '<circle cx="20" cy="16" r="7" fill="#1957c2"/><path d="M6 40c0-8 6-13 14-13s14 5 14 13z" fill="#1957c2"/></svg>',
  );

const Building = (
  <svg viewBox="0 0 24 24">
    <path d="M4 21V5l8-3v19M12 21V9l8 3v9M2 21h20M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Basic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <Avatar src={photo} name="김민준" />
      <Avatar name="이서연" />
      <Avatar name="남궁민수" />
      <Avatar name="Daniel Park" />
      {/* 사진을 불러오지 못하면 이름 글자로 바뀐다. */}
      <Avatar src="/no-such-photo.png" name="박지훈" />
      <Avatar alt="퇴사자" />
      <Avatar alt="시스템 계정" shape="square" color="gray" icon={Building} />
    </div>
  );
}
`,E=[`김민준`,`이서연`,`박지훈`,`최유진`,`정하은`,`강도윤`];function D(){return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,d.jsx)(`span`,{style:{minWidth:72},children:`결재선`}),(0,d.jsx)(x.Group,{max:4,"aria-label":`결재선 ${E.length}명: ${E.join(`, `)}`,children:E.map(e=>(0,d.jsx)(x,{name:e},e))})]}),(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,d.jsx)(`span`,{style:{minWidth:72},children:`공동 담당`}),(0,d.jsxs)(x.Group,{size:`small`,children:[(0,d.jsx)(x,{name:`한지민`}),(0,d.jsx)(x,{name:`오세훈`}),(0,d.jsx)(x,{name:`Emily Choi`})]})]})]})}var O=`import { Avatar } from '@kbiz-ui/react';

const approvers = ['김민준', '이서연', '박지훈', '최유진', '정하은', '강도윤'];

export default function Group() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ minWidth: 72 }}>결재선</span>
        <Avatar.Group max={4} aria-label={\`결재선 \${approvers.length}명: \${approvers.join(', ')}\`}>
          {approvers.map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </Avatar.Group>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ minWidth: 72 }}>공동 담당</span>
        <Avatar.Group size="small">
          <Avatar name="한지민" />
          <Avatar name="오세훈" />
          <Avatar name="Emily Choi" />
        </Avatar.Group>
      </div>
    </div>
  );
}
`;function k(){return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,d.jsx)(x,{name:`최유진`,size:`small`}),(0,d.jsx)(x,{name:`최유진`}),(0,d.jsx)(x,{name:`최유진`,size:`large`}),(0,d.jsx)(x,{name:`최유진`,size:56})]}),(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,d.jsx)(x,{name:`재무팀`,shape:`square`,size:`small`,color:`blue`}),(0,d.jsx)(x,{name:`재무팀`,shape:`square`,color:`blue`}),(0,d.jsx)(x,{name:`재무팀`,shape:`square`,size:`large`,color:`blue`}),(0,d.jsx)(x,{name:`재무팀`,shape:`square`,size:56,color:`blue`})]})]})}var A=`import { Avatar } from '@kbiz-ui/react';

export default function SizeShape() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name="최유진" size="small" />
        <Avatar name="최유진" />
        <Avatar name="최유진" size="large" />
        <Avatar name="최유진" size={56} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name="재무팀" shape="square" size="small" color="blue" />
        <Avatar name="재무팀" shape="square" color="blue" />
        <Avatar name="재무팀" shape="square" size="large" color="blue" />
        <Avatar name="재무팀" shape="square" size={56} color="blue" />
      </div>
    </div>
  );
}
`,j=[{no:`PO-2026-1201`,title:`사무용 모니터 구매`,owner:`김민준`,team:`총무팀`,date:`2026.12.01`},{no:`PO-2026-1202`,title:`법인카드 한도 상향`,owner:`이서연`,team:`재무팀`,date:`2026.12.02`},{no:`PO-2026-1203`,title:`협력사 보안 점검`,owner:`박지훈`,team:`정보보안팀`,date:`2026.12.03`}];function M(){return(0,d.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:14},children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{style:{background:`var(--kb-color-bg-subtle)`,textAlign:`left`},children:[(0,d.jsx)(`th`,{scope:`col`,style:{padding:`8px 12px`},children:`문서번호`}),(0,d.jsx)(`th`,{scope:`col`,style:{padding:`8px 12px`},children:`제목`}),(0,d.jsx)(`th`,{scope:`col`,style:{padding:`8px 12px`},children:`담당자`}),(0,d.jsx)(`th`,{scope:`col`,style:{padding:`8px 12px`},children:`등록일`})]})}),(0,d.jsx)(`tbody`,{children:j.map(e=>(0,d.jsxs)(`tr`,{style:{borderTop:`1px solid var(--kb-color-border-subtle)`},children:[(0,d.jsx)(`td`,{style:{padding:`8px 12px`,fontVariantNumeric:`tabular-nums`},children:e.no}),(0,d.jsx)(`td`,{style:{padding:`8px 12px`},children:e.title}),(0,d.jsx)(`td`,{style:{padding:`8px 12px`},children:(0,d.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:8},children:[(0,d.jsx)(x,{name:e.owner,alt:``,size:`small`}),(0,d.jsxs)(`span`,{children:[e.owner,(0,d.jsxs)(`span`,{style:{color:`var(--kb-color-text-secondary)`},children:[` · `,e.team]})]})]})}),(0,d.jsx)(`td`,{style:{padding:`8px 12px`,fontVariantNumeric:`tabular-nums`},children:e.date})]},e.no))})]})}var N=`import { Avatar } from '@kbiz-ui/react';

const rows = [
  { no: 'PO-2026-1201', title: '사무용 모니터 구매', owner: '김민준', team: '총무팀', date: '2026.12.01' },
  { no: 'PO-2026-1202', title: '법인카드 한도 상향', owner: '이서연', team: '재무팀', date: '2026.12.02' },
  { no: 'PO-2026-1203', title: '협력사 보안 점검', owner: '박지훈', team: '정보보안팀', date: '2026.12.03' },
];

export default function WithName() {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr style={{ background: 'var(--kb-color-bg-subtle)', textAlign: 'left' }}>
          <th scope="col" style={{ padding: '8px 12px' }}>문서번호</th>
          <th scope="col" style={{ padding: '8px 12px' }}>제목</th>
          <th scope="col" style={{ padding: '8px 12px' }}>담당자</th>
          <th scope="col" style={{ padding: '8px 12px' }}>등록일</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.no} style={{ borderTop: '1px solid var(--kb-color-border-subtle)' }}>
            <td style={{ padding: '8px 12px', fontVariantNumeric: 'tabular-nums' }}>{r.no}</td>
            <td style={{ padding: '8px 12px' }}>{r.title}</td>
            <td style={{ padding: '8px 12px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {/* 이름이 바로 옆에 보이므로 alt=""로 장식 처리해 두 번 읽지 않게 한다. */}
                <Avatar name={r.owner} alt="" size="small" />
                <span>
                  {r.owner}
                  <span style={{ color: 'var(--kb-color-text-secondary)' }}> · {r.team}</span>
                </span>
              </span>
            </td>
            <td style={{ padding: '8px 12px', fontVariantNumeric: 'tabular-nums' }}>{r.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`;function P(){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{code:T,label:`대표 예제 코드`,children:(0,d.jsx)(w,{})}),(0,d.jsxs)(o,{id:`usage`,title:`사용법`,children:[(0,d.jsx)(i,{label:`가져오기 코드`,code:`import { Avatar } from '@kbiz-ui/react';`}),(0,d.jsxs)(`p`,{children:[`담당자·작성자·결재자를 사진이나 이름 글자로 보여 줍니다. 사진이 없거나 불러오지 못하면 `,(0,d.jsx)(`code`,{children:`name`}),`의 글자(한글은 성 한 글자, 영문은 이니셜 1~2자)를, 이름도 없으면 사람 아이콘을 보입니다. 배경 색은 이름으로 정해지므로 같은 사람은 어느 화면에서나 같은 색입니다.`]}),(0,d.jsx)(`p`,{children:`망분리 환경에서는 외부 사진 주소를 쓰지 말고 사내 서버 주소나 data URI를 넣습니다.`})]}),(0,d.jsxs)(o,{id:`examples`,title:`예제`,children:[(0,d.jsxs)(s,{id:`basic`,title:`사진·글자·아이콘`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`src`}),`가 있으면 사진, 없으면 `,(0,d.jsx)(`code`,{children:`name`}),` 글자, 둘 다 없으면 `,(0,d.jsx)(`code`,{children:`icon`}),`(기본 사람 아이콘)을 보입니다. 부서·시스템 계정처럼 사람이 아닌 대상은 `,(0,d.jsx)(`code`,{children:`shape="square"`}),`로 구분합니다.`]}),(0,d.jsx)(a,{code:T,label:`기본 예제 코드`,children:(0,d.jsx)(w,{})})]}),(0,d.jsxs)(s,{id:`size-shape`,title:`크기·모양`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`size`}),`는 `,(0,d.jsx)(`code`,{children:`small`}),`(24px)·`,(0,d.jsx)(`code`,{children:`default`}),`(32px)·`,(0,d.jsx)(`code`,{children:`large`}),`(40px) 또는 숫자(px)입니다. 그리드 셀 안에는`,` `,(0,d.jsx)(`code`,{children:`small`}),`, 상세 화면 머리에는 `,(0,d.jsx)(`code`,{children:`large`}),`를 권합니다.`]}),(0,d.jsx)(a,{code:A,label:`크기·모양 예제 코드`,children:(0,d.jsx)(k,{})})]}),(0,d.jsxs)(s,{id:`group`,title:`묶음(결재선 참여자)`,children:[(0,d.jsxs)(`p`,{children:[(0,d.jsx)(`code`,{children:`Avatar.Group`}),`은 여러 사람을 겹쳐 보이고, `,(0,d.jsx)(`code`,{children:`max`}),`를 넘는 사람은 `,(0,d.jsx)(`code`,{children:`+N`}),`으로 묶습니다(마우스를 올리면 이름 목록). 화면 낭독기에는 가려진 사람까지 모든 이름을 읽어 줍니다.`]}),(0,d.jsx)(a,{code:O,label:`묶음 예제 코드`,children:(0,d.jsx)(D,{})})]}),(0,d.jsxs)(s,{id:`with-name`,title:`이름 옆에 표시(담당자 셀)`,children:[(0,d.jsxs)(`p`,{children:[`이름을 글자로 함께 보일 때는 `,(0,d.jsx)(`code`,{children:`alt=""`}),`로 아바타를 장식 처리합니다. 그러지 않으면 화면 낭독기가 이름을 두 번 읽습니다.`]}),(0,d.jsx)(a,{code:N,label:`담당자 셀 예제 코드`,children:(0,d.jsx)(M,{})})]})]}),(0,d.jsx)(o,{id:`accessibility`,title:`접근성`,children:(0,d.jsxs)(`ul`,{children:[(0,d.jsxs)(`li`,{children:[`사진은 `,(0,d.jsx)(`code`,{children:`<img alt>`}),`, 글자·아이콘은 `,(0,d.jsx)(`code`,{children:`role="img"`}),`와 `,(0,d.jsx)(`code`,{children:`aria-label`}),`로 이름을 알립니다. 이름은`,` `,(0,d.jsx)(`code`,{children:`alt`}),`, 없으면 `,(0,d.jsx)(`code`,{children:`name`}),`을 씁니다.`]}),(0,d.jsxs)(`li`,{children:[`바로 옆에 이름이 보이면 `,(0,d.jsx)(`code`,{children:`alt=""`}),`를 주어 장식(`,(0,d.jsx)(`code`,{children:`aria-hidden`}),`)으로 처리합니다.`]}),(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`code`,{children:`Avatar.Group`}),`은 `,(0,d.jsx)(`code`,{children:`role="img"`}),`이고 접근 가능한 이름이 참여자 전원의 이름 목록입니다. `,(0,d.jsx)(`code`,{children:`+N`}),`으로 가려진 사람도 포함됩니다. 앞에 설명을 붙이려면 `,(0,d.jsx)(`code`,{children:`aria-label`}),`을 줍니다.`]}),(0,d.jsx)(`li`,{children:`글자와 배경 색은 명도 대비 4.5:1 이상인 조합만 씁니다. 색은 사람 구분을 돕는 보조 수단이고 뜻을 전하지 않습니다.`})]})}),(0,d.jsxs)(o,{id:`api`,title:`API`,children:[(0,d.jsx)(s,{id:`api-avatar`,title:`Avatar`,children:(0,d.jsx)(c,{component:x,element:`span`})}),(0,d.jsx)(s,{id:`api-avatar-group`,title:`Avatar.Group`,children:(0,d.jsx)(c,{component:b,element:`div`})})]})]})}export{P as default};