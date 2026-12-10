# DateTimePicker

## 基本用法

带基于日历弹出层的日期时间选择器。支持多种日历系统（公历、日本历、民国历、佛历等）、i18n 以及键盘导航。

`HxWithCheckDateTimePicker` 增加了校验（参见 [WithCheck](/components/with-check)）。

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

`calendarLocale` 只有在匹配的 provider 启用时才会生效（`DateJapaneseUtils.enable()` 同时会注册 move provider）。没有 provider 时，选择器会静默回退到公历。

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | 显示格式字符串、模式或函数（函数接收 `UTCDate`） |
| `availableParts` | `HxDateTimeRelatedFormat` | 自动检测 | 可用的日期时间部分（日期、时间或两者）。检测会读取格式字符串；对于函数形式的 `displayFormat`，会回退到全局 `datetimeValueFormat`，因此高级函数格式请显式传入 `availableParts` |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | 模型为空时的默认值 |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 用于模型绑定的值格式（回退到全局 `datetimeValueFormat`） |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 每周的第一天 |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | 周末日配置 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 强制指定特定的 locale 或公历 |
| `enterToOpenPopup` | `boolean` | `false` | 按 Enter 键时打开弹出层 |
| `spaceToOpenPopup` | `boolean` | `true` | 按 Space 键时打开弹出层 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强制弹出层位于触发器下方 / 上方，而非自动检测 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强制与触发器水平对齐；逻辑方向，因此在 RTL 下会镜像 |
| `clearable` | `boolean` | `false` | 显示清除按钮 |
| `placeholder` | `boolean` | `true` | 为空时显示 placeholder |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | placeholder 文本 |
| `calendarIcon` | `ReactNode` | — | 自定义日历图标 |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | "Today" 底栏按钮标签；选择今天（当天开始时刻） |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | "Clear" 按钮标签 |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | "Confirm" 按钮标签（当 `valueSyncMode !== 'immediate'` 时显示） |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | "Start" 时间快捷按钮标签 |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | "Noon" 时间快捷按钮标签 |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | "End" 时间快捷按钮标签 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` 将弹出层中的编辑保留为草稿，通过点击某天或 OK 提交；`'immediate'` 会立即将每次编辑同步到模型 |
| `zIndex` | `number` | — | 弹出层 z-index |
| `gapToEdge` | `number` | — | 弹出层与视口边缘之间的最小间距 |

模型值也可以是 `Date` 实例；它通过本地时间 getter 读取。无法按 `valueFormat` 解析的值会渲染 placeholder，而不是原始字符串。

## 支持的日期范围

日期时间选择器在固定的公历日期范围 **0001/01/01** 到 **9999/12/31** 内工作。该边界适用于所有日历系统。

### 全局边界

| 边界 | 公历日期 | 行为 |
|----------|---------------|----------|
| 下界 | 0001/01/01 | 公元纪元。第 1 年没有上一年。第 1 年的 1 月没有上个月。不存在 0 年（1 BC → 1 AD）。 |
| 上界 | 9999/12/31 | 可表示的最大日期。第 9999 年没有下一年。第 9999 年的 12 月没有下个月。 |

到达任一边界时，弹出层表头中对应的**上一年/下一年以及上一月/下一月导航按钮会被禁用**。

### 非公历日历

非公历日历将其导航边界映射到相同的公历纪元（0001/01/01）和上限（9999/12/31），并以各自日历的术语表示。每个日历都实现了精确到天的阈值，以处理边界处的不完整月份窗口：

| 日历 | 下界（日历日期） | 上界（日历日期） |
|----------|---------------------------|---------------------------|
| 公历 | 0001/01/01 | 9999/12/31 |
| 日本历 | 1/01/03 | 9999/12/31 |
| 民国历 | −1911/01/03 | 8088/12/31 |
| 佛历 | 544/01/03 | 10542/12/31 |
| 希伯来历 | 3761/04/18 | 13760/02/28 |
| 伊斯兰历（表格式） | −640/05/20 | 9666/03/30 |
| 伊斯兰历（民用） | −640/05/18 | 9666/04/02 |
| 伊斯兰历（Umalqura） | −640/05/18 | 9666/04/02 |
| 波斯历 | −621/10/11 | 9378/10/10 |
| 科普特历 | −284/05/08 | 9716/02/21 |
| 埃塞俄比亚历 | 5493/05/08 | 9992/02/21 |
| 印度历（塞迦） | −78/10/11 | 9921/10/10 |

> **为什么这三个日历从 01/03 开始：** 日本历、民国历和佛历在 1582 年公历改革之前使用儒略历。儒略历额外的闰年累积了 +12 天的漂移，1582 年的改革移除了 10 天，因此在纪元处留下净 +2 天的偏移。所以日历的 01/01–02 映射到公历公元前 12/30–31（被截断到公元纪元），而 **01/03** 是映射到公历 0001/01/01 的第一天。

> **注意：** 伊斯兰历的各个变体（表格式、民用、Umalqura）通过共享的 `DateMoveAnyMonthsProvider` 超类实现年/月**移动操作**（`moveYear`/`moveMonth`）（与印度历和波斯历使用相同的 12 个月机制），并通过共享的面板骨架实现月份和年份面板。

### 解析与格式输入行为

日期解析和格式输入组件对范围边界的处理与选择器不同：

| 层级 | 范围校验 |
|-------|-----------------|
| `DateParseUtils.parseValue` | 不做语义校验。接受任何数字值（例如月份 `"61"` 也会被接受）。只校验字符串结构（分隔符匹配、尾随字符）。 |
| `DateParseUtils.fromParsed` / `toParsed` | 将年份截断到 `[0, 9999]`，其他部分截断到 `[0, 99]`。不校验月份 ≤ 12 或日期 ≤ 31。 |
| `HxFormatInput`（日期时间） | 仅做结构校验：每个字段的数字位数（年份=4，其他=2）和分隔符位置。**没有范围校验**——`2024/13/40` 会被接受并写入。 |
| 负数 | 不支持。`-` 被视为日期分隔符，从不作为符号。 |

### 回退到格式输入

当显示格式不包含完整日期（`y`/`m`/`d` 全部存在——例如仅时间或年月格式）时，无法显示日历弹出层。选择器不会抛出异常，而是降级为普通的 `HxFormatInput`。这是一种软性的配置错误提示，而不是功能性的仅时间模式。

回退模式取决于 `displayFormat` 的形式：

- 以 `@d` 开头的字符串会原样用作输入模式。
- dayjs 字符串或函数会根据检测到的部分重建，在提供时受 `availableParts` 限制；否则使用通用默认值（`y/m/dTh:n:s`）。

时间部分不一致时也会触发回退（`hasSecond && !hasMinute && !hasHour`，或 `hasMinute && !hasHour`）。请使用完整的日期显示格式（或为 dayjs/函数形式显式设置 `availableParts`）以获得日历弹出层。

## 日历系统

日期时间选择器通过 `calendarLocale` prop 支持多种日历系统。请先启用 provider（`Date*Utils.enable()`）；禁用它则移除映射。

- **公历**（默认）——`calendarLocale="gregory"` 或省略
- **日本皇历**——`calendarLocale="ja-JP"`（基于纪元：令和、平成、昭和等）。对于 `@d` 模式，输入框显示数字公历 `y/m/d`；纪元文本出现在弹出层表头和 `formatted()` 输出中。如果输入框必须显示纪元，请使用显示格式函数。
- **民国历（ROC）**——`calendarLocale="zh-TW"`（台湾）
- **佛历（B.E.）**——`calendarLocale="th"`（泰国）
- **中国历**——`calendarLocale="zh-CN"` / `zh` / `zh-Hans`（不是 `zh-TW`）
- **韩国历**——`calendarLocale="ko-KR"` / `ko`（provider 接受该 locale，但使用公历）
- **科普特历**——`calendarLocale="ar-EG"`（埃及，殉道者纪年）
- **埃塞俄比亚历**——`calendarLocale="am-ET"` 或 `"ti-ET"`（埃塞俄比亚/厄立特里亚，道成肉身纪年）
- **希伯来历**——`calendarLocale="he-IL"`（以色列）
- **伊斯兰历（表格式）**——`calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **伊斯兰历（民用）**——`calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **伊斯兰历（Umalqura）**——`calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **波斯历**——`calendarLocale="fa-IR"`（伊朗；月份和年份面板显示波斯月份，并带有 BC/10k 边界标记）
- **印度历（塞迦）**——`calendarLocale="hi-IN"`（印度；月份和年份面板显示塞迦月份，并带有 BC/10k 边界标记）

