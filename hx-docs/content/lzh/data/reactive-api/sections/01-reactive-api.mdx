# 响应式 API 考

## `reactive(target, options?)`

造一响应式根对象。返一代理，凡嵌套之改皆发变更事件。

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

根须为对象。传数组则抛 `Error('Root cannot be an array.')`；数组可作嵌套属性（`reactive({ items: [] })`）。

### 选项

`ReactiveOptions` 今为空，留备后扩。欲听变更，用 `ERO.on(state, '*', listener)`；无 `onChanged` 回调之选项。

---

## `ERO` —— ExposedReactiveObject

`ERO` 为单例静态类，供公开之 API。诸法皆静态。

```
import { ERO } from '@hxbl/data';
```

---

## 路径记法

值之路径与事件之式，共用同一之点/括号格式：

| 记法 | 例 | 所用 | 义 |
|----------|---------|---------|---------|
| 点路径 | `user.address.city` | 皆 | 嵌套属性之访问 |
| 数组下标 | `items.[0].name` | 皆 | 一数组元素；嵌套数组则连缀 |
| 相对路径 | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | 相对所予之对象 |
| 点相对 | `./city`, `../name`, `../../age` | 同上 | `./` 自对象下探，`../` 移于其父 |
| 绝对 | `/user.name` | 同上 | 自根；惟首 `/` 特殊，各段仍用 `.` |
| 全局通配 | `*` | `on`, `off`, `emit` | 一切变 |
| 子树通配 | `user.*` | 同上 | `user` 之任一后裔，不含 `user` 本身 |
| 中间通配 | `items.*.name` | 同上 | `items` 任一单段上之 `name` |
| 前导通配 | `*.name` | 同上 | 任一根属性上之 `name` |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

通配惟为 `ERO.on` / `off` / `emit` 之式；`get`、`set`、`getValue`、`setValue`、`pathOf` 皆视 `*` 为字面段名。`.` 与 `*` 为保留，故名含 `.` 或等于 `*` 之属性，不可以路径记法而指。

---

### `ERO.on(obj, path, listener)`

订阅路径处之变更。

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

`*` 段若后接他段，则恰合一段（含数组下标），如 `items.*.name`。末位 `*` 合全子树，如 `user.*`。`.` 与 `*` 为保留字符，故名含 `.` 或等于 `*` 之属性，不可以作字面路径段而指。

回调受全 `ValueChangedEvent`。

---

### `ERO.off(obj, path, listener)`

取消订阅。

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

路径须与传于 `ERO.on()` 者精确相合。

---

### `ERO.emit(obj, key, oldValue, newValue)`

手发一变更事件而不改对象。

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

若为数组元素，传裸下标字符串（`'2'`，非 `'[2]'`）；内裹为 `[2]`。

用于自定义之变式，或外间状态之同步。

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

造 `ERO.emit` 所将发之变更事件，而不发之。

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

听者不行，对象亦不改。`oldValue` / `newValue` 为所予之值，非自对象读得。

---

### `ERO.isReactiveRoot(obj)`

`ReactiveRoot` 之类型守卫。

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

任一响应式对象（根或嵌套）之类型守卫。

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

自任一嵌套后裔取根响应式对象。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

取父。若 obj 为根，则返 `undefined`。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

自根至此对象之绝对路径。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

自父至此对象之路径段。

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

解一绝对路径。支持相对之遍历。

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

取值。纯对象与响应式对象皆可。于响应式对象，支持相对/绝对路径。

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

置值。于响应式对象发事件。自动造中间路径。

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

以相对路径：

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

置值而不发事件。径作用于所裹之常对象。`mode` 默认 `mute-all`：

- `mute-all`（默认）：全无变更事件
- `mute-leaf`：惟叶静默；中间路径之创建仍发
- `loud`：发诸变更事件，同 `ERO.setValue`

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

解裹。返无代理之纯 JavaScript 对象。

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

造一桩响应式对象，凡访问皆记错误。宜于测试或占位之态。

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

类 `pathOf`，然对 null/undefined 入参返 `undefined`（不抛）。

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` 与 `ERO.loosePathOf()` 亦见于外观之上；`loosePathOf` 对缺失之入参返 `undefined` 而不抛。

---

## 错误与听者之异常

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` 于非响应式之目标皆抛：`Cannot expose a null or undefined value.`、`Cannot expose a non-object value.`，或 `Cannot expose a non-reactive object value.`
- 分发之时，抛错之听者被捕获，以 `console.error` 报之；后之听者仍行。
- `set` / `setValue` 于末路径段受 `null` 或 `undefined` 时，删对象属性。若为数组下标，则置其位为 `null`。
- 同值之写、删本无之键、置 `length` 为其现值，皆静默（无事件）。
- 以响应式对象赋入另一响应式对象，则储其所解之目标；`reactive(existingReactive)` 先解之。响应式数组上之 `indexOf` / `lastIndexOf` / `includes`，自动解所寻之值。
