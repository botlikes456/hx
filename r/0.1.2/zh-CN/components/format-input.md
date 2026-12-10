# FormatInput

## 基本用法

用于数字、整数、日期、时间和日期时间的格式化输入框。通过 `HxInputBox(HxFormatInputDispatcher)` 创建。继承所有 `HxInputBox` HOC props，包括 `prefix` / `suffix` 数组。

`HxWithCheckFormatInput` 增加校验（见 [WithCheck](/components/with-check)）。

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | 模式字符串或解析后的模式对象 |
| `options` | `HxFormatInputDateTimeOptions` | — | 仅日期时间：`{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | 聚焦时选中全部文本 |
| `emitChangeOnBlur` | `boolean` | `false` | 每次变化时静默写入模型；change 事件在失焦或回车时触发 |
| `emitChangeDelay` | `number` | `150` | 当 `emitChangeOnBlur` 为 `false` 时，触发 change 事件前的延迟；`0` 表示同步触发 |
| `toModel` | `(display, context) => model` | 由 kit 提供 | 将显示文本转换为模型值；每个 kit 安装自己的转换器 |
| `fromModel` | `(model, context) => display` | 由 kit 提供 | 将模型值转换为显示文本；每个 kit 安装自己的转换器 |

此外还有所有 `HxInputBox` HOC props：`$model`、`$field`、`placeholder`、`prefix`、`suffix`、`$disabled`、`$readonly`、`$domInputBox`。原生 `type` 属性固定为 `"text"`。

`forceUseEnFormat` 和 `datetimeCharPlaceholderOnEmpty` 是**全局配置键**，不是组件 props。按模式强制 EN 的等价写法是 `e` token；按实例的日期时间占位标志位于 `options.charPlaceholderOnEmpty`。

无法识别的模式会静默降级为普通 `HxInput` 并记录一条控制台错误。

## 数字模式语法

固定顺序：`@n[u][g][d{N}][f{N}[x]][e]`。单独的 `@n` 是有效的。

| Token | 描述 |
|-------|-------------|
| `u` | 无符号——没有前导负号 |
| `g` | 分组——千位分隔符 |
| `d{N}` | 最大整数位数（`d0` 表示整数部分必须为 `0`） |
| `f{N}` | 最大小数位数 |
| `x` | 固定显示：将**模型显示**补齐到至少 `N` 位小数。模型多出的小数位会保留；键入的输入仍以 `N` 为上限 |
| `e` | 强制分隔符/分组使用 `en` 区域 |

分组和小数分隔符跟随当前语言（`333` 西式或 `223` 印度式）；`e` 强制 `en`。数字格式化会截断而非四舍五入。`d` / `f` 限制是编辑守卫——超出范围的模型值会原样显示。

示例：
- `@nugd7` → 无符号分组整数，最多 7 位
- `@nd5f2` → 带符号小数，5 位整数 + 2 位小数
- `@nugd7f2x` → 无符号、分组，显示补齐到 2 位小数

当转换无损时 `toModel` 返回 `number`，否则返回规范字符串。无效文本原样传递。

## 整数模式语法

模式：`@i[l{low}][u{upper}][z]`

用于普通整数的轻量模式——没有符号规则、没有分组、没有小数。至少需要一个边界（`l` / `u`）；单独的 `@i` 会降级。

| Token | 描述 |
|-------|-------------|
| `l{low}` | 允许的最低值，可为负数。省略 = `0`，当 `u` 为负数时为 `-Infinity` |
| `u{upper}` | 允许的最高值，可为负数；省略 = 无界 |
| `z` | 将显示零填充到 `upper` 的位数；当 `min < 0` 或 `max` 无界时忽略 |

行为说明：
- 负数输入由值域启用：当 `min < 0`（例如 `@il-5u59`）时可以键入前导负号。
- 仅有负数 `max`（`@iu-10`）表示下方无界：值域为 `(-∞, -10]`。
- 边界以字符串比较，因此任意量级的值都是精确的；超出 `Number.MAX_SAFE_INTEGER` 的值在模型中保持为字符串。

示例：
- `@iu23z` → 小时输入 0-23，补齐到 2 位
- `@il-100u-10` → 全负值域
- `@iu-10` → 小于 -10 的任意值

## 日期时间模式语法

模式：`@d[/-ymd ][:hns]`。`@d` 后的字符定义显示顺序和分隔符。

- `y` 年，`m` 月，`d` 日
- `h` 时，`n` 分，`s` 秒
- `/`、`-`、`:` 分隔符；空格分隔日期和时间

有效形式包括 `@d/ymd`、`@d-mdy`、`@d/ymd :hns`、`@d:hns`，以及紧凑形式如 `@dymd`、`@dhns`、`@d:h`、`@d:hn`、`@d:ns`。编辑时，`.` 可代替 `/`、`-`、`:`，`T` 可代替空格。

语法规则（违反时会记录错误并降级）：

- 日期部分必须连续：`yd` 无效。
- 时间部分必须连续且按 `h < n < s` 顺序；`s` 需要 `n`。
- 分隔符要求其分组中至少有两个部分。
- 带任意日期部分的 `h` 需要 `d`。
- 没有小时的分/秒完全禁止日期部分。
- 空格分隔符要求同时有日期组和时间组。

### 日期时间选项与模型值

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` 始终输出完整的 `valueFormat` 字符串；键入模式中缺失的部分来自 `options.defaultValue`，否则为 `0`。因此，像 `@d:hns` 这样的仅时间模式会写入 `0000/00/00T14:30:00`，除非你设置 `valueFormat`（例如 `'h:n:s'`）。

