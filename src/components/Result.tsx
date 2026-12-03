import type { Currency } from '../constants';
import type { CalcResult } from '../lib/calc';
import { formatAmount, formatPercent } from '../lib/format';

interface Props {
  amount: number;
  currency: Currency;
  result: CalcResult;
}

export function Result({ amount, currency, result }: Props) {
  const money = (n: number) => `${formatAmount(n)} ${currency}`;
  // Жёлтая часть столбика «Получаете» — доля прибыли в итоговой сумме.
  const profitShare = result.total > 0 ? (result.profit / result.total) * 100 : 0;

  return (
    <div className="calculator-form__result">
      <div className="calculator-form__charts" aria-hidden="true">
        <div className="calculator-form__chart">
          <div className="calculator-form__label">Инвестировали</div>
          <div className="calculator-form__result-value">{money(amount)}</div>
          <div className="calculator-form__result-scale calculator-form__result-scale--invest" />
        </div>
        <div className="calculator-form__chart">
          <div className="calculator-form__label">Получаете</div>
          <div className="calculator-form__result-value">{money(result.total)}</div>
          <div className="calculator-form__result-scale calculator-form__result-scale--get">
            <div className="calculator-form__result-fill" style={{ height: `${profitShare}%` }} />
          </div>
        </div>
      </div>

      <dl className="calculator-form__table">
        <div className="calculator-form__table-row">
          <dt>Инвестиция</dt>
          <dd>{money(amount)}</dd>
        </div>
        <div className="calculator-form__table-row">
          <dt>Процент прибыли</dt>
          <dd>{formatPercent(result.profitPercent)}</dd>
        </div>
        <div className="calculator-form__table-row calculator-form__table-total">
          <dt>
            Прибыль с<br />
            инвестиции
          </dt>
          <dd className="profit-value">{money(result.profit)}</dd>
        </div>
      </dl>

      <button className="calculator-form__btn" type="submit">
        Инвестировать сейчас
      </button>
    </div>
  );
}
