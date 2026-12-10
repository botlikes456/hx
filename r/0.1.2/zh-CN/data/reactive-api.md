# 响应式 API 参考

## `reactive(target, options?)`

创建响应式根对象。返回一个代理，任何嵌套修改都会触发变更事件。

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

根必须是对象。传入数组会抛出 `Error('Root cannot be an array.')`；数组作为嵌套属性受支持（`reactive({ items: [] })`）。

### 选项

`ReactiveOptions` 目前为空，保留用于未来扩展。要监听变更，请使用 `ERO.on(state, '*', listener)`；没有 `onChanged` 回调选项。

---

## `ERO` — ExposedReactiveObject

`ERO` 是提供公共 API 的单例静态类。所有方法均为静态。

```
import { ERO } from '@hxbl/data';
```

---

## 路径记法

值路径和事件模式共用相同的点号／方括号格式：

| 记法 | 示例 | 使用方 | 含义 |
|----------|---------|---------|---------|
| 点号路径 | `user.address.city` | 全部 | 嵌套属性访问 |
| 数组索引 | `items.[0].name` | 全部 | 单个数组元素；嵌套数组可串联 |
| 相对路径 | `address.city` | `pathOf`、`getValue`、`setValue`、`setValueSilent` | 相对于给定对象 |
| 点号相对路径 | `./city`、`../name`、`../../age` | 同上 | `./` 从对象向下深入，`../` 移动到其父级 |
| 绝对路径 | `/user.name` | 同上 | 从根开始；仅前导 `/` 特殊，各段仍使用 `.` |
| 全局通配符 | `*` | `on`、`off`、`emit` | 每次变更 |
| 子树通配符 | `user.*` | 同上 | `user` 的任意后代，不包括 `user` 本身 |
| 中间通配符 | `items.*.name` | 同上 | `items` 任意单个段上的 `name` |
| 前导通配符 | `*.name` | 同上 | 任意根属性上的 `name` |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

通配符仅是 `ERO.on` / `off` / `emit` 的模式；`get`、`set`、`getValue`、`setValue` 和 `pathOf` 会将 `*` 视为字面段名。`.` 和 `*` 是保留字符，因此名称包含 `.` 或等于 `*` 的属性无法通过路径记法寻址。

---

### `ERO.on(obj, path, listener)`

订阅路径处的变更。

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

当 `*` 段后面还有另一个段时，它精确匹配一个段（包括数组索引），例如 `items.*.name`。尾随的 `*` 匹配整棵子树，例如 `user.*`。`.` 和 `*` 是保留字符，因此名称包含 `.` 或等于 `*` 的属性无法作为字面路径段寻址。

回调接收完整的 `ValueChangedEvent`。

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

路径必须与传给 `ERO.on()` 的完全一致。

---

### `ERO.emit(obj, key, oldValue, newValue)`

在不修改对象的情况下手动触发变更事件。

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

对于数组元素，传入裸索引字符串（`'2'`，而非 `'[2]'`）；内部会将其包装为 `[2]`。

适用于自定义变更模式或外部状态同步。

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

构建 `ERO.emit` 将要触发的变更事件，但不触发它。

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

不会运行任何监听器，对象也不会被修改。`oldValue` / `newValue` 是给定的值，而不是从对象读取的。

---

### `ERO.isReactiveRoot(obj)`

`ReactiveRoot` 的类型守卫。

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

任意响应式对象（根或嵌套）的类型守卫。

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

从任意嵌套后代获取根响应式对象。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

获取父级。若 obj 是根，返回 `undefined`。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

从根到该对象的绝对路径。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

从父级到该对象的路径段。

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

解析绝对路径。支持相对遍历。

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

获取值。对普通对象和响应式对象均有效。对于响应式对象，支持相对／绝对路径。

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

设置值。在响应式对象上触发事件。自动创建中间路径。

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

配合相对路径：

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

设置值而不触发事件。直接作用于底层普通对象。`mode` 默认为 `mute-all`：

- `mute-all`（默认）：完全不触发变更事件
- `mute-leaf`：仅叶子静默；中间路径的创建会触发
- `loud`：触发所有变更事件，与 `ERO.setValue` 相同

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

解包。返回不带代理的普通 JavaScript 对象。

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

创建一个桩响应式对象，任何访问都会记录错误。适用于测试或占位状态。

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

类似 `pathOf`，但对 null/undefined 输入返回 `undefined`（不抛错）。

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` 和 `ERO.loosePathOf()` 也可在 facade 上使用；对于缺失的输入，`loosePathOf` 返回 `undefined` 而不是抛错。

---

## 错误与监听器异常

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` 对非响应式目标会抛错：`Cannot expose a null or undefined value.`、`Cannot expose a non-object value.` 或 `Cannot expose a non-reactive object value.`
- 分发期间，抛出异常的监听器会被捕获并用 `console.error` 报告；后续监听器仍会运行。
- 当最后一段路径接收到 `null` 或 `undefined` 时，`set` / `setValue` 会删除对象属性。对于数组索引，则该槽位被设为 `null`。
- 写入相同值、删除不存在的键、把 `length` 设为其当前值，均不会发出事件。
- 将响应式对象赋值到另一个响应式对象时，存储的是其解包后的目标；`reactive(existingReactive)` 会先解包。响应式数组上的 `indexOf` / `lastIndexOf` / `includes` 会自动解包被搜索的值。
