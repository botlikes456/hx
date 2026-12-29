# AI 词汇表

**AI 代理：先阅读 `@hxbl/page/ai/vocabulary.json`（安装于
`node_modules/@hxbl/page/dist/ai/vocabulary.json`），再按任务加载它指向的拆分文件（`patterns.json`、`reference.json`、`page-examples.json`、`api.json`），并遵循包内 `AGENTS.md` 的工作流清单。** 启用 AI 引导时，运行时在每次校验或渲染时都会输出指向该词汇表的引导消息。

页面词汇表以五个纯 JSON 资产发布：

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

它们无需运行库即可使用，也不依赖运行时导出。每个文件都有自己的 `version`、`description` 和 `how_to_use`；内容只存在于一个文件中，不会在资产之间重复。

## 清单结构

`vocabulary.json` 字段说明：

| 字段 | 内容 |
| --- | --- |
| `version` | 生成这些资产的包版本。 |
| `description` | 词汇表的一段式摘要。 |
| `how_to_use` | 阅读顺序及配套资产的文件映射。 |
| `guide` | 如何阅读本文件：树规则、节点拼写、DOM 分组与提示、元素处理、types/field_types 查找、共享字段解析、省略默认值和覆盖层模板。 |
| `example` | 一个完整且合法的页面表达式。 |
| `nodes` | 节点条目，按 `shared_fields[ref ?? name]` 合并；自带 `type` 和 `description` 的字段条目为独立字段，`ref`（非节点字段）用于选择次级共享目录键。 |
| `shared_fields` | 只存一次的共享字段定义，通过字段名引用。 |
| `field_types` | 可复用的复杂字段类型表达式，由 `field.type` 按名称引用。 |
| `wrap_nodes` | 页面级包装（`page.flex`、`page.grid`）及其工厂。 |
| `types` | 共享类型名（`HxGap`、`HxColor`、`HxGridColumns` 等）及其允许值。 |
| `bases` | 按渲染元素类型列出透传的 `attrs` 名称和 `events` 处理器名称。 |
| `catalog` | 节点目录行（`area`、`node`、`role`）。 |
| `composition` | 仅组合导出及其角色。 |
| `files` | 指向 `patterns.json`、`reference.json`、`page-examples.json` 和 `api.json` 的指针、条目数量及使用说明。 |
| `skill_materialization` | 将 patterns/reference 物化为宿主项目 skill 的指导。 |

配套拆分资产（各自带有 `description` 和 `how_to_use`）：

| 文件 | 内容 |
| --- | --- |
| `patterns.json` | 场景与工作流模式，包含 `name`、`tags`、`related`、`kind`（`page-dsl`/`runtime`/`workflow`）、`exampleFormat`（`dsl`/`typescript`/`questions`）、`when`、`how`、`nodes` 和 `example`。 |
| `reference.json` | 结构化参考主题（tokens、containers、components、data-model、styling、i18n、styling-hooks、field-semantics、native-capabilities、type-shapes）。 |
| `page-examples.json` | 四组完整的 `design` JSON -> `dsl` 页面示例（列表、详情/编辑、创建表单、仪表盘）。 |
| `api.json` | `@hxbl/data`、`@hxbl/components` 和 `@hxbl/page` 的全部公开运行时导出，按包和适用场景分组，包含 `when`、`rules`、`examples` 以及条目的 `name`/`kind`/可选摘要。 |

`nodes` 中每个条目包含：

- `type` — `$nodeType` 判别符（`$hx-flex`、`$hx-button`、`hxc`、`rc` 等）。
- `description` — 节点的一句话角色说明。
- `element` — `bases` 中的键，命名渲染元素支持的属性和事件；渲染任意组件的节点（如 `rc`）省略该字段并自行说明字段。
- `fields` — 按编写顺序排列的节点字段列表。每个条目按 `{...shared_fields[entry.ref ?? entry.name], ...entry（不含 ref）}` 解析；解析后的每个字段恰好带有 `required: true` 或 `optional: true` 之一，以及 `type`、可选 `values`、`default`、`defaultConfig` 和 `description`。
- `authoring` — 节点在代码中的编写方式：
  - `factories` — 构造函数/工厂名（`flex`、`flex.horizontal`、`callout.info` 等）。
  - `call` — 调用约定与必填参数。
  - `notes` — 变体规则和组件细节。
  - `wraps` — 适用该节点的 `wrap_nodes` 条目名（如有）。
  - `examples` — 同一节点从最简调用到完整调用的有序示例。

