import { basename } from 'node:path';

/**
 * CSS Modules 클래스 이름을 `kb-<컴포넌트>-<클래스>`로 고정한다.
 * 해시를 쓰지 않아 사용하는 쪽에서 덮어쓰기 쉽고, 버전이 바뀌어도 이름이 같다.
 */
export const cssModules = {
  generateScopedName: (local: string, filename: string) =>
    `kb-${basename(filename).replace(/\.module\.css(\?.*)?$/, '')}-${local}`,
};
