import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { ToastProvider, useToast, type ToastApi } from './Toast';

// jsdom에 없는 포인터 캡처 API (Radix 스와이프 처리용)
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};

let api: ToastApi;
function Grab() {
  api = useToast();
  return null;
}

function setup(maxCount?: number) {
  return render(
    <ToastProvider maxCount={maxCount}>
      <Grab />
    </ToastProvider>,
  );
}

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('종류 이름과 메시지를 함께 보여 준다', () => {
    setup();
    act(() => {
      api.success('저장했습니다.', { description: '3건 저장' });
    });
    expect(screen.getAllByText('저장했습니다.').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/완료:/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('3건 저장').length).toBeGreaterThan(0);
  });

  it('정해진 시간이 지나면 닫힌다', async () => {
    setup();
    act(() => {
      api('조회가 끝났습니다.', { duration: 1000 });
    });
    expect(screen.getAllByText('조회가 끝났습니다.').length).toBeGreaterThan(0);
    await act(async () => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.queryAllByText('조회가 끝났습니다.')).toHaveLength(0);
  });

  it('오류는 기본 6초 동안 남는다', async () => {
    setup();
    act(() => {
      api.error('저장하지 못했습니다.');
    });
    await act(async () => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.getAllByText('저장하지 못했습니다.').length).toBeGreaterThan(0);
    await act(async () => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.queryAllByText('저장하지 못했습니다.')).toHaveLength(0);
  });

  it('닫기 버튼으로 닫는다', async () => {
    setup();
    act(() => {
      api.info('새 결재 문서가 있습니다.', { duration: 100000 });
    });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.click(screen.getByRole('button', { name: '알림 닫기' }));
    expect(screen.queryAllByText('새 결재 문서가 있습니다.')).toHaveLength(0);
  });

  it('같은 key는 내용을 바꾸고 maxCount를 넘으면 오래된 것부터 닫는다', () => {
    setup(2);
    act(() => {
      api('저장 중...', { key: 'save', duration: 100000 });
      api.success('저장했습니다.', { key: 'save', duration: 100000 });
    });
    expect(screen.queryAllByText('저장 중...')).toHaveLength(0);
    expect(screen.getAllByRole('button', { name: '알림 닫기' })).toHaveLength(1);
    act(() => {
      api('두 번째', { duration: 100000 });
      api('세 번째', { duration: 100000 });
    });
    expect(screen.getAllByRole('button', { name: '알림 닫기' })).toHaveLength(2);
    expect(screen.queryAllByText('저장했습니다.')).toHaveLength(0);
  });

  it('Provider 밖에서 쓰면 오류', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Grab />)).toThrow(/ToastProvider/);
  });

  it('접근성 위반이 없다', async () => {
    vi.useRealTimers();
    setup();
    act(() => {
      api.warning('입력하지 않은 필수 항목이 있습니다.', { duration: 100000 });
    });
    await expectNoA11yViolations(document.body);
  });

  it('duration 0은 닫을 때까지 남고, key로 닫으면 onClose를 부른다', async () => {
    setup();
    const onClose = vi.fn();
    act(() => {
      api.warning('승인 대기 중입니다.', { key: 'wait', duration: 0, onClose });
    });
    await act(async () => {
      vi.advanceTimersByTime(60000);
    });
    expect(screen.getAllByText('승인 대기 중입니다.').length).toBeGreaterThan(0);
    act(() => api.dismiss('wait'));
    expect(onClose).toHaveBeenCalledTimes(1);
    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryAllByText('승인 대기 중입니다.')).toHaveLength(0);
  });

  it('실행 버튼을 누르면 동작하고 알림이 닫힌다', async () => {
    setup();
    const undo = vi.fn();
    const onClose = vi.fn();
    act(() => {
      api.success('3건 삭제했습니다.', { action: { label: '실행 취소', onClick: undo }, duration: 0, onClose });
    });
    await userEvent.click(screen.getByRole('button', { name: '실행 취소' }));
    expect(undo).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByRole('button', { name: '실행 취소' })).not.toBeInTheDocument();
  });

  it('실행 버튼이 있어도 접근성 위반이 없다', async () => {
    const { baseElement } = setup();
    act(() => {
      api.success('3건 삭제했습니다.', { action: { label: '실행 취소', onClick: () => {}, altText: '휴지통에서 되돌릴 수 있습니다' }, duration: 0 });
    });
    const region = baseElement.querySelector('[role="region"]')!;
    await expectNoA11yViolations(region);
  });
});
