import { CodeBlock } from '../../doc/CodeBlock';
import { Demo } from '../../doc/Demo';
import { Section } from '../../doc/DocPage';
import { IconFinder } from './icons/IconFinder';
import Usage from './icons/Usage';
import usageSrc from './icons/Usage.tsx?raw';

export default function Icons() {
  return (
    <>
      <Demo code={usageSrc} label="아이콘 사용 예제 코드">
        <Usage />
      </Demo>

      <Section id="install" title="설치">
        <CodeBlock language="bash" label="설치 명령" code={`pnpm add @kbiz-ui/icons`} />
        <p>
          Google의 <strong>Material Symbols</strong>(Outlined, 굵기 400) 약 3,900개를 React 컴포넌트로 담았습니다. 이름마다 채운 모양(<code>…Fill</code>)도
          있습니다. SVG를 패키지 안에 넣어 외부 글꼴·CDN 요청이 없고(망분리 환경 OK), 가져다 쓴 아이콘만 번들에 들어갑니다.
        </p>
      </Section>

      <Section id="usage" title="사용법">
        <CodeBlock
          label="아이콘 사용 코드"
          code={`import { Home, HomeFill, Search } from '@kbiz-ui/icons';

<Search />                     // 20px, 글자색을 따름
<Home size={24} color="var(--kb-color-primary)" />
<HomeFill size="1em" />        // 글자 크기에 맞춤
<Button icon={<Search />}>조회</Button>`}
        />
        <p>
          컴포넌트 이름은 원래 이름(<code>arrow_back</code>)을 파스칼 표기로 바꾼 것입니다(<code>ArrowBack</code>). 숫자로 시작하면 앞에{' '}
          <code>Icon</code>이 붙습니다(<code>10k</code> → <code>Icon10k</code>). 직접 만든 SVG도 <code>createIcon(이름, 경로, viewBox)</code>로 같은
          모양의 컴포넌트로 만들 수 있습니다.
        </p>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            기본은 꾸밈 아이콘이라 화면 낭독기가 읽지 않습니다(<code>aria-hidden</code>). 옆에 글자가 있는 버튼이면 그대로 둡니다.
          </li>
          <li>
            아이콘만 있는 버튼은 <code>IconButton</code>의 <code>label</code>로 이름을 줍니다. 버튼 밖에서 아이콘 자체가 뜻을 전하면{' '}
            <code>title</code>을 주어 이름을 가진 그림(<code>role="img"</code>)으로 만듭니다.
          </li>
          <li>상태를 아이콘 색만으로 알리지 말고 글자를 함께 둡니다.</li>
        </ul>
      </Section>

      <Section id="finder" title="아이콘 찾기">
        <p>누르면 가져오기 코드가 복사됩니다.</p>
        <IconFinder />
      </Section>

      <Section id="license" title="라이선스">
        <p>
          아이콘 그림은 Google Material Symbols(Apache License 2.0)입니다. 패키지에 원본 라이선스 고지(<code>THIRD_PARTY_NOTICES.md</code>)를 함께
          싣습니다. 아이콘 컴포넌트 코드는 MIT입니다.
        </p>
      </Section>
    </>
  );
}
