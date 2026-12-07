import { useState } from 'react';
import Slider from 'rc-slider';
import { AMOUNT, type TCurrency, TEXTS } from '@constants';
import { clamp, formatAmount, parseDecimal } from '@utils';

type TProps = {
  value: number;
  currency: TCurrency;
  onChange: (value: number) => void;
};

export function AmountField({ value, currency, onChange }: TProps) {
  /** Raw input while the user is typing, so formatting doesn't interrupt the input. `null` = show the formatted value. */
  const [draft, setDraft] = useState<string | null>(null);

  const handleInput = (raw: string) => {
    setDraft(raw);
    const parsed = parseDecimal(raw);
    if (parsed !== null) onChange(clamp(parsed, AMOUNT.min, AMOUNT.max));
  };

  return (
    <fieldset className="calculator-form__row calculator-form__first-range calculator-form__row--sb">
      <div className="calculator-form__range calculator-form__sum-range">
        <label className="calculator-form__range-label" id="amount-label">
          {TEXTS.amount.label}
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
