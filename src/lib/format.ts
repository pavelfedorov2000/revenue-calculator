/** 12.5 → "12,500" — как в исходной версии: три знака после запятой. */
export const formatAmount = (value: number) => value.toFixed(3).replace('.', ',');

export const formatPercent = (value: number) =>
  `${Number(value.toFixed(2)).toString().replace('.', ',')} %`;
