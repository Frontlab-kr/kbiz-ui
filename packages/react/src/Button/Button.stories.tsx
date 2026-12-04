import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
    <path d="M8 2v8m0 0-3-3m3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const meta = {
  title: '기본 컴포넌트/Button',
  component: Button,
  args: { children: '저장' },
  argTypes: {
    type: { control: 'inline-radio', options: ['default', 'primary', 'text', 'link'] },
    size: { control: 'inline-radio', options: ['small', 'middle', 'large'] },
    htmlType: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** props를 바꿔 보는 기본 예제 */
export const 기본: Story = {};

/** 종류별 모양. 화면당 주 버튼(primary)은 하나만 쓰는 것을 권장한다. */
export const 종류: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button type="primary">조회</Button>
      <Button>초기화</Button>
      <Button type="text">닫기</Button>
      <Button type="link">상세 보기</Button>
    </div>
  ),
};

/** 삭제처럼 되돌리기 어려운 동작 */
export const 위험: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button danger>삭제</Button>
      <Button type="primary" danger>
        영구 삭제
      </Button>
      <Button type="text" danger>
        행 삭제
      </Button>
    </div>
  ),
};

/** 크기. 기본 높이는 밀도(default 32px / compact 28px)를 따른다. 상단 툴바에서 밀도를 바꿔 보세요. */
export const 크기: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button size="small">작게</Button>
      <Button>보통</Button>
      <Button size="large">크게</Button>
    </div>
  ),
};

/** 아이콘. 아이콘만 있는 버튼은 반드시 aria-label을 준다. */
export const 아이콘: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button icon={<DownloadIcon />}>엑셀 다운로드</Button>
      <Button icon={<DownloadIcon />} aria-label="엑셀 다운로드" />
    </div>
  ),
};

/** 처리 중·비활성 */
export const 상태: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button type="primary" loading>
        저장 중
      </Button>
      <Button disabled>비활성</Button>
      <Button type="primary" disabled>
        비활성
      </Button>
    </div>
  ),
};

/** 화면 상단 버튼 영역 예시 */
export const 화면_버튼_영역: Story = {
  name: '화면 버튼 영역',
  render: () => (
    <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
      <Button type="primary">조회</Button>
      <Button>신규</Button>
      <Button>저장</Button>
      <Button danger>삭제</Button>
      <Button icon={<DownloadIcon />}>엑셀</Button>
    </div>
  ),
};
