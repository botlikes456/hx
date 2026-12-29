# Основные концепции

## Реактивные объекты

**Реактивный объект** — это JavaScript-объект, обёрнутый в `Proxy`. Любое чтение/запись свойства перехватывается и отслеживается, что обеспечивает автоматическое обнаружение изменений.

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### Корень и вложенные объекты

- **ReactiveRoot** — объект верхнего уровня, созданный `reactive()`. Имеет полный API: запуск событий, слушатели изменений.
- **ReactiveObject** — любой вложенный объект или массив. Делегирует операции своему корню.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Идентичность прокси

Корневой объект — стабильная ссылка, но **каждое чтение вложенного объекта или массива возвращает новую обёртку прокси**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Поэтому значения объектов и массивов никогда не равны по ссылке при разных чтениях; только примитивные значения сравниваются как равные через `===`. Никогда не полагайтесь на идентичность ссылок для вложенных объектов или массивов — никаких сравнений `===`, никаких ключей `WeakMap`, никакого сохранения вложенного прокси с ожиданием, что последующее чтение вернёт ту же обёртку. Идентичность вложенного значения — это его **строка пути** (`user.address.city`, `items.[0]`), а не объектная ссылка.

Чтобы определить, являются ли два вложенных значения одним и тем же **объектом**, разверните оба и сравните — ссылка необработанной цели **действительно** стабильна:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` тоже отвечает на вопрос «тот же объект», **при условии, что оба значения взяты из одного корня** — внутри одного корня путь соответствует ровно одному значению. Между разными корнями одинаковые пути ничего не значат — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` равно `true` для двух совершенно разных объектов. Для сравнения между корнями сравнивайте и сами корни (корень — стабильная ссылка):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Стабильная необработанная ссылка — это также и причина, и условие, когда вам нужен `revoke` (следующий раздел): используйте его всегда, когда требуется объект, равный по ссылке, — ключи `WeakMap`, кэши мемоизации, дедупликация или передача данных в нереактивный код. Компромисс: развёрнутый объект отключён от системы событий, поэтому записи в него больше не испускают события — вызывайте revoke для сравнения и выхода из реактивного мира, а не для изменения данных, которые вы всё ещё хотите отслеживать.

### Отзыв (revoke)

Разворачивает реактивный объект обратно в обычный JavaScript:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## События изменений

Каждое изменение, которое действительно меняет хранимое значение, запускает `ValueChangedEvent` с полным контекстом. Записи того же значения, удаление отсутствующего ключа и установка `length` массива в текущее значение происходят молча:

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### Правила сопоставления путей

Четыре режима прослушивания:

| Шаблон | Совпадения |
|---------|---------|
| `*` | Всё во всём реактивном дереве |
| `path.*` | Любой потомок `path` (но не замена самого `path`) |
| `a.*.b` | `b` на любом отдельном сегменте `a` |
| `path` | Только точное совпадение |

Сегмент `*` совпадает ровно с одним сегментом (включая индексы массивов), когда за ним следует другой сегмент, и совпадает со всем поддеревом, когда он последний. Рекурсивного шаблона `**` нет.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`*` в середине `items.*.name` совпадает с любым элементом массива, поэтому срабатывает для `items.[0].name`, `items.[1].name` и так далее. Обратите внимание: `items.*` (в конце) означает всё поддерево, а `items.*.name` — один сегмент плюс `name`.

`.` и `*` — зарезервированные символы: имя свойства, содержащее `.`, разбивается на несколько сегментов пути, а свойство с именем `*` трактуется как шаблон, поэтому ни то ни другое нельзя адресовать как литеральное свойство через нотацию путей.

Свойство с именем буквально `*` всё равно испускает события: его изменение доставляется один раз слушателям с шаблонами (диспетчер дедуплицирует ветви точного сегмента и шаблона).

### Изменения массивов

Мутации массивов (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) обнаруживаются автоматически:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Метод мутации запускает ОДНО событие уровня массива, у которого `pathToRoot` равен `items`. `oldValue` — это неглубокая копия, снятая в момент изменения (единственный способ запечатлеть состояние массива до мутации на месте), а `newValue` — **живая ссылка на текущий массив**: это значение, которое вы прочитали бы сейчас, поэтому последующие мутации в нём отражаются. Снимите снимок `event.newValue` самостоятельно (например, `slice()`), когда вам нужно сохранить историческое состояние. Дублирующее событие `length` подавляется. Завершающий шаблон вроде `items.*` требует дочернего сегмента, поэтому он **не** получает эти события уровня массива — слушайте `items`. Прямое присваивание по индексу срабатывает на `items.[index]`. Установка `items.length = n` запускает одно событие уровня массива с тем же контрактом: `oldValue` — копия, `newValue` — живая ссылка.

## Подробно о ValueChangedEvent

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## Режимы тишины

Управляют тем, испускаются ли события изменений:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Режим | Поведение |
|------|----------|
| `loud` | Все события испускаются как обычно; передайте его явно, поскольку `setValueSilent` по умолчанию использует `mute-all` |
| `mute-all` | Во время всей операции события не испускаются |
| `mute-leaf` | Молчит только финальная запись; создание промежуточных путей по-прежнему испускает события |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
