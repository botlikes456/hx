# WithCheck

## Базовое использование

HOC валидации и отдельный компонент сообщения. Валидирует данные модели с помощью пользовательских функций `handle`, запускаемых реактивным мониторингом полей.

---

## HxWithCheck (HOC)

Оборачивает любой реактивный компонент валидацией. Внутри подписывается на изменения полей через `ERO.on()`, вызывает функцию `handle` при изменении отслеживаемых полей и отображает результат в виде сообщения об ошибке/предупреждении под обёрнутым компонентом.

Есть две точки входа:

- `HxWithCheckWithSupplyOn(C, options)` задаёт путь мониторинга во время создания через обязательный `options.$supplyOn`.
- `HxWithCheck(C)` задаёт `$supplyOn` для каждого экземпляра через пропсы.

Если присутствуют оба, созданный `options.$supplyOn` имеет приоритет над пропсом экземпляра.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

С `HxWithCheck(C)` передавайте `$supplyOn` в каждом экземпляре:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$check` | `DynamicCheck` | — | Проверка валидации (одно правило), см. DynamicCheck ниже |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Возвращает путь или пути полей для мониторинга; используется как `on` для проверок без собственного `on`. Доступен на `HxWithCheck`; опции времени создания имеют приоритет |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Всегда отрисовывать DOM-элемент сообщения, чтобы избежать смещения разметки |
| `$domCheckBox` | HTML attributes | — | Дополнительные атрибуты для обёртки `<div>` |
| `$domCheckMsg` | HTML attributes | — | Дополнительные атрибуты для элемента сообщения `<span>` |

Принимаются и передаются обёрнутому компоненту все его пропсы. HOC сам разрешает `$visible`, `$disabled` и `$readonly` — в тех же логической / функциональной / мониторной формах, что и любой другой компонент (функциональная форма вычисляется при монтировании / повторной отрисовке родителя и не отслеживает изменения модели; для изменений, управляемых моделью, используйте форму монитора) — и передаёт разрешённые логические значения вниз, поэтому обёрнутый компонент и обёртка `<div>` всегда согласованы в состоянии. Пропсы разметки (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) использует обёртка, а не обёрнутый компонент, и разрешённые `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` записываются на обёртку разметки `<div data-hx-with-check-box="">` вместе с ними, чтобы её можно было стилизовать снаружи. Обёртка также несёт `data-hx-with-check=""`, но только когда объявлено правило `$check`.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` принимает одно правило. Выполняйте несколько проверок одного поля внутри одного `handle` и возвращайте первую неудачную; если проверка зависит от других полей, перечислите их все в `on`.

- **`on`**: какие пути полей модели отслеживать. Если не указан, HOC использует `$supplyOn` — опцию времени создания в `HxWithCheckWithSupplyOn` или проп `$supplyOn` в `HxWithCheck` (обычно `$field` обёрнутого компонента). Без обоих правило не выполняется при изменениях значений: выводится предупреждение, и правило запускается только при [ручном вызове](#manual-check). Только готовые компоненты (созданные с `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) предоставляют `$field` автоматически.
- **`handle`**: вызывается при изменении отслеживаемого поля и при ручном вызове правила. Верните `undefined` для успеха, `string` для сообщения об ошибке или `{ level, message }` для сообщений уровня warn/error (warn=жёлтый, error=красный).
- **`scopes`**: ограничивает правило ручными вызовами, указывающими одну из этих областей; изменения значений это игнорируют. См. [Ручная проверка](#manual-check).

### Типичные шаблоны

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

При `true` DOM-элемент сообщения существует всегда (с пустым текстом, когда ошибки нет). Это предотвращает смещение разметки при появлении/исчезновении сообщений валидации.

Это применяется, только когда объявлено правило `$check`: без ненулевого `handle` флаг не действует, и DOM сообщения вообще не отрисовывается.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Ручная проверка

Каждый проверяемый компонент регистрирует своё правило у провайдера, поэтому один вызов запускает все сразу, например при отправке. `useHxContext().checks.check(callback, options?)` запускает зарегистрированные правила и обновляет их сообщения. Колбэк получает один объект и вызывается асинхронно: если правило вернуло сообщение, он вызывает `callback({ hasError: true, errors })` после выполнения всех правил и отрисовки сообщений; если ни одно правило не вернуло сообщение, он вызывает `callback({ hasError: false })` после выполнения правил. `options` принимает `scopes` (те же формы, что и `$check.scopes`), а также `autofocus` и `ignoreWarn`, значения по умолчанию которых берутся из `configHxWithCheckContext`.

- `hasError` равно `true`, когда хотя бы одно правило вернуло сообщение. Уровень `warn` также учитывается.
- `errors` перечисляет результаты в порядке выполнения правил, каждый в виде `{ error, context, el }`: `HxCheckResultWithLevel`, контекст компонента, который его вызвал, и элемент его сообщения.
- `el` помогает только при прокрутке к сообщению или фокусе на нём. Это элемент сообщения, когда он отрисован, и отсутствует, если правило не отрисовало сообщение.
- `scopes` выбирает правила для запуска. Правило с `scopes` выполняется только для вызова, указывающего одну из них. Правило с `HxAnyCheckScope` в `scopes` или без `scopes` выполняется при каждом вызове. Вызов без `scopes` или с `HxAnyCheckScope` в массиве выполняет все правила.

У каждого правила есть бюджет вызова `invokeTimeout` (по умолчанию 100 мс, минимум 100). Правило, синхронно выбросившее исключение или не сообщившее результат в пределах бюджета, проваливает вызов: колбэк получает `{ hasError: true, errors: [] }`. `errors` намеренно пуст, а не является частичным списком, поэтому трактуйте `hasError: true` без ошибок как «правило не удалось вычислить».

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

Правило получает событие изменения, у которого `pathToParent` равно `HxManualCheckField`, поскольку ни одно значение не изменилось.

---

## HxCheckMessage

Отдельное сообщение валидации — полезно, когда сообщение должно отображаться отдельно от поля ввода, или для проверки между полями, не привязанной к одному полю.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$check` | `DynamicCheck` | — | Проверка валидации (одно правило) |
| `$checkProps` | `P` | — | Пропсы, передаваемые в `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Возвращает путь или пути полей для мониторинга; используется как `on` для проверок без собственного `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Всегда отрисовывать DOM сообщения |

Пока сообщение показано, элемент несёт `data-hx-checked="warn"` или `data-hx-checked="error"`.

---

## Готовые проверяемые компоненты

Каждый создан через `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (варианты textarea и upload — написанные вручную обёртки). Они принимают все пропсы базового компонента плюс `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Компонент | Базовый |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## Создание пользовательского проверяемого компонента

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

Когда `$supplyOn` предоставлен — как опция времени создания в `HxWithCheckWithSupplyOn` или как проп экземпляра в `HxWithCheck` — любой `DynamicCheck`, опускающий `on`, будет использовать его как путь мониторинга. Если предоставлены оба, побеждает опция времени создания. Именно так работает `HxWithCheckInput` — `on` выводится из `$field`.

## Глобальная конфигурация

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
