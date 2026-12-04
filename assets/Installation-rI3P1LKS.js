import{t as e}from"./CodeBlock-DwlOXqPB.js";import{n as t}from"./DocPage-CAHIGnGl.js";import{Nvn as n}from"./index-BxVuiEI_.js";var r=n();function i(){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`div`,{className:`callout`,children:`아직 npm에 배포하지 않았습니다. 아래는 배포 후 사용 방법이며, 지금은 저장소를 받아 워크스페이스에서 쓸 수 있습니다.`}),(0,r.jsxs)(t,{id:`install`,title:`설치`,children:[(0,r.jsx)(e,{language:`bash`,label:`설치 명령`,code:`pnpm add @kbiz-ui/tokens @kbiz-ui/react`}),(0,r.jsx)(`p`,{children:`그리드·화면 패턴·차트가 필요하면 함께 설치합니다.`}),(0,r.jsx)(e,{language:`bash`,label:`그리드·화면 패턴·차트·아이콘 설치 명령`,code:`pnpm add @kbiz-ui/grid @kbiz-ui/patterns @kbiz-ui/charts @kbiz-ui/icons`}),(0,r.jsx)(`p`,{children:`React 18 이상이 필요합니다.`})]}),(0,r.jsxs)(t,{id:`styles`,title:`스타일 불러오기`,children:[(0,r.jsx)(`p`,{children:`앱 진입점에서 한 번만 불러옵니다. 순서대로 폰트, 토큰, 컴포넌트 스타일입니다.`}),(0,r.jsx)(e,{label:`스타일 불러오기 코드`,code:`import '@kbiz-ui/tokens/fonts.css';   // Pretendard (패키지에 포함, 외부 요청 없음)
import '@kbiz-ui/tokens/tokens.css';  // 디자인 토큰 (CSS 변수)
import '@kbiz-ui/react/styles.css';   // 컴포넌트 스타일
import '@kbiz-ui/grid/styles.css';    // 그리드 (쓸 때만)
import '@kbiz-ui/patterns/styles.css'; // 화면 패턴 (쓸 때만)
import '@kbiz-ui/charts/styles.css';   // 차트 (쓸 때만)`}),(0,r.jsxs)(`p`,{children:[`폰트를 이미 회사 공통으로 쓰고 있다면 `,(0,r.jsx)(`code`,{children:`fonts.css`}),`는 빼도 됩니다. 토큰의 글꼴 목록에 시스템 폰트(맑은 고딕, Apple SD 고딕 Neo)가 포함되어 있습니다.`]})]}),(0,r.jsx)(t,{id:`usage`,title:`사용`,children:(0,r.jsx)(e,{label:`사용 예 코드`,code:`import { Button } from '@kbiz-ui/react';

export function Toolbar() {
  return (
    <div data-density="compact">
      <Button type="primary" onClick={search}>조회</Button>
      <Button onClick={save}>저장</Button>
    </div>
  );
}`})}),(0,r.jsx)(t,{id:`offline`,title:`망분리 환경`,children:(0,r.jsxs)(`p`,{children:[`런타임에 외부로 나가는 요청이 없습니다. 폰트 파일은 `,(0,r.jsx)(`code`,{children:`@kbiz-ui/tokens/dist/fonts`}),`에 들어 있고 번들러가 앱과 함께 배포합니다. 사내 npm 미러(Nexus 등)에 패키지만 올리면 됩니다.`]})})]})}export{i as default};