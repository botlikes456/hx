# 如果数据就是状态，页面就是 DSL，整个技术栈都为 AI 而设计会怎样？

*不再复制 useState，不再用 useEffect 同步，不再折腾 useRef。只需要响应式模型、自动绑定、页面 DSL，以及一套 AI agent 读得懂的统一词汇。*

*同时发布于 [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad)。*

React 组件库已经有很多了。有些设计精美，有些拥有上百个组件，有些提供了你能想到的每一种无障碍原语。再做一个新的，理由不能只是“现有那些不合我们的口味”。

HX 对这个问题的回答是：**数据就是状态，页面就是 DSL。** 它存在的理由只有一个——**大多数 React 组件库都把最难的部分留给了应用。**

它们给了你按钮、输入框、表格和对话框。接下来应用必须自己决定数据放在哪里、表单字段如何到达数据、校验消息如何到达字段、禁用按钮如何知道表单无效、表格和表单如何保持同步，以及如何避免整件事变成一堆 `useState`、`onChange` 和 `useEffect` 钩子。企业级 React 应用的时间大多花在这层胶水代码上，大多数 bug 也出在这里。

HX 对这个问题给出了自己的立场，而不是把它留给应用。它不仅是一组控件，而是一套由四个相互关联的理念组成的小型技术栈：

1. **响应式模型（Reactive Model）** — 一个与框架无关、带路径寻址变更事件的数据层。
2. **自动绑定（Auto Binding）** — 组件通过 `$model` 与 `$field` 读写模型。
3. **无状态 React（Stateless React）** — 业务状态存在于模型中，而非组件中。
4. **DSL 化（DSLilize）** — 整个页面都可以描述为一棵可读的数据树。

这四个理念正是这个库存在的理由，其余一切都由此而来——包括面向 AI 的层：因为页面是一棵带有已发布、经过测试的词汇表的数据树，人或 agent 可以依照同一份契约去生成和校验它。它们也改变了企业团队的协作方式：设计师或业务分析师可以先描述页面，程序员之后在同一棵树上就地深化，而无需重写。

## 胶水代码问题

这是典型的 React 表单——每个 React 开发者都写过上百遍的模式：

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

一开始规模很小。后来你加了一个表单库来处理校验，加了一个共享 store 来同步两个面板，加了派生状态或 `useEffect` 在字段为空时禁用按钮，加了表格行数据的副本，还加了一个必须记住每个字段的重置操作。每一份状态副本，都是值可能发生偏差的又一个地方。

这并不是在批评 React。React 的受控组件模型简单且可预测。但这意味着每一个构建在它之上的组件库，都必须把同一套接线问题再交还给应用。

HX 在数据层解决了这个问题。

## 01 — 响应式模型

`@hxbl/data` 是一个基于代理的响应式模型，带有**路径寻址的变更事件**。你创建一个普通对象，用 `reactive()` 包起来，然后像普通 JavaScript 一样修改它：

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

事件携带路径（`customer.name` 或 `items.[0].quantity`）、旧值和新值。通配符同样可用：`customer.*` 监听整个子树，`*` 监听一切。数组也是响应式的，因此 `push`、`splice`、`sort` 等操作都会发出变更。

这一层完全不涉及 React state。模型是一个可变存储，你可以从任何地方同步读取它——事件处理器、校验函数、服务、测试——无需向 React 询问当前值。

## 02 — 自动绑定

组件直接绑定到这个模型：

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

不需要编写 `value` / `onChange` 配对。在输入框中输入会通过代理写入，所有订阅该路径的组件都会更新——无论它在输入框旁边、另一个标签页、表格单元格，还是依赖它的工具栏中。不需要共享 context、事件总线或父级重渲染；跨组件同步直接来自模型的事件系统。

`$model` 还会**沿树向下继承**。在容器上设置一次，后代只需要 `$field`：

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

