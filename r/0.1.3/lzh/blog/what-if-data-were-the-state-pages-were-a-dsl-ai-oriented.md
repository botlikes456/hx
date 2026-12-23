# 若数据为态，页面为式，全栈皆向 AI 而构，则何如？

*不复抄 useState，不复以 useEffect 相齐，不复以 useRef 为系。惟响应式模型、自动绑定、页面 DSL，及一统词汇，为 AI agent 所可读。*

*亦刊于 [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad)。*

React 组件库已多矣。或设计精妙，或含组件数百，或备尽无障碍之原语。更立一新者，其由不可止于“旧者不合吾意”。

HX 答此问曰：**数据为态，页面为式。** 其立也，惟为一由——**多数 React 组件库以难处归于应用。**

彼与汝以按钮、输入、表格、对话框。既而应用须自决：数据居于何处，表单字段何以达之，校验之辞何以达于字段，禁用之钮何以知表单之无效，表格与表单何以相齐，又何以不使斯事成堆 `useState`、`onChange`、`useEffect` 之钩。企业 React 应用耗其时于此胶漆之中——其 bug 亦多生于此。

HX 于此问有所主，而不付之阙如。非徒控件之属，乃四义相连之小栈也：

1. **响应式模型（Reactive Model）** — 不系于框架之数据层，以路径寻址其变更事件。
2. **自动绑定（Auto Binding）** — 组件以 `$model` 与 `$field` 读写模型。
3. **无态 React（Stateless React）** — 业务之态存于模型，不在组件。
4. **式化（DSLilize）** — 全页可述为一棵可读之数据树。

此四义者，库之所以立也。其余皆由之而生——包括向 AI 之层：页面既为数据树，附以已布之、已验之词汇，则人或 agent 可依同一契而生成、校验之。四义亦改企业分工之式：设计师或业务分析师述页面于前，程序员后于同树就地深之，无须重写。

## 胶漆之弊

此常式 React 表单也——凡 React 开发者皆写过百遍：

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

初则小矣。继而加表单库以司校验，加共用 store 以齐二面板，加派生之态或 `useEffect` 以空字段而禁用按钮，加表格行数据之副本，加重置之动作须记每字段。态之每一副本，皆值可漂移之处也。

是非责 React 也。React 受控组件之制简而可期。然凡建于其上之组件库，皆须以同一接线之难还于应用。

HX 解之于数据层。

## 01 — 响应式模型

`@hxbl/data` 乃基于代理之响应式模型，具**路径寻址之变更事件**。汝造一寻常对象，以 `reactive()` 裹之，然后如恒常 JavaScript 而改之：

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

事件载路径（`customer.name` 或 `items.[0].quantity`）、旧值、新值。通配亦可行：`customer.*` 观其全子树，`*` 观一切。数组亦响应，故 `push`、`splice`、`sort` 之属皆发变更。

此层不涉 React state。模型者，可变之储也，可从任处同步读之——事件处理器、校验之函数、服务、测试——无须问 React 以当前之值。

## 02 — 自系

组件直系于此模型：

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

无须书 `value` / `onChange` 之对。输于输入则经代理而书，凡订阅此路径之组件皆更新——无论在输入之侧、在别页、在表格之格，或在倚之之工具栏。无须共用 context、事件总线或父级重渲染；跨组件之齐，皆出模型事件之系。

`$model` 亦**沿树而下承**。设于容器一，则后裔惟须 `$field`：

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

响应式之态亦属同一绑定之事。`$visible`、`$disabled`、`$readonly` 受布尔、函数，或 `{on, handle}` 监视之器，所观路径变则复估之。按钮可依 `customer.name` 之非空；`order.locked` 翻则字段可成只读。校验以 `$check` 声明，行于同一响应式模型之上。

其果也：一模型、一绑定之式，其间无接线之层。

## 03 — 无态之 React

此义常为人所误，故不可不明：**数据即态。**

“无态 React”非谓 React 应用全无态也。谓**业务之态不居于组件之态**。模型主之。组件者，小渲染之器也，订阅其所显之路径，书其所编之路径。React 之 `useState` 惟留于纯界面之事，如启一弹窗、悬一行耳。

