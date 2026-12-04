import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from './Button';

describe('Button', () => {
  it('기본 type 속성은 button이라 폼을 제출하지 않는다', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    render(
      <form onSubmit={(e) => onSubmit(e.nativeEvent)}>
        <Button>조회</Button>
      </form>,
    );
    const button = screen.getByRole('button', { name: '조회' });
    expect(button).toHaveAttribute('type', 'button');
    await userEvent.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('htmlType="submit"이면 폼을 제출한다', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    render(
      <form onSubmit={(e) => onSubmit(e.nativeEvent)}>
        <Button htmlType="submit">저장</Button>
      </form>,
    );
    await userEvent.click(screen.getByRole('button', { name: '저장' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('클릭과 키보드(Enter·Space)로 동작한다', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>저장</Button>);
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('disabled면 눌리지 않는다', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>삭제</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('loading 중에는 눌리지 않지만 포커스는 유지된다', async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>저장</Button>);
    const button = screen.getByRole('button', { name: '저장' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).not.toBeDisabled();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    button.focus();
    expect(button).toHaveFocus();
  });

  it('종류·크기·위험 클래스를 붙이고 className을 합친다', () => {
    render(
      <Button type="primary" danger size="small" className="extra">
        삭제
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('kb-Button-root', 'kb-Button-primary', 'kb-Button-danger', 'kb-Button-small', 'extra');
  });

  it('ref를 button 요소로 전달한다', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>확인</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Button>기본</Button>
        <Button type="primary">주 버튼</Button>
        <Button type="primary" danger>삭제</Button>
        <Button type="link">링크</Button>
        <Button loading>처리 중</Button>
        <Button disabled>비활성</Button>
        <Button icon={<svg aria-hidden="true" />} aria-label="엑셀 다운로드" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });

  it('아이콘만 있고 이름이 없으면 axe가 잡아낸다', async () => {
    const { container } = render(<Button icon={<svg aria-hidden="true" />} />);
    await expect(expectNoA11yViolations(container)).rejects.toMatchObject({
      message: expect.stringMatching(/button-name/),
    });
  });

  describe('href', () => {
    it('링크로 그리고 새 창이면 rel을 붙인다', () => {
      render(
        <Button href="/help" target="_blank">
          도움말
        </Button>,
      );
      const link = screen.getByRole('link', { name: '도움말' });
      expect(link).toHaveAttribute('href', '/help');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('비활성이면 이동하지 않고 aria-disabled를 붙인다', async () => {
      const onClick = vi.fn();
      render(
        <Button href="/help" disabled onClick={onClick}>
          도움말
        </Button>,
      );
      const link = screen.getByRole('link', { name: '도움말' });
      expect(link).not.toHaveAttribute('href');
      expect(link).toHaveAttribute('aria-disabled', 'true');
      await userEvent.click(link);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('접근성 위반이 없다', async () => {
      const { container } = render(
        <>
          <Button href="/a" type="primary">
            이동
          </Button>
          <Button href="/b" disabled>
            비활성
          </Button>
        </>,
      );
      await expectNoA11yViolations(container);
    });
  });
});
