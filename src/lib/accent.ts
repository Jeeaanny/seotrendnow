// Splits a heading so its last word or two can be set in the italic accent font.
export function accentSplit(text: string): { head: string; tail: string } {
  const words = text.trim().split(/\s+/);
  const n = words.length <= 3 ? 1 : 2;
  return { head: words.slice(0, -n).join(' '), tail: words.slice(-n).join(' ') };
}
