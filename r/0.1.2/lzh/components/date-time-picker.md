# 日期时择器

## 基本用法

日期时择器，其弹窗依历法而设。历法数种皆所支持（格列高利历、日本历、民国历、佛历等），亦通 i18n 与键盘导航兮。

`HxWithCheckDateTimePicker` 增校验之能（见 [WithCheck](/components/with-check)）。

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

`calendarLocale` 唯于相应提供者启用之时方生效（`DateJapaneseUtils.enable()` 亦注册移动提供者）。若无提供者，择器默然退归格列高利历。

## Props

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | 显示格式，可为字符串、模式或函数（函数受一 `UTCDate`） |
| `availableParts` | `HxDateTimeRelatedFormat` | 自检 | 可用之日期时分部（日期、时刻或二者兼之）。检测读格式字符串；若 `displayFormat` 为函数，则退依全局 `datetimeValueFormat`，故高级函数格式宜显传 `availableParts` |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | 模型空时之默认值 |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 模型绑定之值格式（退依全局 `datetimeValueFormat`） |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 一周之首日 |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | 周末日之配置 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 强定某地区或格列高利历 |
| `enterToOpenPopup` | `boolean` | `false` | 按 Enter 开弹窗 |
| `spaceToOpenPopup` | `boolean` | `true` | 按 Space 开弹窗 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强令弹窗居于触发器之下／上，而不自检 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强令与触发器横向对齐；其义为逻辑向，故 RTL 下自相镜映 |
| `clearable` | `boolean` | `false` | 显示清除按钮 |
| `placeholder` | `boolean` | `true` | 空时显示占位 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | 占位文字 |
| `calendarIcon` | `ReactNode` | — | 自定义历法图标 |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | 「今日」页脚按钮之文；择今日之日首 |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | 「清除」按钮之文 |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | 「确认」按钮之文（`valueSyncMode !== 'immediate'` 时显示） |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | 「始」时之快捷标签 |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | 「午」时之快捷标签 |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | 「终」时之快捷标签 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` 者，弹窗所改存为草稿，待点日或按 OK 而提交；`'immediate'` 者，每改即同步于模型 |
| `zIndex` | `number` | — | 弹窗 z-index |
| `gapToEdge` | `number` | — | 弹窗与视口边缘之最小间隙 |

模型之值亦可为 `Date` 实例；其读以本地时之取值器。值若不能依 `valueFormat` 解析，则显示占位，而不显原字符串。

## 所支日期范围

日期时择器行于格列高利历之定域，自 **0001/01/01** 至 **9999/12/31**。此限通于诸历法。

### 全局界限

| 界限 | 格列高利日期 | 所行 |
|----------|---------------|----------|
| 下界 | 0001/01/01 | 公元之元。元年无前岁。元年正月无前月。无零年（公元前 1 年 → 公元 1 年）。 |
| 上界 | 9999/12/31 | 可表之极日。9999 年无后岁。9999 年十二月无后月。 |

至任一边界，弹窗头部相应之**前／后岁、前／后月导航按钮皆禁用**。

### 非格列高利诸历

非格列高利诸历，其导航之界皆映射于同一格列高利元（0001/01/01）与上限（9999/12/31），而以本历之词表之。诸历各施精至日级之阈，以计边界处残月之窗：

| 历法 | 下界（历日） | 上界（历日） |
|----------|---------------------------|---------------------------|
| 格列高利历 | 0001/01/01 | 9999/12/31 |
| 日本历 | 1/01/03 | 9999/12/31 |
| 民国历 | −1911/01/03 | 8088/12/31 |
| 佛历 | 544/01/03 | 10542/12/31 |
| 希伯来历 | 3761/04/18 | 13760/02/28 |
| 伊斯兰历（表格式） | −640/05/20 | 9666/03/30 |
| 伊斯兰历（民事） | −640/05/18 | 9666/04/02 |
| 伊斯兰历（乌姆库拉） | −640/05/18 | 9666/04/02 |
| 波斯历 | −621/10/11 | 9378/10/10 |
| 科普特历 | −284/05/08 | 9716/02/21 |
| 埃塞俄比亚历 | 5493/05/08 | 9992/02/21 |
| 印度历（塞迦） | −78/10/11 | 9921/10/10 |

> **此三历何以始于一月三日：** 日本、民国、佛历三历，在 1582 年格列高利改历之前皆用儒略历。儒略历多置之闰岁积成十二日之差，1582 年改历削去十日，故于元点净余二日之偏。是以历之一月一日至二日，映射于格列高利公元前 12 月 30 至 31 日（截于公元元点），而**一月三日**乃首日之映射于格列高利 0001/01/01 者。

> **注：** 伊斯兰历诸支（表格式、民事、乌姆库拉）以共用之 `DateMoveAnyMonthsProvider` 父类施行岁／月之**移动操作**（`moveYear`／`moveMonth`），即印度历与波斯历所用之同一十二月机制；其月面板与岁面板亦共用面板骨架。

### 解析与格式输入之行为

日期解析与格式输入诸组件，其待范围之界与择器异：

| 层 | 范围校验 |
|-------|-----------------|
| `DateParseUtils.parseValue` | 无义理之校验。任何数码皆受（如月 `"61"` 亦受）。唯校验字符串之结构（分隔符相配、尾随字符）。 |
| `DateParseUtils.fromParsed`／`toParsed` | 岁截于 `[0, 9999]`，余部截于 `[0, 99]`。不校验月之 ≤ 12 或日之 ≤ 31。 |
| `HxFormatInput`（日期时） | 唯结构之校验：每字段之位数（岁四位，余二位）与分隔符之位。**无范围校验**——`2024/13/40` 亦受而直书。 |
| 负数 | 所不支持。`-` 视为日期分隔符，绝不视为符号。 |

### 退归格式输入

显示格式若不具全日期（`y`／`m`／`d` 俱在——如仅时或岁之格式），则历法弹窗无所可显。择器不掷，而降为朴素之 `HxFormatInput`。此乃配置失当之柔示，非功能性之仅时模式也。

退归之式视 `displayFormat` 之形：

- 以 `@d` 起之字符串，即径用为输入模式。
- dayjs 字符串或函数，则由所检之部重构，若供 `availableParts` 则限于其中；不然则用常默认（`y/m/dTh:n:s`）。

时部不相协者亦触发退归（`hasSecond && !hasMinute && !hasHour`，或 `hasMinute && !hasHour`）。欲得历法弹窗，宜用全日期之显示格式（或于 dayjs／函数之形显设 `availableParts`）。

## 历法体系

日期时择器假 `calendarLocale` 之 prop 以支诸历法。先启提供者（`Date*Utils.enable()`）；禁之则撤其映射。

- **格列高利历**（默认）—— `calendarLocale="gregory"` 或略之
- **日本皇历**—— `calendarLocale="ja-JP"`（以年号纪：令和、平成、昭和等）。输入框于 `@d` 模式显数字之格列高利 `y/m/d`；年号之文见于弹窗头部及 `formatted()` 之出。若输入须显年号，宜用显示格式函数。
- **民国历**—— `calendarLocale="zh-TW"`（台湾）
- **佛历**—— `calendarLocale="th"`（泰国）
- **中国历**—— `calendarLocale="zh-CN"`／`zh`／`zh-Hans`（非 `zh-TW`）
- **朝鲜历**—— `calendarLocale="ko-KR"`／`ko`（提供者受其地区，然用格列高利历）
- **科普特历**—— `calendarLocale="ar-EG"`（埃及，殉道者纪年）
- **埃塞俄比亚历**—— `calendarLocale="am-ET"` 或 `"ti-ET"`（埃塞俄比亚／厄立特里亚，道成肉身纪年）
- **希伯来历**—— `calendarLocale="he-IL"`（以色列）
- **伊斯兰历（表格式）**—— `calendarLocale="ar-DZ"`／`ar-MA`／`ar-TN`
- **伊斯兰历（民事）**—— `calendarLocale="ar-AE"`／`ar-BH`／`ar-IQ`／`ar-KW`／`ar-LB`／`ar-QA`／`ar-SY`
- **伊斯兰历（乌姆库拉）**—— `calendarLocale="ar-OM"`／`ar-SA`／`ar-SD`／`ar-YE`
- **波斯历**—— `calendarLocale="fa-IR"`（伊朗；月面板与岁面板显波斯之月，并标公元前／万年之界）
- **印度历（塞迦）**—— `calendarLocale="hi-IN"`（印度；月面板与岁面板显塞迦之月，并标公元前／万年之界）

全历法映射见 [日期本地化工具](/components/utilities#date-localization)。

### 格列高利历下之地区习尚

归于格列高利历之地区，其弹窗之周首、日名与日期次序仍循本语之习。周首依 ICU 之周数据（`Intl.Locale.getWeekInfo`）：

| 地区 | 文字 | 周首 | 备注 |
|--------|--------|-----------|-------|
| `vi-VN`（越南语） | 拉丁 | 周一（Thứ 2） | 日名表头用窄标 |
| `ms-MY`（马来语） | 拉丁 | 周一（Isnin） | |
| `id-ID`（印度尼西亚语） | 拉丁 | 周日（Minggu） | |
| `lo-LA`（老挝语） | 老挝文 | 周日 | 老挝官方用佛历（ພ.ສ.），然佛历提供者唯及 `th-*`，故 `lo-LA` 归格列高利历 |
| `my-MM`（缅甸语） | 缅甸文 | 周日（တနင်္ဂနွေ） | 缅甸官方用缅历，然无提供者及之，故 `my-MM` 归格列高利历 |
| `mn-MN`（蒙古语） | 西里尔 | 周一（Даваа） | |
| `de-DE`（德语） | 拉丁 | 周一（Montag） | 序日带点（10. Juni） |
| `nl-NL`（荷兰语） | 拉丁 | 周一（maandag） | 月名小写 |
| `fr-FR`（法语） | 拉丁 | 周一（lundi） | 日名窄标（L, M, M, J, V, S, D） |
| `ru-RU`（俄语） | 西里尔 | 周一（понедельник） | 月名属格；岁末标「г.」 |
| `es-ES`（西班牙语） | 拉丁 | 周一（lunes） | 「de」连词（10 de junio de 2025） |
| `pt-BR`（巴西葡萄牙语） | 拉丁 | 周日（domingo） | 月名小写 |
| `it-IT`（意大利语） | 拉丁 | 周一（lunedì） | 月名小写 |
| `tr-TR`（土耳其语） | 拉丁 | 周一（Pazartesi） | 日先而星期附后（10 Haziran 2025 Salı） |
| `pl-PL`（波兰语） | 拉丁 | 周一（poniedziałek） | 月名属格；日名窄标（p, w, ś, c, p, s, n） |
| `uk-UA`（乌克兰语） | 西里尔 | 周一（понеділок） | 月名属格；岁末标「р.」 |
| `en-US`（英语，美国） | 拉丁 | 周日 | 月先之序（June 10, 2025） |
| `en-GB`（英语，英国） | 拉丁 | 周一 | 日先之序（10 June 2025） |

### 历法面板

弹窗之月面板与岁面板，共筑于同一「行而后锚」之骨架（`DateLocaleNotGregorianHelper`）；格列高利与儒略之历（日本、民国、佛历）则以 `DateLocaleGregorianAndJulianHelper` 增 1582 年十月短月之处理。

- **日本历**——岁面板与月面板皆全；月以年号纪，故一月显其首日之年号（若异于前月；正月恒显是岁之年号），并附月内所见之他年号——如 1989/01（昭和→平成于七日）与 1926/12（大正→昭和于二十五日）。岁面板行于连续之岁（即格列高利之岁，含改历前之界正），推年号越岁而前；唯 1387（元中／至徳／嘉慶）与 749（天平／天平感宝／天平勝宝）二岁有三号，皆南北朝年号之叠，特为显处。唯 1387/8 一月有三号；1582/10 短月（二十一日，五日至于十四日见略）则以共用之格列高利与儒略助手处之。
- **民国／佛历**——岁面板与月面板皆全，含年号之界（民国 −1 ↔ 1）、1582 改历之越与历之截限。
- **印度历（塞迦）**——岁面板与月面板皆全；塞迦历之界 [−78, 9921] 两端各余残岁，故 −78 之正月至于九月标 `bc`，9921 之十一月与十二月标 `y10k`。
- **波斯历**——岁面板与月面板皆全；波斯历之界 [−621, 9378] 两端各余残岁，故 −621 之正月至于九月标 `bc`，9378 之十一月与十二月标 `y10k`。
- **伊斯兰历（表格式／民事／乌姆库拉）**——岁面板与月面板皆全；伊斯兰历之界 [−640, 9666] 两端各余残岁，故 −640 之正月至四月标 `bc`，9666 之五月至十二月标 `y10k`。岁面板每历岁行三百五十三日（伊斯兰历岁为三百五十四或三百五十五日），借落月退归穆哈兰姆月一日；至下截限，其首格锚于 −640/1/1（格列高利公元前 1 年 8 月 17 日），先于该历首日之可表者——此固宜然，如波斯历 −621/1/1 之锚。
- **科普特／埃塞俄比亚**——岁面板与月面板皆全；月面板显**十三月格**（十二月各三十日，外加五或六日之闰月）。科普特历之界 [−284, 9716] 两端各余残岁，故 −284 之正月至四月标 `bc`，9716 之三月至十三月标 `y10k`；埃塞俄比亚历之界（B.I. 5493–5500，A.I. 1–9992）亦然，5493 之正月至四月标 `bc`，9992 之三月至十三月标 `y10k`。

- **希伯来历**——岁面板与月面板皆全；希伯来之界 [3761, 13760] 两端各余残岁，故 3761 之正月至三月标 `bc`，13760 之三月至十二月标 `y10k`。月以民用之序自提斯利月始；闰岁则亚达月分为亚达一月与亚达二月，而网格附第十三格（以禄月）。岁面板每历岁行三百五十三日，迭代而正其岁（希伯来岁为三百五十三／三百五十四／三百五十五日，闰岁为三百八十三／三百八十四／三百八十五日），每岁进三百五十五日而略闰月。

岁面板之每格，依 ICU 之义，持其历岁之**首日**；至历之边缘，格日或落于格列高利 [0001, 9999] 之外（如民国 −1911/1/1 与塞迦 −78/1/1 锚于公元前 1 年）——此固宜然。点格乃以格之岁差加于状态之日，绝不直用格日。

### 年号之显示与多月年号之检

用**日本历**（`ja-JP`）时，一历月或跨二号。此于日本改元落于格列高利一月中时见之，如 1912/07（明治→大正于三十日）、1989/01（昭和→平成于八日）、2019/05（平成→令和于一日），或 1387 年八月之 `至徳`／`嘉慶` 之替。

`HxDateTimePickerStateRef` 之 `yearHeaderLabel`、`monthHeaderLabel` 与 `eraOfDays` 三法，皆委于 `DateLocaleUtils`；其于非格列高利之呼，转致相应之 `DateLocaleNotGregorianProvider` 插件（如日本历之 `DateJapaneseUtils`）。插件之 `eraOfDays` 所行如下：

1. 借 `DateLocaleFormatUtils.formatDateInNumeric()` 察所示月之首日与末日是否属异号。
2. 若异，则于月之诸日行**二分检索**，以求改号之确界日。
3. 二分检索者，迭察中点日之年号：
   - 若中点仍属前号，则检右半。
   - 若中点已属新号，则记为界之候选，而检左半。
4. 既得，遂以新号之标志界日于 `Map<Date, string>`。

`至徳`／`嘉慶` 于 1387 年八月之替，别有一硬编码之例，盖 Intl API 之年号检测于此出歧义之果。

## 限与导出

- 无 `min`／`max` 日期之 prop，亦无时之 `step` prop。唯定 0001–9999 格列高利之域为界；时字段受 `@iu23z`／`@iu59z`／`@iu59z` 所许之任何整数。
- 岁面板每页显二十五岁。
- 弹窗之宽**不**强等于触发器（`sameWidthAtMinimum: false`）。
- 所出之助手：`redressFirstDayOfWeek`、`redressWeekendDays`、`HxDateTimeUtils` 及弹窗之 prop 类型。（弹窗状态类型为内部，不重出于包之 barrel。）

## 内部状态 Ref

`useHxDateTimePickerPopupStateRef` 乃日期时择器弹窗之核心状态管理钩子。所出如下：

| 方法 | 说明 |
|--------|-------------|
| `modelValue()` | 取模型之值（空则 `null`／`undefined`） |
| `stateValue()` | 取内部状态之值（已充；导航之后或异于模型） |
| `formatted()` | 取格式化之标（年号、岁、月、日、星期） |
| `yearHeaderLabel(era, year)` | 取头部之岁标 |
| `monthHeaderLabel(era, year, month)` | 取头部之月标 |
| `eraOfDays(days)` | 取每日之年号标（为多月年号之显示） |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)`／`isNextYearAllowed(…)`／`isPreviousMonthAllowed(…)`／`isNextMonthAllowed(…)` | 依所示月校历之导航界 |
| `currentDatePanel()` | 取当前面板（`'days'`／`'months'`／`'years'`） |
| `switchDatePanel(panel, notifyEvent)` | 切换日期面板 |
| `gregorian()` | 察格列高利模式是否在行 |
| `language()` | 取当前语言码 |
| `weekdays()` | 算网格之星期标 |
| `days(weekdays)` | 算历网格之日格 |
| `months()` | 算月面板之月格 |
| `years()` | 算岁面板之岁格 |
| `changeYear(yearOffset, applyToModel)` | 以岁差导航 |
| `changeMonth(monthOffset, applyToModel)` | 以月差导航 |
| `changeDayTo(year, month, day, applyToModel, force)` | 择某日；`force` 则虽在 `'default'` 同步模式亦提交 |
| `changeTimeTo(hour, minute, second, applyToModel)` | 设时之诸字段 |
| `syncValueImmediate()` | `valueSyncMode` 是否为 `'immediate'` |
| `syncToModel()` | 以当前状态提交于模型 |
| `clearModelValue()` | 清模型之值 |
| `clearState()` | 清一切缓存之状态；下次取时重读于模型 |

