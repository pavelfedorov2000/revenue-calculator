import { TEXTS } from '@constants';

type TProps = {
  startDate: string;
  endDate: string;
  onStartChange: (value: string) => void;
};

export function DatesField({ startDate, endDate, onStartChange }: TProps) {
  return (
    <fieldset className="calculator-form__row calculator-form__dates">
      <div className="calculator-form__date-item">
        <label className="calculator-form__label" htmlFor="investment-start">
          {TEXTS.dates.start}
        </label>
        <input
          type="date"
          id="investment-start"
          name="investment-start"
          value={startDate}
          required
          onChange={(e) => onStartChange(e.target.value)}
        />
      </div>
      <div className="calculator-form__date-item">
        <label className="calculator-form__label" htmlFor="investment-end">
          {TEXTS.dates.end}
        </label>
        <input type="date" id="investment-end" name="investment-end" value={endDate} readOnly />
      </div>
    </fieldset>
  );
}
