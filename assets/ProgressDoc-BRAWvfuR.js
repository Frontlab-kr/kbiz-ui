import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ivn as t,Mvn as n,Nvn as r,Pvn as i}from"./index-BxVuiEI_.js";import{t as a}from"./CodeBlock-DwlOXqPB.js";import{t as o}from"./Demo-Cm1eP0ie.js";import{n as s,r as c}from"./DocPage-CAHIGnGl.js";import{t as l}from"./PropsTable-B0MEPH69.js";import{t as u}from"./Tag-CCWulJtZ.js";var d={root:`kb-Progress-root`,small:`kb-Progress-small`,success:`kb-Progress-success`,exception:`kb-Progress-exception`,track:`kb-Progress-track`,bar:`kb-Progress-bar`,info:`kb-Progress-info`,icon:`kb-Progress-icon`},f=e(t(),1),p=r(),m=e=>Number.isFinite(e)?Math.min(100,Math.max(0,e)):0,h={normal:``,success:`완료`,exception:`오류`},g=(0,f.forwardRef)(function({percent:e=0,status:t,showInfo:n=!0,format:r,size:a=`default`,id:o,className:s,style:c,...l},u){let f=Math.round(m(e)*10)/10,g=t??(f>=100?`success`:`normal`),v=h[g],y=r?.(f),b=typeof y==`string`||typeof y==`number`?String(y):`${f}%`,x=v?`${v} ${b}`:b;return(0,p.jsxs)(`div`,{ref:u,id:o,role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":f,"aria-valuetext":x,"aria-label":l[`aria-label`],"aria-labelledby":l[`aria-labelledby`],className:i(d.root,a===`small`&&d.small,g===`success`&&d.success,g===`exception`&&d.exception,s),style:c,children:[(0,p.jsx)(`div`,{className:d.track,children:(0,p.jsx)(`div`,{className:d.bar,style:{width:`${f}%`}})}),n&&(0,p.jsx)(`span`,{className:d.info,"aria-hidden":`true`,children:r?y:g===`normal`?`${f}%`:(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(_,{status:g}),v]})})]})});function _({status:e}){return(0,p.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,"aria-hidden":`true`,focusable:`false`,className:d.icon,children:e===`success`?(0,p.jsx)(`path`,{d:`m2.5 6.2 2.3 2.3 4.7-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`}):(0,p.jsx)(`path`,{d:`M3 3l6 6M9 3 3 9`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})})}try{g.displayName=`Progress`,g.__docgenInfo={description:'진행 막대. 엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 보여 준다.\n\n`role="progressbar"`와 `aria-valuenow`로 진행률을 알리고, 완료·오류는 색과 함께 글자·아이콘으로도 보여 준다.',displayName:`Progress`,filePath:`/Users/eldestbro/Documents/ChatGPT/kbiz-ui/packages/react/src/Progress/Progress.tsx`,methods:[],props:{percent:{defaultValue:{value:0},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`진행률(0~100). 범위를 벗어나면 맞춘다.`,name:`percent`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`0`},type:{name:`number`}},status:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:"상태. 주지 않으면 100%일 때 `success`, 그 밖에는 `normal`.",name:`status`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`enum`,raw:`ProgressStatus`,value:[{value:`"success"`},{value:`"normal"`},{value:`"exception"`}]}},showInfo:{defaultValue:{value:!0},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`오른쪽 진행률 글자 표시`,name:`showInfo`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},format:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:"진행률 글자 바꾸기. 문자열을 돌려주면 화면 낭독기도 그 글자를 읽는다. 예: `(p) => \\`${p}건 / 100건\\``",name:`format`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`((percent: number) => ReactNode)`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:`크기`,name:`size`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{default:`'default'`},type:{name:`enum`,raw:`"small" | "default"`,value:[{value:`"small"`},{value:`"default"`}]}},"aria-label":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:'진행 막대 이름(예: "엑셀 업로드"). 화면에 라벨이 있으면 `aria-labelledby`를 쓴다.',name:`aria-label`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},id:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`id`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`className`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`}],description:``,name:`style`,parent:{fileName:`kbiz-ui/packages/react/src/Progress/Progress.tsx`,name:`ProgressProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}function v(){return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:`100%`,maxWidth:360},children:[(0,p.jsx)(g,{"aria-label":`진행 중`,percent:45}),(0,p.jsx)(g,{"aria-label":`완료`,percent:100}),(0,p.jsx)(g,{"aria-label":`오류`,percent:70,status:`exception`}),(0,p.jsx)(g,{"aria-label":`작게`,percent:30,size:`small`})]})}var y=`import { Progress } from '@kbiz-ui/react';

export default function Basic() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Progress aria-label="진행 중" percent={45} />
      <Progress aria-label="완료" percent={100} />
      <Progress aria-label="오류" percent={70} status="exception" />
      <Progress aria-label="작게" percent={30} size="small" />
    </div>
  );
}
`,b=1200;function x(){let e=(0,f.useId)(),[t,r]=(0,f.useState)(0),[i,a]=(0,f.useState)(!1);(0,f.useEffect)(()=>{if(!i)return;let e=setInterval(()=>{r(e=>{let t=Math.min(b,e+150);return t>=b&&a(!1),t})},300);return()=>clearInterval(e)},[i]);let o=t/b*100;return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:360},children:[(0,p.jsx)(`span`,{id:e,children:`거래처 엑셀 업로드`}),(0,p.jsx)(g,{"aria-labelledby":e,percent:o,format:()=>`${t.toLocaleString()} / ${b.toLocaleString()}건`}),(0,p.jsx)(`div`,{children:(0,p.jsx)(n,{size:`small`,disabled:i,onClick:()=>{r(0),a(!0)},children:`업로드 시작`})})]})}var S=`import { Button, Progress } from '@kbiz-ui/react';
import { useEffect, useId, useState } from 'react';

const TOTAL = 1200;

/** 일괄 처리 진행률. format으로 건수를 보여 주고, 문자열이면 화면 낭독기도 그 글자를 읽는다. */
export default function Upload() {
  const labelId = useId();
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setDone((d) => {
        const next = Math.min(TOTAL, d + 150);
        if (next >= TOTAL) setRunning(false);
        return next;
      });
    }, 300);
    return () => clearInterval(t);
  }, [running]);

  const percent = (done / TOTAL) * 100;
  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 360 }}>
      <span id={labelId}>거래처 엑셀 업로드</span>
      <Progress aria-labelledby={labelId} percent={percent} format={() => \`\${done.toLocaleString()} / \${TOTAL.toLocaleString()}건\`} />
      <div>
        <Button
          size="small"
          disabled={running}
          onClick={() => {
            setDone(0);
            setRunning(true);
          }}
        >
          업로드 시작
        </Button>
      </div>
    </div>
  );
}
`,C=850;function w(){let e=(0,f.useId)(),[t,r]=(0,f.useState)(!0),i=t?527:C;return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:400},children:[(0,p.jsx)(`span`,{id:e,children:`12월 급여 이체 파일 생성`}),(0,p.jsx)(g,{"aria-labelledby":e,percent:i/C*100,status:t?`exception`:void 0,format:()=>`${i.toLocaleString()} / ${C.toLocaleString()}명${t?`에서 멈춤`:``}`}),t&&(0,p.jsx)(`p`,{style:{margin:0,color:`var(--kb-color-text-secondary)`},children:`528번째 직원(사번 20231187)의 계좌번호가 비어 있어 멈췄습니다. 인사 정보를 고친 뒤 다시 시도하세요.`}),(0,p.jsx)(`div`,{children:(0,p.jsx)(n,{size:`small`,onClick:()=>r(e=>!e),children:t?`다시 시도`:`실패 상태 보기`})})]})}var T=`import { Button, Progress } from '@kbiz-ui/react';
import { useId, useState } from 'react';

const TOTAL = 850;

/**
 * 중간에 멈춘 일괄 처리. status="exception"으로 오류를 표시하고, format으로 멈춘 지점을 글자로 보여 준다.
 * format을 쓰면 오른쪽의 상태 아이콘·글자 대신 format 글자가 보이므로, 색만으로 구분되지 않게 "멈춤"처럼 글자로 상태를 넣는다.
 * 화면 낭독기는 앞에 상태("오류", "완료")를 붙여 읽는다.
 */
export default function Failure() {
  const labelId = useId();
  const [failed, setFailed] = useState(true);
  const done = failed ? 527 : TOTAL;

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 400 }}>
      <span id={labelId}>12월 급여 이체 파일 생성</span>
      <Progress
        aria-labelledby={labelId}
        percent={(done / TOTAL) * 100}
        status={failed ? 'exception' : undefined}
        format={() => \`\${done.toLocaleString()} / \${TOTAL.toLocaleString()}명\${failed ? '에서 멈춤' : ''}\`}
      />
      {failed && (
        <p style={{ margin: 0, color: 'var(--kb-color-text-secondary)' }}>
          528번째 직원(사번 20231187)의 계좌번호가 비어 있어 멈췄습니다. 인사 정보를 고친 뒤 다시 시도하세요.
        </p>
      )}
      <div>
        <Button size="small" onClick={() => setFailed((v) => !v)}>
          {failed ? '다시 시도' : '실패 상태 보기'}
        </Button>
      </div>
    </div>
  );
}
`,E=[{name:`세금계산서 일괄 발행`,owner:`재무팀 이서연`,percent:100,state:`done`},{name:`거래처 원장 마감`,owner:`재무팀 박지훈`,percent:64,state:`running`},{name:`재고 실사 반영`,owner:`물류팀 최유진`,percent:38,state:`failed`},{name:`급여 명세서 메일 발송`,owner:`인사팀 김민준`,percent:0,state:`waiting`}],D={running:{color:`primary`,text:`진행 중`},done:{color:`success`,text:`완료`},failed:{color:`error`,text:`실패`},waiting:{color:`default`,text:`대기`}};function O(){return(0,p.jsx)(`ul`,{style:{display:`grid`,gap:8,width:`100%`,maxWidth:520,margin:0,padding:0,listStyle:`none`},children:E.map(e=>(0,p.jsxs)(`li`,{style:{display:`grid`,gridTemplateColumns:`1fr 160px auto`,alignItems:`center`,gap:16,padding:`12px 16px`,borderRadius:`var(--kb-radius-lg)`,background:`var(--kb-color-bg-subtle)`},children:[(0,p.jsxs)(`div`,{style:{minWidth:0},children:[(0,p.jsx)(`div`,{style:{fontWeight:700},children:e.name}),(0,p.jsx)(`div`,{style:{color:`var(--kb-color-text-secondary)`,fontSize:`var(--kb-font-size-sm)`},children:e.owner})]}),(0,p.jsx)(g,{"aria-label":`${e.name} 진행률`,percent:e.percent,size:`small`,status:e.state===`failed`?`exception`:void 0,format:e=>`${Math.round(e)}%`}),(0,p.jsx)(u,{color:D[e.state].color,children:D[e.state].text})]},e.name))})}var k=`import { Progress, Tag, type TagColor } from '@kbiz-ui/react';

type Job = { name: string; owner: string; percent: number; state: 'running' | 'done' | 'failed' | 'waiting' };

const jobs: Job[] = [
  { name: '세금계산서 일괄 발행', owner: '재무팀 이서연', percent: 100, state: 'done' },
  { name: '거래처 원장 마감', owner: '재무팀 박지훈', percent: 64, state: 'running' },
  { name: '재고 실사 반영', owner: '물류팀 최유진', percent: 38, state: 'failed' },
  { name: '급여 명세서 메일 발송', owner: '인사팀 김민준', percent: 0, state: 'waiting' },
];

const stateTag: Record<Job['state'], { color: TagColor; text: string }> = {
  running: { color: 'primary', text: '진행 중' },
  done: { color: 'success', text: '완료' },
  failed: { color: 'error', text: '실패' },
  waiting: { color: 'default', text: '대기' },
};

/**
 * 여러 작업을 한 목록에 모아 보여 준다. 줄마다 작은 막대(size="small")를 쓰고,
 * 상태는 Tag 글자로 따로 보여 주므로 막대 오른쪽 글자는 퍼센트만 남긴다.
 */
export default function JobList() {
  return (
    <ul style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 520, margin: 0, padding: 0, listStyle: 'none' }}>
      {jobs.map((job) => (
        <li
          key={job.name}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 160px auto',
            alignItems: 'center',
            gap: 16,
            padding: '12px 16px',
            borderRadius: 'var(--kb-radius-lg)',
            background: 'var(--kb-color-bg-subtle)',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700 }}>{job.name}</div>
            <div style={{ color: 'var(--kb-color-text-secondary)', fontSize: 'var(--kb-font-size-sm)' }}>{job.owner}</div>
          </div>
          <Progress
            aria-label={\`\${job.name} 진행률\`}
            percent={job.percent}
            size="small"
            status={job.state === 'failed' ? 'exception' : undefined}
            format={(p) => \`\${Math.round(p)}%\`}
          />
          <Tag color={stateTag[job.state].color}>{stateTag[job.state].text}</Tag>
        </li>
      ))}
    </ul>
  );
}
`,A=[`파일 읽기`,`데이터 검증`,`저장`];function j(){let[e,t]=(0,f.useState)(-1),[r,i]=(0,f.useState)(0);(0,f.useEffect)(()=>{if(e<0||e>=A.length)return;let n=setInterval(()=>{i(e=>e+25<100?e+25:(t(e=>e+1),0))},250);return()=>clearInterval(n)},[e]);let a=e>=0&&e<A.length;return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:12,width:`100%`,maxWidth:400},children:[(0,p.jsx)(`ol`,{style:{display:`grid`,gap:10,margin:0,padding:0,listStyle:`none`},children:A.map((t,n)=>{let i=n<e?100:n===e?r:0;return(0,p.jsxs)(`li`,{style:{display:`grid`,gridTemplateColumns:`88px 1fr`,alignItems:`center`,gap:12},children:[(0,p.jsxs)(`span`,{style:{color:n<=e?`var(--kb-color-text)`:`var(--kb-color-text-secondary)`},children:[n+1,`. `,t]}),(0,p.jsx)(g,{"aria-label":t,percent:i,size:`small`})]},t)})}),(0,p.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,p.jsx)(n,{size:`small`,type:`primary`,disabled:a,onClick:()=>{i(0),t(0)},children:e>=A.length?`다시 올리기`:`업로드 시작`}),(0,p.jsx)(`span`,{role:`status`,children:e>=A.length?`거래처 1,200건을 저장했습니다.`:a?`${A[e]} 중`:``})]})]})}var M=`import { Button, Progress } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';

const stages = ['파일 읽기', '데이터 검증', '저장'];

/**
 * 엑셀 업로드를 단계별로 보여 준다. 지금 단계만 차오르고, 끝난 단계는 100%(완료), 남은 단계는 0%다.
 * 진행 막대마다 단계 이름을 aria-label로 준다.
 */
export default function Stages() {
  const [stage, setStage] = useState(-1); // -1: 시작 전
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (stage < 0 || stage >= stages.length) return;
    const t = setInterval(() => {
      setPercent((p) => {
        if (p + 25 < 100) return p + 25;
        setStage((s) => s + 1);
        return 0;
      });
    }, 250);
    return () => clearInterval(t);
  }, [stage]);

  const running = stage >= 0 && stage < stages.length;
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 400 }}>
      <ol style={{ display: 'grid', gap: 10, margin: 0, padding: 0, listStyle: 'none' }}>
        {stages.map((name, i) => {
          const value = i < stage ? 100 : i === stage ? percent : 0;
          return (
            <li key={name} style={{ display: 'grid', gridTemplateColumns: '88px 1fr', alignItems: 'center', gap: 12 }}>
              <span style={{ color: i <= stage ? 'var(--kb-color-text)' : 'var(--kb-color-text-secondary)' }}>
                {i + 1}. {name}
              </span>
              <Progress aria-label={name} percent={value} size="small" />
            </li>
          );
        })}
      </ol>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button
          size="small"
          type="primary"
          disabled={running}
          onClick={() => {
            setPercent(0);
            setStage(0);
          }}
        >
          {stage >= stages.length ? '다시 올리기' : '업로드 시작'}
        </Button>
        <span role="status">{stage >= stages.length ? '거래처 1,200건을 저장했습니다.' : running ? \`\${stages[stage]} 중\` : ''}</span>
      </div>
    </div>
  );
}
`;function N(){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{code:y,label:`대표 예제 코드`,children:(0,p.jsx)(v,{})}),(0,p.jsxs)(s,{id:`usage`,title:`사용법`,children:[(0,p.jsx)(a,{label:`가져오기 코드`,code:`import { Progress } from '@kbiz-ui/react';`}),(0,p.jsxs)(`p`,{children:[`엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 0~100으로 보여 줍니다. `,(0,p.jsx)(`code`,{children:`status`}),`를 주지 않으면 100%일 때 자동으로 완료가 됩니다. 실패하면 `,(0,p.jsx)(`code`,{children:`status="exception"`}),`을 줍니다.`]})]}),(0,p.jsxs)(s,{id:`examples`,title:`예제`,children:[(0,p.jsxs)(c,{id:`format`,title:`건수로 보여 주기`,children:[(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`code`,{children:`format`}),`으로 오른쪽 글자를 바꿉니다. 화면에 라벨이 있으면 `,(0,p.jsx)(`code`,{children:`aria-labelledby`}),`로 이름을 연결합니다.`]}),(0,p.jsx)(o,{code:S,label:`건수 표시 예제 코드`,children:(0,p.jsx)(x,{})})]}),(0,p.jsxs)(c,{id:`stages`,title:`엑셀 업로드 단계별 진행`,children:[(0,p.jsxs)(`p`,{children:[`읽기·검증·저장처럼 단계가 나뉘면 단계마다 작은 막대(`,(0,p.jsx)(`code`,{children:`size="small"`}),`)를 둡니다. 끝난 단계는 100%라 자동으로 완료가 되고, 남은 단계는 0%로 둡니다. 막대마다 단계 이름을 `,(0,p.jsx)(`code`,{children:`aria-label`}),`로 줍니다.`]}),(0,p.jsx)(o,{code:M,label:`단계별 진행 예제 코드`,children:(0,p.jsx)(j,{})})]}),(0,p.jsxs)(c,{id:`failure`,title:`실패 표시`,children:[(0,p.jsxs)(`p`,{children:[`처리가 멈추면 `,(0,p.jsx)(`code`,{children:`status="exception"`}),`을 주고 막대는 멈춘 지점에 그대로 둡니다. 왜 멈췄는지와 무엇을 고치면 되는지는 막대 아래 글로 적습니다. `,(0,p.jsx)(`code`,{children:`format`}),`을 쓰면 상태 아이콘 대신 그 글자가 보이므로 “멈춤”처럼 상태를 글자에 넣습니다.`]}),(0,p.jsx)(o,{code:T,label:`실패 표시 예제 코드`,children:(0,p.jsx)(w,{})})]}),(0,p.jsxs)(c,{id:`job-list`,title:`여러 작업 목록`,children:[(0,p.jsxs)(`p`,{children:[`배치 작업 현황처럼 여러 작업을 한 목록에 둘 때는 줄마다 작은 막대를 쓰고 상태는 Tag 글자로 따로 보여 줍니다. 상태를 Tag가 알려 주므로 막대 글자는`,` `,(0,p.jsx)(`code`,{children:`format`}),`으로 퍼센트만 남깁니다. 막대 이름에는 작업 이름을 넣어 어느 작업의 진행률인지 구분합니다.`]}),(0,p.jsx)(o,{code:k,label:`작업 목록 예제 코드`,children:(0,p.jsx)(O,{})})]})]}),(0,p.jsx)(s,{id:`accessibility`,title:`접근성`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsxs)(`li`,{children:[(0,p.jsx)(`code`,{children:`role="progressbar"`}),`에 `,(0,p.jsx)(`code`,{children:`aria-valuenow`}),`와 `,(0,p.jsx)(`code`,{children:`aria-valuetext`}),`(예: "45%", "완료 100%")로 진행률을 알립니다. 이름은 `,(0,p.jsx)(`code`,{children:`aria-label`}),`이나 `,(0,p.jsx)(`code`,{children:`aria-labelledby`}),`로 꼭 줍니다.`]}),(0,p.jsx)(`li`,{children:`완료·오류는 색만이 아니라 아이콘과 "완료"·"오류" 글자로도 구분합니다.`}),(0,p.jsxs)(`li`,{children:[(0,p.jsx)(`code`,{children:`format`}),`이 문자열을 돌려주면 그 글자를 읽고, 상태가 있으면 앞에 “완료”·“오류”를 붙여 읽습니다(예: “오류 527 / 850명에서 멈춤”). JSX를 돌려주면 퍼센트를 읽습니다.`]}),(0,p.jsxs)(`li`,{children:[`막대는 값이 바뀔 때마다 알리지 않습니다. 시작·완료·실패처럼 중요한 순간은 `,(0,p.jsx)(`code`,{children:`role="status"`}),` 영역에 글로 알립니다.`]}),(0,p.jsx)(`li`,{children:`여러 막대를 함께 둘 때는 막대마다 작업·단계 이름을 따로 줘서 목록에서 구분되게 합니다.`})]})}),(0,p.jsx)(s,{id:`api`,title:`API`,children:(0,p.jsx)(l,{component:g,element:null})})]})}export{N as default};