其于实用有果：

- 表单不持所编记录之副本。
- 表格不持所渲行数据之副本。
- 工具栏无须穿四层传 props，只为知表单之有效否。
- 重置者，改模型一也，非遍历每组件之局部态。

库仍常以 React 用之：普通 React 18/19 组件也，由 React 渲染，实现所需则用 hooks 与 contexts。其别在乎真源之所居。React 渲染之制未变；组件明订路径而订阅，惟其所关心之路径变则更新。

此亦令模型易验。可改模型、呼校验之器而断其果，无须挂载组件之树。

## 04 — 式化

若数据即态，则次问自然：页面本身何为手接之 JSX？

HX 布第二包 `@hxbl/page`，以页面述为**可读之纯数据树**。页面之状，即如页面：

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

汝于组件库已识之名——`$model`、`$field`、`$visible`、`$disabled`、`$check`、`$change`——于树之层亦效。构造函数归寻常对象，其自不渲一物。运行时校此树，而以同一真实之 `@hxbl/components` 组件渲之。

“式化”者，吾等之动词也：转页面为可读、可序列之述。仍 TypeScript，仍为编译器所校，底层仍 React——然其组合之层，乃数据也。

此何以要？

- **页面读之即如所成。** 布局、字段、表格、动作皆见于一株缩进之树，非散于多个组件文件。
- **全页共一模型。** 绑定、校验、响应式之态与动作皆承于根。
- **可作数据而审。** 树既为寻常对象，工具可行、可校、可生。
- **为工具所读而设。** 树既为纯数据，可审、可校、可序列、可生成——包括由 AI agent 为之。下节述其如何。

吾等不谓凡应用必以树书页。`@hxbl/components` 仍为寻常 React 组件库，DSL 亦有逃生之径（`hxc` / `rc`）以纳任意 React 组件或原生标签。然于表单稠密、表格稠密之企业页面，述页面为数据，去胶漆又一层矣。

## 由设计师或业务分析师至成器，无须重写

企业软件团队中最费之交接，其一在于知业务页面者与行其实者之间。

业务分析师或设计师知订单之屏当有何物：何字段同属一处，何字段提交后只读，表格如何居表单之下，何动作启确认之框，客户之名过短则见何校验之辞。彼述之于工单、Figma 之框、表格或会议。开发者乃译之为 React：组件之树、态、处理器、校验、浮层。需求变，Figma 之框变，工单更——而 React 之实现复译焉。每一译皆失其细，而重业务之规者，不能读规所居之代码。

HX 易此交接之媒。

页面既为有述节点之寻常树，设计师或业务分析师可直述之——手书、编一设计 JSON 之件，或借读已布词汇之 AI 助手。其所用，与实现同其概念：`flex.vertical`、`grid.c12`、带 `$label` 之 `input`、带列定义之 `table`、`$events` 启框之 `button`。其果非后必重写之原型，乃可读之页面述，已表其结构、标签、布局与交互之意。

继而程序员取同一树，就地深之：

- 系根 `$model` 而加 `$field` 之路径；
- 加 `$check` 校验、`$visible` / `$disabled` / `$readonly` 之规与 `$change` 之监视；
- 经 `$events` 与 `context` API（`overlay`、`checks`、`language`、`theme`）系真实之事件处理器；
- 以动态之源易占位之选项，接分页，连浮层与 toast；
- 需自定义 React 组件处，加 `hxc` / `rc` 之逃生径。

二阶段之间无所弃。 “分析师之述”与“生产之页”之差，即业务之理——绑定、校验、处理器、数据——非自视觉之件重写为别一编程之模也。程序员既毕，设计师仍可读此树。分析师可审其所求之规是否果在其意之处。需求变，则改于一可读之处，而 `validatePage(tree)` 于任何人启浏览器之前，以精确之节点路径报其结构之误。

此分工非以代设计师或开发者也。设计师仍主视觉之设、交互之微与设计系统；开发者仍主架构、数据之流、性能与产品质量。其所失者，“页面之意”与“页面之实”间有损之译层也。页面之树二者兼之。此多数企业团队所缺者：一共用、可执行之界面之述，能越自业务之言至生产之码之交接。

