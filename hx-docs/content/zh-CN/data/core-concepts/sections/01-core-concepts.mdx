# 核心概念

## 响应式对象

**响应式对象**是被 `Proxy` 包装的 JavaScript 对象。任何属性读取／写入都会被拦截并追踪，从而实现自动变更检测。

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

### 根与嵌套

- **ReactiveRoot** — 由 `reactive()` 创建的顶层对象。拥有完整 API：事件触发、变更监听器。
- **ReactiveObject** — 任何嵌套对象或数组。将操作委托给其根。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### 代理标识

根对象是稳定引用，但**每次读取嵌套对象或数组都会返回一个新的代理包装**：

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

因此，对象和数组值在多次读取之间永远不满足引用相等；只有原始值才可以用 `===` 比较相等。绝不要依赖嵌套对象或数组的引用标识——不要用 `===` 比较，不要用作 `WeakMap` 键，也不要存储一个嵌套代理并期望后续读取返回同一个包装。嵌套值的标识是其**路径字符串**（`user.address.city`、`items.[0]`），而不是它的对象引用。

要判断两个嵌套值是否为同一个**对象**，请将二者都解包后比较——原始目标的引用**是**稳定的：

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` 也能回答“是否为同一对象”的问题，**前提是两个值来自同一个根**——在同一个根内，一条路径精确映射到一个值。跨根时，相同的路径没有意义——对于两个完全不同的对象，`ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` 会得到 `true`。要跨根比较，请同时比较根（根本身是稳定引用）：

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

稳定的原始引用也正是你需要 `revoke` 的确切原因和时机（见下一节）：每当需要引用相等的对象时使用它——`WeakMap` 键、记忆化缓存、去重，或把数据交给非响应式代码。代价是：解包后的对象脱离了事件系统，因此对它的写入不再发出事件——revoke 用于比较和离开响应式世界，而不是用于修改你仍希望被追踪的数据。

### 撤销

将响应式对象解包回普通 JavaScript：

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## 变更事件

每一次真正改变已存储值的修改都会触发一个 `ValueChangedEvent`，携带完整上下文。写入相同值、删除不存在的键、把数组的 `length` 设为其当前值，都不会发出事件：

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

### 路径匹配规则

四种监听模式：

| 模式 | 匹配 |
|---------|---------|
| `*` | 整棵响应式树中的一切 |
| `path.*` | `path` 的任意后代（但不包括 `path` 本身的替换） |
| `a.*.b` | `a` 任意单个段上的 `b` |
| `path` | 仅精确匹配 |

当 `*` 段后面还有另一个段时，它精确匹配一个段（包括数组索引）；当它是最后一个段时，匹配整棵子树。不存在递归的 `**` 模式。

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`items.*.name` 中间的 `*` 匹配任意数组元素，因此会对 `items.[0].name`、`items.[1].name` 等触发。注意 `items.*`（位于末尾）表示整棵子树，而 `items.*.name` 表示一个段再加上 `name`。

`.` 和 `*` 是保留字符：名称包含 `.` 的属性会被拆分为多个路径段，名称恰好为 `*` 的属性会被视为通配符，因此两者都无法通过路径记法作为字面属性寻址。

名称字面为 `*` 的属性仍会发出事件：其变更会向通配符监听器投递一次（分发过程会对精确段分支和通配符分支去重）。

### 数组变更

数组变更方法（`push`、`pop`、`shift`、`unshift`、`splice`、`sort`、`reverse`、`fill`、`copyWithin`）会被自动检测：

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

变更方法会触发一个数组级别的事件，其 `pathToRoot` 为 `items`。`oldValue` 是变更时刻获取的浅拷贝——这是捕获数组在就地变更前模样的唯一方式——而 `newValue` 是**当前数组的实时引用**：它就是你现在读到的值，因此后续变更会反映在其中。当你需要保留历史状态时，请自行对 `event.newValue` 做快照（例如 `slice()`）。重复的 `length` 事件会被抑制。诸如 `items.*` 这样的尾随通配符需要子段，因此**不会**收到这些数组级别的事件——请改为监听 `items`。直接按索引赋值会在 `items.[index]` 触发。设置 `items.length = n` 会触发单个数组级别的事件，遵循相同的 `oldValue` 拷贝／`newValue` 实时引用约定。

## ValueChangedEvent 详解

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

## 静默模式

控制是否触发变更事件：

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| 模式 | 行为 |
|------|----------|
| `loud` | 所有事件正常触发；需显式传入，因为 `setValueSilent` 默认为 `mute-all` |
| `mute-all` | 整个操作期间不触发任何事件 |
| `mute-leaf` | 仅最后写入静默；中间路径的创建仍会触发 |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
