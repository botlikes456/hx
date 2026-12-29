# Hooks

React-хуки, экспортируемые `@hxbl/components`.

---

## useHxInputCompositionHandlers

Оборачивает события композиции IME для поля ввода, буферизуя текст во время активной композиции CJK, чтобы модель не обновлялась посреди композиции.

```ts
import { useHxInputCompositionHandlers } from '@hxbl/components';

const { onCompositionStart, onCompositionEnd } = useHxInputCompositionHandlers({
  $model,
  context,
  compositionRef,      // { enabled, text }, shared with the value handlers
  onTextValueChange,   // receives the final text when composition ends
  onCompositionStart: onStart,   // optional, called after the built-in handling
  onCompositionEnd: onEnd        // optional, called after the built-in handling
});
```

Пока `compositionRef.current.enabled` равно `true`, изменения текста буферизуются в `compositionRef.current.text` вместо передачи в модель. `onCompositionEnd` сбрасывает флаг и передаёт итоговый текст в `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Связывает отображаемый текст поля ввода с моделью `@hxbl/data` и поддерживает две стратегии обновления: с задержкой (по умолчанию) и только по потере фокуса. Это общее ядро `HxInput`, `HxTextarea` и `HxFormatInput`; используйте эти компоненты, если только вы не создаёте собственное поле ввода.

```ts
import { ERO } from '@hxbl/data';
import { useFuncResultRef, useHxInputValueChangeAndCommit } from '@hxbl/components';

const context = useHxContext();
const valueBeforeEmitRef = useFuncResultRef(() => ({
  $model,
  $field,
  value: fromModel(ERO.revoke(ERO.getValue($model, $field)), context)
}));
const compositionRef = useRef({ enabled: false, text: '' });

const { onTextValueChange, commitCurrentValue } = useHxInputValueChangeAndCommit({
  $model,
  $field,
  fromModelValue: fromModel,   // model value -> display string, required
  toModelValue: toModel,       // display string -> model value, identity when omitted
  emitChangeOnBlur,
  emitChangeDelay,
  context,
  valueBeforeEmitRef,
  compositionRef
});
```

- `onTextValueChange(text)` — вызывайте при каждом изменении и в конце композиции IME.
- `commitCurrentValue(text)` — вызывайте при потере фокуса и по Enter: синхронизирует модель с отображаемым текстом и испускает событие изменения, когда значение действительно изменилось.

`emitChangeOnBlur` выбирает стратегию. При `true` каждое нажатие клавиши записывает значение в модель без события, и событие испускается только при потере фокуса / нажатии Enter; при `false` обновления испускаются после `emitChangeDelay` миллисекунд бездействия, а `0` испускает событие немедленно.

`valueBeforeEmitRef` — это `MutableRefObject<ValueBeforeEmitRefType<T>>`, хранящий последнее испущенное отображаемое значение вместе с `$model` / `$field`, к которым оно относится. Хук заново выводит его из текущего значения модели при изменении этой привязки, поэтому повторное связывание смонтированного поля ввода не вызывает лишнего события изменения.

---

## useSelectOptions

Загружает список опций для компонента, похожего на select, и хранит его в ref.

```ts
import { useSelectOptions } from '@hxbl/components';

const optionsRef = useSelectOptions({
  $model,                       // required
  $field,                       // required
  captureValueChangeOnOptionsChange: true,  // default
  mainOptionsHolder: false      // true for the component that owns/loads the options
});

optionsRef.current; // { options: Array<HxSelectOption>, loaded: boolean }
```

Хук также подписывается на события загрузки/изменения опций и записывает новое значение обратно через `$model` / `$field`, когда `captureValueChangeOnOptionsChange` равно true. Для низкоуровневого контекста событий (`askOptions`, `onOptionsLoad`, `onValueChange`, …) используйте `useHxSelectOptions()`.

---

## useHxPopup

Предоставляет доступ к контексту всплывающего окна, который даёт `HxPopupProvider`. Используйте его внутри содержимого всплывающего окна для управления окном.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` требует элемент-триггер и опции отрисовки, поэтому открытием обычно управляет компонент-триггер, а не содержимое всплывающего окна. `on` / `off` / `emit` предоставляют собственный канал событий, общий для триггера и содержимого.