## 内部事件系

择器以 `EventEmitter` 通于触发器与弹窗之间：

| 事件 | 说明 |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | 面板中择值 |
| `EvtHxDateTimePicker_ValueClear` | 值已清 |
| `EvtHxDateTimePicker_ClosePopup` | 请求闭弹窗 |
| `EvtHxDateTimePicker_GetPicker` | 取择器之 DOM 节点 |
| `EvtHxDateTimePicker_SwitchDatePanel` | 于日／月／岁面板间切换 |
| `EvtHxDateTimePicker_DaySelected` | 已择日格 |
| `EvtHxDateTimePicker_MonthSelected` | 已择月格 |
| `EvtHxDateTimePicker_MonthMoved` | 请求月导航 |
| `EvtHxDateTimePicker_YearSelected` | 已择岁格 |
| `EvtHxDateTimePicker_YearMoved` | 请求岁导航 |
| `EvtHxDateTimePicker_ArrowKey` | 按方向键 |
| `EvtHxDateTimePicker_SelectHovered` | 择当前悬停之格 |
| `EvtHxDateTimePicker_HoverChange` | 悬停之高亮已移 |

## 时输入行

模式若含时部，则弹窗于日面板与页脚之间显一时输入行：显示格式所含时字段之整数输入（`h` 时、`n` 分、`s` 秒——如 `:h`、`:hn` 或 `:hns`；时／分／秒用 `@iu23z`／`@iu59z`／`@iu59z`），以静态冒号相连，而饰为一控，另附三时之快捷：**始**（`00:00:00`）、**午**（`12:00:00`）与**终**（`23:59:59`）。

