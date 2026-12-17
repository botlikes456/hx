# AI 词汇表

**AI 代理：在编写、审查或修复页面代码之前，先阅读 `@hxbl/page/ai/vocabulary.json`（安装于
`node_modules/@hxbl/page/dist/ai/vocabulary.json`），并遵循包内 `AGENTS.md` 的工作流清单。**
启用 AI 指引时，运行时会在每次校验或渲染时输出一条指向该词汇表的指引消息。

页面词汇表以普通 JSON 资源的形式发布：

```
@hxbl/page/ai/vocabulary.json
```

无需运行库，也无需依赖运行时导出即可使用。该 JSON 是唯一的 AI 产物：词汇表不会在运行时导出任何内容。

## 清单结构

| 字段 | 内容 |
| --- | --- |
| `version` | 生成该清单的包版本。 |
| `description` | DSL 的单段摘要。 |
| `guide` | 如何阅读文件：树规则、节点拼写、DOM 分组与 tooltip、元素处理、类型查找、共享属性适用性、默认值省略、浮层模板以及 `patterns` 数组。 |
| `example` | 一个完整、有效的页面表达式。 |
| `nodes` | 每种节点类型一个条目，按注册顺序排列。 |
| `wrap_nodes` | 页面级包装器（`page.flex`、`page.grid`）及其工厂。 |
| `types` | 共享类型名称（`HxGap`、`HxColor`、`HxGridColumns` 等）及其允许值。 |
| `bases` | 按渲染元素类型：透传的 `attrs` 名称和 `events` 处理函数名称。 |
| `patterns` | 推荐的情景与工作流模式，每个包含 `name`、`kind`（`page-dsl`/`runtime`/`workflow`）、`exampleFormat`（`dsl`/`typescript`/`questions`）、`when`、`how`、`nodes` 和 `example`。 |
| `catalog` | 节点目录行（`area`、`node`、`role`）。 |
| `composition` | 仅组合导出及其角色。 |
| `reference` | 结构化参考主题（tokens、containers、components、data-model、styling、i18n、styling-hooks、field-semantics、native-capabilities、runtime、host-apis、type-shapes、skills、manifest）。 |
| `page_examples` | 四组完整的 `design` JSON -> `dsl` 页面示例（列表、详情/编辑、创建表单、仪表盘）。 |
| `skill_materialization` | 将 patterns/reference 物化为宿主项目 skill 的指导。 |

`nodes` 中的每个条目包含：

- `type` — `$nodeType` 判别字段（`$hx-flex`、`$hx-button`、`hxc`、`rc` 等）。
- `description` — 节点角色的一句话描述。
- `element` — `bases` 中的键，指明渲染元素的属性和事件；渲染任意组件的节点（如 `rc`）会省略它并自行记录字段。
- `fields` — 节点的字段列表。每个字段恰好带有 `required: true` 或 `optional: true` 之一，以及 `type`、可选的 `values`（字面允许值）、`default`、`defaultConfig` 和 `description`。
- `authoring` — 节点在代码中的编写方式：
  - `factories` — 构造函数/工厂名称（`flex`、`flex.horizontal`、`callout.info` 等）。
  - `call` — 调用约定和必填参数。
  - `notes` — 变体规则和组件细微差别。
  - `wraps` — 适用于该节点的 `wrap_nodes` 条目名称（如果有）。
  - `examples` — 从最小调用到完整加载的同一节点示例，按顺序排列。

没有列出 `type` 的字段使用 `type` 描述的字符串；当 `type` 与 `types` 下的键匹配时，该条目列出允许值。`default` 是省略字段时使用的值，`defaultConfig` 指明可以覆盖该默认值的 `configHx*` / `HxSettings` 条目。省略有效值等于默认值的字段。

## 阅读规则

`guide` 字段中的关键规则：

