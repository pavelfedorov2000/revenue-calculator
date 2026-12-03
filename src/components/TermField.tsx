import Slider from 'rc-slider';
import { TERM } from '../constants';
import { formatPercent } from '../lib/format';

interface Props {
  value: number;
  dailyRate: number;
  onChange: (value: number) => void;
}

const marks = Object.fromEntries(
  Array.from({ length: TERM.max - TERM.min + 1 }, (_, i) => [TERM.min + i, String(TERM.min + i)]),
);

export function TermField({ value, dailyRate, onChange }: Props) {
  return (
    <fieldset className="calculator-form__row calculator-form__second-range calculator-form__row--sb">
      <div className="calculator-form__range calculator-form__term-range">
        <label className="calculator-form__range-label" id="term-label">
          Срок инвестиций ( Месяцев )
        </label>
        <Slider
          className="range range--term"
          min={TERM.min}
          max={TERM.max}
          step={null}
          marks={marks}
          value={value}
          onChange={(v) => onChange(v as number)}
          ariaLabelledByForHandle="term-label"
        />
      </div>
      <div className="calculator-form__percent interest-rate">
        <div className="interest-rate__title">Процентная ставка</div>
        <div className="interest-rate__value">
          <span className="interest-rate__value-percent">{formatPercent(dailyRate).replace(' ', '')}</span> в день
        </div>
      </div>
    </fieldset>
  );
}