字段 `type` 若列在 `field_types` 下，则解析为该完整类型表达式；若列在 `types` 下，则该条目列出允许值。`default` 是省略字段时使用的值，`defaultConfig` 指明可覆盖该默认值的 `configHx*` / `HxSettings` 条目。省略有效值等于默认值的字段。

## 阅读规则

`guide` 字段中的关键规则：

- 页面是一个根节点：`$hx-flex` 或 `$hx-grid`。节点是带有 `$nodeType` 和 `nodes` 中已解析字段的对象；子节点通过 `$children` 嵌套且永远写在最后。容器包括 `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog` 和 `drawer`；`tabs` 与 `table` 在其字段中承载嵌套页面内容。
- 构造函数的参数为先父选项、后子节点；在合理时两部分均可省略。内容优先的工厂遵循其字段顺序（`button(text, options?)`、`basic(tag, options?, children?)`、`input.number(pattern, options)`）。纯 JSON 节点使用 `$nodeType` 和 `$children`，绝不使用 `type`/`children`。
- `$children` 和内容槽中的内容值接受非空字符串、数字、React 元素、页面节点或其数组；空字符串、`null`、布尔值和普通对象会被拒绝。React 元素原样传递，不会被翻译或序列化。表格单元格内容节点接收行对象作为 `$model`，而表头/排序/筛选标题节点不继承表格模型。
- 样式与布局扩展：优先使用 token 属性（padding/margin 4/8/12/16/20px，gapX 8/16/24/32/40px，gapY 4/8/12/16/20px，网格列数 12/15/16）；`paddingY` 在 flex/grid/box 上被遮蔽（使用 `paddingT`+`paddingB`）；精确值使用 `$style` 槽（`--hx-padding-*-this`、`--hx-cell-gap-*-this`、`--hx-margin-*-this`）或非分层 CSS；-10..10px 数值 margin 通过 `$attrs` `data-hx-margin-t/r/b/l`；网格放置为 1 基 1..16，仅作用于直接 HxGrid 子节点且需显式 `gridColumnSpan`。
- 宿主集成：`api.json` 按场景记录 `@hxbl/data`、`@hxbl/components` 和 `@hxbl/page` 的全部公开运行时导出，包括 HxRoot/Provider 栈、HxSettings/configHx*、导出的 hooks、工具函数、日历提供者插件和表格选择组件。
- 端到端交付：遵循 `spec-or-chat-to-page-delivery-workflow`（校准受众 -> 用默认值澄清 -> 设计 JSON -> 实现 -> 校验 -> 视觉验证 -> 交付时说明假设）。
- 组件属性位于顶层。`$attrs`、`$style`、`$events` 和 `$tooltip` 分开存放。`$attrs` 接受对象（包括响应式 `data-*` 函数和 `emptyValued` 数组）或空字符串标志名数组；可用属性与事件名来自 `bases[element]`。组件自行生成 `data-hx-*` 属性，这些属性由内部管理，不得通过 `$attrs` 写入。
- `$` 前缀字段绑定响应式模型：`$model` 是对象，`$field` 是路径；`$visible`、`$disabled` 和 `$readonly` 接受布尔值、函数或 monitor 形式；`$change` 接受返回 `'repaint'` 的规则；`$check` 是带 `on`、`handle` 和可选 `scopes` 的校验规则；`$label`/`$labelTooltip`/`$labelBox` 通过 `HxWithLabel` 渲染。
- `$model` 通过 `flex`、`grid`、`box`、`panel`、`tabs` 和 `basic` 容器传播（先解析容器自身的 `$field`）；后代节点可省略 `$model`。显式子 `$model` 覆盖继承。覆盖层内容接收传给 `context.overlay.show(id, model)` 的模型。
- 共享属性按节点选择性生效。请检查节点解析后的 `fields`；不要假设每个节点都有某个公共属性。
- 覆盖层节点是按唯一 `id` 注册的模板。命名句柄简写使用方法名作为 id（`dialog.edit(...)`、`alert.question.deleteConfirm(...)`、`toast.info.infoToast(...)`）；直接预设调用需显式 `id`。通过 `context.overlay.show(id, model)` 触发；在覆盖层内容中使用 `context.overlay.hide(instanceHandle, callback?)` 或 `findClosestHxOverlayInstance(context)?.hide(...)` 隐藏。
- 事件处理器和 `$` 属性函数是代码而非 JSON。处理器接收 `(event, model, context)`。
- 场景专属样式是通过 `$attrs` 传入的可选 `data-hx-*` 钩子（例如 `data-hx-label-input-embed` 与 `data-hx-label-input-prefix`/`-suffix` 以及 `data-hx-label-svg-icon`）；详见 `scenario-specific-style-hooks` 模式。
- 运行时：在应用入口导入一次 `@hxbl/components/hx-components.css`。`validatePage(tree)` 返回收集器；调用 `.result()` 得到 `{valid, errors}`。`renderRoot` 包裹 `HxRoot`，`renderPage` 不包裹；无效树返回列出错误的 `<pre>` 元素。校验与 `[hx-page]` AI 引导消息默认开发环境开启、生产环境关闭，可用 `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` 覆盖（`enabled: undefined` 恢复默认）；详见 `api.json` 的 `page-runtime-and-validation` 分组。
- 不要臆造未列出的字段。在代码中，使用 `authoring.factories` 之一并按 `authoring.call` 构建节点；在纯 JSON 中，直接以 `$nodeType` 写节点对象。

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
| `static-page-files-and-separated-functions` | 组织页面源文件：让页面布局、页面自有函数和远程交互函数尽量静态化，并按页面分文件存放。 |