- 页面是一个根节点：`$hx-flex` 或 `$hx-grid`。节点是带 `$nodeType` 和 `nodes` 下所列字段的对象；子节点通过 `$children` 嵌套，始终写在最后。容器为 `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog` 和 `drawer`；`tabs` 和 `table` 则在其字段中携带嵌套页面内容。
- 构造函数的父选项在前、子节点在后；其中任一部分在有效时可省略。内容优先的工厂保持其字段顺序（`button(text, options?)`、`basic(tag, options?, children?)`、`input.number(pattern, options)`）。纯 JSON 节点使用 `$nodeType` 和 `$children`，绝不使用 `type`/`children`。
- `$children` 与内容槽中的内容值接受非空字符串、数字、React 元素、页面节点或数组；空字符串、`null`、布尔值和普通对象会被拒绝。React 元素原样传递，不做翻译也不序列化。表格单元格内容节点将行作为 `$model` 接收，而表格表头/排序/筛选标题节点不继承表格模型。
- 样式与布局扩展：仅用 token 属性（内边距/外边距 4/8/12/16/20px，gapX 8/16/24/32/40px，gapY 4/8/12/16/20px，网格列 12/15/16）；`paddingY` 在 flex/grid/box 上被遮蔽（使用 `paddingT`+`paddingB`）；精确值用 `$style` 插槽（`--hx-padding-*-this`、`--hx-cell-gap-*-this`、`--hx-margin-*-this`）或非分层 CSS；数值外边距 -10..10px 通过 `$attrs` `data-hx-margin-t/r/b/l`；网格放置仅作用于 HxGrid 直接子节点，1 起始、1..16，并显式设置 `gridColumnSpan`。
- 宿主集成：`host-apis` 参考覆盖 HxRoot/provider 栈、HxSettings/configHx*、导出的 hooks、工具、日历提供者插件和表格选择组件；不要依赖外部文档或源码。
- 端到端交付：遵循 `spec-or-chat-to-page-delivery-workflow`（校准受众 -> 带默认值澄清 -> 设计 JSON -> 实现 -> 校验 -> 视觉验证 -> 交付并说明假设）。
- 组件属性位于顶层。`$attrs`、`$style`、`$events` 和 `$tooltip` 单独保留。`$attrs` 接受对象（包括响应式 `data-*` 函数和 `emptyValued` 数组）或空字符串标志名称的字符串数组；可用属性和事件名称来自 `bases[element]`。组件会生成自己的 `data-hx-*` 属性；这些由内部管理，不得通过 `$attrs` 写入。
- `$` 前缀字段绑定到响应式模型：`$model` 是对象，`$field` 是路径；`$visible`、`$disabled` 和 `$readonly` 接受布尔、函数或 monitor 形式；`$change` 接受返回 `'repaint'` 的规则；`$check` 是带 `on`、`handle` 和可选 `scopes` 的校验规则；`$label`/`$labelTooltip`/`$labelBox` 通过 `HxWithLabel` 渲染。
- `$model` 通过 `flex`、`grid`、`box`、`panel`、`tabs` 和 `basic` 容器传播（先解析容器自身的 `$field`）；后代节点可以省略 `$model`。显式的子节点 `$model` 覆盖继承。浮层内容接收传给 `context.overlay.show(id, model)` 的模型。
- 共享属性按节点选择性应用。请检查节点自身的 `fields`；不要假定每个节点上都有某个通用属性。
- 浮层节点是通过唯一 `id` 注册的模板。命名句柄简写使用方法名作为 id（`dialog.edit(...)`、`alert.question.deleteConfirm(...)`、`toast.info.infoToast(...)`）；直接预设调用需要显式 `id`。使用 `context.overlay.show(id, model)` 触发；使用 `context.overlay.hide(instanceHandle, callback?)` 或在浮层内容内部使用 `findClosestHxOverlayInstance(context)?.hide(...)` 隐藏。
- 事件处理函数和 `$` 属性函数是代码，而非 JSON。处理函数接收 `(event, model, context)`。
- 场景专属样式是通过 `$attrs` 传入的可选 `data-hx-*` 钩子（例如 `data-hx-label-input-embed` 配合 `data-hx-label-input-prefix`/`-suffix` 和 `data-hx-label-svg-icon`）；参见 `scenario-specific-style-hooks` 模式。
- 运行时：在应用入口导入一次 `@hxbl/components/hx-components.css`。`validatePage(tree)` 返回收集器；调用 `.result()` 获取 `{valid, errors}`。`renderRoot` 包裹 `HxRoot`，`renderPage` 不包裹，非法树返回 `<pre>` 错误元素。校验和 `[hx-page]` AI 指引控制台消息在产品环境下默认关闭，可通过 `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` 覆盖（`enabled: undefined` 恢复默认）；参见 `runtime` 参考主题。
- 不要发明未列出的字段。在代码中，使用 `authoring.factories` 之一按 `authoring.call` 构建节点；作为普通 JSON，直接使用 `$nodeType` 发出节点对象。