**没有范围校验**：`2024/13/40` 会被接受并补齐后传递。任何 kit 中也没有方向键步进控件。

## 其他行为

- 复制会先提交任何待处理的显示值（当 `emitChangeOnBlur` 开启时），然后将**模型**值（而非显示文本）写入剪贴板并调用 `preventDefault`。
- 除非传入 `onDrop` 属性，否则会阻止拖放。
- 失焦时显示会从模型重新派生，若不同则重写。
- IME 组合输入期间，文本不经 kit 修正直接传递；修正后的值在组合结束时提交。
- 删除分组或日期分隔符是无操作，只会将光标移过它；Backspace 和 Delete 会落在分隔符的不同侧。
- 导出的常量：`HxFormatDefaultDatePattern`、`HxFormatDefaultTimePattern`、`HxFormatDefaultDateTimePattern`，以及数字/整数/日期时间 kit 和解析器类。

## 原生 DOM 事件

与 [HxInput](/components/input) 相同的实用建议：`onChange` / `onInput` 可用但通常多余——值变化由 `$model` / `$field` 处理。`onFocus` / `onBlur` / `onKeyDown` 最常用。

## 延迟触发竞态（已知限制）

当 `emitChangeOnBlur: false` 且 `emitChangeDelay` 为正数（默认 150 ms）时，模型会在每次按键时静默更新，而 change 事件在延迟后触发。如果在该窗口内模型值被**外部**修改，延迟事件可能携带过时的 `old` / `new` 值。

- **显示**始终不受影响：它在渲染时从模型值派生。
- 只有事件负载可能过时；使用方应将模型视为事实来源。
- `emitChangeOnBlur: true` 没有这种竞态——事件在失焦时只触发一次。

## 全局配置

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` 会被无条件重新赋值，因此省略它的配置调用会将其重置为传入值（请使用完整对象）。

## 模式 Kit

内置 kit：`HxFormatInputNumberPatternKit`、`HxFormatInputIntegerPatternKit`、`HxFormatInputDateTimePatternKit`，注册在 `HxFormatInputPatternKitsInner` 中。抽象基类未从包的 barrel 导出，因此目前无法通过扩展它来编写自定义 kit；`HxFormatInputPatternKitsInner.register(builder)` 接受一个返回 `[kit, remainingProps]` 或 `false` 的 builder。

## 固定小数位

## 配合校验

校验在变化时运行。输入 `0` 或清空字段。

## 日期模式

日期模式使用 `@d` 前缀，控制字段顺序和分隔符。编辑时，`.` 可代替 `/`、`-`、`:`，`T` 代替空格。

模型值保持为 `options.valueFormat`（默认 `y/m/dTh:n:s`），与显示模式无关——上方的 `@d-mdy` 字段仍从模型读取 `2026/12/09` 并渲染为 `12-09-2026`。

## 整数 Kit

整数模式使用 `@i` 前缀，刻意比数字 kit（`@n`）更轻量：没有分组、没有小数、没有符号 token——只有可选的下/上边界和零填充。至少需要一个边界（`l` 或 `u`）；单独的 `@i` 会降级。边界以字符串比较，因此超出 `Number.MAX_SAFE_INTEGER` 的值保持精确。

| 模式 | 含义 |
|---------|---------|
| `@iu23z` | 0–23，显示时带前导零（`09`） |
| `@il-100u-10` | 全负值域，符号变得可键入 |
| `@iu-10` | 下方无界，最高到 -10 |

与下面的数字 kit 对比：`@nugd7` 对数字分组且为无符号；`@nd5f2` 允许符号和两位小数。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
