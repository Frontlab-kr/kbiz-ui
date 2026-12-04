import { useCallback, useState, type ForwardedRef } from 'react';

/** 펼친 목록·메뉴를 그릴 곳. 대화상자 안이면 그 대화상자, 아니면 main 영역. */
const SCOPE = '[role="dialog"], [role="alertdialog"], dialog, main, [role="main"]';

/**
 * 포털 목록을 body 대신 가장 가까운 대화상자나 main 안에 그리게 한다.
 * body에 그리면 모달이 클릭을 막거나 화면 낭독기의 영역(landmark) 탐색에서 빠진다.
 * 돌려준 ref를 트리거에 달고, container를 Radix Portal의 `container`에 넘긴다. 없으면 body에 그린다.
 */
export function usePortalContainer<T extends HTMLElement>(forwarded?: ForwardedRef<T>) {
  const [container, setContainer] = useState<HTMLElement | undefined>(undefined);
  const ref = useCallback(
    (el: T | null) => {
      setContainer(el?.closest<HTMLElement>(SCOPE) ?? undefined);
      if (typeof forwarded === 'function') forwarded(el);
      else if (forwarded) forwarded.current = el;
    },
    [forwarded],
  );
  return [ref, container] as const;
}
