# @hxbl/components

HX 是一个轻量、由设计系统驱动的 React 企业级组件库，以及它所构建于其上的响应式数据层。本区域记录 `@hxbl/components`；数据层位于 [`@hxbl/data`](/data/overview)。

## 包

| 包 | 描述 |
|---|---|
| [`@hxbl/data`](/data/overview) | 基于代理的响应式数据模型，具有按路径寻址的变更事件，无运行时依赖 |
| [`@hxbl/components`](/components/overview) | React 组件库：表单控件、布局、浮层、表格、标签页、上传，以及多日历日期时间选择器 |
| [`@hxbl/page`](/page/overview) | 可读的树状页面 DSL，用普通数据构建 HX 页面 |

## 快速开始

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

内置标签（对话框按钮、上传消息、占位符）是 i18n key。库不会安装默认语言包：请在渲染前安装一个，例如 `StdHxLanguages.install('en', HxI18NDefaults)`。参见 [I18n](/components/i18n)。

## 组件索引

| 组件 | 页面 | 描述 |
|-----------|------|-------------|
| **表单** | | |
| 按钮 | [→](/components/button) | 带颜色／变体系统的操作触发器 |
| 输入框 | [→](/components/input) | 带前缀／后缀的文本／密码输入框 |
| 格式化输入 | [→](/components/format-input) | 格式化的数字／日期／时间输入 |
| 多行文本 | [→](/components/textarea) | 多行文本，自动增长 |
| 复选框 | [→](/components/checkbox) | 带值对的单个复选框 |
| 单选框 | [→](/components/radio) | 支持取消选择的单个单选框 |
| 多选复选框 | [→](/components/mcheckbox) | 多选复选框组 |
| 单选组 | [→](/components/mradio) | 单选框组 |
| 选择器 | [→](/components/select) | 带筛选／排序／清除的下拉 |
| 多选选择器 | [→](/components/mselect) | 带可移除徽标的多选下拉 |
| 日期时间选择器 | [→](/components/date-time-picker) | 带日历弹出层和多日历支持的日期／时间选择器 |
| 上传 | [→](/components/upload) | 带进度跟踪的文件上传 |
| 表格 | [→](/components/table) | 支持排序、筛选、选择的数据网格 |
| 带标签组件 | [→](/components/with-label) | 为任意组件添加标签行的高阶组件 |
| **布局** | | |
| 容器 | [→](/components/box) | 带边框／内边距的容器 |
| 弹性布局 | [→](/components/flex) | 带方向／对齐／间距的 Flexbox |
| 网格布局 | [→](/components/grid) | 支持 12/15/16 列的 CSS Grid |
| 分隔线 | [→](/components/separator) | 水平／垂直分隔线 |
| 语义化组件 | [→](/components/penetrable-basic) | 语义化 HTML 包装器（HxDiv、HxH1……） |
| **展示** | | |
| 徽标 | [→](/components/badge) | 状态胶囊／标签 |
| 标签 | [→](/components/label) | 带悬停／激活状态的样式化文本 |
| 选项标签 | [→](/components/options-label) | 将绑定值解析为选项标签 |
| 提示框 | [→](/components/callout) | 内联警告消息 |
| 图标 | [→](/components/icons) | 62 个 SVG 图标组件 |
| **浮层** | | |
| 浮层系统 | [→](/components/overlay) | 基于 Portal 的模态框／抽屉／轻提示系统 |
| 警告弹窗 | [→](/components/alert) | 模态警告对话框 |
| 轻提示 | [→](/components/toast) | 非阻塞通知 |
| 弹出层 | [→](/components/popup) | 锚定的弹出浮层 |
| 操作菜单 | [→](/components/actions) | 下拉操作菜单 |
| **结构** | | |
| 标签页 | [→](/components/tabs) | 带表头导航的标签页内容 |
| 面板 | [→](/components/panel) | 带表头的可折叠面板 |
| 分页 | [→](/components/pagination) | 带每页大小选择器的分页导航 |
| 按钮栏 | [→](/components/button-bar) | 水平按钮分组 |
| **校验** | | |
| 校验组件 | [→](/components/with-check) | 校验 HOC + 预置变体 |
| **共享** | | |
| 通用概念 | [→](/components/common) | 全局配置、样式约定、事件转发 |
| 组件设计 | [→](/components/design) | 组件代码设计理念及其优势 |
| 样式系统 | [→](/components/styling) | token、插槽和数据属性驱动的 CSS |
| 主题 | [→](/components/theming) | 主题切换和自定义调色板 |
| 国际化（i18n） | [→](/components/i18n) | 国际化系统与内置 key |
| data-hx-* 属性 | [→](/components/data-attributes) | 每个组件的所有 `data-hx-*` 属性 |
| Hooks（钩子） | [→](/components/hooks) | useHxPopup、usePopupVisibleRef、共享内部 hook |
| 工具 | [→](/components/utilities) | readPaginationData、parseFileName、日期本地化…… |
| 提示气泡 | [→](/components/tooltip) | 共享的 `tooltip` prop 和提示上下文 |

## 架构

- **响应式绑定** — 通过 `ERO.getValue()`/`ERO.setValue()` 实现 `$model` + `$field` 模式。`$model` 会自动传播到子级。
- **设计 token** — 通过 `data-*` 属性（`data-hx-button`、`data-hx-color`）进行样式化。不使用 CSS-in-JS。
- **全局配置** — 每个组件组暴露 `configHx*()` 用于设置默认值，在渲染时读取。
- **基于事件** — 弹出层、浮层、标签页、上传使用内部 `EventEmitter` 进行跨组件通信。

## 许可证

非商业使用按 MIT 条款授权。商业使用需要免费注册和认证。每个商业项目必须单独注册。参见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。

注册方式：

- **微信（更快）**：搜索账号 `bradwoo8621`，并在好友申请中写明“request for HXBL”。
- **GitHub issue**：在 [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) 提交 issue。issue 会不定期查看，因此微信渠道通常更快。

商业授权联系方式：[bradwoo8621](https://github.com/bradwoo8621)。
