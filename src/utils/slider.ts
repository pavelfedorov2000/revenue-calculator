/**
 * Builds rc-slider marks for every integer in the [min, max] range.
 * @example createMarks(1, 3) // { 1: '1', 2: '2', 3: '3' }
 */
export function createMarks(min: number, max: number): Record<number, string> {
  return Object.fromEntries(Array.from({ length: max - min + 1 }, (_, i) => [min + i, String(min + i)]));
}
