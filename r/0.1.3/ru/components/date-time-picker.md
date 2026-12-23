# DateTimePicker

## Базовое использование

Выборщик даты и времени с всплывающим календарём. Поддерживает несколько календарных систем (григорианскую, японскую, минго, буддийскую и др.), i18n и навигацию с клавиатуры.

`HxWithCheckDateTimePicker` добавляет валидацию (см. [WithCheck](/components/with-check)).

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

`calendarLocale` срабатывает только при включённом соответствующем провайдере (`DateJapaneseUtils.enable()` также регистрирует провайдер перемещения). Без провайдера выборщик молча откатывается к григорианскому календарю.

## Свойства

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь к полю модели |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Строка, шаблон или функция формата отображения (функция получает `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | auto-detected | Какие части даты и времени доступны (дата, время или обе). Определение читает строку формата; для функции `displayFormat` оно откатывается к глобальному `datetimeValueFormat`, поэтому передавайте `availableParts` явно для сложных функциональных форматов |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Значение по умолчанию, когда модель пуста |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Формат значения для привязки к модели (откатывается к глобальному `datetimeValueFormat`) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Первый день недели |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Настройка выходных дней |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Принудительно задать локаль или григорианский календарь |
| `enterToOpenPopup` | `boolean` | `false` | Открывать попап по Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Открывать попап по Space |
| `popupPosition` | `'top' \| 'bottom'` | — | Принудительно размещать попап под / над триггером вместо автоопределения |
| `popupAlignTo` | `'left' \| 'right'` | — | Принудительное горизонтальное выравнивание относительно триггера; логическое, поэтому зеркалируется в RTL |
| `clearable` | `boolean` | `false` | Показывать кнопку очистки |
| `placeholder` | `boolean` | `true` | Показывать заглушку, когда значение пусто |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Текст заглушки |
| `calendarIcon` | `ReactNode` | — | Пользовательская иконка календаря |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Подпись кнопки «Сегодня» в нижней части; выбирает сегодняшний день в начале дня |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Подпись кнопки «Очистить» |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Подпись кнопки «Подтвердить» (показывается, когда `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Подпись ярлыка времени «Начало» |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Подпись ярлыка времени «Полдень» |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Подпись ярлыка времени «Конец» |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` хранит правки попапа как черновик, применяемый по клику на день или ОК; `'immediate'` синхронизирует каждую правку с моделью сразу |
| `zIndex` | `number` | — | z-index попапа |
| `gapToEdge` | `number` | — | Минимальный зазор между попапом и краем области просмотра |

Значение модели также может быть экземпляром `Date`; оно читается через его локальные геттеры. Значение, которое не удаётся разобрать по `valueFormat`, отображает заглушку, а не исходную строку.

## Поддерживаемый диапазон дат

Выборщик даты и времени работает в фиксированном григорианском диапазоне с **0001/01/01** по **9999/12/31**. Эта граница действует во всех календарных системах.

### Глобальные границы

| Boundary | Gregorian Date | Behavior |
|----------|---------------|----------|
| Lower bound | 0001/01/01 | Эпоха нашей эры. У 1 года нет предыдущего года. У января 1 года нет предыдущего месяца. Года 0 не существует (1 BC → 1 AD). |
| Upper bound | 9999/12/31 | Максимально представимая дата. У 9999 года нет следующего года. У декабря 9999 года нет следующего месяца. |

При достижении любой из границ соответствующие **кнопки навигации на предыдущий/следующий год и предыдущий/следующий месяц отключаются** в заголовке попапа.

### Негригорианские календари

Негригорианские календари привязывают свои границы навигации к той же григорианской эпохе (0001/01/01) и верхнему пределу (9999/12/31), выраженным в их собственных календарных терминах. Каждый календарь реализует точные пороги на уровне дней с учётом неполных месяцев на границах:

| Calendar | Lower Bound (calendar date) | Upper Bound (calendar date) |
|----------|---------------------------|---------------------------|
| Gregorian | 0001/01/01 | 9999/12/31 |
| Japanese | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddhist | 544/01/03 | 10542/12/31 |
| Hebrew | 3761/04/18 | 13760/02/28 |
| Islamic (tabular) | −640/05/20 | 9666/03/30 |
| Islamic (civil) | −640/05/18 | 9666/04/02 |
| Islamic (Umalqura) | −640/05/18 | 9666/04/02 |
| Persian | −621/10/11 | 9378/10/10 |
| Coptic | −284/05/08 | 9716/02/21 |
| Ethiopic | 5493/05/08 | 9992/02/21 |
| Indian (Saka) | −78/10/11 | 9921/10/10 |

> **Почему эти три начинаются с 01/03:** японский, минго и буддийский календари использовали юлианский календарь до григорианской реформы 1582 года. Лишние високосные годы юлианского календаря накопили сдвиг +12 дней, а реформа 1582 года убрала 10 дней, оставив чистый сдвиг +2 дня на эпохе. Поэтому 01/01–02 календаря соответствуют 12/30–31 BC по григорианскому календарю (ограничены эпохой нашей эры), и **01/03** — первый день, соответствующий григорианскому 0001/01/01.

> **Примечание:** варианты исламского календаря (tabular, civil, Umalqura) реализуют **операции перемещения** года/месяца (`moveYear`/`moveMonth`) через общий суперкласс `DateMoveAnyMonthsProvider` (тот же 12-месячный механизм, что используют индийский и персидский календари), а панели месяцев и лет — через общую структуру панелей.

### Поведение разбора и форматирования ввода

Разбор дат и компоненты форматированного ввода обрабатывают границы диапазона иначе, чем выборщик:

| Layer | Range Validation |
|-------|-----------------|
| `DateParseUtils.parseValue` | Семантической валидации нет. Принимает любые цифровые значения (например, месяц `"61"` принимается). Проверяется только структура строки (соответствие разделителей, лишние символы в конце). |
| `DateParseUtils.fromParsed` / `toParsed` | Ограничивает год диапазоном `[0, 9999]`, остальные части — `[0, 99]`. Не проверяет, что месяц ≤ 12 или день ≤ 31. |
| `HxFormatInput` (datetime) | Только структурная проверка: число цифр в каждом поле (год=4, остальные=2) и позиции разделителей. **Проверки диапазона нет** — `2024/13/40` принимается и записывается как есть. |
| Negative numbers | Не поддерживаются. `-` считается разделителем даты, а не знаком. |

### Откат к FormatInput

Когда формат отображения не включает полную дату (присутствуют `y`/`m`/`d` —
например, формат только времени или год-месяц), календарный попап показать
нельзя. Вместо исключения выборщик переходит к обычному `HxFormatInput`. Это
мягкий индикатор некорректной конфигурации, а не полноценный режим только
времени.

Шаблон отката зависит от формы `displayFormat`:

- Строка, начинающаяся с `@d`, используется как шаблон ввода как есть.
- Строка dayjs или функция пересобирается из обнаруженных частей с ограничением до `availableParts`, если он задан; иначе используется общий по умолчанию (`y/m/dTh:n:s`).

Откат также срабатывает при несогласованных частях времени (`hasSecond && !hasMinute && !hasHour` или `hasMinute && !hasHour`). Используйте формат отображения с полной датой (или задайте `availableParts` явно для форм dayjs/функций), чтобы получить календарный попап.

## Календарные системы

Выборщик даты и времени поддерживает несколько календарных систем через свойство `calendarLocale`. Сначала включите провайдер (`Date*Utils.enable()`); отключение удаляет сопоставление.

- **Григорианский** (по умолчанию) — `calendarLocale="gregory"` или не задан
- **Японский императорский** — `calendarLocale="ja-JP"` (по эрам: Рэйва, Хэйсэй, Сёва и т. д.). Поле ввода показывает числовую григорианскую `y/m/d` для шаблона `@d`; текст эры появляется в заголовке попапа и в выводе `formatted()`. Используйте функцию формата отображения, если поле ввода должно показывать эру.
- **Минго (ROC)** — `calendarLocale="zh-TW"` (Тайвань)
- **Буддийский (B.E.)** — `calendarLocale="th"` (Таиланд)
- **Китайский** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (не `zh-TW`)
- **Корейский** — `calendarLocale="ko-KR"` / `ko` (провайдер принимает локаль, но использует григорианский календарь)
- **Коптский** — `calendarLocale="ar-EG"` (Египет, Anno Martyrum)
- **Эфиопский** — `calendarLocale="am-ET"` или `"ti-ET"` (Эфиопия/Эритрея, Incarnation Era)
- **Еврейский** — `calendarLocale="he-IL"` (Израиль)
- **Исламский (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Исламский (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Исламский (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Персидский** — `calendarLocale="fa-IR"` (Иран; панели месяцев и лет показывают персидские месяцы с маркерами границ BC/10k)
- **Индийский (Saka)** — `calendarLocale="hi-IN"` (Индия; панели месяцев и лет показывают месяцы сака с маркерами границ BC/10k)

Полное сопоставление календарей см. в [Date Localization utilities](/components/utilities#date-localization).

### Особенности григорианских локалей

Локали, разрешающиеся в григорианский календарь, всё же следуют своим языковым привычкам для заголовка недели попапа, названий дней недели и порядка даты. Начало недели следует данным ICU о неделях (`Intl.Locale.getWeekInfo`):

| Locale | Script | Week Start | Notes |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamese) | Latin | Monday (Thứ 2) | Заголовки дней недели используют узкие метки |
| `ms-MY` (Malay) | Latin | Monday (Isnin) | |
| `id-ID` (Indonesian) | Latin | Sunday (Minggu) | |
| `lo-LA` (Lao) | Lao | Sunday | Лаос официально использует буддийский календарь (ພ.ສ.), но буддийский провайдер покрывает только `th-*`, поэтому `lo-LA` разрешается в григорианский |
| `my-MM` (Burmese) | Myanmar | Sunday (တနင်္ဂနွေ) | Мьянма официально использует бирманский календарь, но ни один провайдер его не покрывает, поэтому `my-MM` разрешается в григорианский |
| `mn-MN` (Mongolian) | Cyrillic | Monday (Даваа) | |
| `de-DE` (German) | Latin | Monday (Montag) | Порядковые дни с точкой (10. Juni) |
| `nl-NL` (Dutch) | Latin | Monday (maandag) | Названия месяцев со строчной буквы |
| `fr-FR` (French) | Latin | Monday (lundi) | Узкие метки дней недели (L, M, M, J, V, S, D) |
| `ru-RU` (Russian) | Cyrillic | Monday (понедельник) | Родительный падеж месяцев; год с пометкой «г.» |
| `es-ES` (Spanish) | Latin | Monday (lunes) | Связка «de» (10 de junio de 2025) |
| `pt-BR` (Brazilian Portuguese) | Latin | Sunday (domingo) | Названия месяцев со строчной буквы |
| `it-IT` (Italian) | Latin | Monday (lunedì) | Названия месяцев со строчной буквы |
| `tr-TR` (Turkish) | Latin | Monday (Pazartesi) | Порядок «сначала дата» с днём недели в конце (10 Haziran 2025 Salı) |
| `pl-PL` (Polish) | Latin | Monday (poniedziałek) | Родительный падеж месяцев; узкие метки дней недели (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukrainian) | Cyrillic | Monday (понеділок) | Родительный падеж месяцев; год с пометкой «р.» |
| `en-US` (English, US) | Latin | Sunday | Порядок «сначала месяц» (June 10, 2025) |
| `en-GB` (English, GB) | Latin | Monday | Порядок «сначала день» (10 June 2025) |

### Панели календаря

Панели месяцев и лет попапа построены на общей
структуре обхода с повторной привязкой (`DateLocaleNotGregorianHelper`);
григорианско-юлианские календари (японский, минго, буддийский) добавляют
обработку короткого месяца 1582/10 через
`DateLocaleGregorianAndJulianHelper`.

- **Японский** — полные панели лет и месяцев; месяцы привязаны к эрам, поэтому
  месяц показывает эру своего первого дня, если она отличается от эры
  предыдущего месяца (январь всегда показывает эру года), плюс дополнительные
  названия эр, встречающиеся внутри месяца — например, 1989/01 (Сёва→Хэйсэй
  7-го числа) и 1926/12 (Тайсё→Сёва 25-го числа). Панель лет работает с
  последовательным годом (= григорианский год с поправками на границу до
  реформы) и продвигает эру вперёд по годам; единственные годы с тремя эрами —
  1387 (元中/至徳/嘉慶) и 749 (天平/天平感宝/天平勝宝), оба относятся к
  перекрытию эр Намбоку-тё и обрабатываются явно. Единственный месяц с тремя
  эрами — 1387/8; короткий месяц 1582/10 (21 день, дни 5–14 пропущены)
  обрабатывается через общий григорианско-юлианский помощник.
- **Минго / буддийский** — полные панели лет и месяцев, включая границу эр
  (Минго −1 ↔ 1), пересечение реформы 1582 года и ограничения календаря.
- **Индийский (Saka)** — полные панели лет и месяцев; границы сака
  [−78, 9921] оставляют неполные годы на обоих концах, поэтому месяцы 1–9
  года −78 помечены `bc`, а месяцы 11–12 года 9921 — `y10k`.
- **Персидский** — полные панели лет и месяцев; персидские границы
  [−621, 9378] оставляют неполные годы на обоих концах, поэтому месяцы 1–9
  года −621 помечены `bc`, а месяцы 11–12 года 9378 — `y10k`.
- **Исламский (tabular / civil / Umalqura)** — полные панели лет и месяцев;
  исламские границы [−640, 9666] оставляют неполные годы на обоих концах,
  поэтому месяцы 1–4 года −640 помечены `bc`, а месяцы 5–12 года 9666 — `y10k`.
  Панель лет шагает по 353 дня на календарный год (исламские годы длятся
  354/355 дней) и откатывается к 1 мухаррама через конечный месяц; у нижней
  границы её первая ячейка привязана к −640/1/1 (григорианский 1 BCE 8/17), до
  первых представимых дней календаря — это ожидаемо, как и привязка персидского
  −621/1/1.
- **Коптский / эфиопский** — полные панели лет и месяцев; панель месяцев
  показывает **13 ячеек месяцев** (12 × 30-дневных месяцев плюс 5/6-дневный
  вставочный месяц). Коптские границы [−284, 9716] оставляют неполные годы на
  обоих концах, поэтому месяцы 1–4 года −284 помечены `bc`, а месяцы 3–13 года
  9716 — `y10k`; эфиопские границы (B.I. 5493–5500, A.I. 1–9992) аналогично
  помечают месяцы 1–4 года 5493 как `bc`, а месяцы 3–13 года 9992 — как `y10k`.

- **Еврейский** — полные панели лет и месяцев; еврейские границы [3761, 13760]
  оставляют неполные годы на обоих концах, поэтому месяцы 1–3 года 3761 помечены
  `bc`, а месяцы 3–12 года 13760 — `y10k`. Месяцы нумеруются в гражданской
  последовательности, начиная с тишрея; в високосный год адар делится на адара I
  / адара II, а сетка добавляет 13-й месяц (элул). Панель лет шагает по 353 дня
  на календарный год и итеративно корректирует год (еврейские годы длятся
  353/354/355 дней, високосные — 383/384/385), продвигаясь на 355 дней за год с
  пропуском високосного месяца.

Каждая ячейка панели лет содержит **первый день своего календарного года** в
семантике ICU; на краях календаря дата ячейки может выходить за григорианский
диапазон [0001, 9999] (например, минго −1911/1/1 и сака −78/1/1 привязаны к
1 BCE) — это ожидаемо. Клик по ячейке применяет смещение года ячейки к
состоянию даты и никогда не использует дату ячейки напрямую.

### Отображение эр и определение многорных месяцев

При использовании **японского календаря** (`ja-JP`) один календарный месяц может охватывать две эры. Это происходит, когда переход японской эры попадает внутрь григорианского месяца, например, 1912/07 (Мэйдзи→Тайсё 30-го числа), 1989/01 (Сёва→Хэйсэй 8-го числа), 2019/05 (Хэйсэй→Рэйва 1-го числа) или переход `至徳`/`嘉慶` в августе 1387 года.

Методы `yearHeaderLabel`, `monthHeaderLabel` и `eraOfDays` у `HxDateTimePickerStateRef` делегируют в `DateLocaleUtils`, который направляет негригорианские вызовы в соответствующий плагин `DateLocaleNotGregorianProvider` (например, `DateJapaneseUtils` для японского). Реализация `eraOfDays` плагина:

1. Проверяет, принадлежат ли первый и последний день отображаемого месяца разным эрам, с помощью `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Если они различаются, выполняет **бинарный поиск** по дням месяца, чтобы найти точный день перехода эры.
3. Бинарный поиск работает путём повторной проверки эры среднего дня:
   - Если средний день всё ещё в первой эре, ищем в правой половине.
   - Если средний день уже в новой эре, записываем его как кандидат на границу и ищем в левой половине.
4. Найденный день границы помечается меткой новой эры в `Map<Date, string>`.

Существует особый жёстко заданный случай для перехода `至徳`/`嘉慶` в августе 1387 года, где определение эры через Intl API даёт неоднозначные результаты.

## Ограничения и экспорты

- Нет свойств `min` / `max` для дат и нет свойств `step` для времени. Единственные границы — фиксированный григорианский диапазон 0001–9999; поля времени принимают любое целое число, допустимое `@iu23z` / `@iu59z` / `@iu59z`.
- Панель лет показывает 25 лет на страницу.
- Ширина попапа **не** принудительно равна триггеру (`sameWidthAtMinimum: false`).
- Экспортируемые помощники: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` и типы свойств попапа. (Типы состояния попапа внутренние и не реэкспортируются из корня пакета.)

## Внутренняя ссылка состояния

`useHxDateTimePickerPopupStateRef` — основной хук управления состоянием попапа выборщика даты и времени. Он предоставляет следующее:

| Method | Description |
|--------|-------------|
| `modelValue()` | Получить значение из модели (или `null`/`undefined`, когда пусто) |
| `stateValue()` | Получить внутреннее значение состояния (заполненное; может отличаться от модели после навигации) |
| `formatted()` | Получить отформатированные подписи (эра, год, месяц, день, дни недели) |
| `yearHeaderLabel(era, year)` | Получить подпись года для заголовка |
| `monthHeaderLabel(era, year, month)` | Получить подпись месяца для заголовка |
| `eraOfDays(days)` | Получить подписи эр для каждого дня (для отображения многорных месяцев) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Проверить границы навигации календаря относительно отображаемого месяца |
| `currentDatePanel()` | Получить текущую панель (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Переключить панель даты |
| `gregorian()` | Проверить, активен ли григорианский режим |
| `language()` | Получить текущий код языка |
| `weekdays()` | Вычислить подписи дней недели для сетки |
| `days(weekdays)` | Вычислить ячейки дней для календарной сетки |
| `months()` | Вычислить ячейки месяцев для панели месяцев |
| `years()` | Вычислить ячейки лет для панели лет |
| `changeYear(yearOffset, applyToModel)` | Перейти на смещение лет |
| `changeMonth(monthOffset, applyToModel)` | Перейти на смещение месяцев |
| `changeDayTo(year, month, day, applyToModel, force)` | Выбрать конкретный день; `force` применяет значение даже в режиме синхронизации `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Установить поля времени |
| `syncValueImmediate()` | Равен ли `valueSyncMode` значению `'immediate'` |
| `syncToModel()` | Применить текущее состояние к модели |
| `clearModelValue()` | Очистить значение модели |
| `clearState()` | Очистить всё кэшированное состояние; следующий доступ перечитает его из модели |

## Внутренняя система событий

Выборщик использует `EventEmitter` для связи триггера и попапа:

| Event | Description |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Значение выбрано на панели |
| `EvtHxDateTimePicker_ValueClear` | Значение очищено |
| `EvtHxDateTimePicker_ClosePopup` | Запрошено закрытие попапа |
| `EvtHxDateTimePicker_GetPicker` | Получить DOM-узел выборщика |
| `EvtHxDateTimePicker_SwitchDatePanel` | Переключение между панелями дней / месяцев / лет |
| `EvtHxDateTimePicker_DaySelected` | Выбрана ячейка дня |
| `EvtHxDateTimePicker_MonthSelected` | Выбрана ячейка месяца |
| `EvtHxDateTimePicker_MonthMoved` | Запрошена навигация по месяцам |
| `EvtHxDateTimePicker_YearSelected` | Выбрана ячейка года |
| `EvtHxDateTimePicker_YearMoved` | Запрошена навигация по годам |
| `EvtHxDateTimePicker_ArrowKey` | Нажата стрелка |
| `EvtHxDateTimePicker_SelectHovered` | Выбрать текущую ячейку под курсором |
| `EvtHxDateTimePicker_HoverChange` | Перемещена подсветка при наведении |

## Строка ввода времени

Когда шаблон содержит часть времени, попап показывает строку ввода времени между панелью дней и нижней частью: целочисленные поля ввода для полей времени, включённых в формат отображения (`h` час, `n` минута, `s` секунда — например, `:h`, `:hn` или `:hns`; час/минута/секунда используют `@iu23z` / `@iu59z` / `@iu59z`), соединённые статическими двоеточиями и оформленные как один элемент управления, плюс три ярлыка времени: **Start** (`00:00:00`), **Noon** (`12:00:00`) и **End** (`23:59:59`).

- Ввод второй цифры поля автоматически переводит фокус к следующему полю
- Цифры вне диапазона (например, `66` для минут) отклоняются целочисленным набором и никогда не переводят фокус
- Очищенное поле показывает `00` при потере фокуса
- Кнопки ярлыков заполняют только поля, присутствующие в формате отображения; отсутствующие поля сохраняют своё значение в модели

## Синхронизация значений

По умолчанию (`valueSyncMode: 'default'`) правки попапа — это **черновик**: выбор дня, навигация по годам/месяцам, кнопка «Сегодня» и правки времени обновляют только состояние панели.

- При наличии части времени только кнопка **OK** применяет значение всей панели и закрывает попап; клик по дню обновляет черновик.
- Без части времени клик по дню применяется сразу и закрывает попап.
- При `valueSyncMode: 'immediate'` каждая правка синхронизируется с моделью сразу, а кнопка OK не показывается.

Кнопка **Clear** очищает модель и закрывает попап — очистка является завершающим действием, поэтому черновик после неё применить нельзя.

## Навигация с клавиатуры

Попап полностью управляется с клавиатуры. Пока он открыт, реальный фокус перемещается на контейнер попапа, а текущая ячейка сетки выделяется визуально (тот же шаблон, что у параметров select); стрелки перемещают подсветку, а Enter/Space выбирают подсвеченную ячейку. Наведение мыши управляет той же подсветкой, поэтому элемент под курсором и цель клавиатуры всегда синхронизированы.

- **Enter** — открыть попап (когда задан `enterToOpenPopup`); пока открыт, выбрать подсвеченную ячейку сетки
- **Space** — открыть попап (когда задан `spaceToOpenPopup`, по умолчанию); пока открыт, выбрать подсвеченную ячейку сетки
- **Стрелка вверх / вниз** на триггере — сразу открыть попап
- **Delete / Backspace (Mac)** на триггере — очистить значение, когда `clearable`
- **Переключение панелей** — подписи заголовка месяца/года переключают панель сетки; выбор месяца (Enter/Space/клик) возвращает на панель дней, выбор года — на панель месяцев, при этом подсветка перенаправляется на ячейку состояния новой панели
- **Escape** — закрыть попап, фокус возвращается в поле ввода
- **Стрелки** — переместить подсветку в сетке дней/месяцев/лет (влево/вправо ±1 ячейка, вверх/вниз ±1 строка; влево из первого столбца переходит на предыдущую строку, вправо из последнего — на следующую; ячейки BC/y10k пропускаются; вниз от 12-го месяца переходит к 13-му месяцу)
- **Вверх с первой строки** — покинуть сетку к подписи месяца/года в заголовке; **вниз с последней строки** — в первое поле времени (если есть часть времени) или в кнопку «Сегодня»
- **Tab / Shift+Tab** — перемещение по блокам панели (заголовок → сетка → строка времени → нижняя часть) и внутри них; Tab в конце нижней части естественно выходит из попапа (как в фильтре select), Shift+Tab в начале заголовка возвращается в поле ввода
- **Поля времени** — ввод цифр (автопереход через поля минут/секунд, когда формат их включает, иначе к кнопке быстрого выбора начала дня); при курсоре в позиции 0 влево переходит к предыдущему полю, в конце вправо — к следующему полю или кнопке быстрого выбора

## Глобальная конфигурация

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Доступные параметры конфигурации:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Формат значения по умолчанию |
| `clearable` | `boolean` | `false` | Показывать кнопку очистки |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Первый день недели |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Выходные дни |
| `forceGregorian` | `boolean` | `true` | При `true` отсутствие `calendarLocale` принудительно задаёт григорианский календарь и игнорирует язык приложения. Установите `false`, чтобы следовать календарю языка контекста |
| `enterToOpenPopup` | `boolean` | `false` | Открывать попап по Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Открывать попап по Space |
| `zIndex` | `number` | — | Базовый z-index попапа |
| `gapToEdge` | `number` | — | Зазор попапа до края области просмотра |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | i18n-ключ заглушки |
| `placeholder` | `boolean` | `true` | Показывать заглушку |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | i18n-ключ кнопки «Сегодня» |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | i18n-ключ кнопки «Очистить» |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | i18n-ключ кнопки «Подтвердить» |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Синхронизируются ли правки с моделью сразу |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Подписи ярлыков времени |

## Многорный японский календарь: детали бинарного поиска

В японском календаре возможны переходы эр внутри месяца. При отображении месячного представления в календарном попапе с `calendarLocale="ja-JP"` метод `eraOfDays` ссылки состояния делегирует в `DateLocaleUtils.eraOfDays()`, который направляет в `DateJapaneseUtils.eraOfDays()` — реализацию плагина `DateLocaleNotGregorianProvider` для японского календаря — для обнаружения многорных месяцев и точного определения дня перехода.

Алгоритм работает следующим образом:

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

Жёстко заданное переопределение обрабатывает переход `至徳`/`嘉慶` в августе 1387 года (юлианский календарь), где Intl.DateTimeFormat может выдавать несогласованные метки эр.

## Нативные DOM-события

Триггер-инпут и попап пробрасывают большинство стандартных DOM-событий. Обычно используются: `onFocus`, `onBlur`. Изменения значения обрабатываются автоматически через привязку `$model`/`$field`.

## Состояние отключения

## С валидацией

Валидация выполняется при изменении. Выберите дату, затем очистите её кнопкой ×.

## Несколько календарных систем

Попап следует `calendarLocale`; провайдер каждой негригорианской календарной системы должен быть включён заранее (`Date*Utils.enable()`). Откройте любой выборщик, чтобы увидеть специфичный для календаря заголовок, названия месяцев и обработку эры. Числовое поле ввода сохраняет григорианский `y/m/d`, если только `displayFormat` не является функцией.

## Дата и время

Части времени определяются по `displayFormat`. Попапы ниже добавляют столбцы часов / минут / секунд и ярлыки Start / Noon / End; второй выборщик останавливается на минутах.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```