---

## usePopupVisibleRef

Менеджер видимости на стороне триггера для `HxPopup`, рассчитанный на использование вместе с `useHxPopup`. Он объединяет три вещи, которые всегда нужны триггеру всплывающего окна:

- обнаружение `focusin` / `click` снаружи — закрывает всплывающее окно, когда взаимодействие происходит вне и триггера, и окна,
- обнаружение `scroll` / `resize` предков — вызывает `relayout`, пока окно открыто, и закрывает его, когда триггер уходит за пределы видимой области,
- сам контекст всплывающего окна — возвращается как `context`, чтобы триггеру не требовалось отдельно вызывать `useHxPopup`.

```ts
import { usePopupVisibleRef } from '@hxbl/components';

const triggerRef = useRef<HTMLDivElement>(null);
const { context, visibleRef } = usePopupVisibleRef({
  elementRef: triggerRef,
  beforeHideByFocusInOrClickOutPopup: () => triggerRef.current?.removeAttribute('data-hx-focus'),
  onFocusInOrClickInPopup: () => triggerRef.current?.setAttribute('data-hx-focus', '')
});

visibleRef.current.show(disabled, {minWidth, maxHeight, position: 'bottom'});  // open
visibleRef.current.hide();                                                    // close
```

`visibleRef.current` предоставляет `show(disabled, options?)`, `hide()`, `isVisible()` и `clean()`.

`isVisible()` спрашивает портал всплывающего окна о его жизненном цикле (`useHxPopup().isVisible`), поэтому триггер и окно всегда согласованы. Он возвращает `true` с момента показа окна до завершения анимации закрытия.

`options` — это `HxPopupRenderOptions`: `position` / `alignTo` задают размещение, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` задают размеры окна. Те же опции повторно используются, когда предок прокручивается или изменяет размер и окно переразмещается.

Используйте `visibleRef.current.show()` / `.hide()`, а не `context.show()` / `context.hide()`: `show` уже вызывает `context.show(elementRef.current, options)`, а `hide` уже вызывает `context.hide()`. Вызов обоих испускает `popup-hide` дважды. `clean()` только удаляет слушатели и предназначен для очистки при размонтировании.

Аргумент `disabled` не мешает открытию всплывающего окна — он только определяет, реагируют ли установленные слушатели. Защитите вызов собственной проверкой `!disabled`.

Колбэки в опциях захватываются при первой отрисовке и никогда не пересоздаются, поэтому держите их чистыми или ссылайтесь только на стабильные ref. `ignoreFocusIn` / `ignoreClick` заменяют проверку по умолчанию, а не расширяют её: после их указания встроенная проверка «цель внутри `elementRef`» больше не выполняется, поэтому возврат `false` означает «не игнорировать это событие».

---

## useHxTabHeader

Предоставляет доступ к событийному контексту заголовка вкладок, в котором находится компонент. Поддерживает только регистрацию слушателей. Экспортируется из основного модуля пакета.

```ts
import { useHxTabHeader } from './tab-header-provider';

const tabHeader = useHxTabHeader();
tabHeader.onCheckActive(listener);   // answer check requests
tabHeader.offCheckActive(listener);
tabHeader.onActive(listener);        // hear activation requests
tabHeader.offActive(listener);
```

---

## useHxTabBody

Предоставляет доступ к событийному контексту тела вкладок, в котором находится компонент: `checkActive(callback)`, `checkActiveable(callback)` и `active({markOrIndex, activeCheck?, activeableCheck?})` — последний позволяет компоненту внутри вкладки активировать вкладку самостоятельно (`activeCheck` пропускает уже активную цель, `activeableCheck` учитывает видимость/отключение, оба по умолчанию `true`). Экспортируется из основного модуля пакета. Вне поддерева вкладок получите его через `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Предоставляет доступ к событийному контексту контейнера вкладок. У него нет полей `tabs` / `activeMark` / `switchToTab`. Экспортируется из основного модуля пакета. Вне поддерева вкладок получите его через `findClosestHxTabs(useHxContext())`.

