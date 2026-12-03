import { CURRENCIES, type Currency } from '../constants';

interface Props {
  value: Currency;
  onChange: (value: Currency) => void;
}

export function CurrencySelect({ value, onChange }: Props) {
  return (
    <fieldset className="calculator-form__row">
      <legend className="visually-hidden">Валюта</legend>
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
