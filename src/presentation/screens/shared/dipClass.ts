/** A stick keeps the same paint colour everywhere. Decorative only. */
export function dipClass(stickId: string): string {
  let hash = 0
  for (const char of stickId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return `dip-${hash % 5}`
}