- 键入某字段之第二字，则焦点自进于次字段
- 越界之数（如分 `66`）为整数套件所拒，绝不进
- 字段既空，失焦时显 `00`
- 快捷按钮唯填显示格式所含之字段；缺者仍持其模型之值

## 值之同步

默认（`valueSyncMode: 'default'`）之时，弹窗之改皆**草稿**：择日、导航岁／月、今日之钮与时之改，唯更面板之状态。

- 若含时部，唯 **OK** 之钮提交全面板之值而闭弹窗；点日则更草稿。
- 若无时部，点日即提交而闭弹窗。
- 若 `valueSyncMode: 'immediate'`，每改即同步于模型，而 OK 之钮不显。

**清除**之钮空其模型而闭弹窗——清除乃终竟之举，故草稿其后不可复提交。

## 键盘导航

弹窗全可假键盘而操。既启，真焦点移于弹窗之容器，而网格之当前格为目视之高亮（与 select 选项同式）；方向键移其高亮，Enter／Space 择高亮之格。鼠标之悬停亦驱同一高亮，故鼠下之元与键盘之的恒相协。

- **Enter**——开弹窗（设 `enterToOpenPopup` 时）；既启，则择高亮之网格格
- **Space**——开弹窗（设 `spaceToOpenPopup` 时，此为默认）；既启，则择高亮之网格格
- 触发器上之**上／下方向键**——径开弹窗
- 触发器上之 **Delete／Backspace（Mac）**——`clearable` 时清值
- **面板切换**——月／岁之头部标切换网格面板；择月（Enter／Space／点击）则归日面板，择岁则归月面板，而高亮复指于新面板之状态格
- **Escape**——闭弹窗，焦点归输入
- **方向键**——移日／月／岁网格之高亮（左／右 ±1 格，上／下 ±1 行；首列向左则绕于前行，末列向右则绕于后行；`bc`／`y10k` 之格见略；第十二月向下则至第十三月）
- **首行向上**——离网格而至头部之月／岁标；**末行向下**——入时之首输入（若有时部）或今日之钮
- **Tab／Shift+Tab**——历面板诸块（头部 → 网格 → 时行 → 页脚）及其内而行；页脚之末按 Tab 则自然流出于弹窗（与 select 之筛同），头部之首按 Shift+Tab 则归于输入
- **时输入**——键入数字（格式含分／秒字段时自进，否则至日始之快捷钮）；光标在 0 时，左移则至前字段，在末时，右移则至次字段或快捷钮

