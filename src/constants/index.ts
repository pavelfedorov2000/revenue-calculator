export const CURRENCIES = ['BTC', 'UAH', 'RUB', 'EUR', 'USD'] as const;
export type TCurrency = (typeof CURRENCIES)[number];

export const AMOUNT = { min: 0, max: 40, step: 1, initial: 10 } as const;
export const TERM = { min: 1, max: 11, initial: 4 } as const;

/** Daily interest rate (%) increase per extra month of the term. */
export const RATE_STEP = 0.25;

/** Daily interest rate (%) for each term: index = term − `TERM.min`, rate = index × `RATE_STEP` (0, 0.25 … 2.5). */
export const INTEREST_RATES: readonly number[] = Array.from(
  { length: TERM.max - TERM.min + 1 },
  (_, index) => index * RATE_STEP,
);

export const REG_EXP_PATTERNS = {
  /** Date from input[type=date]: 'YYYY-MM-DD'. Groups: year, month, day. */
  isoDate: /^(\d{4})-(\d{2})-(\d{2})$/,
} as const;

/** 100% — to convert between fractions and percentages. */
export const PERCENT_BASE = 100;

/** Number of decimal places in formatted values. */
export const DECIMALS = {
  amount: 3,
  percent: 2,
} as const;

export const DATE = {
  /** Milliseconds in one day. */
  msInDay: 24 * 60 * 60 * 1000,
  /** Length of month and day in 'YYYY-MM-DD' ("03"). */
  partLength: 2,
} as const;

export const SPECIAL_CHARS = {
  empty: '',
  space: ' ',
  comma: ',',
  dot: '.',
  dash: '-',
  percent: '%',
  zero: '0',
} as const;

export { TEXTS } from './texts';
