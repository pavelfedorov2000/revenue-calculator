import { SPECIAL_CHARS, type TCurrency, TEXTS } from '@constants';
import { Button } from '@components/ui';
import { formatMoney, formatPercent, getProfitShare, type TCalcResult } from '@utils';

type TProps = {
  amount: number;
  currency: TCurrency;
  result: TCalcResult;
};

export function Result({ amount, currency, result }: TProps) {
  const money = (value: number) => formatMoney(value, currency);
  const profitShare = getProfitShare(result);

  return (
    <div className="calculator-form__result">
      <div className="calculator-form__charts" aria-hidden="true">
        <div className="calculator-form__chart">
          <div className="calculator-form__label">{TEXTS.result.invested}</div>
          <div className="calculator-form__result-value">{money(amount)}</div>
          <div className="calculator-form__result-scale calculator-form__result-scale--invest" />
        </div>
        <div className="calculator-form__chart">
          <div className="calculator-form__label">{TEXTS.result.get}</div>
          <div className="calculator-form__result-value">{money(result.total)}</div>
          <div className="calculator-form__result-scale calculator-form__result-scale--get">
            <div className="calculator-form__result-fill" style={{ height: `${profitShare}${SPECIAL_CHARS.percent}` }} />
          </div>
        </div>
      </div>

      <dl className="calculator-form__table">
        <div className="calculator-form__table-row">
          <dt>{TEXTS.result.investment}</dt>
          <dd>{money(amount)}</dd>
        </div>
        <div className="calculator-form__table-row">
          <dt>{TEXTS.result.profitPercent}</dt>
          <dd>{formatPercent(result.profitPercent)}</dd>
        </div>
        <div className="calculator-form__table-row calculator-form__table-total">
          <dt>{TEXTS.result.profit}</dt>
          <dd className="profit-value">{money(result.profit)}</dd>
        </div>
      </dl>

      <Button type="submit">{TEXTS.result.submit}</Button>
    </div>
  );
}
