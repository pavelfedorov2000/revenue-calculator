import { SPECIAL_CHARS } from '@constants';

/**
 * Limits a number to the [min, max] range.
 * @example clamp(50, 0, 40) // 40
 */
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Parses a user-typed decimal number; both "," and "." are accepted as a separator.
 * @returns The number, or `null` if the string is empty or not a number.
 * @example parseDecimal('12,5') // 12.5
 */
export function parseDecimal(raw: string): number | null {
  if (raw.trim() === SPECIAL_CHARS.empty) return null;
  const parsed = Number(raw.replace(SPECIAL_CHARS.comma, SPECIAL_CHARS.dot));
  return Number.isFinite(parsed) ? parsed : null;
}
