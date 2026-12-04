import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{n as t,t as n}from"./Dropdown-DqZIdFik.js";import{t as r}from"./CodeBlock-DwlOXqPB.js";import{t as i}from"./Demo-Cm1eP0ie.js";import{n as a,r as o,t as s}from"./DocPage-CAHIGnGl.js";import{t as c}from"./PropsTable-B0MEPH69.js";import{Ivn as l,Mvn as u,Nvn as d}from"./index-BxVuiEI_.js";var f=e(l(),1),p=d(),m=[{key:`download`,label:`엑셀 다운로드`},{key:`upload`,label:`엑셀 업로드`},{key:`template`,label:`업로드 양식 받기`,disabled:!0},{type:`divider`},{key:`print`,label:`인쇄`}];function h(){let[e,t]=(0,f.useState)(``);return(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,p.jsx)(n,{menu:{items:m,onClick:({key:e})=>t(e)},children:(0,p.jsx)(u,{children:`엑셀·인쇄`})}),(0,p.jsx)(`span`,{role:`status`,children:e&&`고른 항목: ${e}`})]})}var g=`import { Button, Dropdown, type DropdownMenuItem } from '@kbiz-ui/react';
import { useState } from 'react';

const items: DropdownMenuItem[] = [
  { key: 'download', label: '엑셀 다운로드' },
  { key: 'upload', label: '엑셀 업로드' },
  { key: 'template', label: '업로드 양식 받기', disabled: true },
  { type: 'divider' },
  { key: 'print', label: '인쇄' },
];

export default function Basic() {
  const [last, setLast] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Dropdown menu={{ items, onClick: ({ key }) => setLast(key) }}>
        <Button>엑셀·인쇄</Button>
      </Dropdown>
      <span role="status">{last && \`고른 항목: \${last}\`}</span>
    </div>
  );
}
`;function _(){return(0,p.jsx)(`div`,{style:{display:`flex`,gap:8},children:(0,p.jsx)(n,{placement:`bottomRight`,menu:{items:[{key:`copy`,label:`복사해서 신규`},{key:`history`,label:`변경 이력`},{type:`divider`},{key:`delete`,label:`거래처 삭제`,danger:!0}]},children:(0,p.jsx)(u,{children:`더 보기`})})})}var v=`import { Button, Dropdown } from '@kbiz-ui/react';

export default function Danger() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Dropdown
        placement="bottomRight"
        menu={{
          items: [
            { key: 'copy', label: '복사해서 신규' },
            { key: 'history', label: '변경 이력' },
            { type: 'divider' },
            { key: 'delete', label: '거래처 삭제', danger: true },
          ],
        }}
      >
        <Button>더 보기</Button>
      </Dropdown>
    </div>
  );
}
`;function y(){let[e,n]=(0,f.useState)(``);return(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,p.jsx)(t,{type:`primary`,onClick:()=>n(`저장했습니다.`),menu:{items:[{key:`save-new`,label:`저장 후 신규`},{key:`save-close`,label:`저장 후 닫기`}],onClick:({key:e})=>n(e===`save-new`?`저장하고 새로 입력합니다.`:`저장하고 닫습니다.`)},children:`저장`}),(0,p.jsx)(`span`,{role:`status`,children:e})]})}var b=`import { DropdownButton } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Split() {
  const [message, setMessage] = useState('');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <DropdownButton
        type="primary"
        onClick={() => setMessage('저장했습니다.')}
        menu={{
          items: [
            { key: 'save-new', label: '저장 후 신규' },
            { key: 'save-close', label: '저장 후 닫기' },
          ],
          onClick: ({ key }) => setMessage(key === 'save-new' ? '저장하고 새로 입력합니다.' : '저장하고 닫습니다.'),
        }}
      >
        저장
      </DropdownButton>
      <span role="status">{message}</span>
    </div>
  );
}
`;function x(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{code:g,label:`대표 예제 코드`,children:(0,p.jsx)(h,{})}),(0,p.jsxs)(a,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(r,{label:`가져오기 코드`,code:`import { Dropdown, DropdownButton } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`화면 버튼 영역에 버튼이 너무 많을 때 덜 쓰는 동작을 메뉴로 묶습니다. Ant Design처럼 `,(0,p.jsxs)(`code`,{children:[`menu=`,`{{ items, onClick }}`]}),`로 항목을 주고, 메뉴를 열 버튼 하나를 감쌉니다. `,(0,p.jsx)(`code`,{children:`onClick`}),`은 고른 항목의 `,(0,p.jsx)(`code`,{children:`key`}),`를 받습니다.`]}),(0,p.jsx)(`p`,{children:`값을 고르는 용도라면 Dropdown 대신 Select를 씁니다. Dropdown은 동작(명령)을 고르는 메뉴입니다.`})]}),(0,p.jsxs)(a,{id:`examples`,title:`예제`,children:[(0,p.jsxs)(o,{id:`basic`,title:`기본`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`disabled`}),` 항목은 키보드 이동에서 건너뛰고, `,(0,p.jsx)(`code`,{children:`{ type: 'divider' }`}),`는 구분선입니다.`]}),(0,p.jsx)(i,{code:g,label:`기본 예제 코드`,children:(0,p.jsx)(h,{})})]}),(0,p.jsxs)(o,{id:`split`,title:`분할 버튼`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`DropdownButton`}),`은 자주 쓰는 동작 버튼과 메뉴 버튼(▾)을 붙입니다. 메뉴 버튼은 글자가 없으므로 "저장 메뉴 더 보기"처럼 이름을 자동으로 붙입니다. 바꾸려면 `,(0,p.jsx)(`code`,{children:`menuLabel`}),`을 줍니다.`]}),(0,p.jsx)(i,{code:b,label:`분할 버튼 예제 코드`,children:(0,p.jsx)(y,{})})]}),(0,p.jsxs)(o,{id:`danger`,title:`위험 항목·위치`,children:[(0,p.jsxs)(`p`,{children:[`삭제처럼 되돌리기 어려운 항목은 `,(0,p.jsx)(`code`,{children:`danger`}),`로 표시하고 맨 아래에 구분선으로 떼어 둡니다. 오른쪽 끝 버튼은`,` `,(0,p.jsx)(`code`,{children:`placement="bottomRight"`}),`로 메뉴를 오른쪽에 맞춥니다.`]}),(0,p.jsx)(i,{code:v,label:`위험 항목 예제 코드`,children:(0,p.jsx)(_,{})})]})]}),(0,p.jsxs)(a,{id:`accessibility`,title:`접근성`,children:[(0,p.jsxs)(`p`,{children:[`WAI-ARIA 메뉴 버튼 패턴을 따릅니다. 트리거에 `,(0,p.jsx)(`code`,{children:`aria-haspopup="menu"`}),`와 `,(0,p.jsx)(`code`,{children:`aria-expanded`}),`가 붙고, 메뉴는`,` `,(0,p.jsx)(`code`,{children:`role="menu"`}),`, 항목은 `,(0,p.jsx)(`code`,{children:`role="menuitem"`}),`입니다.`]}),(0,p.jsx)(s,{rows:[[`Enter / Space / ↓`,`메뉴를 열고 첫 항목으로 이동합니다.`],[`↑ ↓`,`항목 사이를 이동합니다. 끝에서 처음으로 돌아갑니다.`],[`Enter / Space`,`항목을 고르고 메뉴를 닫습니다.`],[`글자 입력`,`그 글자로 시작하는 항목으로 이동합니다.`],[`Esc`,`메뉴를 닫고 트리거로 돌아갑니다.`]]}),(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:`비활성 항목은 화면 낭독기에 비활성으로 읽히고 키보드 이동에서 건너뜁니다.`}),(0,p.jsx)(`li`,{children:`메뉴는 대화상자 안에서 열어도 대화상자 위에 뜹니다.`})]})]}),(0,p.jsxs)(a,{id:`api`,title:`API`,children:[(0,p.jsx)(o,{id:`api-dropdown`,title:`Dropdown`,children:(0,p.jsx)(c,{component:n,element:null})}),(0,p.jsx)(o,{id:`api-dropdown-button`,title:`DropdownButton`,children:(0,p.jsx)(c,{component:t,element:null})})]})]})}export{x as default};