## 推荐模式

`patterns` 列出了带具体示例的原生 HX 能力。条目包括：

| 模式 | 何时使用 |
| --- | --- |
| `reactive-model-and-inherited-binding` | 构建读写响应式应用数据的表单或可编辑页面。 |
| `native-check-validation-and-label-wrapper` | 表单字段需要标签、必填标记/提示和行内校验消息。 |
| `form-value-conversion-and-commit` | 存储的模型值与显示的控件值形状不同，或控件需要自定义提交时机。 |
| `form-submit-and-check-dispatch` | 绑定 `$check` 字段后提交表单、保存浮层或运行限定范围的校验。 |
| `reactive-visibility-disabled-readonly` | 字段、区块或操作依赖其他模型值，且不想重新挂载组件。 |
| `native-tooltip-and-label-tooltip` | 在悬停时解释控件或标注。 |
| `overlay-templates-and-context` | 显示对话框、抽屉、确认框、警告或轻提示。 |
| `data-table-with-criteria` | 渲染带排序、筛选、模糊搜索、分页或页脚操作的列表。 |
| `table-nested-and-group-rows` | 表格需要可展开的详情行、摘要/分组行或固定列。 |
| `table-inline-add-and-bulk-removal` | 表格需要行内新建行或带行选择复选框的内置批量删除。 |
| `dynamic-option-controls` | 下拉选择、多选、分组复选/单选或只读选项标签需要静态、异步或依赖选项。 |
| `layout-containers-and-model-propagation` | 组合卡片、页面区块、网格或标签页表单。 |
| `native-dom-groups-and-events` | 节点需要 HTML 属性、内联 CSS、DOM 事件处理函数或响应式 `data-*` 属性。 |
| `content-slots-and-react-nodes` | 用纯文本、数字、React 元素或嵌套页面节点填充子节点、标签、表格单元格、标签页、选项、提示或页脚内容。 |
| `scenario-specific-style-hooks` | 输入框需要嵌入的前缀/后缀标签或图标，或其他场景专属的 `data-hx-*` 视觉样式。 |
| `upload-format-and-datetime-fields` | 收集文件、格式化数字/整数/日期时间或日历值。 |
| `grid-layout-containers` | 选择子节点在基于网格的容器（HxGrid、面板主体、标签页主体、表格及非网格容器）中的放置方式。 |
| `grid-column-span-defaults` | 将子节点放入网格、面板主体、标签页主体或页面网格根节点。 |
| `layout-spacing-and-extension` | 选择外边距/内边距/间隙值、覆盖精确间距，或在不破坏布局的情况下扩展预设 token/slot 机制。 |
| `grid-rows-columns-and-cell-placement` | 将单元格放到指定网格行/列、跨行，或修复塌陷或溢出的布局行/列。 |
| `plain-text-props-not-label-nodes` | 向接受页面内容的组件属性传静态文本，或设置面板/标签页标题、占位符、消息及表格/分页键。 |
| `table-row-actions-and-row-height` | 在表格主体单元格中放操作或按钮、使用自定义页脚内容，或需要更高的表格行。 |
| `tabs-header-plain-text` | 定义标签页标题，尤其是带图标或自定义标签时。 |
| `reactive-model-reads-and-repaint` | 从事件处理函数修改响应式模型、切换会影响其他字段的标记，或显示由模型字段派生的值。 |
| `explicit-vertical-padding` | 为 flex/grid/box/panel/actions 容器或其他 HX 节点添加垂直内边距或间距。 |
| `actions-popup-width` | 将 actions 下拉菜单作为块容器（box、面板主体块、页面块流）的独立子节点，而非放在 flex 行内。 |
| `page-visual-composition` | 组合真实的页面或展示，使其看起来像产品界面而非组件测试脚手架。 |
| `layout-tokens-and-component-metrics` | 为真实页面选择默认尺寸、间隙、内边距、行/表头高度、弹层宽度和对齐方式。 |
| `ero-model-path-and-array-gotchas` | 绑定和修改 ERO 响应式模型、订阅变更，以及处理数组或嵌套路径。 |
| `page-initializer-and-states` | 启动需要在渲染前获取授权、页面参数或异步模型的页面，并在页面边界处理加载/错误状态。 |
| `runtime-validation-and-render-config` | 校验生成的树、在应用中挂载页面，或在开发或生产环境切换页面校验和 AI 指引。 |
| `host-settings-and-extension-apis` | 全局配置 HX 默认值、用 HxRoot 包裹宿主应用，或用导出的 hooks 与工具构建宿主 React 组件/自定义节点。 |
| `panel-layout-and-collapse` | 使用 HxPanel 构建可折叠区块或卡片式容器。 |
| `tabs-layout-and-body-container` | 组合标签页页面并控制标签头/主体的尺寸和布局。 |
| `table-layout-metrics-and-columns` | 调整表格尺寸、列宽、滚动、表头、行索引或页脚布局。 |
| `form-control-sizing-and-commit` | 布局表单并调整输入框/选择/日期时间/复选/单选的尺寸、占位符和提交时机。 |
| `overlay-and-popup-sizing` | 设置对话框、抽屉、警告、轻提示、操作/选择弹层和提示的尺寸，并处理浮层焦点。 |
| `keyboard-and-focus-behavior` | 设计具有可预期键盘和焦点行为的表单、菜单、标签页、分页或浮层。 |
| `upload-io-and-validation` | 构建带校验、进度、重试和预览的文件上传控件。 |
| `date-time-formats-and-calendars` | 构建带格式、区域日历或校验的日期、时间或日期时间字段。 |
| `styling-tokens-slots-and-rtl` | 覆盖组件视觉、使用 token，或构建 RTL/主题感知的页面。 |
| `enterprise-page-shell-and-breadcrumbs` | 设计需要页面标题、面包屑导航、内容面板和一致页面框架的内部企业页面。 |
| `enterprise-layout-columns-and-panels` | 布局带 3 或 4 列字段及多个分组面板的企业表单、详情页或仪表盘。 |
| `sticky-bottom-action-bar` | 表单、详情或编辑页需要固定于视口或滚动容器底部的主/次操作栏。 |
| `spec-or-chat-to-page-delivery-workflow` | 将书面规格、用户故事或非正式聊天需求转化为完成的 HX 页面——串联其他工作流与 DSL 模式的顶层手册。 |
| `audience-and-background-calibration` | 在任何页面设计或编码辅助对话开始时，在询问需求问题或提出布局之前。 |
| `spec-to-design-json-first` | 从产品规格、用户故事、截图描述或 API 契约开始新页面。 |
| `design-discovery-qa` | 需求简短或含糊；在锁定页面设计、JSON 结构和 UI 之前先提问。 |
| `loading-empty-error-no-permission-states` | 确保页面处理加载、空、错误和无权限状态，而不只是正常路径。 |
| `responsive-narrow-layout-without-breakpoints` | 当 DSL 没有断点属性时，使企业页面在窄或嵌入式宿主中可用。 |
| `accessibility-labels-focus-keyboard` | 设计需要键盘和辅助技术可用的表单、工具栏、浮层和表格。 |
| `destructive-confirmation-and-feedback` | 页面包含删除、停用、重置、提交等风险操作，需要确认和清晰的成败反馈。 |
| `list-page-toolbar-filters-and-bulk-actions` | 构建带筛选、排序、搜索、分页、行操作和安全批量删除的企业列表/表格页。 |
| `visual-verification-loop` | 生成或编辑页面之后、告知用户完成之前。 |
| `i18n-setup-and-language-switching` | 构建必须显示多种语言并允许用户在运行时切换语言的页面。 |
| `theme-switching-and-built-in-skins` | 在应用页面中支持浅色、深色、跟随系统或自定义主题皮肤。 |
| `custom-skin-token-overrides` | 创建品牌主题、自定义皮肤，或无需编写组件专用 CSS 即可重设页面区域样式。 |
| `realistic-showcase-story` | 构建覆盖整个目录的统一演示或 Storybook 场景。 |
| `escape-hatch-hxc-and-rc` | HX 组件尚无语义页面构造函数，或页面需要标准 React 组件或原生标签。 |
| `custom-page-node-registration` | 宿主项目需要超出 hxc 和 rc 的自定义页面节点类型，拥有自己的校验和渲染。 |
| `page-testing-and-verification` | 为使用 `@hxbl/page` 构建的页面编写单元、集成或 story 冒烟测试。 |
| `debugging-invalid-page-trees` | validatePage 报告无效节点，或 renderPage/renderRoot 返回 `<pre>` 错误元素而非页面。 |

