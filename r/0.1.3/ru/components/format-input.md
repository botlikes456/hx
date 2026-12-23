# FormatInput

## Базовое использование

Форматируемое поле ввода для чисел, целых чисел, дат, времени и даты со временем. Создаётся через `HxInputBox(HxFormatInputDispatcher)`. Наследует все пропсы HOC `HxInputBox`, включая массивы `prefix` / `suffix`.

`HxWithCheckFormatInput` добавляет валидацию (см. [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Строка шаблона или разобранный объект шаблона |
| `options` | `HxFormatInputDateTimeOptions` | — | Только для даты и времени: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Выделять весь текст при фокусе |
| `emitChangeOnBlur` | `boolean` | `false` | Модель записывается без события при каждом изменении; событие изменения испускается при потере фокуса или нажатии Enter |
| `emitChangeDelay` | `number` | `150` | Задержка перед испусканием события изменения при `emitChangeOnBlur` = `false`; `0` испускает синхронно |
| `toModel` | `(display, context) => model` | из набора | Преобразует отображаемый текст в значение модели; каждый набор устанавливает свой преобразователь |
| `fromModel` | `(model, context) => display` | из набора | Преобразует значение модели в отображаемый текст; каждый набор устанавливает свой преобразователь |

А также все пропсы HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Нативный атрибут `type` фиксирован как `"text"`.

`forceUseEnFormat` и `datetimeCharPlaceholderOnEmpty` — это **ключи глобальной конфигурации**, а не пропсы компонента. Эквивалент принудительного EN для конкретного шаблона — токен `e`; флаг плейсхолдера даты и времени для конкретного экземпляра находится в `options.charPlaceholderOnEmpty`.

Нераспознанный шаблон молча понижается до обычного `HxInput` и выводит ошибку в консоль.

## Синтаксис шаблона чисел

Фиксированный порядок: `@n[u][g][d{N}][f{N}[x]][e]`. Голый `@n` допустим.

| Токен | Описание |
|-------|-------------|
| `u` | Без знака — без ведущего минуса |
| `g` | Группировка — разделители тысяч |
| `d{N}` | Максимум целых цифр (`d0` означает, что целая часть должна быть `0`) |
| `f{N}` | Максимум дробных цифр |
| `x` | Фиксированное отображение: дополнить **отображение модели** как минимум до `N` дробных цифр. Лишние дробные цифры модели сохраняются; введённый текст всё равно ограничен `N` |
| `e` | Принудительно использовать локаль `en` для разделителей/группировки |

Разделители группировки и дробной части следуют текущему языку (`333` западная или `223` индийская); `e` принудительно включает `en`. Форматирование чисел усекает, а не округляет. Ограничения `d` / `f` — защита при редактировании: значение модели вне диапазона отображается без изменений.

Примеры:
- `@nugd7` → целое число без знака с группировкой, максимум 7 цифр
- `@nd5f2` → десятичное число со знаком, 5 целых + 2 дробных
- `@nugd7f2x` → без знака, с группировкой, отображение дополнено до 2 дробных цифр

`toModel` возвращает `number`, когда преобразование без потерь, иначе каноническую строку. Недопустимый текст передаётся без изменений.

## Синтаксис шаблона целых чисел

Шаблон: `@i[l{low}][u{upper}][z]`

Лёгкий шаблон для простых целых чисел — без правил знака, без группировки, без дробных частей. Требуется хотя бы одна граница (`l` / `u`); голый `@i` понижается.

| Токен | Описание |
|-------|-------------|
| `l{low}` | Наименьшее допустимое значение, может быть отрицательным. Если опущено = `0`, или `-Infinity` при отрицательном `u` |
| `u{upper}` | Наибольшее допустимое значение, может быть отрицательным; если опущено = без ограничения |
| `z` | Дополнять отображение нулями до ширины `upper` в цифрах; игнорируется, когда `min < 0` или `max` не ограничен |

Особенности поведения:
- Отрицательный ввод включается доменом: когда `min < 0` (например, `@il-5u59`), ведущий минус становится доступен для ввода.
- Отрицательный `max` сам по себе (`@iu-10`) означает неограниченность снизу: домен `(-∞, -10]`.
- Границы сравниваются как строки, поэтому значения любой величины точны; значения за пределами `Number.MAX_SAFE_INTEGER` остаются строками в модели.

Примеры:
- `@iu23z` → поле ввода часа 0-23, дополненное до 2 цифр
- `@il-100u-10` → полностью отрицательный домен
- `@iu-10` → всё ниже -10

## Синтаксис шаблона даты и времени

Шаблон: `@d[/-ymd ][:hns]`. Символы после `@d` задают порядок отображения и разделители.

- `y` год, `m` месяц, `d` день
- `h` час, `n` минута, `s` секунда
- `/`, `-`, `:` — разделители; пробел разделяет дату и время

Допустимые формы включают `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` и компактные формы, такие как `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Во время редактирования `.` принимается вместо `/`, `-`, `:`, а `T` — вместо пробела.

Правила грамматики (нарушения логируют ошибку и понижают шаблон):

- Части даты должны быть непрерывными: `yd` недопустим.
- Части времени должны быть непрерывными и в порядке `h < n < s`; для `s` требуется `n`.
- Разделитель требует как минимум двух частей в своей группе.
- `h` с любой частью даты требует `d`.
- Минуты/секунды без часа полностью запрещают части даты.
- Разделитель-пробел требует и группы даты, и группы времени.

### Опции даты и времени и значение модели

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` всегда выдаёт полную строку `valueFormat`; части, отсутствующие в введённом шаблоне, берутся из `options.defaultValue`, иначе `0`. Поэтому шаблон только времени, например `@d:hns`, записывает `0000/00/00T14:30:00`, если не задать `valueFormat` (например, `'h:n:s'`).

**Проверки диапазона нет**: `2024/13/40` принимается и передаётся с дополнением. Также ни в одном наборе нет пошагового управления стрелками.

## Прочее поведение

- Копирование сначала фиксирует любое ожидающее отображаемое значение (когда включён `emitChangeOnBlur`), затем записывает в буфер обмена **значение модели** (не отображаемый текст) и вызывает `preventDefault`.
- Перетаскивание заблокировано, если вы не передадите проп `onDrop`.
- При потере фокуса отображение заново выводится из модели и перезаписывается, если отличается.
- Пока активна композиция IME, текст проходит без исправлений набора; исправленное значение фиксируется в конце композиции.
- Удаление разделителя группировки или даты — пустое действие, которое перемещает курсор за него; Backspace и Delete попадают с разных сторон разделителя.
- Экспортируемые константы: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, а также классы наборов и парсеров чисел/целых чисел/даты и времени.

## Нативные DOM-события

Та же практическая рекомендация, что и для [HxInput](/components/input): `onChange` / `onInput` доступны, но обычно избыточны — изменения значений обрабатываются через `$model` / `$field`. Наиболее полезны `onFocus` / `onBlur` / `onKeyDown`.

## Гонка отложенного испускания (известное ограничение)

При `emitChangeOnBlur: false` и положительном `emitChangeDelay` (по умолчанию 150 мс) модель обновляется без события при каждом нажатии клавиши, а событие изменения испускается после задержки. Если значение модели изменяется **извне** в этом окне, отложенное событие может нести устаревшие значения `old` / `new`.

- **Отображение** никогда не затрагивается: оно выводится из значения модели во время отрисовки.
- Устаревшим может быть только полезная нагрузка события; потребители должны считать модель источником истины.
- При `emitChangeOnBlur: true` такой гонки нет — события испускаются один раз при потере фокуса.

## Глобальная конфигурация

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` присваивается безусловно, поэтому вызов конфигурации без него сбрасывает его на переданное значение (используйте полный объект).

## Наборы шаблонов

Встроенные наборы: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, зарегистрированные в `HxFormatInputPatternKitsInner`. Абстрактный базовый класс не экспортируется из основного модуля пакета, поэтому пользовательские наборы сейчас нельзя создать через его расширение; `HxFormatInputPatternKitsInner.register(builder)` принимает builder, возвращающий `[kit, remainingProps]` или `false`.

## Фиксированная дробная часть

## С валидацией

Валидация выполняется при изменении. Введите `0` или очистите поле.

## Шаблоны дат

Шаблоны дат используют префикс `@d` и управляют порядком полей и разделителями. Во время редактирования `.` принимается вместо `/`, `-`, `:`, а `T` заменяет пробел.

Значения модели остаются в `options.valueFormat` (по умолчанию `y/m/dTh:n:s`), независимо от шаблона отображения — поле `@d-mdy` выше всё равно читает `2026/12/09` из модели и отображает его как `12-09-2026`.

## Набор целых чисел

Шаблоны целых чисел используют префикс `@i` и намеренно легче набора чисел (`@n`): без группировки, дробных частей и токенов знака — только необязательная нижняя/верхняя граница и дополнение нулями. Требуется хотя бы одна граница (`l` или `u`); голый `@i` понижается. Границы сравниваются как строки, поэтому значения за пределами `Number.MAX_SAFE_INTEGER` остаются точными.

| Шаблон | Значение |
|---------|---------|
| `@iu23z` | 0–23, отображается с ведущим нулём (`09`) |
| `@il-100u-10` | полностью отрицательный домен, знак становится доступен для ввода |
| `@iu-10` | неограничен снизу, до -10 |

Сравните с набором чисел ниже: `@nugd7` группирует цифры и не имеет знака; `@nd5f2` допускает знак и две дробные цифры.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
