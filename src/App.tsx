import { useMemo, useState, type FormEvent } from 'react';
import { AMOUNT, CURRENCIES, TERM, type Currency } from './constants';
import { calculate } from './lib/calc';
import { todayISO } from './lib/date';
import { CurrencySelect } from './components/CurrencySelect';
import { AmountField } from './components/AmountField';
import { TermField } from './components/TermField';
import { DatesField } from './components/DatesField';
import { Result } from './components/Result';

export default function App() {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [amount, setAmount] = useState<number>(AMOUNT.initial);
  const [termMonths, setTermMonths] = useState<number>(TERM.initial);
  const [startDate, setStartDate] = useState<string>(todayISO);

  const result = useMemo(
    () => calculate({ amount, termMonths, startDate }),
    [amount, termMonths, startDate],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Здесь будет отправка на бэкенд.
    console.log({ currency, amount, termMonths, startDate, ...result });
  };

  return (
    <div className="container">
      <h1 className="title">Калькулятор доходности</h1>
      <form className="calculator-form" onSubmit={handleSubmit}>
        <div className="calculator-form__input">
          <CurrencySelect value={currency} onChange={setCurrency} />
          <AmountField value={amount} currency={currency} onChange={setAmount} />
          <TermField value={termMonths} dailyRate={result.dailyRate} onChange={setTermMonths} />
          <DatesField startDate={startDate} endDate={result.endDate} onStartChange={setStartDate} />
        </div>
        <Result amount={amount} currency={currency} result={result} />
      </form>
    </div>
  );
}
