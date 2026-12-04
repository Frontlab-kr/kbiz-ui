import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Empty } from './Empty';

describe('Empty', () => {
  it('기본 안내 글과 장식 그림을 보인다', () => {
    const { container } = render(<Empty />);
    expect(screen.getByText('데이터가 없습니다.')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('글·그림·동작을 바꾼다', () => {
    const { container } = render(
      <Empty image={null} description="조회 조건에 맞는 거래처가 없습니다." size="small">
        <Button>거래처 등록</Button>
      </Empty>,
    );
    expect(container.querySelector('svg')).toBeNull();
    expect(container.firstChild).toHaveClass('kb-Empty-small');
    expect(screen.getByRole('button', { name: '거래처 등록' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Empty description="등록된 첨부 파일이 없습니다." />);
    await expectNoA11yViolations(container);
  });
});
