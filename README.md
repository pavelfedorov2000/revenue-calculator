# Калькулятор доходности — React + TypeScript

Переписанная версия калькулятора (раньше: gulp + jQuery + ion.rangeSlider, см. ветку master).

## Запуск

```bash
npm install
npm run dev      # dev-сервер Vite
npm run build    # проверка типов + сборка в dist/
npm run preview  # посмотреть собранную версию
npm run lint     # oxlint
```

## Стек

- Vite 8, React 19, TypeScript 7 (strict)
- SCSS (стили и BEM-классы перенесены из исходной вёрстки)
- [rc-slider](https://github.com/react-component/slider) — range-слайдеры

## Структура

```
src/
  constants.ts          валюты, ставки по срокам, границы слайдеров
  lib/calc.ts           расчёт прибыли (чистая функция)
  lib/date.ts           работа с датами в UTC, addMonths, daysBetween
  lib/format.ts         форматирование чисел ("12,500")
  components/           CurrencySelect, AmountField, TermField, DatesField, Result
  styles/               SCSS: переменные, база, слайдер, блоки input/output
```

## Логика расчёта

Простой процент: `дневная ставка (по сроку) × число дней от старта до завершения`.
Дата завершения = старт + N месяцев (31 января + 1 мес → последний день февраля).
Дни считаются по реальному календарю, поэтому учитываются високосные годы и переход через год.
