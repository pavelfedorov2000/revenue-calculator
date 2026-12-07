/**
 * @file Date helpers for input[type=date] values ('YYYY-MM-DD').
 * All calculations are done in UTC so the time zone doesn't shift days.
 */

import { DATE, REG_EXP_PATTERNS, SPECIAL_CHARS } from '@constants';

const pad = (n: number) => String(n).padStart(DATE.partLength, SPECIAL_CHARS.zero);

/** Joins year, month (1–12) and day into 'YYYY-MM-DD'. */
const joinISODate = (year: number, month: number, day: number) =>
  [year, pad(month), pad(day)].join(SPECIAL_CHARS.dash);

export function parseISODate(value: string): Date | null {
  const match = REG_EXP_PATTERNS.isoDate.exec(value);
  if (!match) return null;
  const [, y, m, d] = match.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toISODate(date: Date): string {
  return joinISODate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

export function todayISO(): string {
  const now = new Date();
  return joinISODate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/**
 * Adds months to a date. If the target month has no such day (Jan 31 + 1 month),
 * the last day of that month is used.
 * @param date - Start date (UTC).
 * @param months - Number of months to add.
 * @returns A new date.
 */
export function addMonths(date: Date, months: number): Date {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(date.getUTCDate(), lastDay)));
}

export function daysBetween(start: Date, end: Date): number {
  return Math.round((end.getTime() - start.getTime()) / DATE.msInDay);
}
