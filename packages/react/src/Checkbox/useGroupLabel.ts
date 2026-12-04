import { useLayoutEffect, useState } from 'react';

/**
 * FormField 안에 둔 그룹(체크박스·라디오 묶음)의 이름을 FormField 라벨로 정한다.
 * `<label for>`는 그룹 요소를 가리킬 수 없으므로 라벨에 id를 붙이고 `aria-labelledby`로 연결한다.
 */
export function useGroupLabel(fieldId: string | undefined, own: string | undefined): string | undefined {
  const [labelId, setLabelId] = useState<string>();
  useLayoutEffect(() => {
    if (!fieldId || own) return;
    const escaped = fieldId.replace(/["\\]/g, '\\$&');
    const label = document.querySelector<HTMLLabelElement>(`label[for="${escaped}"]`);
    if (!label) return;
    if (!label.id) label.id = `${fieldId}-label`;
    setLabelId(label.id);
  }, [fieldId, own]);
  return own ?? labelId;
}
