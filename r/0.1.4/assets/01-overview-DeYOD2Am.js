import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# @hxbl/components

HX 乃轻量、以设计系统为导、为企业应用而设之 React 组件库，并其所基之响应式数据层。此区述 \`@hxbl/components\`；数据层则见 [\`@hxbl/data\`](/data/overview)。

## 诸包

| 包 | 述 |
|---|---|
| [\`@hxbl/data\`](/data/overview) | 基于代理之响应式数据模型，具路径指址之变更事件，无运行时依赖 |
| [\`@hxbl/components\`](/components/overview) | React 组件库：表单控件、布局、浮层、表、标签页、上传，及多历之日期时间选择器 |
| [\`@hxbl/page\`](/page/overview) | 可读之树形页面 DSL，以朴素数据筑 HX 页面 |

## 速起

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

内建之标签（对话按钮、上传消息、占位符）皆为 i18n 之键。此库不装默认语言包：渲染之前当装其一，如 \`StdHxLanguages.install('en', HxI18NDefaults)\`。见[国际化](/components/i18n)。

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
| Data Attributes | [→](/components/data-attributes) | 每组件之诸 \`data-hx-*\` 属性 |
| Hooks | [→](/components/hooks) | useHxPopup、usePopupVisibleRef，及共用之内钩子 |
| Utilities | [→](/components/utilities) | readPaginationData、parseFileName、日期之本地化…… |
| Tooltip | [→](/components/tooltip) | 共用之 \`tooltip\` prop 与 tooltip 上下文 |

## 架构

- **响应式系属** —— 以 \`ERO.getValue()\`/\`ERO.setValue()\` 行 \`$model\` + \`$field\` 之式。\`$model\` 自动传于子。
- **设计记号** —— 以 \`data-*\` 属性（\`data-hx-button\`、\`data-hx-color\`）为样式。无 CSS-in-JS。
- **全局配置** —— 每组组件各出 \`configHx*()\` 以定默认，于渲染时读之。
- **基于事件** —— 弹出、浮层、标签页、上传皆用内之 \`EventEmitter\` 以作跨组件之通信。

## 许可

非商业之用，依 MIT 之条款授权。商业之用，须免费登记而认证。每一商业之项目，须各自登记。见 [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)。

登记之途有二：

- **微信（较速）**：搜索账号 \`bradwoo8621\`，于好友之请注「request for HXBL」。
- **GitHub issue**：于 [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) 开一 issue。Issue 间或检之，故微信之途常较速。

商业授权之联络：[bradwoo8621](https://github.com/bradwoo8621)。
`;function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`hxblcomponents`,children:`@hxbl/components`}),`
`,(0,t.jsxs)(n.p,{children:[`HX 乃轻量、以设计系统为导、为企业应用而设之 React 组件库，并其所基之响应式数据层。此区述 `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`；数据层则见 `,(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),`。`]}),`
`,(0,t.jsx)(n.h2,{id:`诸包`,children:`诸包`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`包`}),(0,t.jsx)(n.th,{children:`述`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/data/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})})}),(0,t.jsx)(n.td,{children:`基于代理之响应式数据模型，具路径指址之变更事件，无运行时依赖`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})})}),(0,t.jsx)(n.td,{children:`React 组件库：表单控件、布局、浮层、表、标签页、上传，及多历之日期时间选择器`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/page/overview`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})}),(0,t.jsx)(n.td,{children:`可读之树形页面 DSL，以朴素数据筑 HX 页面`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`速起`,children:`速起`}),`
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
`,(0,t.jsxs)(n.p,{children:[`内建之标签（对话按钮、上传消息、占位符）皆为 i18n 之键。此库不装默认语言包：渲染之前当装其一，如 `,(0,t.jsx)(n.code,{children:`StdHxLanguages.install('en', HxI18NDefaults)`}),`。见`,(0,t.jsx)(n.a,{href:`/components/i18n`,children:`国际化`}),`。`]}),`
`,(0,t.jsx)(n.h2,{id:`组件索引`,children:`组件索引`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`组件`}),(0,t.jsx)(n.th,{children:`页`}),(0,t.jsx)(n.th,{children:`述`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`表单`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Button`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button`,children:`→`})}),(0,t.jsx)(n.td,{children:`动作之触发器，具色/变体之制`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Input`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/input`,children:`→`})}),(0,t.jsx)(n.td,{children:`文本/密码输入，具前/后缀`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`FormatInput`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/format-input`,children:`→`})}),(0,t.jsx)(n.td,{children:`格式化之数/日期/时间输入`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Textarea`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/textarea`,children:`→`})}),(0,t.jsx)(n.td,{children:`多行文本，可自增`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Checkbox`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/checkbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`单复选框，具值对`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Radio`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/radio`,children:`→`})}),(0,t.jsx)(n.td,{children:`单单选钮，可取消选择`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MCheckbox`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mcheckbox`,children:`→`})}),(0,t.jsx)(n.td,{children:`多复选框之组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MRadio`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mradio`,children:`→`})}),(0,t.jsx)(n.td,{children:`单选钮之组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Select`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/select`,children:`→`})}),(0,t.jsx)(n.td,{children:`下拉，具筛选/排序/清除`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MSelect`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/mselect`,children:`→`})}),(0,t.jsx)(n.td,{children:`多选下拉，具可除之徽标`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`DateTimePicker`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/date-time-picker`,children:`→`})}),(0,t.jsx)(n.td,{children:`日期/时间选择器，具日历浮层与多历之支持`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Upload`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/upload`,children:`→`})}),(0,t.jsx)(n.td,{children:`文件上传，具进度跟踪`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Table`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/table`,children:`→`})}),(0,t.jsx)(n.td,{children:`数据网格，具排序、筛选、选择`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`附标签`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`为任意组件加标签行之高阶组件`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`布局`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Box`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/box`,children:`→`})}),(0,t.jsx)(n.td,{children:`容器，具边框/内距`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Flex`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/flex`,children:`→`})}),(0,t.jsx)(n.td,{children:`弹性盒，具方向/对齐/间距`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Grid`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/grid`,children:`→`})}),(0,t.jsx)(n.td,{children:`CSS 网格，具 12/15/16 列`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Separator`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/separator`,children:`→`})}),(0,t.jsx)(n.td,{children:`水平/竖直之分隔`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`PenetrableBasic`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/penetrable-basic`,children:`→`})}),(0,t.jsx)(n.td,{children:`语义 HTML 之裹（HxDiv、HxH1……）`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`显示`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Badge`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/badge`,children:`→`})}),(0,t.jsx)(n.td,{children:`状态之丸/标签`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/label`,children:`→`})}),(0,t.jsx)(n.td,{children:`有样式之文本，具悬停/活动之态`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Options Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/options-label`,children:`→`})}),(0,t.jsx)(n.td,{children:`解所系之值为选项标签`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Callout`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/callout`,children:`→`})}),(0,t.jsx)(n.td,{children:`内联之提醒`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Icons`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/icons`,children:`→`})}),(0,t.jsx)(n.td,{children:`62 个 SVG 图标组件`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`浮层`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Overlay`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/overlay`,children:`→`})}),(0,t.jsx)(n.td,{children:`基于 Portal 之模态/抽屉/浮信之制`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Alert`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/alert`,children:`→`})}),(0,t.jsx)(n.td,{children:`模态提醒之对话`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Toast`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/toast`,children:`→`})}),(0,t.jsx)(n.td,{children:`不阻之通知`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Popup`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/popup`,children:`→`})}),(0,t.jsx)(n.td,{children:`锚定之弹出浮层`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Actions`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/actions`,children:`→`})}),(0,t.jsx)(n.td,{children:`下拉动作之菜单`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`结构`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Tabs`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tabs`,children:`→`})}),(0,t.jsx)(n.td,{children:`标签页之内容，具首部导航`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Panel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/panel`,children:`→`})}),(0,t.jsx)(n.td,{children:`可折之面板，具首部`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Pagination`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/pagination`,children:`→`})}),(0,t.jsx)(n.td,{children:`页之导航，具大小选择`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`ButtonBar`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/button-bar`,children:`→`})}),(0,t.jsx)(n.td,{children:`水平之按钮组`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`校验`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`WithCheck`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/with-check`,children:`→`})}),(0,t.jsx)(n.td,{children:`校验之高阶组件 + 预制之变体`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`共用`})}),(0,t.jsx)(n.td,{}),(0,t.jsx)(n.td,{})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Common`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/common`,children:`→`})}),(0,t.jsx)(n.td,{children:`全局配置、样式之约、事件之转`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Design`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/design`,children:`→`})}),(0,t.jsx)(n.td,{children:`组件代码设计之旨及其利`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Styling`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/styling`,children:`→`})}),(0,t.jsx)(n.td,{children:`记号、槽，及以数据属性驱动之 CSS`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Theming`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/theming`,children:`→`})}),(0,t.jsx)(n.td,{children:`主题之切换与自定义之调色`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`I18n`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/i18n`,children:`→`})}),(0,t.jsx)(n.td,{children:`国际化之制与内建之键`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Data Attributes`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/data-attributes`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`每组件之诸 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Hooks`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/hooks`,children:`→`})}),(0,t.jsx)(n.td,{children:`useHxPopup、usePopupVisibleRef，及共用之内钩子`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Utilities`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/utilities`,children:`→`})}),(0,t.jsx)(n.td,{children:`readPaginationData、parseFileName、日期之本地化……`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Tooltip`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`/components/tooltip`,children:`→`})}),(0,t.jsxs)(n.td,{children:[`共用之 `,(0,t.jsx)(n.code,{children:`tooltip`}),` prop 与 tooltip 上下文`]})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`架构`,children:`架构`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`响应式系属`}),` —— 以 `,(0,t.jsx)(n.code,{children:`ERO.getValue()`}),`/`,(0,t.jsx)(n.code,{children:`ERO.setValue()`}),` 行 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),` 之式。`,(0,t.jsx)(n.code,{children:`$model`}),` 自动传于子。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`设计记号`}),` —— 以 `,(0,t.jsx)(n.code,{children:`data-*`}),` 属性（`,(0,t.jsx)(n.code,{children:`data-hx-button`}),`、`,(0,t.jsx)(n.code,{children:`data-hx-color`}),`）为样式。无 CSS-in-JS。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`全局配置`}),` —— 每组组件各出 `,(0,t.jsx)(n.code,{children:`configHx*()`}),` 以定默认，于渲染时读之。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`基于事件`}),` —— 弹出、浮层、标签页、上传皆用内之 `,(0,t.jsx)(n.code,{children:`EventEmitter`}),` 以作跨组件之通信。`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`许可`,children:`许可`}),`
`,(0,t.jsxs)(n.p,{children:[`非商业之用，依 MIT 之条款授权。商业之用，须免费登记而认证。每一商业之项目，须各自登记。见 `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/blob/main/LICENSE`,children:`LICENSE`}),`。`]}),`
`,(0,t.jsx)(n.p,{children:`登记之途有二：`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`微信（较速）`}),`：搜索账号 `,(0,t.jsx)(n.code,{children:`bradwoo8621`}),`，于好友之请注「request for HXBL」。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub issue`}),`：于 `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx/issues`,children:`https://github.com/botlikes456/hx/issues`}),` 开一 issue。Issue 间或检之，故微信之途常较速。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`商业授权之联络：`,(0,t.jsx)(n.a,{href:`https://github.com/bradwoo8621`,children:`bradwoo8621`}),`。`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};