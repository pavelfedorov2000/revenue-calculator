import { DECIMALS, SPECIAL_CHARS, type TCurrency } from '@constants';

const { space, comma, dot, percent } = SPECIAL_CHARS;

/**
 * Formats an amount with three decimals and a comma separator.
 * @example formatAmount(12.5) // "12,500"
 */
export const formatAmount = (value: number) => value.toFixed(DECIMALS.amount).replace(dot, comma);

/**
 * Formats an amount with the currency code.
 * @example formatMoney(12.5, 'BTC') // "12,500 BTC"
 */
export const formatMoney = (value: number, currency: TCurrency) => `${formatAmount(value)}${space}${currency}`;

/**
 * Formats a percentage: up to two decimals, comma separator.
 * @param separator - String between the number and the "%" sign.
 * @example formatPercent(90.75) // "90,75 %"
 * @example formatPercent(0.75, '') // "0,75%"
 */
export const formatPercent = (value: number, separator: string = space) =>
  `${Number(value.toFixed(DECIMALS.percent)).toString().replace(dot, comma)}${separator}${percent}`;