## 为 AI 而构

今多库加“AI 支持”，然多为薄裹：一 prompt、一文档之页，或一 MCP server。HX 以 AI agent 为同一架构之一等用者，盖上四义已生 agent 所善御之物：**有限之词汇，与可于渲染前校验之数据树。**

向 AI 之层随 `@hxbl/page` 以一 JSON 之件而布，导出为 `@hxbl/page/ai/vocabulary.json`。非事后所生之文档文辞；乃测试所校之契也。其含：

- **`nodes`** — 每一页面节点及其确切之工厂、字段、类型、默认、校验之规与内容之规。
- **`guide`** — 如何读树：节点之形、DOM 之组、`$model` 之传、浮层之模与引。
- **`patterns`** — 按事而成之方（“需 X 时，如是合节点”），包括自用户之求至已验页面之端到端之流：定其受众，以默认设问而明之，先书结构化之设计 JSON，推 ERO 模型与页面之树，备加载/空/错误之态与无障碍，然后于浏览器中目验渲染之果。
- **`reference`** — 精确之查考：tokens、间距之度、栅格之规、字段之义、数据模型之规、i18n、主题、运行时之行与原生宿主 API。
- **`page_examples`** — 完整之例，配结构化之设计 JSON 与已验之页面 DSL，为列表、详情/编辑、创建表单、仪表板之页。
- **`skill_materialization`** — 转 patterns 与 reference 之目为宿主项目 skills 之指南。

旁有 `AGENTS.md` 之清册，告 agent 先读词汇，列最易误之阱（`gridColumnSpan` 惟用于直接栅格之子、模型驱动之 `$visible`/`$disabled` 须监视之器、日期/时间 `valueFormat` 之规、`hxc` 与 `rc` 之别等），且述如何验一页面。

此何以胜于与 agent 一大组件库而望其自成？

1. **语法闭而明。** agent 无须猜 prop 为 `paddingY` 或 `paddingT`，值为 token 或像素之数，或何 `data-hx-*` 属性为库所主。词汇列每节点所受之字段与有效之值。
2. **页面可序列。** 页面既为寻常对象之树，agent 可生结构化之设计 JSON，转为页面之树，校之，且释其择。屏上之形即数据之形也。
3. **误为结构，非异常。** `validatePage(tree)` 归一收集之器，其 `.result()` 出 `{valid, errors}`；树无效时，`renderPage` / `renderRoot` 渲一带号之 `Path=..., Message=...` 之列，不以空白之屏或堆栈之迹留于 agent。生产之外默认启校验，亦可显而切换。
4. **运行时引 agent 归其真源。** 每校验或渲染，记一唯开发所见的指引之辞，指词汇与 agent 之指南（可由 `configHxPageAiGuidance` 配之），使 agent 可自败页而识其契，无须搜于网络。
5. **词汇经试，非空言也。** `test/ai-spec.test.ts` 断字段之表、共字段与 DOM 之组与运行时之节点相齐，且每一 pattern 皆合其式。验收之准明矣：agent 必能正用每节点，识原生之能，无试错而布其页，且独依 `vocabulary.json` 行其交付之流。

绑定亦向同向。`$model` 与 `$field` 为载寻常对象路径之字串（`order.customer`、`items.[0].quantity`），故 agent 可以寻常 JSON 之操作读写同一模型，而凡系于路径之组件皆自更新。`@hxbl/components`、`@hxbl/data` 与 `@hxbl/page` 共用之词汇，谓 agent 学其规一，而施于输入、表格、选择器、布局之容器与浮层皆同。

是非谓 HX 之页“由 AI 生”，亦非谓 agent 代开发者。谓库露一机器可读之契、确定之校验与少数可合之原语，而不匿其行于隐式之组件常例。此于读陌生代码之凡人亦有用——使 agent 正建页面之词汇，亦即令页面之树为新闻事所可读者。

## 文饰不争

React 之态，非组件库生摩擦之独处也。文饰亦其一。

HX 不用 CSS-in-JS。组件渲寻常 DOM，而以 `data-hx-*` 属性露其文饰之面：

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