```ts
import { useHxTabs } from './tabs-provider';

const tabs = useHxTabs();
tabs.getActiveMarkAndIndex((index, mark) => { /* ... */ });
tabs.checkActive(markOrIndex, active => { /* ... */ });
tabs.checkActiveable(markOrIndex, activeable => { /* ... */ });
tabs.active(markOrIndex);        // request activation
tabs.doActive(index, mark);      // perform activation after validation
tabs.activeChanged(active, index, mark);
```

Для каждого метода есть парный слушатель `on…` / `off…`. Полный список см. в `HxTabsContext`.

---

## useHxHierarchy

Читает контекст иерархии ближайшего `HxHierarchyProvider`. Контексты компонентов (вкладки, тело вкладок, заголовок вкладок, панель, экземпляр overlay, таблица, тело таблицы, строка таблицы, ячейка таблицы) оборачиваются в цепочку, повторяющую дерево React, поэтому любой компонент может обратиться к контексту предка по имени. Содержимое портала разрешается к предкам в месте объявления.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` привязывает ближайший контекст иерархии к DOM-элементу на время его жизни; элемент получает `data-hx-hierarchy-context` с зарегистрированным именем и дескриптор под ключом-символом. Из обычного DOM-кода ту же информацию можно получить без React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

DOM-обход собирает только предков, привязанных к DOM; предки из дерева React за их пределами доступны из каждой записи через `closest()` / `ancestors()`.

---

## useHxUpload

Предоставляет доступ к контексту событий загрузки. Он не показывает список файлов напрямую. **Не экспортируется из основного модуля пакета** — внутренний для реализации загрузки.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Для каждого метода есть парный слушатель `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Проверяет, что загрузки в режиме галереи объявляют типы `accept` для изображений, и выводит в консоль предупреждение/таблицу, если это не так. Ничего не возвращает. **Не экспортируется из основного модуля пакета.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

Сигнатура — `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Чтобы нормализовать строку accept, используйте `computeAccept(accept)` — она возвращает строку, объединённую запятыми, или `undefined`, но не предикат.

---

## useFuncResultRef

Создаёт ref, `current` которого является результатом `func`, вычисляемым один раз при монтировании.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

В отличие от `useRef(func())` — где аргумент пересчитывается при каждой отрисовке, а результат отбрасывается — здесь `func` выполняется ровно один раз (как ленивый инициализатор `useState`). Возвращаемый объект сохраняет стабильную идентичность между отрисовками, поэтому его безопасно помещать в массивы зависимостей эффектов.

`func` больше никогда не вызывается, поэтому он не должен зависеть от изменяющихся пропсов или состояния; последующие изменения игнорируются, как и аргумент-инициализатор `useRef`.

---

## Общие внутренние хуки

Они экспортируются для создания собственных компонентов на той же основе.

| Хук | Сигнатура / результат |
|------|--------------------|
| `useDataMonitor(options)` | Читает `$visible` / `$disabled` / `$readonly` / `$change` из пропсов компонента и подписывается на мониторы; возвращает `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Выполняет правило `$check` при изменении отслеживаемого поля и регистрирует его для ручного вызова; возвращает `{error?: HxCheckResultWithLevel}`. Правило без `on` использует `$supplyOn`, а без обоих выполняется только при ручном вызове. `elementRef` — ref элемента сообщения, передаваемого при вызове |
| `computeMonitorPaths(on, $model, def)` | Нормализует путь или массив путей в абсолютные пути от корня |
| `useForceUpdate()` | Возвращает функцию, вызывающую перерисовку **только самого вызывающего компонента** (никогда другого компонента или провайдера) |
| `useDualRef(fRef)` | Возвращает ref для установки на элемент и синхронизирует проброшенный ref с ним: устанавливает при подключении элемента, очищает при отключении |
| `useDelayedFunc(defaultTimeout = 100)` | Возвращает `{delay(key, func, timeout?), clear(key?)}`; асинхронные функции ожидаются, ошибки логируются |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Запускает вычислитель атрибутов компонента, удаляет использованные пропсы и добавляет привязку наведения для подсказки |
