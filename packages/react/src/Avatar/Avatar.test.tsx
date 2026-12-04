import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Avatar, getAvatarInitials } from './Avatar';

const PHOTO = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/%3E';

describe('Avatar', () => {
  it('이름 글자: 한글은 성 한 글자, 영문은 이니셜 1~2자', () => {
    expect(getAvatarInitials('홍길동')).toBe('홍');
    expect(getAvatarInitials('남궁민수')).toBe('남');
    expect(getAvatarInitials('John Smith')).toBe('JS');
    expect(getAvatarInitials('kim')).toBe('K');
    expect(getAvatarInitials('Mary Ann Lee')).toBe('ML');
    expect(getAvatarInitials('  ')).toBe('');
  });

  it('사진이 없으면 이름 글자를 보이고 이름을 접근 가능한 이름으로 쓴다', () => {
    render(<Avatar name="김민준" />);
    const el = screen.getByRole('img', { name: '김민준' });
    expect(el).toHaveTextContent('김');
  });

  it('사진이 있으면 img를 쓰고, 불러오지 못하면 글자로 바뀐다', () => {
    render(<Avatar src={PHOTO} name="이서연" />);
    const img = screen.getByRole('img', { name: '이서연' });
    expect(img.tagName).toBe('IMG');
    fireEvent.error(img);
    const fallback = screen.getByRole('img', { name: '이서연' });
    expect(fallback.tagName).toBe('SPAN');
    expect(fallback).toHaveTextContent('이');
  });

  it('이름·사진이 없으면 아이콘을 보이고, alt=""면 장식으로 숨긴다', () => {
    const { container } = render(
      <>
        <Avatar alt="시스템" icon={<svg data-testid="ico" />} />
        <Avatar name="박지훈" alt="" />
      </>,
    );
    expect(screen.getByRole('img', { name: '시스템' })).toContainElement(screen.getByTestId('ico'));
    expect(container.querySelectorAll('[aria-hidden="true"].kb-Avatar-root')).toHaveLength(1);
  });

  it('크기·모양·색 클래스, 숫자 크기는 px 변수', () => {
    render(
      <>
        <Avatar name="가" size="large" shape="square" color="green" />
        <Avatar name="나" size={56} />
      </>,
    );
    const a = screen.getByRole('img', { name: '가' });
    expect(a).toHaveClass('kb-Avatar-large', 'kb-Avatar-square', 'kb-Avatar-green');
    expect(screen.getByRole('img', { name: '나' }).style.getPropertyValue('--_size')).toBe('56px');
  });

  it('같은 이름은 늘 같은 자동 색', () => {
    render(
      <>
        <Avatar name="최유진" data-testid="a" />
        <Avatar name="최유진" data-testid="b" />
      </>,
    );
    expect(screen.getByTestId('a').className).toBe(screen.getByTestId('b').className);
  });

  it('Group: max를 넘으면 +N, 접근 가능한 이름은 전원 목록', () => {
    render(
      <Avatar.Group max={2} size="small">
        <Avatar name="김민준" />
        <Avatar name="이서연" />
        <Avatar name="박지훈" />
        <Avatar name="최유진" />
      </Avatar.Group>,
    );
    const group = screen.getByRole('img', { name: '김민준, 이서연, 박지훈, 최유진' });
    expect(group).toHaveTextContent('+2');
    expect(group.querySelector('[title="박지훈, 최유진"]')).not.toBeNull();
    expect(group.querySelectorAll('.kb-Avatar-small')).toHaveLength(3);
  });

  it('Group: aria-label로 이름을 바꾼다', () => {
    render(
      <Avatar.Group aria-label="결재선: 김민준, 이서연">
        <Avatar name="김민준" />
        <Avatar name="이서연" />
      </Avatar.Group>,
    );
    expect(screen.getByRole('img', { name: '결재선: 김민준, 이서연' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Avatar name="김민준" />
        <Avatar src={PHOTO} name="이서연" />
        <Avatar alt="시스템 계정" shape="square" />
        <span>
          <Avatar name="박지훈" alt="" size="small" /> 박지훈
        </span>
        <Avatar.Group max={2}>
          <Avatar name="김민준" />
          <Avatar name="이서연" />
          <Avatar name="박지훈" />
        </Avatar.Group>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
