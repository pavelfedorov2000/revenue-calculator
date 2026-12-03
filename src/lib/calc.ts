import { INTEREST_RATES } from '../constants';
import { addMonths, daysBetween, parseISODate, toISODate } from './date';

export interface CalcInput {
  amount: number;
  termMonths: number;
  startDate: string;
}

export interface CalcResult {
  dailyRate: number;
  days: number;
  profitPercent: number;
  total: number;
  profit: number;
  endDate: string;
}

export function getDailyRate(termMonths: number): number {
  return INTEREST_RATES[termMonths - 1] ?? 0;
}

/**
 * Простой (не сложный) процент: дневная ставка × число дней от старта до завершения.
 * Дни считаются по реальному календарю, поэтому учитываются високосные годы и переход через год.
 */
export function calculate({ amount, termMonths, startDate }: CalcInput): CalcResult {
  const dailyRate = getDailyRate(termMonths);
  const start = parseISODate(startDate);

  if (!start) {
    return { dailyRate, days: 0, profitPercent: 0, total: amount, profit: 0, endDate: '' };
  }

  const end = addMonths(start, termMonths);
  const days = daysBetween(start, end);
  const profitPercent = days * dailyRate;
  const profit = (amount * profitPercent) / 100;

  return { dailyRate, days, profitPercent, total: amount + profit, profit, endDate: toISODate(end) };
}
