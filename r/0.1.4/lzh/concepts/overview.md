# 响应式数据之由

HX 之组件，不循受控组件之制。表单控件非由 `value` prop 与 `onChange` 回调驱动，乃直系于 [`@hxbl/data`](/data/overview) 所出、可变更、基于代理之模型。模型者，唯一之真源也，凡指于其者，皆共之。

此乃 HX 与多数 React 组件库架构之大别，亦定用 HX 之应用书写之法。

## 受控组件之常制

用受控组件库者，表单之状态存于 React state，为应用所掌。每字段须有值与变更处理器；相关字段又须处理器相读相改：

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

同一数据，往往须提于父，复传于下，抄入表单库，又与服务器缓存相齐。每一副本，皆值可漂移之处也。

## 响应式之别途

用 HX 者，应用掌一响应式对象。组件循路径而读之写之：

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

无须书变更处理器，无须每击键而展开对象，亦无字段值之第二副本。于任一输入中键入，则模型更新；凡系于同路径者，皆见新值。业务逻辑可随时直读 `user.name`，不必问 React 以当前状态。

此取舍乃有意为之：模型居于 React 渲染循环之外。变之，树不自重渲——组件各订阅其所顾之路径，如[模型系属](/concepts/model-binding)所述。
