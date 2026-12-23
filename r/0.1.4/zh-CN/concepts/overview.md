# 为什么使用响应式数据

HX 组件不遵循受控组件模式。表单控件不是由 `value` prop 加 `onChange` 回调驱动；它直接绑定到来自 [`@hxbl/data`](/data/overview) 的可变、基于代理的模型。模型是唯一事实来源，由所有指向它的组件共享。

这是 HX 与大多数 React 组件库之间的主要架构差异，也决定了使用 HX 的应用如何编写。

## 受控组件基线

使用受控组件库时，应用在 React state 中持有表单状态。每个字段都需要一个值和一个变更处理器，关联字段还需要能相互读取和更新的处理器：

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

同一份数据常常必须提升到父级、再次向下传递、复制到表单库，并与服务器缓存保持同步。每一份副本都是值可能发生偏差的另一个地方。

## 响应式替代方案

使用 HX 时，应用持有一个响应式对象。组件按路径读取和写入它：

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

无需编写变更处理器，无需在每次按键时展开对象，也没有字段值的第二份副本。在任一输入框中输入都会更新模型；绑定到同一路径的任何其他内容都会看到新值。业务逻辑可以随时直接读取 `user.name`，而无需向 React 询问当前状态。

这一取舍是有意为之：模型存在于 React 渲染周期之外。改变它本身不会重渲染整棵树——组件会订阅它们关心的路径，详见[模型绑定](/concepts/model-binding)。