响应式状态也属于同一套绑定机制。`$visible`、`$disabled` 和 `$readonly` 接受布尔值、函数，或一个 `{on, handle}` 监视器，在被监视路径变化时重新求值。按钮可以依赖 `customer.name` 非空；当 `order.locked` 翻转时，字段可以变为只读。校验通过 `$check` 声明，并运行在同一响应式模型之上。

最终结果是：一个模型、一种绑定方式，中间没有接线层。

## 03 — 无状态 React

这是人们通常容易误解的理念，所以值得说清楚：**数据就是状态。**

“无状态 React”并不意味着 React 应用完全没有状态。它意味着**业务状态不活在组件状态里**。模型持有它。组件只是小型的渲染器，订阅它们显示的路径，写入它们编辑的路径。React 的 `useState` 只保留给纯 UI 关注点，比如打开一个弹窗或悬停在某一行上。

这会带来实际影响：

- 表单不持有正在编辑记录的副本。
- 表格不持有它渲染的行的副本。
- 工具栏不需要把 props 穿透四层，只为知道表单是否有效。
- 重置是对模型的一次修改，而不是遍历每个组件的局部状态。

这个库依然正常使用 React：它就是普通的 React 18/19 组件，由 React 渲染，在实现需要时使用 hooks 和 context。区别在于事实来源放在哪里。React 的渲染模型没有改变；组件显式订阅路径，只在它们关心的路径变化时更新。

这也让模型易于测试。你可以修改模型、调用校验器并断言结果，无需挂载组件树。

## 04 — DSL 化

如果数据就是状态，下一个问题就很自然：为什么页面本身要手写 JSX？

HX 发布了第二个包 `@hxbl/page`，它把页面描述为一棵**可读的纯数据树**。页面看起来就像页面：

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

你从组件库中已经熟悉的那些名字——`$model`、`$field`、`$visible`、`$disabled`、`$check`、`$change`——在树这一层同样有效。构造函数返回普通对象，自身从不渲染任何内容。运行时校验这棵树，并通过同样真实的 `@hxbl/components` 组件渲染它。

“DSL 化”是我们用来描述这件事的动词：把一个页面变成可读、可序列化的描述。它仍然是 TypeScript，仍然由编译器检查，底层仍然是 React——但组合层是数据。

为什么这很重要？

- **页面读起来就像结果。** 布局、字段、表格和操作都在一棵缩进的树中可见，而不是分散在多个组件文件里。
- **整个页面共享一个模型。** 绑定、校验、响应式状态和操作都从根节点继承。
- **它可以作为数据被检查。** 因为树是普通对象，工具可以遍历它、校验它或生成它。
- **它被设计为可供工具读取。** 因为树是纯数据，它可以被检查、校验、序列化或生成——包括由 AI agent 完成。下一节会解释具体如何运作。

我们并不主张每个应用都必须用树来编写页面。`@hxbl/components` 仍然是一个普通的 React 组件库，DSL 也提供了逃生舱（`hxc` / `rc`）以使用任何 React 组件或原生标签。但对于表单密集、表格密集的企业级页面，把页面描述为数据能再少一层胶水。

## 从设计师或业务分析师到上线，无需重写

企业软件团队中最昂贵的一次交接之一，发生在理解业务页面的人与实现它的人之间。

业务分析师或设计师知道订单界面应该包含什么：哪些字段属于一组，哪些在提交后只读，表格如何放在表单下方，哪个操作会打开确认对话框，客户名称太短时显示什么校验消息。他们把这些写在工单、Figma 画板、表格或会议里。然后开发者把它翻译成 React：组件树、状态、处理器、校验、浮层。需求变了，Figma 画板变了，工单更新了——React 实现又要再翻译一次。每一次翻译都会丢失细节，而关心业务规则的人无法读懂规则所在的代码。

HX 改变了这次交接的媒介。

