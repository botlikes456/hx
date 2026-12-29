# Утилиты путей

`@hxbl/data` предоставляет автономные функции путей (`get`, `set`, `parsePath`) и мощные утилиты типов TypeScript для типобезопасного глубокого доступа к объектам.

## `parsePath(path)`

Разбивает строку пути, разделённую точками, на сегменты.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Глубокое чтение значения. Возвращает `undefined`, если какой-либо сегмент не существует.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Типобезопасно — возвращаемый тип выводится из пути:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Глубокая запись значения. Автоматически создаёт промежуточные объекты/массивы. Изменяет объект на месте.

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

Поведение для массивов:
- Индекс за пределами → массив дополняется заполнителями `null`
- Следующий сегмент — `[N]` → создать промежуточный массив
- Следующий сегмент — свойство → создать промежуточный объект

Семантика null:
- Последний сегмент — свойство объекта, а значение — `null` / `undefined` → свойство **удаляется**
- Последний сегмент — индекс массива, а значение — `null` / `undefined` → ячейка устанавливается в `null`

## Типы уровня типов

### `ModelPath<T>`

Объединение всех допустимых строк путей для типа `T`. Обрабатывает вложенные объекты и массивы.

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

Типы массивов генерируют пути `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Получает тип значения по указанному пути. Возвращает `never` для недопустимых путей.

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

Как `PathValue`, но `P` ограничен `ModelPath<T>` — на уровне типов допускаются только допустимые пути.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Всегда `'.'`. Используется внутри условных типов.

## Использование типов с функциями

Типы уровня типов интегрируются с функциями времени выполнения:

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## Краевые случаи

### Обработка null в промежуточных узлах

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Доступ по индексу к не-массиву

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Удаление через set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
