import { useState } from 'react';
import Slider from 'rc-slider';
import { AMOUNT, type Currency } from '../constants';
import { formatAmount } from '../lib/format';

interface Props {
  value: number;
  currency: Currency;
  onChange: (value: number) => void;
}

const clamp = (n: number) => Math.min(AMOUNT.max, Math.max(AMOUNT.min, n));

export function AmountField({ value, currency, onChange }: Props) {
  // Пока пользователь печатает, держим «сырую» строку, чтобы не перебивать ввод форматированием.
  const [draft, setDraft] = useState<string | null>(null);

  const handleInput = (raw: string) => {
    setDraft(raw);
    const parsed = Number(raw.replace(',', '.'));
    if (raw.trim() !== '' && Number.isFinite(parsed)) onChange(clamp(parsed));
  };

  return (
    <fieldset className="calculator-form__row calculator-form__first-range calculator-form__row--sb">
      <div className="calculator-form__range calculator-form__sum-range">
        <label className="calculator-form__range-label" id="amount-label">
          Сумма инвестиций
        </label>
        <Slider
          className="range range--sum"
          min={AMOUNT.min}
          max={AMOUNT.max}
          step={AMOUNT.step}
          value={value}
          onChange={(v) => {
            setDraft(null);
            onChange(v as number);
          }}
          ariaLabelledByForHandle="amount-label"
        />
      </div>
      <div className="calculator-form__range-output">
        <input
          className="investment-sum-input"
          inputMode="decimal"
          aria-labelledby="amount-label"
          value={draft ?? formatAmount(value)}
          onChange={(e) => handleInput(e.target.value)}
          onBlur={() => setDraft(null)}
        />
        <span className="investment-currency">{currency}</span>
      </div>
    </fieldset>
  );
}
