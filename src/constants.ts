export const CURRENCIES = ['BTC', 'UAH', 'RUB', 'EUR', 'USD'] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Дневная ставка (%) для срока 1…11 месяцев: индекс = срок − 1. */
export const INTEREST_RATES = [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.75] as const;

export const AMOUNT = { min: 0, max: 40, step: 1, initial: 10 } as const;
export const TERM = { min: 1, max: INTEREST_RATES.length, initial: 4 } as const;
