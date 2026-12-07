/** All UI texts. */
export const TEXTS = {
  title: 'Калькулятор доходности',

  currency: {
    legend: 'Валюта',
  },

  amount: {
    label: 'Сумма инвестиций',
  },

  term: {
    label: 'Срок инвестиций ( Месяцев )',
    rateTitle: 'Процентная ставка',
    rateSuffix: 'в день',
  },

  dates: {
    start: 'Старт инвестиции',
    end: 'Завершение инвестиции',
  },

  result: {
    invested: 'Инвестировали',
    get: 'Получаете',
    investment: 'Инвестиция',
    profitPercent: 'Процент прибыли',
    profit: (
      <>
        Прибыль с<br />
        инвестиции
      </>
    ),
    submit: 'Инвестировать сейчас',
  },
} as const;