每个模式的 `example` 是一个紧凑的代码字符串，展示推荐的组合方式。

## 词汇表的来源

`ai/` 目录是 `@hxbl/page` 面向 AI 的层。它位于 `src` 之外，因为它不是包的运行时；构建会将其写入 `dist/ai/vocabulary.json`（仅 `vocabulary.json` 发布在 `dist/ai/` 下）。包根还附带 `AGENTS.md` 和 README 的 `For AI agents` 一节，指向该词汇表。

| 路径 | 用途 |
| --- | --- |
| `ai/types.ts` | 清单的契约：`NodeSpec`、`NodeFieldSpec`、`NodeAuthoring`、`FieldEntry`、`NodeFields`、`ElementBase`、`TypeValues`、`UsagePattern`。 |
| `ai/field.ts` | 可选和必填字段表条目的辅助函数。 |
| `ai/registry.ts` | 与运行时节点注册表对应的规格注册表（`registerNodeSpec`、`nodeSpecs`）。 |
| `ai/vocabulary.ts` | 组装节点、包装节点、指南、示例和模式，并导入 catalog/composition/reference/page_examples/skill_materialization。 |
| `ai/reference.ts` | 结构化参考主题、节点目录、组合和 skill 物化数据。 |
| `ai/page-examples.ts` | 四组完整的 design JSON -> DSL 页面示例。 |
| `ai/spec/base.ts` | 元素基础和共享类型值（`HxColor`、`HxGap` 等）。 |
| `ai/spec/common.ts` | 共享字段描述（`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、尺寸/间距/单元格属性、DOM 分组、提示、带校验和带标签字段）。 |
| `ai/spec/groups.ts` | 共享公共字段名称组，使每个节点声明其组件所接受的精确共享块。 |
| `ai/builder/std.ts` | `composeFields` 和 `markRequired` 组装节点的字段列表。 |
| `ai/components/<name>/` | 每个节点一个目录：`fields.ts` 是手工维护的字段表；`builder.ts` 记录并注册其 `NodeSpec`；`index.ts` 重新导出两者。 |
| `ai/components/index.ts` | 按词汇表注册顺序为每个节点提供一个命名空间。 |
| `ai/write.ts` | 写入 `dist/ai/vocabulary.json`（由构建调用）。 |
| `ai/README.md` | AI 层的编写说明（不会复制到 `dist/`）。 |
| `AGENTS.md` | 随包发布的包根 AI 代理入口指南。 |

每个节点接受三种字段：

- **组件属性** — 像代码一样审查的手工维护字段表，与组件属性类型保持同步。当组件属性变化时，请在同一次变更中更新其 `fields.ts`。
- **共享 Hx 属性和 DOM 分组** — 在 `ai/spec/common.ts` 中描述一次；节点的字段表列出它通过分组继承的共享名称。
- **编写语义** — 在 `ai/components/<name>/builder.ts` 中按节点书写：描述、元素引用、工厂列表、调用签名、说明和有序示例。

`test/ai-spec.test.ts` 断言每个节点的字段列表恰好覆盖其字段加上共享条目——不多不少——并且必填/可选项保持互斥、每个元素基础都存在、每个使用模式格式良好。`test/acceptance.test.ts` 断言每个节点都有构造函数/渲染夹具、每个字段都会以带字段名的错误拒绝无效值，并且共享视觉/响应式属性会渲染其 data 属性。
