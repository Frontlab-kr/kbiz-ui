import type { ComponentType } from 'react';

/** 화면 컴포넌트가 받는 값. `params`는 `/notices/:id`의 `id` 같은 경로 매개변수다. */
export interface PageProps {
  params: Record<string, string>;
}

export type Page = ComponentType<PageProps>;