## 全局配置

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

可用之配置项：

| 项 | 类型 | 默认 | 说明 |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 默认值格式 |
| `clearable` | `boolean` | `false` | 显示清除按钮 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 一周之首日 |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | 周末之日 |
| `forceGregorian` | `boolean` | `true` | 为 `true` 时，略 `calendarLocale` 而强用格列高利历，且不理应用之语。设 `false` 则循上下文语言之历 |
| `enterToOpenPopup` | `boolean` | `false` | 按 Enter 开弹窗 |
| `spaceToOpenPopup` | `boolean` | `true` | 按 Space 开弹窗 |
| `zIndex` | `number` | — | 弹窗 z-index 之基 |
| `gapToEdge` | `number` | — | 弹窗至视口边缘之隙 |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | 占位之 i18n 键 |
| `placeholder` | `boolean` | `true` | 显示占位 |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | 「今日」钮之 i18n 键 |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | 「清除」钮之 i18n 键 |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | 「确认」钮之 i18n 键 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 改是否即同步于模型 |
| `startOfDayKey`／`noonOfDayKey`／`endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'`／`'~HxCommon.DtpNoonOfDayButton'`／`'~HxCommon.DtpEndOfDayButton'` | 时之快捷标 |

## 日本历多月年号：二分检索之详

