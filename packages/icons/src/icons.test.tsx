import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../test/axe';
import { iconCatalog } from './catalog';
import { createIcon, Delete, Home, HomeFill, Icon10k } from './index';

describe('icons', () => {
  it('기본은 꾸밈 아이콘이라 읽히지 않는다', () => {
    const { container } = render(<Home />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('fill', 'currentColor');
    expect(svg).toHaveAttribute('data-icon', 'Home');
  });

  it('title을 주면 이름을 가진 그림이 된다', async () => {
    const { container } = render(<Delete title="삭제" size={24} color="red" />);
    const img = screen.getByRole('img', { name: '삭제' });
    expect(img).toHaveAttribute('width', '24');
    expect(img).toHaveAttribute('fill', 'red');
    await expectNoA11yViolations(container);
  });

  it('채움 변형과 숫자로 시작하는 이름도 있다', () => {
    const { container } = render(
      <>
        <HomeFill />
        <Icon10k />
      </>,
    );
    expect(container.querySelectorAll('svg')).toHaveLength(2);
    expect(HomeFill.displayName).toBe('HomeFill');
  });

  it('createIcon으로 직접 만든 아이콘도 같은 모양으로 쓴다', () => {
    const Custom = createIcon('Custom', 'M0 0h24v24H0z', '0 0 24 24');
    const { container } = render(<Custom size="1em" />);
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 24 24');
  });

  it('목록에 원래 이름과 컴포넌트 이름이 있다', () => {
    expect(iconCatalog.length).toBeGreaterThan(3000);
    expect(iconCatalog).toContainEqual(['home', 'Home']);
  });
});
