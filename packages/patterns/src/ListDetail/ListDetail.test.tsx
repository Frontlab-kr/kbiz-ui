import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '@kbiz-ui/react';
import { expectNoA11yViolations } from '../../test/axe';
import { MasterDetail } from '../MasterDetail';
import { ListDetail } from './ListDetail';

describe('ListDetail · MasterDetail', () => {
  it('제목이 있는 두 구역과 건수를 그린다', () => {
    render(
      <ListDetail
        listTitle="거래처 목록"
        listCount={1234}
        list={<p>목록</p>}
        listExtra={<Button>행 추가</Button>}
        detailTitle="거래처 상세"
        detail={<p>상세</p>}
      />,
    );
    expect(screen.getByRole('region', { name: '거래처 목록' })).toHaveTextContent('총 1,234건');
    expect(screen.getByRole('region', { name: '거래처 상세' })).toHaveTextContent('상세');
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
  });

  it('MasterDetail은 마스터·디테일 구역을 위아래로 둔다', () => {
    render(<MasterDetail masterTitle="주문 목록" master={<p>m</p>} detailTitle="주문 품목" detail={<p>d</p>} detailCount={3} headingLevel={3} height={600} ratio={[2, 1]} />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['주문 목록', '주문 품목']);
    expect(screen.getByRole('region', { name: '주문 품목' })).toHaveTextContent('총 3건');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <ListDetail listTitle="목록" list={<p>a</p>} detailTitle="상세" detail={<p>b</p>} layout="vertical" />
        <MasterDetail masterTitle="마스터" master={<p>m</p>} detailTitle="디테일" detail={<p>d</p>} />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
