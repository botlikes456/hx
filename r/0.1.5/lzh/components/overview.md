# @hxbl/components

HX 乃轻量、以设计系统为导、为企业应用而设之 React 组件库，并其所基之响应式数据层。此区述 `@hxbl/components`；数据层则见 [`@hxbl/data`](/data/overview)。

## 诸包

| 包 | 述 |
|---|---|
| [`@hxbl/data`](/data/overview) | 基于代理之响应式数据模型，具路径指址之变更事件，无运行时依赖 |
| [`@hxbl/components`](/components/overview) | React 组件库：表单控件、布局、浮层、表、标签页、上传，及多历之日期时间选择器 |
| [`@hxbl/page`](/page/overview) | 可读之树形页面 DSL，以朴素数据筑 HX 页面 |

## 速起

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

内建之标签（对话按钮、上传消息、占位符）皆为 i18n 之键。此库不装默认语言包：渲染之前当装其一，如 `StdHxLanguages.install('en', HxI18NDefaults)`。见[国际化](/components/i18n)。

## 组件索引

| 组件 | 页 | 述 |
|-----------|------|-------------|
| **表单** | | |
| Button | [→](/components/button) | 动作之触发器，具色/变体之制 |
| Input | [→](/components/input) | 文本/密码输入，具前/后缀 |
| FormatInput | [→](/components/format-input) | 格式化之数/日期/时间输入 |
| Textarea | [→](/components/textarea) | 多行文本，可自增 |
| Checkbox | [→](/components/checkbox) | 单复选框，具值对 |
| Radio | [→](/components/radio) | 单单选钮，可取消选择 |
| MCheckbox | [→](/components/mcheckbox) | 多复选框之组 |
| MRadio | [→](/components/mradio) | 单选钮之组 |
| Select | [→](/components/select) | 下拉，具筛选/排序/清除 |
| MSelect | [→](/components/mselect) | 多选下拉，具可除之徽标 |
| DateTimePicker | [→](/components/date-time-picker) | 日期/时间选择器，具日历浮层与多历之支持 |
| Upload | [→](/components/upload) | 文件上传，具进度跟踪 |
| Table | [→](/components/table) | 数据网格，具排序、筛选、选择 |
| 附标签 | [→](/components/with-label) | 为任意组件加标签行之高阶组件 |
| **布局** | | |
| Box | [→](/components/box) | 容器，具边框/内距 |
| Flex | [→](/components/flex) | 弹性盒，具方向/对齐/间距 |
| Grid | [→](/components/grid) | CSS 网格，具 12/15/16 列 |
| Separator | [→](/components/separator) | 水平/竖直之分隔 |
| PenetrableBasic | [→](/components/penetrable-basic) | 语义 HTML 之裹（HxDiv、HxH1……） |
| **显示** | | |
| Badge | [→](/components/badge) | 状态之丸/标签 |
| Label | [→](/components/label) | 有样式之文本，具悬停/活动之态 |
| Options Label | [→](/components/options-label) | 解所系之值为选项标签 |
| Callout | [→](/components/callout) | 内联之提醒 |
| Icons | [→](/components/icons) | 62 个 SVG 图标组件 |
| **浮层** | | |
| Overlay | [→](/components/overlay) | 基于 Portal 之模态/抽屉/浮信之制 |
| Alert | [→](/components/alert) | 模态提醒之对话 |
| Toast | [→](/components/toast) | 不阻之通知 |
| Popup | [→](/components/popup) | 锚定之弹出浮层 |
| Actions | [→](/components/actions) | 下拉动作之菜单 |
| **结构** | | |
| Tabs | [→](/components/tabs) | 标签页之内容，具首部导航 |
| Panel | [→](/components/panel) | 可折之面板，具首部 |
| Pagination | [→](/components/pagination) | 页之导航，具大小选择 |
| ButtonBar | [→](/components/button-bar) | 水平之按钮组 |
| **校验** | | |
| WithCheck | [→](/components/with-check) | 校验之高阶组件 + 预制之变体 |
| **共用** | | |
| Common | [→](/components/common) | 全局配置、样式之约、事件之转 |
| Design | [→](/components/design) | 组件代码设计之旨及其利 |
| Styling | [→](/components/styling) | 记号、槽，及以数据属性驱动之 CSS |
| Theming | [→](/components/theming) | 主题之切换与自定义之调色 |
| I18n | [→](/components/i18n) | 国际化之制与内建之键 |
| Data Attributes | [→](/components/data-attributes) | 每组件之诸 `data-hx-*` 属性 |
| Hooks | [→](/components/hooks) | useHxPopup、usePopupVisibleRef，及共用之内钩子 |
| Utilities | [→](/components/utilities) | readPaginationData、parseFileName、日期之本地化…… |
| Tooltip | [→](/components/tooltip) | 共用之 `tooltip` prop 与 tooltip 上下文 |

## 架构

- **响应式系属** —— 以 `ERO.getValue()`/`ERO.setValue()` 行 `$model` + `$field` 之式。`$model` 自动传于子。
- **设计记号** —— 以 `data-*` 属性（`data-hx-button`、`data-hx-color`）为样式。无 CSS-in-JS。
- **全局配置** —— 每组组件各出 `configHx*()` 以定默认，于渲染时读之。
- **基于事件** —— 弹出、浮层、标签页、上传皆用内之 `EventEmitter` 以作跨组件之通信。

## 许可

非商业之用，依 MIT 之条款授权。商业之用，须免费登记而认证。每一商业之项目，须各自登记。见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。

登记之途有二：

- **微信（较速）**：搜索账号 `bradwoo8621`，于好友之请注「request for HXBL」。
- **GitHub issue**：于 [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) 开一 issue。Issue 间或检之，故微信之途常较速。

商业授权之联络：[bradwoo8621](https://github.com/bradwoo8621)。
