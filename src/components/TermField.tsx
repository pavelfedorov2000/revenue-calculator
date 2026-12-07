import Slider from 'rc-slider';
import { SPECIAL_CHARS, TERM, TEXTS } from '@constants';
import { createMarks, formatPercent } from '@utils';

type TProps = {
  value: number;
  dailyRate: number;
  onChange: (value: number) => void;
};

const marks = createMarks(TERM.min, TERM.max);

export function TermField({ value, dailyRate, onChange }: TProps) {
  return (
    <fieldset className="calculator-form__row calculator-form__second-range calculator-form__row--sb">
      <div className="calculator-form__range calculator-form__term-range">
        <label className="calculator-form__range-label" id="term-label">
          {TEXTS.term.label}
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
        <div className="interest-rate__title">{TEXTS.term.rateTitle}</div>
        <div className="interest-rate__value">
          <span className="interest-rate__value-percent">{formatPercent(dailyRate, SPECIAL_CHARS.empty)}</span> {TEXTS.term.rateSuffix}
        </div>
      </div>
    </fieldset>
  );
}
