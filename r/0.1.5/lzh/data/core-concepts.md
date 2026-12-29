# 要义

## 响应式对象

**响应式对象**者，裹于 `Proxy` 之 JavaScript 对象也。凡属性之读写皆被拦截而跟踪，故能自动觉察其变。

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

- **ReactiveRoot** —— `reactive()` 所造之顶对象。具全 API：事件之发、变更之听。
- **ReactiveObject** —— 任一嵌套对象或数组。以操作委于其根。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### 代理之标识

根对象为稳定之引用，然**每读一嵌套对象或数组，皆返一新代理之裹**：

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

故对象与数组之值，跨读必不引用相等；惟原始值可用 `===` 相比。嵌套对象或数组，切勿恃引用之标识——不作 `===` 之较，不用为 `WeakMap` 之键，不存一嵌套代理而望后读返同一之裹。嵌套值之标识，乃其**路径之字符串**（`user.address.city`、`items.[0]`），非其对象之引用。

欲断两嵌套值是否为同一**对象**，则解二者而比之——其裸目标之引用**固**稳定：

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` 亦可答「同一对象」之问，**惟二者皆出于同一根**——一根之内，一路径恰映射一值。跨根则同路径无义——`ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` 于两全然不同之对象亦为 `true`。欲跨根相较，则并较其根（根本身为稳定之引用）：

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

裸引用之稳定，正为汝需 `revoke` 之所以与所宜（见下节）：凡须引用相等之对象处用之——`WeakMap` 之键、记忆化之缓存、去重，或以数据授非响应式之代码。其取舍：所解之对象离于事件系统，故写之不复发事件——revoke 用较、用离响应式之域，不宜用于仍欲跟踪之数据。

### 去代理

解响应式对象复为纯 JavaScript：

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## 变更事件

凡实改所储之值者，皆发一 `ValueChangedEvent`，具全上下文。同值之写、删本无之键、置数组 `length` 为其现值，皆静默：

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

### 路径相合之则

听法有四：

| 式 | 所合 |
|---------|---------|
| `*` | 全响应式树之一切 |
| `path.*` | `path` 之任一后裔（然不含 `path` 本身之替换） |
| `a.*.b` | `a` 任一单段上之 `b` |
| `path` | 惟精确相合 |

`*` 段若后接他段，则恰合一段（含数组下标）；若为末段，则合全子树。无递归之 `**` 式。

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`items.*.name` 中之 `*`，合任一数组元素，故于 `items.[0].name`、`items.[1].name` 等皆发。注意：`items.*`（末位）意为全子树，而 `items.*.name` 意为一单段加 `name`。

`.` 与 `*` 为保留字符：名含 `.` 之属性，被析为数路径段；名为 `*` 之属性，被视为通配，故二者皆不可以路径记法作字面属性而指。

字面名为 `*` 之属性，仍发事件：其变一次送于通配听者（分发之时，精确段与通配二支去重）。

### 数组之变

数组之变（`push`、`pop`、`shift`、`unshift`、`splice`、`sort`、`reverse`、`fill`、`copyWithin`）皆自动察觉：

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

变之法，发一数组级事件，其 `pathToRoot` 为 `items`。`oldValue` 为变时所取之浅副本——此乃就地变前数组状貌之唯一所获——而 `newValue` 为**当前数组之活引用**：即此时所读之值，故后之变皆映于其中。若须存历史之态，当自为 `event.newValue` 之快照（如 `slice()`）。重复之 `length` 事件被抑。末位通配如 `items.*` 须有子段，故**不**受此数组级事件——当听 `items`。径以下标赋值，则于 `items.[index]` 发。置 `items.length = n`，发一数组级事件，其 `oldValue` 副本 / `newValue` 活引用之约同前。

## ValueChangedEvent 详说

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

## 静默之式

制变更事件之发否：

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| 式 | 行 |
|------|----------|
| `loud` | 诸事件如常而发；须显式传之，因 `setValueSilent` 默认 `mute-all` |
| `mute-all` | 全操作皆不发事件 |
| `mute-leaf` | 惟末写静默；中间路径之创建仍发 |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
