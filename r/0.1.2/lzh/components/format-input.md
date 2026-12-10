# 格式化输入

## 基本用法

格式化输入，用于数、整数、日期、时刻及日期时刻。由 `HxInputBox(HxFormatInputDispatcher)` 造之。承 `HxInputBox` 高阶组件之全部属性，含 `prefix` / `suffix` 数组。

`HxWithCheckFormatInput` 益以校验（见 [WithCheck](/components/with-check)）。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | 格式串，或已解析之格式对象 |
| `options` | `HxFormatInputDateTimeOptions` | — | 仅日期时刻：`{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | 聚焦时尽选其文 |
| `emitChangeOnBlur` | `boolean` | `false` | 每变皆默写于模型；变更事件于失焦或回车时发 |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur` 为 `false` 时，发变更事件前之延时；`0` 则同步而发 |
| `toModel` | `(display, context) => model` | 由套件供给 | 转显示之文为模型之值；各套件自装其转换器 |
| `fromModel` | `(model, context) => display` | 由套件供给 | 转模型之值为显示之文；各套件自装其转换器 |

另加 `HxInputBox` 高阶组件之全部属性：`$model`、`$field`、`placeholder`、`prefix`、`suffix`、`$disabled`、`$readonly`、`$domInputBox`。原生 `type` 属性固定为 `"text"`。

`forceUseEnFormat` 与 `datetimeCharPlaceholderOnEmpty` 乃**全局配置键**，非组件属性。逐格式强用英文者，为 `e` 标记；逐实例之日期时刻占位标志，存于 `options.charPlaceholderOnEmpty`。

不识之格式，默降为普通 `HxInput`，并录控制台之误。

## 数之格式语法

序有定：`@n[u][g][d{N}][f{N}[x]][e]`。独 `@n` 亦可用。

| 标记 | 释义 |
|-------|-------------|
| `u` | 无符号——首无负号 |
| `g` | 分组——千位分隔 |
| `d{N}` | 整数位至多 N（`d0` 谓整数部分必为 `0`） |
| `f{N}` | 小数位至多 N |
| `x` | 定显：将**模型之显示**补足至少 N 位小数。模型多余之小数位仍存；所键入者仍限至 N |
| `e` | 分隔与分组强用 `en` 语区 |

分组及小数分隔，随当前语言（西式 `333` 或印度式 `223`）；`e` 则强用 `en`。数之格式化截断而不四舍。`d` / `f` 之限乃编辑之防——模型之值越界者，显示不改。

例如：
- `@nugd7` → 无符号分组整数，至多 7 位
- `@nd5f2` → 带符号小数，5 整数位 + 2 小数位
- `@nugd7f2x` → 无符号、分组，显示补足 2 位小数

转换无损时，`toModel` 返回 `number`，否则返回规范之字符串。无效之文则通传。

## 整数格式语法

格式：`@i[l{low}][u{upper}][z]`

朴素整数之轻量格式——无符号之则、无分组、无小数。至少须一界（`l` / `u`）；独 `@i` 则降。

| 标记 | 释义 |
|-------|-------------|
| `l{low}` | 所许之最小值，可为负。省略则为 `0`；若 `u` 为负，则为 `-Infinity` |
| `u{upper}` | 所许之最大值，可为负；省略则无界 |
| `z` | 以 `upper` 之位宽零补其显示；`min < 0` 或 `max` 无界时置之不理 |

行止之注：
- 负输入由值域而启：当 `min < 0`（如 `@il-5u59`），首负号始可键入。
- 独负之 `max`（`@iu-10`）谓下无界：其域为 `(-∞, -10]`。
- 界以字符串相较，故任意巨细之值皆确；逾 `Number.MAX_SAFE_INTEGER` 者，于模型中仍为字符串。

例如：
- `@iu23z` → 时之输入 0-23，补足 2 位
- `@il-100u-10` → 全负之域
- `@iu-10` → -10 以下皆可

## 日期时刻格式语法

格式：`@d[/-ymd ][:hns]`。`@d` 后之字，定显示之序及分隔。

- `y` 年，`m` 月，`d` 日
- `h` 时，`n` 分，`s` 秒
- `/`、`-`、`:` 为分隔；空格分日期与时刻

