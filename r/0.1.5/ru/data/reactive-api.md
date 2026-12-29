# Справочник реактивного API

## `reactive(target, options?)`

Создаёт реактивный корневой объект. Возвращает прокси, который испускает события изменения при любой вложенной модификации.

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

Корень должен быть объектом. Передача массива выбрасывает `Error('Root cannot be an array.')`; массивы поддерживаются как вложенные свойства (`reactive({ items: [] })`).

### Опции

`ReactiveOptions` сейчас пуст и зарезервирован для будущих расширений. Чтобы слушать изменения, используйте `ERO.on(state, '*', listener)`; опции-колбэка `onChanged` нет.

---

## `ERO` — ExposedReactiveObject

`ERO` — статический класс-синглтон, предоставляющий публичный API. Все методы статические.

```
import { ERO } from '@hxbl/data';
```

---

## Нотации путей

Пути значений и шаблоны событий используют один и тот же формат с точками и скобками:

| Нотация | Пример | Используется в | Значение |
|----------|---------|---------|---------|
| Путь через точку | `user.address.city` | везде | Доступ к вложенному свойству |
| Индекс массива | `items.[0].name` | везде | Один элемент массива; цепочка для вложенных массивов |
| Относительный путь | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Относительно заданного объекта |
| Относительный с точкой | `./city`, `../name`, `../../age` | то же | `./` спускается от объекта, `../` переходит к его родителю |
| Абсолютный | `/user.name` | то же | От корня; специальным является только ведущий `/`, сегменты по-прежнему используют `.` |
| Глобальная маска | `*` | `on`, `off`, `emit` | Любое изменение |
| Маска поддерева | `user.*` | то же | Любой потомок `user`, но не сам `user` |
| Средняя маска | `items.*.name` | то же | `name` на любом отдельном сегменте `items` |
| Начальная маска | `*.name` | то же | `name` на любом корневом свойстве |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Маски — это только шаблоны для `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` и `pathOf` трактуют `*` как литеральное имя сегмента. `.` и `*` зарезервированы, поэтому свойства с `.` или равные `*` нельзя адресовать через нотацию путей.

---

### `ERO.on(obj, path, listener)`

Подписка на изменения по пути.

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

Сегмент `*`, за которым следует другой сегмент, соответствует ровно одному сегменту (включая индексы массива), например `items.*.name`. Завершающий `*` соответствует всему поддереву, например `user.*`. `.` и `*` — зарезервированные символы, поэтому свойства с `.` или равные `*` нельзя адресовать как литеральные сегменты пути.

Колбэк получает полный `ValueChangedEvent`.

---

### `ERO.off(obj, path, listener)`

Отписка.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Путь должен точно совпадать с переданным в `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Вручную испускает событие изменения без изменения объекта.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Для элемента массива передайте строку с голым индексом (`'2'`, а не `'[2]'`); внутри она оборачивается как `[2]`.

Полезно для пользовательских сценариев изменения или синхронизации внешнего состояния.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Создаёт событие изменения, которое испустил бы `ERO.emit`, без испускания.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Ни один слушатель не запускается, и объект не изменяется. `oldValue` / `newValue` — переданные значения, а не считанные из объекта.

---

### `ERO.isReactiveRoot(obj)`

Type guard для `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Type guard для любого реактивного объекта (корневого или вложенного).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Получает корневой реактивный объект из любого вложенного потомка.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Получает родителя. Возвращает `undefined`, если obj — корень.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Абсолютный путь от корня до этого объекта.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Сегмент пути от родителя до этого объекта.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Разрешает абсолютный путь. Поддерживает относительный обход.

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

Получает значение. Работает как с обычными, так и с реактивными объектами. Для реактивных объектов поддерживает относительные/абсолютные пути.

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

Устанавливает значение. Запускает события для реактивных объектов. Автоматически создаёт промежуточные пути.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

С относительными путями:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Устанавливает значение без запуска событий. Работает напрямую с нижележащим обычным объектом. `mode` по умолчанию равен `mute-all`:

- `mute-all` (по умолчанию): никаких событий изменения
- `mute-leaf`: без событий только для листа; создание промежуточного пути запускает события
- `loud`: испускает все события изменения, как `ERO.setValue`

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

Разворачивает объект. Возвращает обычный JavaScript-объект без прокси.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Создаёт заглушку реактивного объекта, которая логирует ошибки при любом обращении. Полезно для тестирования или состояний-заглушек.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Как `pathOf`, но возвращает `undefined` для входа null/undefined (без исключения).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` и `ERO.loosePathOf()` также доступны на фасаде; `loosePathOf` возвращает `undefined` вместо исключения при отсутствующем входе.

---

## Ошибки и исключения слушателей

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` выбрасывают исключение для нереактивной цели: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` или `Cannot expose a non-reactive object value.`
- Во время рассылки исключение слушателя перехватывается и сообщается через `console.error`; последующие слушатели всё равно выполняются.
- `set` / `setValue` удаляют свойство объекта, когда последний сегмент пути получает `null` или `undefined`. Для индекса массива ячейка вместо этого устанавливается в `null`.
- Запись того же значения, удаление отсутствующего ключа и установка `length` в текущее значение беззвучны (без события).
- Присваивание реактивного объекта другому реактивному объекту сохраняет его развёрнутую цель; `reactive(existingReactive)` сначала разворачивает. `indexOf` / `lastIndexOf` / `includes` на реактивных массивах автоматически разворачивают искомое значение.
