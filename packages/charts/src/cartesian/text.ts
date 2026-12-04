/** 11px 글자 너비 어림값(측정 없이 여백을 잡을 때 쓴다). 한글·전각은 넓게, 숫자·영문은 좁게 센다. */
export function textWidth(text: string): number {
  let w = 0;
  for (const ch of text) {
    const c = ch.codePointAt(0)!;
    if (c >= 0x1100 && (c <= 0x11ff || (c >= 0x3000 && c <= 0x9fff) || (c >= 0xac00 && c <= 0xd7a3) || (c >= 0xff00 && c <= 0xffef))) w += 11;
    else if (ch === ' ' || ch === '.' || ch === ',') w += 3.5;
    else w += 6.6;
  }
  return Math.ceil(w);
}
