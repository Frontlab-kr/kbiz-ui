import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Card } from './Card';

describe('Card', () => {
  it('제목이 있으면 이름 있는 영역(section)이 된다', () => {
    render(
      <Card title="기본 정보" extra={<button type="button">수정</button>}>
        내용
      </Card>,
    );
    const region = screen.getByRole('region', { name: '기본 정보' });
    expect(region.tagName).toBe('SECTION');
    expect(screen.getByRole('heading', { level: 3, name: '기본 정보' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '수정' })).toBeInTheDocument();
  });

  it('제목이 없으면 영역이 아니다', () => {
    render(<Card>내용</Card>);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(screen.getByText('내용')).toBeInTheDocument();
  });

  it('제목 수준과 여백을 바꾼다', () => {
    const { container } = render(
      <Card title="거래 내역" headingLevel={2} bodyPadding={false} size="small" bordered={false}>
        표
      </Card>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('거래 내역');
    expect(container.firstElementChild).toHaveClass('kb-Card-small');
    expect(container.firstElementChild).not.toHaveClass('kb-Card-bordered');
    expect(screen.getByText('표')).toHaveClass('kb-Card-flush');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <main>
        <Card title="기본 정보" extra={<button type="button">수정</button>}>
          내용
        </Card>
      </main>,
    );
    await expectNoA11yViolations(container);
  });
});
