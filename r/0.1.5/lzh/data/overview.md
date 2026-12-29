# @hxbl/data

为 TypeScript 而设、基于代理之响应式数据管理。零依赖，可摇树，全类型安全。

## 要略

- **嵌套响应式** —— 对象与数组自动裹于代理
- **基于路径之变更跟踪** —— 以点记法路径订阅任意深度之变
- **通配监听** —— 合一切变（`*`）、一分支子树（`user.*`），或任一单段（`items.*.name`）
- **层级导航** —— 上下行于响应式树：父、根、路径解析
- **去代理** —— 解响应式对象复为纯 JavaScript
- **类型化路径之器** —— 安全深 `get`/`set`，具全类型推断

## 安装

```bash
pnpm add @hxbl/data
```

## 速例

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## API 图

| 类 | API | 述 |
|----------|-----|-------------|
| 创建 | `reactive()` | 造响应式根对象（数组须为嵌套，不可为根） |
| 监听 | `ERO.on()` | 订阅变更 |
| | `ERO.off()` | 取消订阅 |
| | `ERO.emit()` | 手发变更事件 |
| | `ERO.changeEventOf()` | 造变更事件而不发 |
| 检视 | `ERO.isReactiveRoot()` | 验对象是否为响应式根 |
| | `ERO.isReactiveObject()` | 验对象是否响应式 |
| 导航 | `ERO.rootOf()` | 自任意嵌套对象取根 |
| | `ERO.parentOf()` | 取父 |
| | `ERO.pathOf()` | 解路径往还于任意节点 |
| | `ERO.pathToRoot()` | 取自根之绝对路径 |
| | `ERO.pathToParent()` | 取自父之路径段 |
| | `ERO.loosePathOf()` | 类 `pathOf`，然对 null 入参返 `undefined` |
| 取值 | `ERO.getValue()` | 取路径处之值（纯或响应式） |
| | `ERO.setValue()` | 置路径处之值（发事件） |
| | `ERO.setValueSilent()` | 置值而不发事件 |
| 去代理 | `ERO.revoke()` | 解响应式 → 纯对象 |
| 器用 | `ERO.fake()` | 造桩响应式对象 |
| | `get()` / `set()` | 底层路径遍历 |
| | `parsePath()` | 解 `"a.b.[0].c"` 为数段 |
| | `EventEmitter` | 独立发布/订阅 |