因为页面是一棵由有文档的节点组成的普通树，设计师或业务分析师可以直接描述它——手写、编辑一份设计 JSON 产物，或者让阅读已发布词汇表的 AI 助手协助。他们使用的概念与实现完全一致：`flex.vertical`、`grid.c12`、带 `$label` 的 `input`、带列定义的 `table`、`$events` 打开对话框的 `button`。结果不是稍后必须重写的原型图，而是一份可读的页面描述，已经表达了结构、标签、布局和交互意图。

然后程序员拿过同一棵树，就地深化它：

- 绑定根 `$model` 并添加 `$field` 路径；
- 添加 `$check` 校验、`$visible` / `$disabled` / `$readonly` 规则以及 `$change` 监视器；
- 通过 `$events` 和 `context` API（`overlay`、`checks`、`language`、`theme`）挂接真实事件处理器；
- 把占位选项替换为动态数据源，接入分页，连接浮层与 toast；
- 在需要自定义 React 组件的地方添加 `hxc` / `rc` 逃生舱。

两个阶段之间不会丢弃任何东西。“业务分析师的描述”与“生产页面”之间的差异就是业务逻辑本身——绑定、校验、处理器、数据——而不是从视觉产物到另一种编程模型的重写。程序员完成后，设计师仍然能读懂这棵树。业务分析师可以审查自己要求的规则是否确实落在预期位置。需求变更时，改动发生在一个可读的地方，而 `validatePage(tree)` 会在任何人打开浏览器之前，用精确的节点路径报告结构错误。

这种分工并不是要取代设计师或开发者。设计师仍然负责视觉设计、交互细节和设计系统；开发者仍然负责架构、数据流、性能和产品质量。消失的是“页面的意义”与“页面本身”之间那条有损的翻译层。页面树同时是两者。这正是许多企业团队缺少的东西：一份共享的、可执行的界面描述，能够跨越从业务语言到生产代码的交接。

## 为 AI 而设计

很多库现在都在加“AI 支持”，但往往只是一层薄包装：一段 prompt、一个文档页，或许还有一个 MCP server。HX 把 AI agent 当作同一架构的一等消费者，因为上面四个理念已经产生了 agent 特别擅长处理的东西：**一套有限的词汇表，以及一棵可以在渲染前校验的数据树。**

面向 AI 的层以单个 JSON 资产的形式随 `@hxbl/page` 发布，导出路径为 `@hxbl/page/ai/vocabulary.json`。它不是事后生成的文档散文；它是测试所校验的契约。它包含：

- **`nodes`** — 每个页面节点及其确切的工厂、字段、类型、默认值、校验规则和内容规则。
- **`guide`** — 如何读取这棵树：节点形状、DOM 分组、`$model` 传递、浮层模板与引用。
- **`patterns`** — 按任务组织的方法（“当你需要 X 时，这样组合节点”），包括从用户请求到已验证页面的端到端流程：校准受众，带默认值提出澄清问题，先写结构化的设计 JSON，推导 ERO 模型和页面树，覆盖加载/空/错误状态与无障碍，然后在浏览器中可视化验证渲染结果。
- **`reference`** — 精确的查找资料：token、间距度量、栅格规则、字段语义、数据模型规则、i18n、主题、运行时行为以及原生宿主 API。
- **`page_examples`** — 完整示例，为列表、详情/编辑、创建表单和仪表板页面提供结构化设计 JSON 与经过校验的页面 DSL 配对。
- **`skill_materialization`** — 将 patterns 与 reference 条目转化为宿主项目 skills 的指南。

除此之外，该包还附带一份 `AGENTS.md` 清单，告诉 agent 先读词汇表，列出最容易出错的陷阱（`gridColumnSpan` 只能用于直接栅格子节点、模型驱动的 `$visible`/`$disabled` 需要监视器对象、日期/时间 `valueFormat` 规则、`hxc` 与 `rc` 的区别等），并说明如何验证页面。

