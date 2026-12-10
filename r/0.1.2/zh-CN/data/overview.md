# @hxbl/data

面向 TypeScript 的基于代理的响应式数据管理。零依赖、可 tree-shake、完整类型安全。

## 核心特性

- **嵌套响应式** — 对象和数组会自动被代理包装
- **基于路径的变更追踪** — 使用点号记法路径订阅任意深度的变更
- **通配符监听** — 匹配所有变更（`*`）、某个分支子树（`user.*`），或任意单个段（`items.*.name`）
- **层级导航** — 在响应式树中向上／向下遍历：父级、根、路径解析
- **撤销** — 将响应式对象解包回普通 JavaScript
- **类型化路径工具** — 安全的深层 `get`/`set`，具备完整类型推断

## 安装

```bash
pnpm add @hxbl/data
```

## 快速示例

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

## API 映射

| 类别 | API | 描述 |
|----------|-----|-------------|
| 创建 | `reactive()` | 创建响应式根对象（数组必须作为嵌套属性，不能作为根） |
| 监听 | `ERO.on()` | 订阅变更 |
| | `ERO.off()` | 取消订阅 |
| | `ERO.emit()` | 手动触发变更事件 |
| | `ERO.changeEventOf()` | 构建变更事件而不触发 |
| 检查 | `ERO.isReactiveRoot()` | 判断对象是否为响应式根 |
| | `ERO.isReactiveObject()` | 判断对象是否为响应式 |
| 导航 | `ERO.rootOf()` | 从任意嵌套对象获取根 |
| | `ERO.parentOf()` | 获取父级 |
| | `ERO.pathOf()` | 在任意节点间解析路径 |
| | `ERO.pathToRoot()` | 获取从根开始的绝对路径 |
| | `ERO.pathToParent()` | 获取从父级到该节点的路径段 |
| | `ERO.loosePathOf()` | 类似 `pathOf`，但对 null 输入返回 `undefined` |
| 值访问 | `ERO.getValue()` | 获取路径处的值（普通对象或响应式对象） |
| | `ERO.setValue()` | 设置路径处的值（触发事件） |
| | `ERO.setValueSilent()` | 设置值但不触发事件 |
| 撤销 | `ERO.revoke()` | 解包响应式对象 → 普通对象 |
| 工具 | `ERO.fake()` | 创建桩响应式对象 |
| | `get()` / `set()` | 底层路径遍历 |
| | `parsePath()` | 将 `"a.b.[0].c"` 解析为多个段 |
| | `EventEmitter` | 独立发布／订阅 |