悬、聚、活、禁、选之态亦为属性，故 CSS 天然应态——同一规兼覆鼠聚与键聚。

更二决，令覆写无趣：

- **插槽之自定义属性。** 每一视觉之值皆 `--hx-*` 自定义属性。重饰常谓重定义一 token 或一插槽（`--hx-button-font-family`、`--hx-bg-color-this-default`），而非与优先级之链争。
- **单一级联之层。** 凡 HX 之样式表皆居 `@layer hx`。未层之应用 CSS 恒胜，不论优先级——无须 `!important`，无须 `:where()` 之术，无须代码生成时之竞备。

库亦惟重置其所主：`box-sizing` 与 `position: relative` 限于 `[data-hx-root]` / `[data-hx-portal-root]`，而 `html` / `body` 之重置乃可选。置 HX 于既有之应用，不能默改宿主之盒模型。

此择亦 API 之一部。若汝好 `sx` props 与运行时样式之对象，HX 将有主而低层。若汝好可于 devtools 中读之、可期之 CSS，则如释重负。

## 囊中之物

此栈今布三包：

- **`@hxbl/data`** — 具路径寻址变更事件、无运行时依赖之响应式模型。
- **`@hxbl/components`** — React 组件：输入与格式化输入、复选与单选、选择器、多历日期时间选择器、按钮与动作栏、布局原语、面板、标签页、表格与分页、浮层（对话框、抽屉、提示、toast、弹出层）、上传、工具提示、hooks 与工具。约 35 组件，皆用同一 prop 词汇、`data-hx-*` 属性与级联之层。
- **`@hxbl/page`** — 页面 DSL、运行时校验、浮层与布局之构造，及 AI 词汇。

数事可特述：

- **多历日期时间选择器。** 除公历外，选择器支历之供者，如日本年号、佛历、中国历、希伯来历、埃塞俄比亚历、伊斯兰历与波斯历，具按历之题、月名与纪元之治。每供者须显启之，键与指针之导共一高亮之态，故鼠无键所缺之交互之径。
- **系于模型之表格。** 行之数组、列之定义与格，皆以与输入同之 `$field` 机而系。于表单改一字段，而显之于别面板或表格，无须同步之码。
- **有类型之设计 token。** Props 用 token 之联合（`paddingX="md"`、`color="primary"`、`borderRadius="md"`），与 CSS 自定义属性一一相应。临时之像素值经 `style`，不经 token API。
- **供者作用域之事件通道。** 弹出层、选择器、日期选择器、上传与动作，内以作用域之事件发射器通，不以态升于根供者。

## 取舍

HX 非受控组件库之即插即用者，亦不欲为之。用之道，在用其主：

- **模型有主。** HX 自具数据之层与绑定之式。若汝之应用已有汝所爱之态容器，HX 不如表单库之接入之。
- **模型居 React 渲染之环外。** 改模型不独令树重渲；组件明订路径而订阅。此令更新精而逻辑可验，然与 `useState` 为别一心智之模。
- **CSS 为 API 之一部。** 重饰谓对有述之属性与自定义属性书 CSS。无 JavaScript 样式之 prop 可退。
- **生态尚幼。** HX 今为 0.1.x。组件之面已可观，然社群与三方之集成尚在形成。
- **此为一全栈，非控件之包。** 四义合则胜于分。若汝惟需一按钮，更大之生态或为善择。

用前亦当读其许可：非商业之用依 MIT 之条，商业之用则须按项目免费登记与认证。商业登记免费；确切之条见仓库之 `LICENSE`。

## 为谁而作？

HX 为以 React 书数据稠密内部应用之团队而作：订单之管、后台之表单、可配之表格、多步之流，及合模型、校验、动作与浮层之页。亦为一实验：当数据之层、绑定之契与页面之述合而设计，非钉于三独立之库，组件库当为何状。

亦为设计师、业务分析师与开发者须共治同一企业页面之团队：页面之树三者皆可读，而开发者可于分析师或设计师所述之上深之，无须自截屏重始。

若汝曾为表单之编而抄记录于 React state，曾书 `useEffect` 以据字段禁用按钮，或曾与 `!important` 争以重饰三方组件，则 HX 值得一观。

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