为什么这比给 agent 一个庞大的组件库然后祈祷有效？

1. **语法是封闭且明确的。** agent 不必猜 prop 是 `paddingY` 还是 `paddingT`，值是 token 还是像素数字，或者哪些 `data-hx-*` 属性由库管理。词汇表列出了每个节点可接受的字段和有效值。
2. **页面可序列化。** 因为页面是普通对象的树，agent 可以产出结构化设计 JSON，再把它变成页面树、校验它，并解释自己的选择。屏幕上的形状与数据中的形状保持一致。
3. **错误是结构化的，而不是异常。** `validatePage(tree)` 返回一个收集器，其 `.result()` 产出 `{valid, errors}`；当树无效时，`renderPage` / `renderRoot` 会渲染一份带编号的 `Path=..., Message=...` 列表，而不是留给 agent 一块空白屏幕或一堆堆栈。生产环境之外默认开启校验，也可以显式切换。
4. **运行时会引导 agent 回到事实来源。** 每次校验或渲染都会输出一条仅开发环境可见的指引消息，指向词汇表和 agent 指南（可通过 `configHxPageAiGuidance` 配置），这样 agent 可以从失败的页面中发现契约，而不是去搜索互联网。
5. **词汇表经过测试，而不是一厢情愿。** `test/ai-spec.test.ts` 断言字段表、共享字段和 DOM 分组与运行时节点保持同步，且每个 pattern 都格式正确。验收标准是明确的：agent 必须能正确使用每个节点、发现原生能力、无需试错地布局页面，并仅凭 `vocabulary.json` 遵循交付流程。

绑定也朝同一个方向工作。`$model` 和 `$field` 是承载普通对象路径的字符串（`order.customer`、`items.[0].quantity`），因此 agent 可以用普通 JSON 操作读写同一个模型，而每个绑定到路径的组件都会自行更新。跨 `@hxbl/components`、`@hxbl/data` 和 `@hxbl/page` 的共享词汇意味着 agent 学一次规则，就能把它应用于输入框、表格、选择器、布局容器和浮层。

这并不意味着 HX 页面是“AI 生成的”，也不意味着 agent 取代开发者。它意味着这个库暴露了一份机器可读的契约、确定性的校验和少量可组合的原语，而不是把行为隐藏在隐式的组件约定中。对于阅读陌生代码库的人来说，这同样有用——让 agent 正确构建页面的同一套词汇，也让页面树对新同事而言可读。

## 样式不再纠缠

React 状态并不是组件库制造摩擦的唯一地方。样式是另一个。

HX 不使用 CSS-in-JS。组件渲染普通 DOM，并通过 `data-hx-*` 属性暴露其样式表面：

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

悬停、聚焦、激活、禁用和选中这类状态也是属性，因此 CSS 可以原生地响应状态——同一条规则同时覆盖鼠标聚焦和键盘聚焦。

还有两个决定让覆盖样式变得乏味：

- **插槽自定义属性。** 每个视觉值都是一个 `--hx-*` 自定义属性。重新定制样式通常意味着重定义某个 token 或插槽（`--hx-button-font-family`、`--hx-bg-color-this-default`），而不是与优先级链搏斗。
- **单一级联层。** 每个 HX 样式表都位于 `@layer hx` 中。无论优先级如何，未分层的应用 CSS 总是胜出——不需要 `!important`，不需要 `:where()` 技巧，也不需要代码生成时期的军备竞赛。

这个库也只重置属于自己的东西：`box-sizing` 和 `position: relative` 限定在 `[data-hx-root]` / `[data-hx-portal-root]` 下，而 `html` / `body` 重置是可选的。把 HX 放进现有应用，不会悄悄改变宿主页面的盒模型。

这些选择本身就是 API 的一部分。如果你更喜欢 `sx` props 和运行时样式对象，HX 会显得有主见且偏底层。如果你更喜欢能在 devtools 里读懂的、可预测的 CSS，它会让你松一口气。

