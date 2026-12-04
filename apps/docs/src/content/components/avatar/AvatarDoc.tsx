import { Avatar, AvatarGroup } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Group from './examples/Group';
import groupSrc from './examples/Group.tsx?raw';
import SizeShape from './examples/SizeShape';
import sizeShapeSrc from './examples/SizeShape.tsx?raw';
import WithName from './examples/WithName';
import withNameSrc from './examples/WithName.tsx?raw';

export default function AvatarDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Avatar } from '@kbiz-ui/react';`} />
        <p>
          담당자·작성자·결재자를 사진이나 이름 글자로 보여 줍니다. 사진이 없거나 불러오지 못하면 <code>name</code>의 글자(한글은 성 한 글자, 영문은
          이니셜 1~2자)를, 이름도 없으면 사람 아이콘을 보입니다. 배경 색은 이름으로 정해지므로 같은 사람은 어느 화면에서나 같은 색입니다.
        </p>
        <p>망분리 환경에서는 외부 사진 주소를 쓰지 말고 사내 서버 주소나 data URI를 넣습니다.</p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="사진·글자·아이콘">
          <p>
            <code>src</code>가 있으면 사진, 없으면 <code>name</code> 글자, 둘 다 없으면 <code>icon</code>(기본 사람 아이콘)을 보입니다. 부서·시스템
            계정처럼 사람이 아닌 대상은 <code>shape="square"</code>로 구분합니다.
          </p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="size-shape" title="크기·모양">
          <p>
            <code>size</code>는 <code>small</code>(24px)·<code>default</code>(32px)·<code>large</code>(40px) 또는 숫자(px)입니다. 그리드 셀 안에는{' '}
            <code>small</code>, 상세 화면 머리에는 <code>large</code>를 권합니다.
          </p>
          <Demo code={sizeShapeSrc} label="크기·모양 예제 코드">
            <SizeShape />
          </Demo>
        </SubSection>
        <SubSection id="group" title="묶음(결재선 참여자)">
          <p>
            <code>Avatar.Group</code>은 여러 사람을 겹쳐 보이고, <code>max</code>를 넘는 사람은 <code>+N</code>으로 묶습니다(마우스를 올리면 이름 목록).
            화면 낭독기에는 가려진 사람까지 모든 이름을 읽어 줍니다.
          </p>
          <Demo code={groupSrc} label="묶음 예제 코드">
            <Group />
          </Demo>
        </SubSection>
        <SubSection id="with-name" title="이름 옆에 표시(담당자 셀)">
          <p>
            이름을 글자로 함께 보일 때는 <code>alt=""</code>로 아바타를 장식 처리합니다. 그러지 않으면 화면 낭독기가 이름을 두 번 읽습니다.
          </p>
          <Demo code={withNameSrc} label="담당자 셀 예제 코드">
            <WithName />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            사진은 <code>&lt;img alt&gt;</code>, 글자·아이콘은 <code>role="img"</code>와 <code>aria-label</code>로 이름을 알립니다. 이름은{' '}
            <code>alt</code>, 없으면 <code>name</code>을 씁니다.
          </li>
          <li>
            바로 옆에 이름이 보이면 <code>alt=""</code>를 주어 장식(<code>aria-hidden</code>)으로 처리합니다.
          </li>
          <li>
            <code>Avatar.Group</code>은 <code>role="img"</code>이고 접근 가능한 이름이 참여자 전원의 이름 목록입니다. <code>+N</code>으로 가려진 사람도
            포함됩니다. 앞에 설명을 붙이려면 <code>aria-label</code>을 줍니다.
          </li>
          <li>글자와 배경 색은 명도 대비 4.5:1 이상인 조합만 씁니다. 색은 사람 구분을 돕는 보조 수단이고 뜻을 전하지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-avatar" title="Avatar">
          <PropsTable component={Avatar} element="span" />
        </SubSection>
        <SubSection id="api-avatar-group" title="Avatar.Group">
          <PropsTable component={AvatarGroup} element="div" />
        </SubSection>
      </Section>
    </>
  );
}