每个模式的 `example` 是一个紧凑的代码字符串，展示推荐的组合方式。

## 词汇表的来源

`ai/` 目录是 `@hxbl/page` 面向 AI 的层。它位于 `src` 之外，因为不是包的运行时；构建会把五个 JSON 资产写入 `dist/ai/`（`vocabulary.json`、`patterns.json`、`reference.json`、`page-examples.json`、`api.json`），全部发布在 `@hxbl/page/ai/` 下。包根还附带 `AGENTS.md` 和 README 的 `For AI agents` 一节，指向这些资产。

| 路径 | 用途 |
| --- | --- |
| `ai/types.ts` | AI 层的契约：节点/字段规格、模式、参考主题、页面示例和 API 目录条目。 |
| `ai/field.ts` | 可选和必填字段表条目的辅助函数。 |
| `ai/registry.ts` | 与运行时节点注册表对应的规格注册表（`registerNodeSpec`、`nodeSpecs`）。 |
| `ai/vocabulary.ts` | 构建拆分资产，去重共享字段与类型别名，并组装 guide/examples/patterns/reference/API。 |
| `ai/api.ts` | `@hxbl/data`、`@hxbl/components` 和 `@hxbl/page` 全部公开运行时导出的完整目录，按使用场景分组。 |
| `ai/reference.ts` | 结构化参考主题、节点目录、组合和 skill 物化数据。 |
| `ai/page-examples.ts` | 四组完整的 design JSON -> DSL 页面示例。 |
| `ai/spec/base.ts` | 元素基础和共享类型值（`HxColor`、`HxGap` 等）。 |
| `ai/spec/common.ts` | 共享字段描述（`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、尺寸/间距/单元格属性、DOM 分组、提示、带校验和带标签字段）。 |
| `ai/spec/groups.ts` | 共享公共字段名称组，使每个节点声明其组件所接受的精确共享块。 |
| `ai/builder/std.ts` | `composeFields` 和 `markRequired` 组装节点的字段列表。 |
| `ai/components/<name>/` | 每个节点一个目录：`fields.ts` 是手工维护的字段表；`builder.ts` 记录并注册其 `NodeSpec`；`index.ts` 重新导出两者。 |
| `ai/components/index.ts` | 按词汇表注册顺序为每个节点提供一个命名空间。 |
| `ai/write.ts` | 写入 `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`（由构建调用）。 |
| `ai/README.md` | AI 层的编写说明（不会复制到 `dist/`）。 |
| `AGENTS.md` | 随包发布的包根 AI 代理入口指南。 |

每个节点接受三种字段：

- **组件属性** — 像代码一样审查的手工维护字段表，与组件属性类型保持同步。当组件属性变化时，请在同一次变更中更新其 `fields.ts`。
- **共享 Hx 属性和 DOM 分组** — 在 `ai/spec/common.ts` 中描述一次；节点的字段表列出它通过分组继承的共享名称。
- **编写语义** — 在 `ai/components/<name>/builder.ts` 中按节点书写：描述、元素引用、工厂列表、调用签名、说明和有序示例。

`test/ai-spec.test.ts` 断言每个节点的字段列表解析后恰好覆盖其字段加上共享条目、必填/可选项保持互斥、每个元素基础都存在、每个模式格式良好且 tag 唯一、related 对称，每个拆分资产自描述，且资产之间没有长内容重复。`test/ai-api.test.ts` 断言 `api.json` 恰好列出三个模块的全部运行时导出各一次，并带有场景、规则和示例。`test/acceptance.test.ts` 断言每个节点都有构造函数/渲染夹具、每个字段都会以带字段名的错误拒绝无效值，并且共享视觉/响应式属性会渲染其 data 属性。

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