## 箱子里有什么

这套技术栈目前发布三个包：

- **`@hxbl/data`** — 带路径寻址变更事件、无运行时依赖的响应式模型。
- **`@hxbl/components`** — React 组件：输入框与格式化输入、复选框与单选按钮、选择器、多日历日期时间选择器、按钮与操作栏、布局原语、面板、标签页、表格与分页、浮层（对话框、抽屉、提示、toast、弹出层）、上传、工具提示、hooks 与工具函数。约 35 个组件，全部使用相同的 prop 词汇、`data-hx-*` 属性和级联层。
- **`@hxbl/page`** — 页面 DSL、运行时校验、浮层与布局构造函数，以及 AI 词汇表。

有几项特性值得特别一提：

- **多日历日期时间选择器。** 除了公历，选择器还支持日历提供者，例如日本年号、佛历、中国农历、希伯来历、埃塞俄比亚历、伊斯兰历和波斯历，并支持按日历定制的标题、月份名和纪元处理。每个提供者都需要显式启用，键盘与指针导航共享同一个高亮状态，因此鼠标不会拥有键盘不具备的交互路径。
- **绑定到模型的表格。** 行数组、列定义和单元格通过输入框相同的 `$field` 机制绑定。在表单中编辑字段并在另一个面板或表格中显示它，不需要任何同步代码。
- **类型化设计 token。** Props 使用 token 联合类型（`paddingX="md"`、`color="primary"`、`borderRadius="md"`），与 CSS 自定义属性一一对应。临时的像素值通过 `style` 传入，而不是 token API。
- **提供者作用域的事件通道。** 弹出层、选择器、日期选择器、上传和操作在内部通过作用域事件发射器通信，而不是把状态提升到根提供者。

## 权衡

HX 不是受控组件库的即插即用替代品，也不想成为。采用它意味着接受它的观点：

- **模型是有主见的。** HX 自带数据层和绑定风格。如果你的应用已经有一个你喜爱的状态容器，HX 不会像表单库那样接入它。
- **模型活在 React 渲染周期之外。** 修改模型本身不会导致树重渲染；组件显式订阅路径。这让更新更加精准、逻辑更容易测试，但与 `useState` 是不同的一套心智模型。
- **CSS 是 API 的一部分。** 重新定制样式意味着针对有文档的属性和自定义属性编写 CSS。没有可以退而求其次的 JavaScript 样式 prop。
- **生态尚年轻。** HX 目前是 0.1.x 版本。组件面已经相当可观，但社区和第三方集成仍在形成中。
- **它是一套完整技术栈，不是控件包。** 四个理念结合在一起比分开更有用。如果你只需要一个按钮，更大的生态可能是更好的选择。

采用前也值得读一下许可证：非商业使用按 MIT 条款授权，商业使用则要求按项目免费注册与认证。商业注册是免费的；具体条款见仓库的 `LICENSE`。

## 它适合谁？

HX 面向在 React 中编写数据密集型内部应用的团队：订单管理、后台表单、可配置表格、多步工作流，以及结合模型、校验、操作和浮层的页面。它也是一次实验：当数据层、绑定契约和页面描述被放在一起设计，而不是分别塞进三个独立的库时，组件库会变成什么样子。

它也面向那些需要设计师、业务分析师和开发者共同处理同一个企业页面的团队：页面树三人都能读懂，开发者可以在业务分析师或设计师描述的基础上深化，而不是从截图重新开始。

如果你曾为了表单编辑而把一条记录复制进 React state，曾写过一个 `useEffect` 来根据字段禁用按钮，或者曾为重新定制第三方组件样式而与 `!important` 搏斗，HX 值得一看。

## 链接

- **官网：** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **文档：** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook（组件）：** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook（页面 DSL）：** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub：** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm：** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
