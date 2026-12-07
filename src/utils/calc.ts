import { INTEREST_RATES, PERCENT_BASE, SPECIAL_CHARS, TERM } from '@constants';
import { addMonths, daysBetween, parseISODate, toISODate } from './date';

export type TCalcInput = {
  amount: number;
  termMonths: number;
  startDate: string;
};

export type TCalcResult = {
  dailyRate: number;
  days: number;
  profitPercent: number;
  total: number;
  profit: number;
  endDate: string;
};

export function getDailyRate(termMonths: number): number {
  return INTEREST_RATES[termMonths - TERM.min] ?? 0;
}

/**
 * Simple (not compound) interest: daily rate × number of days from start to end.
 * Days are counted by the real calendar, so leap years and year rollover are handled.
 * @param input - Amount, term in months and start date ('YYYY-MM-DD').
 * @returns Rate, profit, total and end date.
 */
export function calculate({ amount, termMonths, startDate }: TCalcInput): TCalcResult {
  const dailyRate = getDailyRate(termMonths);
  const start = parseISODate(startDate);

  if (!start) {
    return { dailyRate, days: 0, profitPercent: 0, total: amount, profit: 0, endDate: SPECIAL_CHARS.empty };
  }

  const end = addMonths(start, termMonths);
  const days = daysBetween(start, end);
  const profitPercent = days * dailyRate;
  const profit = (amount * profitPercent) / PERCENT_BASE;

  return { dailyRate, days, profitPercent, total: amount + profit, profit, endDate: toISODate(end) };
}

/**
 * Profit share of the total, in percent (0–100). Used for the height of the yellow part of the "You get" bar.
 * @example getProfitShare({ profit: 9, total: 19 }) // ≈ 47.4
 */
export function getProfitShare({ profit, total }: Pick<TCalcResult, 'profit' | 'total'>): number {
  return total > 0 ? (profit / total) * PERCENT_BASE : 0;
}
