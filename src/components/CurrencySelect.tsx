import { CURRENCIES, type TCurrency, TEXTS } from '@constants';

type TProps = {
  value: TCurrency;
  onChange: (value: TCurrency) => void;
};

export function CurrencySelect({ value, onChange }: TProps) {
  return (
    <fieldset className="calculator-form__row">
      <legend className="visually-hidden">{TEXTS.currency.legend}</legend>
      <div className="calculator-form__currency">
        {CURRENCIES.map((currency) => (
          <label key={currency} className="calculator-form__currency-label">
            <input
              className="radio-box"
              type="radio"
              name="currency"
              value={currency}
              checked={value === currency}
              onChange={() => onChange(currency)}
            />
            <span className="radio-style" />
            {currency}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
