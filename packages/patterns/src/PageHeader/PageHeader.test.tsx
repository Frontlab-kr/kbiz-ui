import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '@kbiz-ui/react';
import { expectNoA11yViolations } from '../../test/axe';
import { PageHeader } from './PageHeader';

describe('PageHeader', () => {
  it('현재 위치·제목·버튼 영역을 그린다', () => {
    render(
      <PageHeader
        title="거래처 관리"
        breadcrumb={[{ label: '영업관리', href: '/sales' }, '기준정보', '거래처 관리']}
        description="거래처를 등록하고 고칩니다."
        extra={<Button type="primary">저장</Button>}
      />,
    );
    const nav = screen.getByRole('navigation', { name: '현재 위치' });
    const items = within(nav).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(within(nav).getByRole('link', { name: '영업관리' })).toHaveAttribute('href', '/sales');
    expect(within(items[2]!).getByText('거래처 관리')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { level: 1, name: '거래처 관리' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument();
  });

  it('level로 제목 수준을 바꾼다', () => {
    render(<PageHeader title="주문 조회" level={2} />);
    expect(screen.getByRole('heading', { level: 2, name: '주문 조회' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<PageHeader title="거래처 관리" breadcrumb={['영업관리', '거래처 관리']} extra={<Button>엑셀</Button>} />);
    await expectNoA11yViolations(container);
  });
});