日本历或有月内改元之事。以 `calendarLocale="ja-JP"` 显月视图于历弹窗时，状态 ref 之 `eraOfDays` 法委于 `DateLocaleUtils.eraOfDays()`，而转致 `DateJapaneseUtils.eraOfDays()`——日本 `DateLocaleNotGregorianProvider` 插件之施——以检多月之年号而确指改号之日。

其算法如下：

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

1387 年八月（儒略历）之 `至徳`／`嘉慶` 之替，别有一硬编码之覆，盖 Intl.DateTimeFormat 或生不一之年号标。

## 原生 DOM 事件

触发器之输入与弹窗转致大多标准 DOM 事件。常用者：`onFocus`、`onBlur`。值之变更则假 `$model`／`$field` 之绑定自处。

## 禁用之态

## 附校验

校验行于变更之时。择一日，然后以 × 之钮清之。

## 诸历法体系

弹窗循 `calendarLocale`；非格列高利之历，其提供者皆须先启（`Date*Utils.enable()`）。开任一择器，可观其历特有之头部、月名与年号之处。数字输入仍持格列高利之 `y/m/d`，唯 `displayFormat` 为函数时不尔。

## 日期与时刻

时部由 `displayFormat` 检得。下列弹窗增时／分／秒之列及始／午／终之快捷；第二择器止于分。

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
