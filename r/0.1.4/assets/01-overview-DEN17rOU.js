import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# @hxbl/components

HX 是一个轻量、由设计系统驱动的 React 企业级组件库，以及它所构建于其上的响应式数据层。本区域记录 \`@hxbl/components\`；数据层位于 [\`@hxbl/data\`](/data/overview)。

## 包

| 包 | 描述 |
|---|---|
| [\`@hxbl/data\`](/data/overview) | 基于代理的响应式数据模型，具有按路径寻址的变更事件，无运行时依赖 |
| [\`@hxbl/components\`](/components/overview) | React 组件库：表单控件、布局、浮层、表格、标签页、上传，以及多日历日期时间选择器 |
| [\`@hxbl/page\`](/page/overview) | 可读的树状页面 DSL，用普通数据构建 HX 页面 |

## 快速开始

\`\`\`bash
pnpm add @hxbl/components
\`\`\`

\`\`\`tsx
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
\`\`\`

内置标签（对话框按钮、上传消息、占位符）是 i18n key。库不会安装默认语言包：请在渲染前安装一个，例如 \`StdHxLanguages.install('en', HxI18NDefaults)\`。参见 [I18n](/components/i18n)。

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
| data-hx-* 属性 | [→](/components/data-attributes) | 每个组件的所有 \`data-hx-*\` 属性 |
| Hooks（钩子） | [→](/components/hooks) | useHxPopup、usePopupVisibleRef、共享内部 hook |
| 工具 | [→](/components/utilities) | readPaginationData、parseFileName、日期本地化…… |
| 提示气泡 | [→](/components/tooltip) | 共享的 \`tooltip\` prop 和提示上下文 |

## 架构

- **响应式绑定** — 通过 \`ERO.getValue()\`/\`ERO.setValue()\` 实现 \`$model\` + \`$field\` 模式。\`$model\` 会自动传播到子级。
- **设计 token** — 通过 \`data-*\` 属性（\`data-hx-button\`、\`data-hx-color\`）进行样式化。不使用 CSS-in-JS。
- **全局配置** — 每个组件组暴露 \`configHx*()\` 用于设置默认值，在渲染时读取。
- **基于事件** — 弹出层、浮层、标签页、上传使用内部 \`EventEmitter\` 进行跨组件通信。

## 许可证

非商业使用按 MIT 条款授权。商业使用需要免费注册和认证。每个商业项目必须单独注册。参见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。

注册方式：

- **微信（更快）**：搜索账号 \`bradwoo8621\`，并在好友申请中写明“request for HXBL”。
- **GitHub issue**：在 [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) 提交 issue。issue 会不定期查看，因此微信渠道通常更快。

商业授权联系方式：[bradwoo8621](https://github.com/bradwoo8621)。
`;function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`hxblcomponents`,children:`@hxbl/components`}),`
`,(0,t.jsxs)(n.p,{children:[`HX 是一个轻量、由设计系统驱动的 React 企业级组件库，以及它所构建于其上的响应式数据层。本区域记录 `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`；数据层位于 `,(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),`。`]}),`
`,(0,t.jsx)(n.h2,{id:`包`,children:`包`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`包`}),(0,t.jsx)(n.th,{children:`描述`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})})}),(0,t.jsx)(n.td,{children:`基于代理的响应式数据模型，具有按路径寻址的变更事件，无运行时依赖`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})})}),(0,t.jsx)(n.td,{children:`React 组件库：表单控件、布局、浮层、表格、标签页、上传，以及多日历日期时间选择器`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/page/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})}),(0,t.jsx)(n.td,{children:`可读的树状页面 DSL，用普通数据构建 HX 页面`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`快速开始`,children:`快速开始`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pnpm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` add`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Import the stylesheet first, so application styles can override it.`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components/hx-components.css'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxButton, HxInput, HxFlex } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { reactive } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` form`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ username: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, password: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` direction`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"dir-y"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` gapY`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"md"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` paddingX`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"lg"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"username"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Username"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"password"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"password"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Login"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onClick`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{() `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` login`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(form)} />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxFlex`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`内置标签（对话框按钮、上传消息、占位符）是 i18n key。库不会安装默认语言包：请在渲染前安装一个，例如 `,(0,t.jsx)(n.code,{children:`StdHxLanguages.install('en', HxI18NDefaults)`}),`。参见 `,(0,t.jsx)(n.a,{href:`/components/i18n`,children:`I18n`}),`。`]}),`
`,(0,t.jsx)(n.h2,{id:`组件索引`,children:`组件索引`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`组件`}),(0,t.jsx)(n.th,{children:`页面`}),(0,t.jsx)(n.th,{children:`描述`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`表单`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`按钮`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button`,children:`→`})}),(0,t.jsx)(n.td,{children:`带颜色／变体系统的操作触发器`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`输入框`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/input`,children:`→`})}),(0,t.jsx)(n.td,{children:`带前缀／后缀的文本／密码输入框`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`格式化输入`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/format-input`,children:`→`})}),(0,t.jsx)(n.td,{children:`格式化的数字／日期／时间输入`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`多行文本`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/textarea`,children:`→`})}),(0,t.jsx)(n.td,{children:`多行文本，自动增长`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`复选框`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/checkbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`带值对的单个复选框`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`单选框`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/radio`,children:`→`})}),(0,t.jsx)(n.td,{children:`支持取消选择的单个单选框`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`多选复选框`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mcheckbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`多选复选框组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`单选组`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mradio`,children:`→`})}),(0,t.jsx)(n.td,{children:`单选框组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`选择器`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/select`,children:`→`})}),(0,t.jsx)(n.td,{children:`带筛选／排序／清除的下拉`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`多选选择器`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mselect`,children:`→`})}),(0,t.jsx)(n.td,{children:`带可移除徽标的多选下拉`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`日期时间选择器`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/date-time-picker`,children:`→`})}),(0,t.jsx)(n.td,{children:`带日历弹出层和多日历支持的日期／时间选择器`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`上传`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/upload`,children:`→`})}),(0,t.jsx)(n.td,{children:`带进度跟踪的文件上传`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`表格`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/table`,children:`→`})}),(0,t.jsx)(n.td,{children:`支持排序、筛选、选择的数据网格`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`带标签组件`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`为任意组件添加标签行的高阶组件`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`布局`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`容器`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/box`,children:`→`})}),(0,t.jsx)(n.td,{children:`带边框／内边距的容器`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`弹性布局`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/flex`,children:`→`})}),(0,t.jsx)(n.td,{children:`带方向／对齐／间距的 Flexbox`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`网格布局`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/grid`,children:`→`})}),(0,t.jsx)(n.td,{children:`支持 12/15/16 列的 CSS Grid`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`分隔线`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/separator`,children:`→`})}),(0,t.jsx)(n.td,{children:`水平／垂直分隔线`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`语义化组件`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/penetrable-basic`,children:`→`})}),(0,t.jsx)(n.td,{children:`语义化 HTML 包装器（HxDiv、HxH1……）`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`展示`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`徽标`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/badge`,children:`→`})}),(0,t.jsx)(n.td,{children:`状态胶囊／标签`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`标签`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/label`,children:`→`})}),(0,t.jsx)(n.td,{children:`带悬停／激活状态的样式化文本`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`选项标签`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/options-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`将绑定值解析为选项标签`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`提示框`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/callout`,children:`→`})}),(0,t.jsx)(n.td,{children:`内联警告消息`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`图标`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/icons`,children:`→`})}),(0,t.jsx)(n.td,{children:`62 个 SVG 图标组件`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`浮层`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`浮层系统`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overlay`,children:`→`})}),(0,t.jsx)(n.td,{children:`基于 Portal 的模态框／抽屉／轻提示系统`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`警告弹窗`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/alert`,children:`→`})}),(0,t.jsx)(n.td,{children:`模态警告对话框`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`轻提示`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/toast`,children:`→`})}),(0,t.jsx)(n.td,{children:`非阻塞通知`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`弹出层`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/popup`,children:`→`})}),(0,t.jsx)(n.td,{children:`锚定的弹出浮层`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`操作菜单`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/actions`,children:`→`})}),(0,t.jsx)(n.td,{children:`下拉操作菜单`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`结构`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`标签页`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tabs`,children:`→`})}),(0,t.jsx)(n.td,{children:`带表头导航的标签页内容`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`面板`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/panel`,children:`→`})}),(0,t.jsx)(n.td,{children:`带表头的可折叠面板`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`分页`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/pagination`,children:`→`})}),(0,t.jsx)(n.td,{children:`带每页大小选择器的分页导航`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`按钮栏`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button-bar`,children:`→`})}),(0,t.jsx)(n.td,{children:`水平按钮分组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`校验`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`校验组件`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-check`,children:`→`})}),(0,t.jsx)(n.td,{children:`校验 HOC + 预置变体`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`共享`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`通用概念`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/common`,children:`→`})}),(0,t.jsx)(n.td,{children:`全局配置、样式约定、事件转发`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`组件设计`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/design`,children:`→`})}),(0,t.jsx)(n.td,{children:`组件代码设计理念及其优势`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`样式系统`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/styling`,children:`→`})}),(0,t.jsx)(n.td,{children:`token、插槽和数据属性驱动的 CSS`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`主题`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/theming`,children:`→`})}),(0,t.jsx)(n.td,{children:`主题切换和自定义调色板`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`国际化（i18n）`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/i18n`,children:`→`})}),(0,t.jsx)(n.td,{children:`国际化系统与内置 key`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`data-hx-* 属性`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/data-attributes`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`每个组件的所有 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Hooks（钩子）`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/hooks`,children:`→`})}),(0,t.jsx)(n.td,{children:`useHxPopup、usePopupVisibleRef、共享内部 hook`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`工具`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/utilities`,children:`→`})}),(0,t.jsx)(n.td,{children:`readPaginationData、parseFileName、日期本地化……`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`提示气泡`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tooltip`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`共享的 `,(0,t.jsx)(n.code,{children:`tooltip`}),` prop 和提示上下文`]})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`架构`,children:`架构`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`响应式绑定`}),` — 通过 `,(0,t.jsx)(n.code,{children:`ERO.getValue()`}),`/`,(0,t.jsx)(n.code,{children:`ERO.setValue()`}),` 实现 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),` 模式。`,(0,t.jsx)(n.code,{children:`$model`}),` 会自动传播到子级。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`设计 token`}),` — 通过 `,(0,t.jsx)(n.code,{children:`data-*`}),` 属性（`,(0,t.jsx)(n.code,{children:`data-hx-button`}),`、`,(0,t.jsx)(n.code,{children:`data-hx-color`}),`）进行样式化。不使用 CSS-in-JS。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`全局配置`}),` — 每个组件组暴露 `,(0,t.jsx)(n.code,{children:`configHx*()`}),` 用于设置默认值，在渲染时读取。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`基于事件`}),` — 弹出层、浮层、标签页、上传使用内部 `,(0,t.jsx)(n.code,{children:`EventEmitter`}),` 进行跨组件通信。`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`许可证`,children:`许可证`}),`
`,(0,t.jsxs)(n.p,{children:[`非商业使用按 MIT 条款授权。商业使用需要免费注册和认证。每个商业项目必须单独注册。参见 `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/blob/main/LICENSE`,children:`LICENSE`}),`。`]}),`
`,(0,t.jsx)(n.p,{children:`注册方式：`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`微信（更快）`}),`：搜索账号 `,(0,t.jsx)(n.code,{children:`bradwoo8621`}),`，并在好友申请中写明“request for HXBL”。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub issue`}),`：在 `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/issues`,children:`https://github.com/botlikes456/hx/issues`}),` 提交 issue。issue 会不定期查看，因此微信渠道通常更快。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`商业授权联系方式：`,(0,t.jsx)(n.a,{href:`https://github.com/bradwoo8621`,children:`bradwoo8621`}),`。`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};