完整日历映射参见 [Date Localization utilities](/components/utilities#date-localization)。

### 公历 locale 习惯

解析为公历的 locale 在弹出层的周表头、星期名称和日期顺序上仍遵循各自的语言习惯。每周起始日遵循 ICU 周数据（`Intl.Locale.getWeekInfo`）：

| Locale | 文字 | 每周起始 | 说明 |
|--------|--------|-----------|-------|
| `vi-VN`（越南语） | 拉丁字母 | 星期一（Thứ 2） | 星期表头使用窄标签 |
| `ms-MY`（马来语） | 拉丁字母 | 星期一（Isnin） | |
| `id-ID`（印度尼西亚语） | 拉丁字母 | 星期日（Minggu） | |
| `lo-LA`（老挝语） | 老挝文 | 星期日 | 老挝官方使用佛历（ພ.ສ.），但佛历 provider 仅覆盖 `th-*`，因此 `lo-LA` 解析为公历 |
| `my-MM`（缅甸语） | 缅甸文 | 星期日（တနင်္ဂနွေ） | 缅甸官方使用缅甸历，但没有 provider 覆盖它，因此 `my-MM` 解析为公历 |
| `mn-MN`（蒙古语） | 西里尔字母 | 星期一（Даваа） | |
| `de-DE`（德语） | 拉丁字母 | 星期一（Montag） | 带点的序数日期（10. Juni） |
| `nl-NL`（荷兰语） | 拉丁字母 | 星期一（maandag） | 小写月份名称 |
| `fr-FR`（法语） | 拉丁字母 | 星期一（lundi） | 窄星期标签（L、M、M、J、V、S、D） |
| `ru-RU`（俄语） | 西里尔字母 | 星期一（понедельник） | 属格月份；年份以 "г." 标记 |
| `es-ES`（西班牙语） | 拉丁字母 | 星期一（lunes） | "de" 连接词（10 de junio de 2025） |
| `pt-BR`（巴西葡萄牙语） | 拉丁字母 | 星期日（domingo） | 小写月份名称 |
| `it-IT`（意大利语） | 拉丁字母 | 星期一（lunedì） | 小写月份名称 |
| `tr-TR`（土耳其语） | 拉丁字母 | 星期一（Pazartesi） | 日期在前、星期在后的顺序（10 Haziran 2025 Salı） |
| `pl-PL`（波兰语） | 拉丁字母 | 星期一（poniedziałek） | 属格月份；窄星期标签（p、w、ś、c、p、s、n） |
| `uk-UA`（乌克兰语） | 西里尔字母 | 星期一（понеділок） | 属格月份；年份以 "р." 标记 |
| `en-US`（英语，美国） | 拉丁字母 | 星期日 | 月份在前的日期顺序（June 10, 2025） |
| `en-GB`（英语，英国） | 拉丁字母 | 星期一 | 日期在前的日期顺序（10 June 2025） |

### 日历面板

弹出层的月份和年份面板构建于共享的遍历并重新锚定骨架（`DateLocaleNotGregorianHelper`）之上；公历-儒略历日历（日本历、民国历、佛历）通过 `DateLocaleGregorianAndJulianHelper` 增加了 1582/10 短月份处理。

- **日本历**——完整的年份和月份面板；月份基于纪元，因此当某月的第一天的纪元与上个月不同时，该月会显示其第一天的纪元（1 月总是显示当年的纪元），并加上该月内出现的额外纪元名称——例如 1989/01（7 日昭和→平成）和 1926/12（25 日大正→昭和）。年份面板基于连续年份（= 公历年，并带有改革前的边界修正）工作，并跨年向前传播纪元；唯一拥有三个纪元的年份是 1387（元中/至徳/嘉慶）和 749（天平/天平感宝/天平勝宝），两者都是南北朝纪元重叠，已显式处理。唯一拥有三个纪元的月份是 1387/8；1582/10 短月份（21 天，跳过 5-14 日）通过共享的公历-儒略历 helper 处理。
- **民国历 / 佛历**——完整的年份和月份面板，包括纪元边界（民国 −1 ↔ 1）、1582 年改革跨越以及日历截断。
- **印度历（塞迦）**——完整的年份和月份面板；塞迦历边界 [−78, 9921] 在两端留下不完整的年份，因此 −78 的第 1-9 月标记为 `bc`，9921 的第 11-12 月标记为 `y10k`。
- **波斯历**——完整的年份和月份面板；波斯历边界 [−621, 9378] 在两端留下不完整的年份，因此 −621 的第 1-9 月标记为 `bc`，9378 的第 11-12 月标记为 `y10k`。
- **伊斯兰历（表格式 / 民用 / Umalqura）**——完整的年份和月份面板；伊斯兰历边界 [−640, 9666] 在两端留下不完整的年份，因此 −640 的第 1-4 月标记为 `bc`，9666 的第 5-12 月标记为 `y10k`。年份面板每个日历年步进 353 天（伊斯兰历年为 354/355 天），并通过落点月份回退到穆哈兰姆月 1 日；在底部截断处，其第一个单元格锚定在 −640/1/1（公元前 1 年公历 8/17），早于该日历最初可表示的日期——这是预期行为，就像波斯历的 −621/1/1 锚点一样。
- **科普特历 / 埃塞俄比亚历**——完整的年份和月份面板；月份面板显示 **13 个月份单元格**（12 × 30 天的月份加上 5/6 天的闰余月）。科普特历边界 [−284, 9716] 在两端留下不完整的年份，因此 −284 的第 1-4 月标记为 `bc`，9716 的第 3-13 月标记为 `y10k`；埃塞俄比亚历边界（B.I. 5493–5500，A.I. 1–9992）同样将 5493 的第 1-4 月标记为 `bc`，将 9992 的第 3-13 月标记为 `y10k`。

- **希伯来历**——完整的年份和月份面板；希伯来历边界 [3761, 13760] 在两端留下不完整的年份，因此 3761 的第 1-3 月标记为 `bc`，13760 的第 3-12 月标记为 `y10k`。月份按从提斯利月开始的民用顺序编号；在闰年，亚达月分为亚达月 I / 亚达月 II，网格会附加第 13 个月（以禄月）。年份面板每个日历年步进 353 天，并迭代修正年份（希伯来历年为 353/354/355 天，闰年为 383/384/385 天），每年步进 355 天并跳过闰月。

在 ICU 语义下，年份面板的每个单元格保存其日历年的**第一天**；在日历边缘，单元格日期可能落在公历 [0001, 9999] 范围之外（例如民国 −1911/1/1 和塞迦 −78/1/1 锚定在公元前 1 年）——这是预期行为。点击单元格会将单元格的年份偏移应用到状态日期，而从不直接使用单元格日期。

### 纪元显示与多月纪元检测

使用**日本历**（`ja-JP`）时，单个日历月可能跨越两个纪元。当日本纪元更替落在公历月份之内时就会发生，例如 1912/07（30 日明治→大正）、1989/01（8 日昭和→平成）、2019/05（1 日平成→令和），或 1387 年 8 月的 `至徳`/`嘉慶` 更替。

`HxDateTimePickerStateRef` 上的 `yearHeaderLabel`、`monthHeaderLabel` 和 `eraOfDays` 方法委托给 `DateLocaleUtils`，后者将非公历调用路由到对应的 `DateLocaleNotGregorianProvider` 插件（例如日本历的 `DateJapaneseUtils`）。该插件的 `eraOfDays` 实现：

1. 使用 `DateLocaleFormatUtils.formatDateInNumeric()` 检查所显示月份的第一天和最后一天是否属于不同的纪元。
2. 如果不同，则对该月的日期执行**二分查找**，找到纪元更替的精确边界日。
3. 二分查找通过反复检查中点日的纪元来工作：
   - 如果中点仍处于第一个纪元，则搜索右半部分。
   - 如果中点处于新纪元，则将其记录为候选边界，并搜索左半部分。
4. 找到后，在 `Map<Date, string>` 中用新纪元标签标记该边界日。

对于 1387 年 8 月的 `至徳`/`嘉慶` 更替存在一个特殊的硬编码处理，因为 Intl API 的纪元检测会产生模糊结果。

## 限制与导出

- 没有 `min` / `max` 日期 props，也没有时间 `step` props。唯一的边界是固定的 0001–9999 公历范围；时间字段接受 `@iu23z` / `@iu59z` / `@iu59z` 允许的任何整数。
- 年份面板每页显示 25 年。
- 弹出层宽度**不会**被强制等于触发器宽度（`sameWidthAtMinimum: false`）。
- 导出的辅助函数：`redressFirstDayOfWeek`、`redressWeekendDays`、`HxDateTimeUtils`，以及弹出层 prop 类型。（弹出层状态类型是内部的，不会从包 barrel 重新导出。）

## 内部状态 Ref

`useHxDateTimePickerPopupStateRef` 是日期时间选择器弹出层的核心状态管理 hook。它暴露以下内容：

| 方法 | 描述 |
|--------|-------------|
| `modelValue()` | 从模型中获取值（为空时为 `null`/`undefined`） |
| `stateValue()` | 获取内部状态值（已填充；导航后可能与模型不同） |
| `formatted()` | 获取格式化后的标签（纪元、年、月、日、星期） |
| `yearHeaderLabel(era, year)` | 获取表头的年份标签 |
| `monthHeaderLabel(era, year, month)` | 获取表头的月份标签 |
| `eraOfDays(days)` | 获取每天对应的纪元标签（用于多月纪元显示） |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | 针对所显示月份检查日历导航边界 |
| `currentDatePanel()` | 获取当前面板（`'days'` / `'months'` / `'years'`） |
| `switchDatePanel(panel, notifyEvent)` | 切换日期面板 |
| `gregorian()` | 检查是否处于公历模式 |
| `language()` | 获取当前语言代码 |
| `weekdays()` | 计算网格的星期标签 |
| `days(weekdays)` | 计算日历网格的日期单元格 |
| `months()` | 计算月份面板的月份单元格 |
| `years()` | 计算年份面板的年份单元格 |
| `changeYear(yearOffset, applyToModel)` | 按年份偏移导航 |
| `changeMonth(monthOffset, applyToModel)` | 按月份偏移导航 |
| `changeDayTo(year, month, day, applyToModel, force)` | 选择特定日期；`force` 即使在 `'default'` 同步模式下也会提交 |
| `changeTimeTo(hour, minute, second, applyToModel)` | 设置时间字段 |
| `syncValueImmediate()` | `valueSyncMode` 是否为 `'immediate'` |
| `syncToModel()` | 将当前状态提交到模型 |
| `clearModelValue()` | 清除模型值 |
| `clearState()` | 清除所有缓存状态；下次访问时会从模型重新读取 |

## 内部事件系统

选择器使用 `EventEmitter` 进行触发器与弹出层之间的通信：

| 事件 | 描述 |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | 面板中选择了值 |
| `EvtHxDateTimePicker_ValueClear` | 值已清除 |
| `EvtHxDateTimePicker_ClosePopup` | 请求关闭弹出层 |
| `EvtHxDateTimePicker_GetPicker` | 获取选择器的 DOM 节点 |
| `EvtHxDateTimePicker_SwitchDatePanel` | 在日 / 月 / 年面板之间切换 |
| `EvtHxDateTimePicker_DaySelected` | 选择了某个日期单元格 |
| `EvtHxDateTimePicker_MonthSelected` | 选择了某个月份单元格 |
| `EvtHxDateTimePicker_MonthMoved` | 请求月份导航 |
| `EvtHxDateTimePicker_YearSelected` | 选择了某个年份单元格 |
| `EvtHxDateTimePicker_YearMoved` | 请求年份导航 |
| `EvtHxDateTimePicker_ArrowKey` | 按下了方向键 |
| `EvtHxDateTimePicker_SelectHovered` | 选择当前悬停的单元格 |
| `EvtHxDateTimePicker_HoverChange` | 悬停高亮已移动 |

## 时间输入行

当模式包含时间部分时，弹出层会在日期面板和底栏之间显示一个时间输入行：显示格式中包含的时间字段（`h` 小时、`n` 分钟、`s` 秒——例如 `:h`、`:hn` 或 `:hns`；小时/分钟/秒使用 `@iu23z` / `@iu59z` / `@iu59z`）的整数输入框，由静态冒号连接并样式化为一个控件，外加三个时间快捷按钮：**Start**（`00:00:00`）、**Noon**（`12:00:00`）和 **End**（`23:59:59`）。

- 输入字段的第二个数字时，焦点会自动前进到下一个字段
- 超出范围的数字（例如分钟输入 `66`）会被整数 kit 拒绝，且不会前进
- 清空的字段在失焦时显示 `00`
- 快捷按钮只填充显示格式中存在的字段；不存在的字段保留其模型值

## 值同步

默认情况下（`valueSyncMode: 'default'`），弹出层中的编辑是**草稿**：选择日期、导航年份/月份、Today 按钮以及时间编辑都只更新面板状态。

- 当存在时间部分时，只有 **OK** 按钮会提交整个面板的值并关闭弹出层；点击某天只更新草稿。
- 没有时间部分时，点击某天会立即提交并关闭弹出层。
- 使用 `valueSyncMode: 'immediate'` 时，每次编辑都会立即同步到模型，且不显示 OK 按钮。

**Clear** 按钮会清空模型并关闭弹出层——清除是终结性操作，因此之后无法再提交草稿。

## 键盘导航

弹出层完全支持键盘操作。打开时，真实焦点会移动到弹出层容器，网格的当前单元格是视觉高亮（与选择器选项相同的模式）；方向键移动高亮，Enter/Space 选择高亮的单元格。鼠标悬停驱动相同的高亮，因此鼠标下的元素与键盘目标始终同步。

- **Enter**——打开弹出层（设置了 `enterToOpenPopup` 时）；打开时，选择高亮的网格单元格
- **Space**——打开弹出层（设置了 `spaceToOpenPopup` 时，默认）；打开时，选择高亮的网格单元格
- 触发器上的 **Arrow Up / Down**——直接打开弹出层
- 触发器上的 **Delete / Backspace (Mac)**——当 `clearable` 时清除值
- **面板切换**——月份/年份表头标签用于切换网格面板；选择月份（Enter/Space/点击）返回日期面板，选择年份返回月份面板，高亮会重新指向新面板的状态单元格
- **Escape**——关闭弹出层，焦点返回到输入框
- **方向键**——在日/月/年网格中移动高亮（左/右 ±1 单元格，上/下 ±1 行；第一列向左换行到上一行，最后一列向右到下一行；跳过 BC/y10k 单元格；第 12 个月向下到第 13 个月）
- **首行向上**——离开网格到表头的月份/年份标签；**末行向下**——进入时间部分的第一个输入框（存在时间部分时）或 Today 按钮
- **Tab / Shift+Tab**——在面板各块之间（表头 → 网格 → 时间行 → 底栏）及其内部移动；底栏末尾的 Tab 会自然流出弹出层（与选择器过滤器相同），表头开头的 Shift+Tab 返回到输入框
- **时间输入框**——输入数字（格式包含分钟/秒字段时自动前进，否则转到当天开始快捷按钮）；光标在 0 时，向左移到前一个字段，在末尾时，向右移到下一个字段或快捷按钮

## 全局配置

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

可用的配置选项：

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 默认值格式 |
| `clearable` | `boolean` | `false` | 显示清除按钮 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 每周的第一天 |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | 周末日 |
| `forceGregorian` | `boolean` | `true` | 当为 `true` 时，省略 `calendarLocale` 以强制公历并忽略应用语言。设为 `false` 则跟随上下文语言的日历 |
| `enterToOpenPopup` | `boolean` | `false` | 按 Enter 打开弹出层 |
| `spaceToOpenPopup` | `boolean` | `true` | 按 Space 打开弹出层 |
| `zIndex` | `number` | — | 弹出层 z-index 基准 |
| `gapToEdge` | `number` | — | 弹出层与视口边缘的间距 |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | placeholder 的 i18n key |
| `placeholder` | `boolean` | `true` | 显示 placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | "Today" 按钮的 i18n key |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | "Clear" 按钮的 i18n key |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | "Confirm" 按钮的 i18n key |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 编辑是否立即同步到模型 |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | 时间快捷按钮标签 |

## 多月纪元日本历：二分查找细节

日本历可能在月中发生纪元更替。当使用 `calendarLocale="ja-JP"` 在日历弹出层中显示月视图时，state ref 的 `eraOfDays` 方法委托给 `DateLocaleUtils.eraOfDays()`，后者路由到 `DateJapaneseUtils.eraOfDays()`——日本历的 `DateLocaleNotGregorianProvider` 插件实现——以检测多月纪元的月份并精确定位更替日。

该算法的工作方式如下：

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

对于 1387 年 8 月（儒略历）的 `至徳`/`嘉慶` 更替，存在硬编码覆盖处理，因为 Intl.DateTimeFormat 可能产生不一致的纪元标签。

## 原生 DOM 事件

触发输入框和弹出层会转发大多数标准 DOM 事件。常用：`onFocus`、`onBlur`。值变更通过 `$model`/`$field` 绑定自动处理。

## 禁用状态

## 校验

校验在值变更时运行。选择一个日期，然后用 × 按钮清除它。

## 多日历系统

弹出层遵循 `calendarLocale`；每个非公历日历的 provider 必须先启用（`Date*Utils.enable()`）。打开任意选择器即可查看特定日历的表头、月份名称和纪元处理。除非 `displayFormat` 是函数，否则数字输入框保持公历 `y/m/d`。

## 日期与时间

时间部分从 `displayFormat` 中检测。下面的弹出层增加了小时 / 分钟 / 秒列以及 Start / Noon / End 快捷按钮；第二个选择器只精确到分钟。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```
