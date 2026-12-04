import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Divider } from './Divider';

describe('Divider', () => {
  it('글자 없는 가로·세로 구분선은 separator다', () => {
    render(
      <div>
        <Divider />
        <span>
          수정 <Divider type="vertical" /> 삭제
        </span>
      </div>,
    );
    const seps = screen.getAllByRole('separator');
    expect(seps).toHaveLength(2);
    expect(seps[1]).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('글자가 있으면 글자를 읽을 수 있게 separator 역할을 주지 않는다', () => {
    render(
      <Divider orientation="left">
        <h3>거래 정보</h3>
      </Divider>,
    );
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '거래 정보' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        <Divider dashed />
        <Divider>기본 정보</Divider>
        <p>
          이전 <Divider type="vertical" /> 다음
        </p>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
