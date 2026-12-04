/** 비교용 문자열: 유니코드 정규화(NFC) + 소문자 + 공백 정리 */
export function normalize(text: string): string {
  return text.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
}

/** 기본 검색: 이름에 입력한 글자가 들어 있으면 보여 준다(대소문자·공백 무시). */
export function defaultFilter(input: string, label: string): boolean {
  const q = normalize(input);
  if (q === '') return true;
  return normalize(label).includes(q) || normalize(label).replace(/ /g, '').includes(q.replace(/ /g, ''));
}