可用之式，含 `@d/ymd`、`@d-mdy`、`@d/ymd :hns`、`@d:hns`，及 `@dymd`、`@dhns`、`@d:h`、`@d:hn`、`@d:ns` 之紧凑式。编辑之际，`.` 可代 `/`、`-`、`:`，`T` 可代空格。

文法之则（违者录误而降）：

- 日期诸部须相连：`yd` 为非法。
- 时刻诸部须相连，且依 `h < n < s` 之序；`s` 须有 `n`。
- 分隔符须其组中至少二部。
- `h` 与任一日期部并用时，须有 `d`。
- 有分秒而无时者，尽禁日期诸部。
- 空格分隔须兼具日期组与时刻组。

### 日期时刻之选项与模型值

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` 恒发全 `valueFormat` 之串；所键入之格式所缺之部，取诸 `options.defaultValue`，否则为 `0`。故独时之格式若 `@d:hns`，遂书 `0000/00/00T14:30:00`，除非设 `valueFormat`（例如 `'h:n:s'`）。

**无范围校验**：`2024/13/40` 亦受，且补足通传。诸套件亦无方向键步进之控。

## 其他行止

- 复制先提交一切待定之显示值（当 `emitChangeOnBlur` 启用），次将**模型**之值（非显示之文）写入剪贴板，并调 `preventDefault`。
- 拖放见阻，除非传入 `onDrop` 属性。
- 失焦时，显示自模型重推，异则重写。
- 输入法组字之际，文不经套件之正而通传；正后之值于组字终时提交。
- 删分组或日期之分隔符，乃空操作，惟移光标越之；Backspace 与 Delete 落于分隔符之两侧各异。
- 所出常量：`HxFormatDefaultDatePattern`、`HxFormatDefaultTimePattern`、`HxFormatDefaultDateTimePattern`，及数、整数、日期时刻之套件与解析器类。

## 原生 DOM 事件

实用之指引同于 [HxInput](/components/input)：`onChange` / `onInput` 可用而多冗余——值之变由 `$model` / `$field` 理之。`onFocus` / `onBlur` / `onKeyDown` 最常用。

## 延迟发事件之竞（已知之限）

当 `emitChangeOnBlur: false` 且 `emitChangeDelay` 为正（默认 150 毫秒），每击键皆默更模型，而变更事件迟发。若于此间模型之值**由外**而变，则延迟之事件或携陈旧之 `old` / `new` 值。

- **显示**终不受累：渲染时自模型之值推之。
- 惟事件之载荷或陈；用者当以模型为真源。
- `emitChangeOnBlur: true` 无此竞——事件于失焦时一发而已。

## 全局配置

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` 无条件重赋，故略之之配置调用，遂以其所传之值重置之（宜用全对象）。

## 格式套件

内置套件：`HxFormatInputNumberPatternKit`、`HxFormatInputIntegerPatternKit`、`HxFormatInputDateTimePatternKit`，注册于 `HxFormatInputPatternKitsInner`。抽象基类不由包之出口出，故今不能承之而作自定义套件；`HxFormatInputPatternKitsInner.register(builder)` 受一 builder，返 `[kit, remainingProps]` 或 `false`。

## 定量小数

## 附校验

校验随变而运。键入 `0`，或清其字段。

## 日期格式

日期格式以 `@d` 为前缀，主字段之序及分隔。编辑之际，`.` 可代 `/`、`-`、`:`，`T` 代空格。

模型之值仍守 `options.valueFormat`（默认 `y/m/dTh:n:s`），不系于显示之格式——上之 `@d-mdy` 字段，仍自模型读 `2026/12/09`，而渲为 `12-09-2026`。

## 整数套件

整数格式以 `@i` 为前缀，故较数套件（`@n`）为轻：无分组、无小数、无符号标记——惟有可选之下界、上界及零补。至少须一界（`l` 或 `u`）；独 `@i` 则降。界以字符串相较，故逾 `Number.MAX_SAFE_INTEGER` 者仍确。

| 格式 | 义 |
|---------|---------|
| `@iu23z` | 0–23，显示首零（`09`） |
| `@il-100u-10` | 全负之域，负号始可键入 |
| `@iu-10` | 下无界，至 -10 |

以下之数套件相较：`@nugd7` 分其位而无符号；`@nd5f2` 许符号及二位小数。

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
