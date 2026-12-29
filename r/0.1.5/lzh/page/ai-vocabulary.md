# AI 词表

**AI 代理：凡书、审、修页面之代码之前，先读 `@hxbl/page/ai/vocabulary.json`（装于
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`），而循包内 `AGENTS.md` 之工作流清单。**
既启 AI 指引，则运行时于每次校验或渲染，皆记一指引之信，回指此词表。

页面之词表，附为朴素 JSON 之资产：

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

不运行此库，亦不赖运行时之导出，即得之。此 JSON 乃唯一之 AI 资件：词表之事，无何导出为运行时者。

## 清单之形

| 字段 | 内容 |
| --- | --- |
| `version` | 生此清单之包版本。 |
| `description` | 述此 DSL 之一段之概。 |
| `guide` | 如何读此文件：树之则、节点之书、DOM 组与提示、元素之理事、类型之查、共享属性之适用、默认之略、浮幕模板与 `patterns` 数组。 |
| `example` | 一完而合法之页面之式。 |
| `nodes` | 每一节点型一条，循注册之序。 |
| `wrap_nodes` | 页面层之裹（`page.flex`、`page.grid`）及其工厂。 |
| `types` | 共享之类型名（`HxGap`、`HxColor`、`HxGridColumns`，……）及其所许之值。 |
| `bases` | 按所渲之元素型：透传之 `attrs` 名与 `events` 处理器名。 |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | 节点目录之行（`area`、`node`、`role`）。 |
| `composition` | 唯组合之导出及其职。 |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | 四组完具之 `design` JSON -> `dsl` 页面之例（列表、详／编辑、创建表单、仪表盘）。 |
| `skill_materialization` | 将 patterns/reference 物化为宿主项目 skill 之指导。 |

`nodes` 中每条有：

- `type` —— `$nodeType` 判别字段（`$hx-flex`、`$hx-button`、`hxc`、`rc`，……）。
- `description` —— 述节点之职之一句。
- `element` —— `bases` 中之键，名所渲元素之属性与事件；渲任意组件之节点（如 `rc`）略之，而自述其字段。
- `fields` —— 节点之字段表。每一字段恰具 `required: true` 或 `optional: true` 之一，另加 `type`，及可选之 `values`（所许之字面值）、`default`、`defaultConfig` 与 `description`。
- `authoring` —— 节点于代码中如何著之：
  - `factories` —— 构造子／工厂之名（`flex`、`flex.horizontal`、`callout.info`，……）。
  - `call` —— 呼法与必给之元。
  - `notes` —— 变之则与组件之微异。
  - `wraps` —— 适用此节点之 `wrap_nodes` 条目之名，如有。
  - `examples` —— 自最简之呼至全载之呼，同此节点，循其次。

无列 `type` 之字段，用 `type` 所述之字符串；若 `type` 合 `types` 中之键，则该条列其所许之值。`default` 乃略此字段时所用之值，而 `defaultConfig` 名可掩此默认之 `configHx*` / `HxSettings` 条目。凡有效之值等于默认者，略之。

## 读之则

`guide` 字段中之要则：

- 页面为一根节点：`$hx-flex` 或 `$hx-grid`。节点为具 `$nodeType` 与 `nodes` 所列字段之对象；子经 `$children` 而嵌，恒书于末。容器为 `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog` 与 `drawer`；`tabs` 与 `table` 则藏嵌套之页面内容于其字段。
- 构造子以父选项居先、子节点居后；二者凡合宜者可略。内容居先之工厂仍循其字段之序（`button(text, options?)`、`basic(tag, options?, children?)`、`input.number(pattern, options)`）。朴素 JSON 之节点用 `$nodeType` 与 `$children`，绝不书 `type`/`children`。
- `$children` 与内容之槽中之值，受非空字符串、数、React 元素、页面节点或数组；空字符串、`null`、布尔与朴素对象皆拒之。React 元素原样而过，不译亦不序列化。表格单元格之内容节点受其行以为 `$model`；而表格表头／排序／筛选之标题节点，不承表格之模型。
- 饰与布局之广：唯用 token 属性（内距／外距 4/8/12/16/20px，gapX 8/16/24/32/40px，gapY 4/8/12/16/20px，网格列 12/15/16）；`paddingY` 于 flex/grid/box 为所掩（用 `paddingT`+`paddingB`）；精确之值用 `$style` 之槽（`--hx-padding-*-this`、`--hx-cell-gap-*-this`、`--hx-margin-*-this`）或非分层之 CSS；数值外距 -10..10px 经 `$attrs` `data-hx-margin-t/r/b/l`；网格之置唯施于 HxGrid 直子，起于一、至十六，且明给 `gridColumnSpan`。
- 宿主之合：`api.json` 参考覆 HxRoot/provider 之栈、HxSettings/configHx*、所出之 hooks、器用、日历提供者之插件与表择之组件；勿赖外文或源码。
- 端至端之付：循 `spec-or-chat-to-page-delivery-workflow`（度受众 -> 以默认而问 -> design JSON -> 行 -> 校 -> 视觉之验 -> 付并述其设）。
- 组件之属性居顶层。`$attrs`、`$style`、`$events` 与 `$tooltip` 别之。`$attrs` 受一对象（含响应式之 `data-*` 函数及 `emptyValued` 数组），或空字符串标记名之字符串数组；可用之属性与事件之名，出自 `bases[element]`。组件自生其 `data-hx-*` 属性；彼自内理之，勿经 `$attrs` 书之。
- `$` 前缀之字段系于响应式模型：`$model` 为对象，`$field` 为路径；`$visible`、`$disabled` 与 `$readonly` 受布尔、函数或监视之形；`$change` 受返 `'repaint'` 之规则；`$check` 乃具 `on`、`handle` 与可选 `scopes` 之校验规则；`$label`/`$labelTooltip`/`$labelBox` 经 `HxWithLabel` 而渲。
- `$model` 经 `flex`、`grid`、`box`、`panel`、`tabs` 与 `basic` 之容器而传布（先解容器自有之 `$field`）；后裔之节点可略 `$model`。子显给之 `$model` 掩所承者。浮幕之内容受传于 `context.overlay.show(id, model)` 之模型。
- 共享之属性，按节点而择施。核节点自有之 `fields`；勿臆断每节点皆有某共享属性。
- 浮幕节点乃以唯一 `id` 注册之模板。具名句柄之简式，以方法名为 id（`dialog.edit(...)`、`alert.question.deleteConfirm(...)`、`toast.info.infoToast(...)`）；直呼预设须明给 `id`。以 `context.overlay.show(id, model)` 触发；以 `context.overlay.hide(instanceHandle, callback?)`，或于浮幕内容之内以 `findClosestHxOverlayInstance(context)?.hide(...)` 隐之。
- 事件处理器与 `$` 属性之函数，乃代码，非 JSON。处理器受 `(event, model, context)`。
- 情景专有之饰，乃择入之 `data-hx-*` 钩，经 `$attrs` 传之（如 `data-hx-label-input-embed` 与 `data-hx-label-input-prefix`/`-suffix` 及 `data-hx-label-svg-icon`）；见 `scenario-specific-style-hooks` 之式。
- 运行时：于应用之入口，一导 `@hxbl/components/hx-components.css`。`validatePage(tree)` 返一收集器；呼 `.result()` 得 `{valid, errors}`。`renderRoot` 裹 `HxRoot`，`renderPage` 不裹，而非法之树返一 `<pre>` 误元素。校验与 `[hx-page]` AI 指引之控制台信，于产品之外默认开，于产品中默认关，可用 `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` 掩之（`enabled: undefined` 复其默认）；见 `runtime` 参考题。
- 勿造未列之字段。于代码，以 `authoring.factories` 之一，循 `authoring.call` 而筑节点；为朴素 JSON，则径以 `$nodeType` 出节点对象。

## 所荐之式

`patterns` 列原生 HX 之能及其实例。其条目为：

| 式 | 何时用之 |
| --- | --- |
| `reactive-model-and-inherited-binding` | 筑读写响应式应用数据之表单或可编辑之页。 |
| `native-check-validation-and-label-wrapper` | 表单字段须标签、必填之标／提示与行内校验之信。 |
| `form-value-conversion-and-commit` | 所存之模型值与所显之控件值形状不同，或控件须自定提交之时。 |
| `form-submit-and-check-dispatch` | 系 `$check` 字段之后，提交表单、存浮层或行限定范围之校验。 |
| `reactive-visibility-disabled-readonly` | 字段、节或动作赖他模型之值，而不欲重挂组件。 |
| `native-tooltip-and-label-tooltip` | 悬停时解控件或标注。 |
| `overlay-templates-and-context` | 显对话框、抽屉、确认、警示或轻示。 |
| `data-table-with-criteria` | 渲具排序、筛选、模糊搜索、分页或页脚动作之列表。 |
| `table-nested-and-group-rows` | 表须可展之详情行、摘要／分组行或固定之列。 |
| `table-inline-add-and-bulk-removal` | 表须行内新建行，或具行择复选框之内置批量删除。 |
| `dynamic-option-controls` | 择器、多选、分组复选／单选或只读之选项标签，须静态、异步或相依之选项。 |
| `layout-containers-and-model-propagation` | 合卡片、页面之节、网格或标签页之表单。 |
| `native-dom-groups-and-events` | 节点须 HTML 属性、行内 CSS、DOM 事件处理器或响应式 `data-*` 属性。 |
| `content-slots-and-react-nodes` | 以纯文本、数、React 元素或嵌套之页面节点，填子、标签、表格单元格、标签页、选项、提示或页脚之内容。 |
| `scenario-specific-style-hooks` | 输入须嵌入之前／后缀标签或图标，或他情景专有之 `data-hx-*` 视觉之饰。 |
| `upload-format-and-datetime-fields` | 收文件、格式化之数／整数／日期时或日历之值。 |
| `grid-layout-containers` | 择子于基网格之容器（HxGrid、面板之体、标签页之体、表及非网格之容器）中如何置。 |
| `grid-column-span-defaults` | 置子于网格、面板之体、标签页之体或页面网格之根。 |
| `layout-spacing-and-extension` | 择外距／内距／间隙之值，覆精确之间距，或不破布局而广预设 token/slot 之制。 |
| `grid-rows-columns-and-cell-placement` | 置单元格于特定网格行／列、跨行，或修塌陷、溢出之布局行／列。 |
| `plain-text-props-not-label-nodes` | 以静态之文给受页面内容之组件属性，或设面板／标签页之题、占位符、信及表／分页之键。 |
| `table-row-actions-and-row-height` | 于表体单元格内置动作或钮、用自定之页脚内容，或欲更高之表行。 |
| `tabs-header-plain-text` | 定标签页之题，尤以具图标或自定之标签者。 |
| `reactive-model-reads-and-repaint` | 自事件处理器改响应式模型、反会影响他字段之标，或显由模型字段所生之值。 |
| `explicit-vertical-padding` | 为 flex/grid/box/panel/actions 之容器或他 HX 节点，加垂向内距或间隙。 |
| `actions-popup-width` | 以 actions 之下拉为块容器（box、面板体之块、页面块流）之独立子，而非置于 flex 之行中。 |
| `page-visual-composition` | 合一真实之页或展示，使其似产品之屏，而非组件测试之架。 |
| `layout-tokens-and-component-metrics` | 为真实之页择默认之尺寸、间隙、内距、行／表头之高、弹层之宽与对齐。 |
| `ero-model-path-and-array-gotchas` | 系属与改 ERO 响应式模型、订阅其变，及理数组或嵌套之路径。 |
| `page-initializer-and-states` | 启于渲染前须授权、页面参数或异步模型之页，而于页面之界理加载／误之态。 |
| `runtime-validation-and-render-config` | 校验所生之树、于应用中挂页面，或于开发或产品中切页面校验与 AI 指引。 |
| `host-settings-and-extension-apis` | 全局设 HX 默认、以 HxRoot 裹宿主应用，或用导出之 hooks 与器用筑宿主 React 组件／自定节点。 |
| `panel-layout-and-collapse` | 以 HxPanel 筑可折之节或卡片之容器。 |
| `tabs-layout-and-body-container` | 合标签页之页，而控标签头／体之尺寸与布。 |
| `table-layout-metrics-and-columns` | 调表之尺寸、列之宽、滚动、表头、行索引或页脚之布。 |
| `form-control-sizing-and-commit` | 布表单，而调输入／择／日期时／复选／单选之尺寸、占位符与提交之时。 |
| `overlay-and-popup-sizing` | 定对话框、抽屉、警示、轻示、操作／择之弹层与提示之尺寸，而理浮层之焦。 |
| `keyboard-and-focus-behavior` | 设具可期之键盘与焦之行之表单、菜单、标签页、分页或浮层。 |
| `upload-io-and-validation` | 筑具校验、进度、重试与预览之文件上传控件。 |
| `date-time-formats-and-calendars` | 筑具格式、区域日历或校验之日期、时或日期时字段。 |
| `styling-tokens-slots-and-rtl` | 掩组件之视觉、用 token，或筑 RTL／主题感知之页。 |
| `enterprise-page-shell-and-breadcrumbs` | 设须页面之题、面包屑之导、内容面板与一致页面之框之内部企业页。 |
| `enterprise-layout-columns-and-panels` | 布具三或四列之字段及多分组面板之企业表单、详页或仪表盘。 |
| `sticky-bottom-action-bar` | 表单、详或编辑之页须固于视口或滚动容器之底之主／次动作栏。 |
| `spec-or-chat-to-page-delivery-workflow` | 以成文之规格、用户之故事或闲谈之求，化而为成之 HX 页——统合诸工作流与 DSL 式之总纲。 |
| `audience-and-background-calibration` | 凡页面设计或编码之助之谈初，于问需求或提布之前。 |
| `spec-to-design-json-first` | 自产品之规格、用户之故事、截图之述或 API 之约，始一新页。 |
| `design-discovery-qa` | 需求短或含糊；先问，而后定页面之设、JSON 之结构与 UI。 |
| `loading-empty-error-no-permission-states` | 使页面理加载、空、误与无权限之态，不止于常路。 |
| `responsive-narrow-layout-without-breakpoints` | 当 DSL 无断点之属性时，使企业之页可用于窄或嵌入之宿。 |
| `accessibility-labels-focus-keyboard` | 设须键盘与助技可用之表单、工具栏、浮层与表。 |
| `destructive-confirmation-and-feedback` | 页有删除、禁用、重置、提交等险之动作，须确认与明之成败之反。 |
| `list-page-toolbar-filters-and-bulk-actions` | 筑具筛选、排序、搜索、分页、行动作与安全批量删除之企业列表／表之页。 |
| `visual-verification-loop` | 生或改一页之后、告用户已成之前。 |
| `i18n-setup-and-language-switching` | 筑须显多语而许用户于运行时切语之页。 |
| `theme-switching-and-built-in-skins` | 于应用之页中，支浅、深、随系统或自定之主题皮。 |
| `custom-skin-token-overrides` | 创品牌之主题、自定之皮，或不书组件专有之 CSS 而重饰页面之一区。 |
| `realistic-showcase-story` | 筑覆全目录之统一之例或 Storybook 之景。 |
| `escape-hatch-hxc-and-rc` | HX 组件尚无文义之页面构造子，或页须标准 React 组件或原生之标签。 |
| `custom-page-node-registration` | 宿主项目须超 hxc 与 rc 之自定页面节点型，自有其校验与渲染。 |
| `page-testing-and-verification` | 为以 `@hxbl/page` 筑之页，书单测、集成或 story 之烟测。 |
| `debugging-invalid-page-trees` | validatePage 报非法之节点，或 renderPage/renderRoot 返 `<pre>` 误元素而非页。 |
| `static-page-files-and-separated-functions` | 理页源文件：页之布局、页内之函数、远程交互函数，能静者静之，各以页分文件存焉。 |

每一式之 `example`，乃简之代码串，示所荐之合。

## 词表之所出

`ai/` 之目录，乃 `@hxbl/page` 面向 AI 之层。其居 `src` 之外，以非包之运行时；构建书之于 `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`（唯 `vocabulary.json` 布于 `dist/ai/` 之下）。包根亦附 `AGENTS.md` 与 README 之 `For AI agents` 一节，指此词表。

| 路径 | 旨 |
| --- | --- |
| `ai/types.ts` | 清单之约：`NodeSpec`、`NodeFieldSpec`、`NodeAuthoring`、`FieldEntry`、`NodeFields`、`ElementBase`、`TypeValues`、`UsagePattern`。 |
| `ai/field.ts` | 可选与必填字段表条目之助。 |
| `ai/registry.ts` | 规格之注册（`registerNodeSpec`、`nodeSpecs`），映运行时之节点注册。 |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | 四组完具之 design JSON -> DSL 页面之例。 |
| `ai/spec/base.ts` | 元素之基与共享之类型值（`HxColor`、`HxGap`，……）。 |
| `ai/spec/common.ts` | 共享之字段述（`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、尺寸／间隙／单元格位之属性、DOM 组、提示、附校验与附标签之字段）。 |
| `ai/spec/groups.ts` | 共享常字段之名组，使每一节点恰宣其组件所受之共享之块。 |
| `ai/builder/std.ts` | `composeFields` 与 `markRequired` 合节点之字段表。 |
| `ai/components/<name>/` | 每一节点一目录：`fields.ts` 乃手维之字段表；`builder.ts` 述而注册其 `NodeSpec`；`index.ts` 复出二者。 |
| `ai/components/index.ts` | 循词表注册之序，每一节点一命名空间。 |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | AI 层之著文之注（不抄于 `dist/`）。 |
| `AGENTS.md` | 随包而布之包根 AI 代理入口指南。 |

每节点受三类之字段：

- **组件属性** —— 手维之字段表，如代码而审，与组件属性之型相齐。组件之属性变时，同变中更其 `fields.ts`。
- **共享之 Hx 属性与 DOM 组** —— 一述于 `ai/spec/common.ts`；节点之字段表，以组列其所承之共享名。
- **著文之义** —— 按节点书于 `ai/components/<name>/builder.ts`：述、元素之引、工厂之列、呼之式、注与有序之例。

`test/ai-spec.test.ts` 断言每一节点之字段表恰覆其字段与共享之条——无缺，无余——且必填与可选互斥，每一元素之基皆在，每一用式皆合。`test/acceptance.test.ts` 断言每一节点皆有构造／渲染之固件，每一字段皆以名该字段之误拒其非法之值，且共享之视觉／响应属性皆渲其数据属性。

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
