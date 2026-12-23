# DateTimePicker

## การใช้งานพื้นฐาน

ตัวเลือกวันที่และเวลาพร้อมป็อปอัปแบบปฏิทิน รองรับระบบปฏิทินหลายแบบ (เกรกอเรียน ญี่ปุ่น มินกั๋ว พุทธ ฯลฯ), i18n และการนำทางด้วยแป้นพิมพ์

`HxWithCheckDateTimePicker` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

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

`calendarLocale` มีผลเฉพาะเมื่อเปิด provider ที่ตรงกัน (`DateJapaneseUtils.enable()` ยังลงทะเบียน move provider ด้วย) หากไม่มี provider ตัวเลือกจะถอยกลับไปใช้เกรกอเรียนอย่างเงียบ ๆ

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | สตริงรูปแบบการแสดงผล แพตเทิร์น หรือฟังก์ชัน (ฟังก์ชันรับ `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | ตรวจหาอัตโนมัติ | ส่วนวันที่เวลาที่มีให้ใช้ (วันที่ เวลา หรือทั้งสอง) การตรวจหาอ่านจากสตริงรูปแบบ; สำหรับ `displayFormat` ที่เป็นฟังก์ชันจะถอยกลับไปใช้ `datetimeValueFormat` ส่วนกลาง ดังนั้นควรส่ง `availableParts` อย่างชัดเจนสำหรับรูปแบบฟังก์ชันขั้นสูง |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | ค่าเริ่มต้นเมื่อโมเดลว่าง |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | รูปแบบค่าสำหรับการผูกโมเดล (ถอยกลับไปใช้ `datetimeValueFormat` ส่วนกลาง) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | วันแรกของสัปดาห์ |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | การกำหนดวันหยุดสุดสัปดาห์ |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | บังคับ locale หรือปฏิทินเกรกอเรียนที่ระบุ |
| `enterToOpenPopup` | `boolean` | `false` | เปิดป็อปอัปเมื่อกด Enter |
| `spaceToOpenPopup` | `boolean` | `true` | เปิดป็อปอัปเมื่อกด Space |
| `popupPosition` | `'top' \| 'bottom'` | — | บังคับให้ป็อปอัปอยู่ด้านล่าง / ด้านบนของทริกเกอร์แทนการตรวจหาอัตโนมัติ |
| `popupAlignTo` | `'left' \| 'right'` | — | บังคับให้จัดแนวแนวนอนกับทริกเกอร์; เป็นแบบเชิงตรรกะ จึงกลับด้านใน RTL |
| `clearable` | `boolean` | `false` | แสดงปุ่มล้าง |
| `placeholder` | `boolean` | `true` | แสดงข้อความตัวแทนเมื่อว่าง |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | ข้อความตัวแทน |
| `calendarIcon` | `ReactNode` | — | ไอคอนปฏิทินที่กำหนดเอง |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | ข้อความปุ่ม "Today" ในส่วนท้าย; เลือกวันนี้ที่เริ่มต้นวัน |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | ข้อความปุ่ม "Clear" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | ข้อความปุ่ม "Confirm" (แสดงเมื่อ `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | ข้อความทางลัดเวลา "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | ข้อความทางลัดเวลา "Noon" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | ข้อความทางลัดเวลา "End" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` เก็บการแก้ไขในป็อปอัปเป็นฉบับร่าง ส่งเมื่อคลิกวันหรือ OK; `'immediate'` ซิงก์ทุกการแก้ไขไปยังโมเดลทันที |
| `zIndex` | `number` | — | z-index ของป็อปอัป |
| `gapToEdge` | `number` | — | ระยะห่างขั้นต่ำระหว่างป็อปอัปกับขอบวิวพอร์ต |

ค่าโมเดลอาจเป็นอินสแตนซ์ `Date` ก็ได้; จะอ่านผ่าน getter เวลาท้องถิ่น ค่าที่แยกวิเคราะห์ไม่ได้ภายใต้ `valueFormat` จะแสดงข้อความตัวแทน ไม่ใช่สตริงดิบ

## ช่วงวันที่ที่รองรับ

ตัวเลือกวันที่เวลาทำงานภายในช่วงวันที่เกรกอเรียนคงที่ตั้งแต่วันที่ **0001/01/01** ถึง **9999/12/31** ขอบเขตนี้ใช้กับทุกระบบปฏิทิน

### ขอบเขตส่วนกลาง

| ขอบเขต | วันที่เกรกอเรียน | พฤติกรรม |
|----------|---------------|----------|
| ขอบเขตล่าง | 0001/01/01 | จุดเริ่มต้น AD ปี 1 ไม่มีปีก่อนหน้า มกราคมของปี 1 ไม่มีเดือนก่อนหน้า ไม่มีปี 0 (1 BC → 1 AD) |
| ขอบเขตบน | 9999/12/31 | วันที่สูงสุดที่แทนได้ ปี 9999 ไม่มีปีถัดไป ธันวาคมของปี 9999 ไม่มีเดือนถัดไป |

เมื่อถึงขอบเขตใดขอบเขตหนึ่ง **ปุ่มนำทางปีก่อนหน้า/ถัดไปและเดือนก่อนหน้า/ถัดไปจะถูกปิดใช้งาน** ในส่วนหัวของป็อปอัป

### ปฏิทินที่ไม่ใช่เกรกอเรียน

ปฏิทินที่ไม่ใช่เกรกอเรียนแมปขอบเขตการนำทางไปยังจุดเริ่มต้นเกรกอเรียนเดียวกัน (0001/01/01) และขีดจำกัดบน (9999/12/31) โดยแสดงในศัพท์ของปฏิทินตนเอง แต่ละปฏิทินใช้เกณฑ์ระดับวันที่แม่นยำโดยคำนึงถึงหน้าต่างเดือนบางส่วนที่ขอบเขต:

| ปฏิทิน | ขอบเขตล่าง (วันที่ตามปฏิทิน) | ขอบเขตบน (วันที่ตามปฏิทิน) |
|----------|---------------------------|---------------------------|
| Gregorian | 0001/01/01 | 9999/12/31 |
| Japanese | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddhist | 544/01/03 | 10542/12/31 |
| Hebrew | 3761/04/18 | 13760/02/28 |
| Islamic (tabular) | −640/05/20 | 9666/03/30 |
| Islamic (civil) | −640/05/18 | 9666/04/02 |
| Islamic (Umalqura) | −640/05/18 | 9666/04/02 |
| Persian | −621/10/11 | 9378/10/10 |
| Coptic | −284/05/08 | 9716/02/21 |
| Ethiopic | 5493/05/08 | 9992/02/21 |
| Indian (Saka) | −78/10/11 | 9921/10/10 |

> **ทำไมสามปฏิทินนี้จึงเริ่มที่ 01/03:** ปฏิทินญี่ปุ่น มินกั๋ว และพุทธใช้ปฏิทินจูเลียนก่อนการปฏิรูปเกรกอเรียนในปี 1582 ปีอธิกสุรทินส่วนเกินของปฏิทินจูเลียนสะสมความคลาดเคลื่อน +12 วัน และการปฏิรูปปี 1582 ลบออก 10 วัน เหลือออฟเซ็ตสุทธิ +2 ดังนั้น วันที่ 01/01–02 ของปฏิทินจึงแมปเป็นเกรกอเรียน 12/30–31 BC (ถูกจำกัดที่จุดเริ่มต้น AD) และ **01/03** เป็นวันแรกที่แมปเป็นเกรกอเรียน 0001/01/01

> **หมายเหตุ:** ตัวแปรปฏิทินอิสลาม (tabular, civil, Umalqura) ใช้ **การดำเนินการเลื่อน** ปี/เดือน (`moveYear`/`moveMonth`) ผ่านคลาสฐาน `DateMoveAnyMonthsProvider` ร่วม (กลไก 12 เดือนเดียวกับที่อินเดียและเปอร์เซียใช้) และทั้งแผงเดือนและปีผ่านโครงกระดูกแผงร่วม

### พฤติกรรมการแยกวิเคราะห์และอินพุตรูปแบบ

การแยกวิเคราะห์วันที่และคอมโพเนนต์ format-input ดูแลขอบเขตช่วงต่างจากตัวเลือก:

| ชั้น | การตรวจสอบช่วง |
|-------|-----------------|
| `DateParseUtils.parseValue` | ไม่มีการตรวจสอบเชิงความหมาย ยอมรับค่าตัวเลขใด ๆ (เช่น เดือน `"61"` ถูกยอมรับ) ตรวจสอบเฉพาะโครงสร้างสตริง (การจับคู่ตัวคั่น อักขระต่อท้าย) |
| `DateParseUtils.fromParsed` / `toParsed` | จำกัดปีไว้ที่ `[0, 9999]` ส่วนอื่นที่ `[0, 99]` ไม่ตรวจสอบว่าเดือน ≤ 12 หรือวัน ≤ 31 |
| `HxFormatInput` (วันที่เวลา) | ตรวจสอบโครงสร้างเท่านั้น: จำนวนหลักต่อฟิลด์ (ปี=4 อื่น ๆ=2) และตำแหน่งตัวคั่น **ไม่มีการตรวจสอบช่วง** — `2024/13/40` ถูกยอมรับและเขียนผ่าน |
| จำนวนลบ | ไม่รองรับ `-` ถือเป็นตัวคั่นวันที่ ไม่ใช่เครื่องหมาย |

### ถอยกลับไปใช้ Format-Input

เมื่อรูปแบบการแสดงผลไม่มีวันที่ครบถ้วน (`y`/`m`/`d` ครบ — เช่นรูปแบบเฉพาะเวลาหรือปี-เดือน) จะไม่สามารถแสดงป็อปอัปปฏิทินได้ แทนการโยนข้อผิดพลาด ตัวเลือกจะลดระดับเป็น `HxFormatInput` ธรรมดา นี่เป็นตัวชี้บอกการตั้งค่าผิดพลาดแบบอ่อน ไม่ใช่โหมดเฉพาะเวลาที่ใช้งานได้จริง

แพตเทิร์นถอยกลับขึ้นอยู่กับรูปแบบของ `displayFormat`:

- สตริงที่ขึ้นต้นด้วย `@d` ถูกใช้เป็นแพตเทิร์นอินพุตตามเดิม
- สตริง dayjs หรือฟังก์ชันจะถูกสร้างใหม่จากส่วนที่ตรวจพบ โดยจำกัดที่ `availableParts` เมื่อส่งมา; มิฉะนั้นใช้ค่าเริ่มต้นร่วม (`y/m/dTh:n:s`)

การถอยกลับยังถูกเรียกเมื่อส่วนเวลาไม่สอดคล้องกัน (`hasSecond && !hasMinute && !hasHour` หรือ `hasMinute && !hasHour`) ใช้รูปแบบการแสดงวันที่เต็ม (หรือตั้ง `availableParts` อย่างชัดเจนสำหรับรูปแบบ dayjs/ฟังก์ชัน) เพื่อให้ได้ป็อปอัปปฏิทิน

## ระบบปฏิทิน

ตัวเลือกวันที่เวลารองรับระบบปฏิทินหลายแบบผ่านพร็อพ `calendarLocale` เปิด provider ก่อน (`Date*Utils.enable()`); การปิดใช้งานจะลบการแมปออก

- **Gregorian** (ค่าเริ่มต้น) — `calendarLocale="gregory"` หรือไม่ระบุ
- **Japanese Imperial** — `calendarLocale="ja-JP"` (อิงยุค: เรวะ เฮเซ ชาวะ ฯลฯ) อินพุตบ็อกซ์แสดง `y/m/d` เกรกอเรียนแบบตัวเลขสำหรับแพตเทิร์น `@d`; ข้อความยุคปรากฏในส่วนหัวป็อปอัปและในผลลัพธ์ `formatted()` ใช้ฟังก์ชันรูปแบบการแสดงผลหากอินพุตต้องแสดงยุค
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (ไต้หวัน)
- **Buddhist (B.E.)** — `calendarLocale="th"` (ไทย)
- **Chinese** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (ไม่ใช่ `zh-TW`)
- **Korean** — `calendarLocale="ko-KR"` / `ko` (provider รับ locale แต่ใช้ปฏิทินเกรกอเรียน)
- **Coptic** — `calendarLocale="ar-EG"` (อียิปต์ Anno Martyrum)
- **Ethiopic** — `calendarLocale="am-ET"` หรือ `"ti-ET"` (เอธิโอเปีย/เอริเทรีย Incarnation Era)
- **Hebrew** — `calendarLocale="he-IL"` (อิสราเอล)
- **Islamic (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islamic (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islamic (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persian** — `calendarLocale="fa-IR"` (อิหร่าน; แผงเดือนและปีแสดงเดือนเปอร์เซียพร้อมเครื่องหมายขอบเขต BC/10k)
- **Indian (Saka)** — `calendarLocale="hi-IN"` (อินเดีย; แผงเดือนและปีแสดงเดือนศกพร้อมเครื่องหมายขอบเขต BC/10k)

ดู [Date Localization utilities](/components/utilities#date-localization) สำหรับการแมปปฏิทินทั้งหมด

### นิสัย locale เกรกอเรียน

locale ที่แปลงเป็นปฏิทินเกรกอเรียนยังคงติดตามนิสัยภาษาของตนสำหรับส่วนหัวสัปดาห์ ชื่อวัน และลำดับวันที่ของป็อปอัป การเริ่มสัปดาห์เป็นไปตามข้อมูล ICU (`Intl.Locale.getWeekInfo`):

| Locale | อักษร | เริ่มสัปดาห์ | หมายเหตุ |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamese) | Latin | วันจันทร์ (Thứ 2) | ส่วนหัววันใช้ป้ายแบบสั้น |
| `ms-MY` (Malay) | Latin | วันจันทร์ (Isnin) | |
| `id-ID` (Indonesian) | Latin | วันอาทิตย์ (Minggu) | |
| `lo-LA` (Lao) | Lao | วันอาทิตย์ | ลาวใช้ปฏิทินพุทธอย่างเป็นทางการ (ພ.ສ.) แต่ provider พุทธครอบคลุมเฉพาะ `th-*` ดังนั้น `lo-LA` จึงแปลงเป็นเกรกอเรียน |
| `my-MM` (Burmese) | Myanmar | วันอาทิตย์ (တနင်္ဂနွေ) | เมียนมาร์ใช้ปฏิทินพม่าอย่างเป็นทางการ แต่ไม่มี provider ครอบคลุม ดังนั้น `my-MM` จึงแปลงเป็นเกรกอเรียน |
| `mn-MN` (Mongolian) | Cyrillic | วันจันทร์ (Даваа) | |
| `de-DE` (German) | Latin | วันจันทร์ (Montag) | วันแบบลำดับมีจุด (10. Juni) |
| `nl-NL` (Dutch) | Latin | วันจันทร์ (maandag) | ชื่อเดือนตัวพิมพ์เล็ก |
| `fr-FR` (French) | Latin | วันจันทร์ (lundi) | ป้ายวันแบบสั้น (L, M, M, J, V, S, D) |
| `ru-RU` (Russian) | Cyrillic | วันจันทร์ (понедельник) | เดือนแบบสัมพันธการก; ปีมี "г." |
| `es-ES` (Spanish) | Latin | วันจันทร์ (lunes) | ตัวเชื่อม "de" (10 de junio de 2025) |
| `pt-BR` (Brazilian Portuguese) | Latin | วันอาทิตย์ (domingo) | ชื่อเดือนตัวพิมพ์เล็ก |
| `it-IT` (Italian) | Latin | วันจันทร์ (lunedì) | ชื่อเดือนตัวพิมพ์เล็ก |
| `tr-TR` (Turkish) | Latin | วันจันทร์ (Pazartesi) | ลำดับวันก่อนพร้อมวันในสัปดาห์ต่อท้าย (10 Haziran 2025 Salı) |
| `pl-PL` (Polish) | Latin | วันจันทร์ (poniedziałek) | เดือนแบบสัมพันธการก; ป้ายวันแบบสั้น (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukrainian) | Cyrillic | วันจันทร์ (понеділок) | เดือนแบบสัมพันธการก; ปีมี "р." |
| `en-US` (English, US) | Latin | วันอาทิตย์ | ลำดับเดือนก่อน (June 10, 2025) |
| `en-GB` (English, GB) | Latin | วันจันทร์ | ลำดับวันก่อน (10 June 2025) |

### แผงปฏิทิน

แผงเดือนและปีของป็อปอัปสร้างบนโครงกระดูก walk-and-re-anchor ร่วม (`DateLocaleNotGregorianHelper`); ปฏิทินเกรกอเรียนและจูเลียน (ญี่ปุ่น มินกั๋ว พุทธ) เพิ่มการจัดการเดือนสั้น 1582/10 ผ่าน `DateLocaleGregorianAndJulianHelper`

- **Japanese** — แผงปีและเดือนเต็มรูปแบบ; เดือนอิงยุค ดังนั้นเดือนจะแสดงยุคของวันแรกเมื่อต่างจากเดือนก่อน (มกราคมแสดงยุคของปีเสมอ) บวกชื่อยุคเพิ่มเติมที่ปรากฏในเดือน — เช่น 1989/01 (โชวะ→เฮเซ วันที่ 7) และ 1926/12 (ไทโช→โชวะ วันที่ 25) แผงปีทำงานบนปีลำดับ (= ปีเกรกอเรียน พร้อมการแก้ไขขอบเขตก่อนการปฏิรูป) และส่งต่อยุคไปข้างหน้าข้ามปี มีเพียงปี 1387 (元中/至徳/嘉慶) และ 749 (天平/天平感宝/天平勝宝) ที่มียุคสามยุค ทั้งสองเป็นยุคซ้อนกันของนันโบกุโช จัดการอย่างชัดเจน เดือนเดียวที่มีสามยุคคือ 1387/8; เดือนสั้น 1582/10 (21 วัน ข้ามวันที่ 5-14) จัดการผ่าน helper เกรกอเรียน-จูเลียนร่วม
- **Minguo / Buddhist** — แผงปีและเดือนเต็มรูปแบบ รวมถึงขอบเขตยุค (Minguo −1 ↔ 1) การข้ามการปฏิรูป 1582 และการจำกัดของปฏิทิน
- **Indian (Saka)** — แผงปีและเดือนเต็มรูปแบบ; ขอบเขตของปฏิทินศก [−78, 9921] ทำให้มีปีบางส่วนทั้งสองปลาย ดังนั้นเดือน 1-9 ของ −78 ถูกทำเครื่องหมาย `bc` และเดือน 11-12 ของ 9921 ถูกทำเครื่องหมาย `y10k`
- **Persian** — แผงปีและเดือนเต็มรูปแบบ; ขอบเขตเปอร์เซีย [−621, 9378] ทำให้มีปีบางส่วนทั้งสองปลาย ดังนั้นเดือน 1-9 ของ −621 ถูกทำเครื่องหมาย `bc` และเดือน 11-12 ของ 9378 ถูกทำเครื่องหมาย `y10k`
- **Islamic (tabular / civil / Umalqura)** — แผงปีและเดือนเต็มรูปแบบ; ขอบเขตอิสลาม [−640, 9666] ทำให้มีปีบางส่วนทั้งสองปลาย ดังนั้นเดือน 1-4 ของ −640 ถูกทำเครื่องหมาย `bc` และเดือน 5-12 ของ 9666 ถูกทำเครื่องหมาย `y10k` แผงปีเดิน 353 วันต่อปีปฏิทิน (ปีอิสลาม 354/355 วัน) และถอยกลับไปมูฮัรรัม 1 ผ่านเดือนลงจอด; ที่การจำกัดด้านล่างเซลล์แรกยึด −640/1/1 (เกรกอเรียน 1 BCE 8/17) ก่อนวันแรกที่แทนได้ของปฏิทิน — เป็นที่คาดหมาย เช่นเดียวกับจุดยึดเปอร์เซีย −621/1/1
- **Coptic / Ethiopic** — แผงปีและเดือนเต็มรูปแบบ; แผงเดือนแสดง **13 เซลล์เดือน** (12 เดือน × 30 วัน บวกเดือนแทรก 5/6 วัน) ขอบเขตคอปติก [−284, 9716] ทำให้มีปีบางส่วนทั้งสองปลาย ดังนั้นเดือน 1-4 ของ −284 ถูกทำเครื่องหมาย `bc` และเดือน 3-13 ของ 9716 ถูกทำเครื่องหมาย `y10k`; ขอบเขตเอธิโอเปีย (B.I. 5493–5500, A.I. 1–9992) เช่นเดียวกันทำเครื่องหมายเดือน 1-4 ของ 5493 ว่า `bc` และเดือน 3-13 ของ 9992 ว่า `y10k`

- **Hebrew** — แผงปีและเดือนเต็มรูปแบบ; ขอบเขตฮีบรู [3761, 13760] ทำให้มีปีบางส่วนทั้งสองปลาย ดังนั้นเดือน 1-3 ของ 3761 ถูกทำเครื่องหมาย `bc` และเดือน 3-12 ของ 13760 ถูกทำเครื่องหมาย `y10k` เดือนถูกนับในลำดับพลเมืองเริ่มที่ทิชเรย์; ในปีอธิกสุรทินอาดาร์ถูกแยกเป็นอาดาร์ I / อาดาร์ II และกริดเพิ่มเดือนที่ 13 (เอลูล) แผงปีเดิน 353 วันต่อปีปฏิทินและแก้ไขปีซ้ำ ๆ (ปีฮีบรู 353/354/355 วัน ปีอธิกสุรทิน 383/384/385) ก้าว 355 วันต่อปี ข้ามเดือนอธิกสุรทิน

เซลล์แผงปีแต่ละเซลล์เก็บ **วันแรกของปีปฏิทินนั้น** ในความหมายของ ICU; ที่ขอบปฏิทินวันที่เซลล์อาจอยู่นอกช่วงเกรกอเรียน [0001, 9999] (เช่น Minguo −1911/1/1 และ Saka −78/1/1 ยึดใน 1 BCE) — เป็นที่คาดหมาย การคลิกเซลล์จะใช้ผลต่างปีของเซลล์กับวันที่สถานะและไม่ใช้วันที่เซลล์โดยตรง

### การแสดงยุคและการตรวจเดือนหลายยุค

เมื่อใช้ **ปฏิทินญี่ปุ่น** (`ja-JP`) เดือนปฏิทินเดียวอาจครอบคลุมสองยุค สิ่งนี้เกิดขึ้นเมื่อการเปลี่ยนยุคญี่ปุ่นอยู่ในเดือนเกรกอเรียน เช่น 1912/07 (เมจิ→ไทโช วันที่ 30), 1989/01 (โชวะ→เฮเซ วันที่ 8), 2019/05 (เฮเซ→เรวะ วันที่ 1) หรือการเปลี่ยน `至徳`/`嘉慶` ในสิงหาคม 1387

เมธอด `yearHeaderLabel`, `monthHeaderLabel` และ `eraOfDays` บน `HxDateTimePickerStateRef` มอบหมายให้ `DateLocaleUtils` ซึ่งส่งการเรียกที่ไม่ใช่เกรกอเรียนไปยังปลั๊กอิน `DateLocaleNotGregorianProvider` ที่ตรงกัน (เช่น `DateJapaneseUtils` สำหรับญี่ปุ่น) การใช้งาน `eraOfDays` ของปลั๊กอิน:

1. ตรวจสอบว่าวันแรกและวันสุดท้ายของเดือนที่แสดงอยู่ในยุคต่างกันหรือไม่โดยใช้ `DateLocaleFormatUtils.formatDateInNumeric()`
2. หากต่างกัน ทำ **binary search** บนวันของเดือนเพื่อหาวันขอบเขตที่แน่นอนที่ยุคเปลี่ยน
3. binary search ทำงานโดยตรวจสอบยุคของวันกึ่งกลางซ้ำ ๆ:
   - หากวันกึ่งกลางยังอยู่ในยุคแรก ให้ค้นหาครึ่งขวา
   - หากวันกึ่งกลางอยู่ในยุคใหม่ ให้บันทึกเป็นขอบเขตผู้สมัครและค้นหาครึ่งซ้าย
4. เมื่อพบแล้ว วันขอบเขตจะถูกทำเครื่องหมายด้วยชื่อยุคใหม่ใน `Map<Date, string>`

มีกรณีเขียนตายตัวพิเศษสำหรับการเปลี่ยน `至徳`/`嘉慶` ในสิงหาคม 1387 ซึ่งการตรวจยุคของ Intl API ให้ผลกำกวม

## ขีดจำกัดและการส่งออก

- ไม่มีพร็อพวันที่ `min` / `max` และไม่มีพร็อพ `step` ของเวลา ขอบเขตเดียวคือช่วงเกรกอเรียนคงที่ 0001–9999; ฟิลด์เวลารับจำนวนเต็มใด ๆ ที่ `@iu23z` / `@iu59z` / `@iu59z` อนุญาต
- แผงปีแสดง 25 ปีต่อหน้า
- ความกว้างป็อปอัป **ไม่** ถูกบังคับให้เท่าทริกเกอร์ (`sameWidthAtMinimum: false`)
- helper ที่ส่งออก: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` และชนิดพร็อพของป็อปอัป (ชนิดสถานะของป็อปอัปเป็นภายในและไม่ถูกส่งออกใหม่จาก barrel ของแพ็กเกจ)

## State Ref ภายใน

`useHxDateTimePickerPopupStateRef` เป็นฮุกจัดการสถานะหลักสำหรับป็อปอัปตัวเลือกวันที่เวลา มันเปิดเผยสิ่งต่อไปนี้:

| เมธอด | คำอธิบาย |
|--------|-------------|
| `modelValue()` | รับค่าจากโมเดล (หรือ `null`/`undefined` เมื่อว่าง) |
| `stateValue()` | รับค่าสถานะภายใน (เติมเต็มแล้ว; อาจต่างจากโมเดลหลังการนำทาง) |
| `formatted()` | รับเลเบิลที่จัดรูปแบบแล้ว (ยุค ปี เดือน วัน วันในสัปดาห์) |
| `yearHeaderLabel(era, year)` | รับเลเบิลปีสำหรับส่วนหัว |
| `monthHeaderLabel(era, year, month)` | รับเลเบิลเดือนสำหรับส่วนหัว |
| `eraOfDays(days)` | รับเลเบิลยุคต่อวัน (สำหรับการแสดงเดือนหลายยุค) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | ตรวจสอบขอบเขตการนำทางปฏิทินเทียบกับเดือนที่แสดง |
| `currentDatePanel()` | รับแผงปัจจุบัน (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | สลับแผงวันที่ |
| `gregorian()` | ตรวจสอบว่าโหมดเกรกอเรียนทำงานอยู่หรือไม่ |
| `language()` | รับรหัสภาษาปัจจุบัน |
| `weekdays()` | คำนวณเลเบิลวันในสัปดาห์สำหรับกริด |
| `days(weekdays)` | คำนวณเซลล์วันสำหรับกริดปฏิทิน |
| `months()` | คำนวณเซลล์เดือนสำหรับแผงเดือน |
| `years()` | คำนวณเซลล์ปีสำหรับแผงปี |
| `changeYear(yearOffset, applyToModel)` | นำทางตามผลต่างปี |
| `changeMonth(monthOffset, applyToModel)` | นำทางตามผลต่างเดือน |
| `changeDayTo(year, month, day, applyToModel, force)` | เลือกวันที่ระบุ; `force` ส่งแม้ในโหมดซิงก์ `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | ตั้งฟิลด์เวลา |
| `syncValueImmediate()` | ตรวจสอบว่า `valueSyncMode` เป็น `'immediate'` หรือไม่ |
| `syncToModel()` | ส่งสถานะปัจจุบันไปยังโมเดล |
| `clearModelValue()` | ล้างค่าโมเดล |
| `clearState()` | ล้างสถานะที่แคชไว้ทั้งหมด; การเข้าถึงครั้งถัดไปจะอ่านจากโมเดลใหม่ |

## ระบบเหตุการณ์ภายใน

ตัวเลือกใช้ `EventEmitter` สำหรับการสื่อสารระหว่างทริกเกอร์กับป็อปอัป:

| เหตุการณ์ | คำอธิบาย |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | เลือกค่าในแผง |
| `EvtHxDateTimePicker_ValueClear` | ล้างค่า |
| `EvtHxDateTimePicker_ClosePopup` | ขอปิดป็อปอัป |
| `EvtHxDateTimePicker_GetPicker` | รับโหนด DOM ของตัวเลือก |
| `EvtHxDateTimePicker_SwitchDatePanel` | สลับระหว่างแผงวัน / เดือน / ปี |
| `EvtHxDateTimePicker_DaySelected` | เลือกเซลล์วัน |
| `EvtHxDateTimePicker_MonthSelected` | เลือกเซลล์เดือน |
| `EvtHxDateTimePicker_MonthMoved` | ขอนำทางเดือน |
| `EvtHxDateTimePicker_YearSelected` | เลือกเซลล์ปี |
| `EvtHxDateTimePicker_YearMoved` | ขอนำทางปี |
| `EvtHxDateTimePicker_ArrowKey` | กดปุ่มลูกศร |
| `EvtHxDateTimePicker_SelectHovered` | เลือกเซลล์ที่กำลัง hover |
| `EvtHxDateTimePicker_HoverChange` | ไฮไลต์ hover ถูกเลื่อน |

## แถวอินพุตเวลา

เมื่อแพตเทิร์นมีส่วนเวลา ป็อปอัปจะแสดงแถวอินพุตเวลาระหว่างแผงวันกับส่วนท้าย: อินพุตจำนวนเต็มสำหรับฟิลด์เวลาที่รวมอยู่ในรูปแบบการแสดงผล (`h` ชั่วโมง, `n` นาที, `s` วินาที — เช่น `:h`, `:hn` หรือ `:hns`; ชั่วโมง/นาที/วินาทีใช้ `@iu23z` / `@iu59z` / `@iu59z`) ต่อกันด้วยเครื่องหมายทวิภาคแบบตายตัวและจัดสไตล์เป็นคอนโทรลเดียว บวกทางลัดเวลาสามปุ่ม: **Start** (`00:00:00`), **Noon** (`12:00:00`) และ **End** (`23:59:59`)

- การพิมพ์หลักที่สองของฟิลด์จะเลื่อนโฟกัสไปฟิลด์ถัดไปอัตโนมัติ
- หลักที่ออกนอกช่วง (เช่น `66` สำหรับนาที) ถูกปฏิเสธโดย integer kit และไม่เลื่อนไป
- ฟิลด์ที่ถูกล้างว่างจะแสดง `00` เมื่อ blur
- ปุ่มทางลัดจะเติมเฉพาะฟิลด์ที่มีในรูปแบบการแสดงผล; ฟิลด์ที่ไม่มีจะคงค่าโมเดลไว้

## การซิงก์ค่า

โดยค่าเริ่มต้น (`valueSyncMode: 'default'`) การแก้ไขในป็อปอัปเป็น **ฉบับร่าง**: การเลือกวัน การนำทางปี/เดือน ปุ่ม today และการแก้ไขเวลาจะอัปเดตเฉพาะสถานะแผง

- เมื่อมีส่วนเวลา เฉพาะปุ่ม **OK** ที่ส่งค่าทั้งแผงและปิดป็อปอัป; การคลิกวันจะอัปเดตฉบับร่าง
- เมื่อไม่มีส่วนเวลา การคลิกวันจะส่งค่าทันทีและปิดป็อปอัป
- เมื่อ `valueSyncMode: 'immediate'` ทุกการแก้ไขจะซิงก์ไปยังโมเดลทันที และปุ่ม OK จะไม่แสดง

ปุ่ม **Clear** จะล้างโมเดลและปิดป็อปอัป — การล้างเป็นการกระทำสิ้นสุด ดังนั้นฉบับร่างจึงไม่สามารถส่งต่อภายหลังได้

## การนำทางด้วยแป้นพิมพ์

ป็อปอัปใช้งานได้เต็มรูปแบบด้วยแป้นพิมพ์ ขณะเปิดอยู่ โฟกัสจริงจะเลื่อนไปยังคอนเทนเนอร์ป็อปอัปและเซลล์ปัจจุบันของกริดเป็นไฮไลต์ทางภาพ (รูปแบบเดียวกับตัวเลือกของ select); ปุ่มลูกศรเลื่อนไฮไลต์ และ Enter/Space เลือกเซลล์ที่ไฮไลต์ การ hover ของเมาส์ขับเคลื่อนไฮไลต์เดียวกัน ดังนั้นอิลิเมนต์ใต้เมาส์และเป้าหมายแป้นพิมพ์จึงซิงก์กันเสมอ

- **Enter** — เปิดป็อปอัป (เมื่อตั้ง `enterToOpenPopup`); ขณะเปิดอยู่ เลือกเซลล์กริดที่ไฮไลต์
- **Space** — เปิดป็อปอัป (เมื่อตั้ง `spaceToOpenPopup` ค่าเริ่มต้น); ขณะเปิดอยู่ เลือกเซลล์กริดที่ไฮไลต์
- **Arrow Up / Down** บนทริกเกอร์ — เปิดป็อปอัปโดยตรง
- **Delete / Backspace (Mac)** บนทริกเกอร์ — ล้างค่าเมื่อ `clearable`
- **การสลับแผง** — เลเบิลส่วนหัวเดือน/ปีสลับแผงกริด; การเลือกเดือน (Enter/Space/คลิก) กลับไปแผงวัน การเลือกปีกลับไปแผงเดือน โดยไฮไลต์ชี้ใหม่ไปยังเซลล์สถานะของแผงใหม่
- **Escape** — ปิดป็อปอัป โฟกัสกลับไปที่อินพุต
- **ปุ่มลูกศร** — เลื่อนไฮไลต์ในกริดวัน/เดือน/ปี (ซ้าย/ขวา ±1 เซลล์ ขึ้น/ลง ±1 แถว; คอลัมน์แรกซ้ายวนไปแถวก่อนหน้า คอลัมน์สุดท้ายขวาไปแถวถัดไป; เซลล์ BC/y10k ถูกข้าม; เดือนที่ 12 ลงไปเดือนที่ 13)
- **แถวแรกขึ้น** — ออกจากกริดไปเลเบิลเดือน/ปีส่วนหัว; **แถวสุดท้ายลง** — ไปอินพุตเวลาแรก (เมื่อมีส่วนเวลา) หรือปุ่ม Today
- **Tab / Shift+Tab** — เคลื่อนที่ผ่านบล็อกแผง (ส่วนหัว → กริด → แถวเวลา → ส่วนท้าย) และภายในบล็อก; Tab ท้ายส่วนท้ายไหลออกจากป็อปอัปตามธรรมชาติ (เหมือนตัวกรองของ select), Shift+Tab หัวส่วนหัวกลับไปอินพุต
- **อินพุตเวลา** — พิมพ์ตัวเลข (เลื่อนอัตโนมัติผ่านฟิลด์นาที/วินาทีเมื่อรูปแบบรวมไว้ มิฉะนั้นไปปุ่มด่วนเริ่มต้นวัน); ที่เคอร์เซอร์ 0 ซ้ายไปฟิลด์ก่อนหน้า ที่ปลาย ขวาไปฟิลด์ถัดไปหรือปุ่มด่วน

## การกำหนดค่าส่วนกลาง

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

ตัวเลือกการกำหนดค่าที่มี:

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | รูปแบบค่าเริ่มต้น |
| `clearable` | `boolean` | `false` | แสดงปุ่มล้าง |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | วันแรกของสัปดาห์ |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | วันหยุดสุดสัปดาห์ |
| `forceGregorian` | `boolean` | `true` | เมื่อ `true` การละ `calendarLocale` จะบังคับเกรกอเรียนและเพิกเฉยต่อภาษาของแอป ตั้งเป็น `false` เพื่อตามปฏิทินของภาษาคอนเท็กซ์ |
| `enterToOpenPopup` | `boolean` | `false` | เปิดป็อปอัปเมื่อ Enter |
| `spaceToOpenPopup` | `boolean` | `true` | เปิดป็อปอัปเมื่อ Space |
| `zIndex` | `number` | — | z-index ฐานของป็อปอัป |
| `gapToEdge` | `number` | — | ช่องว่างป็อปอัปถึงขอบวิวพอร์ต |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | คีย์ i18n ของข้อความตัวแทน |
| `placeholder` | `boolean` | `true` | แสดงข้อความตัวแทน |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | คีย์ i18n ของปุ่ม "Today" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | คีย์ i18n ของปุ่ม "Clear" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | คีย์ i18n ของปุ่ม "Confirm" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | การแก้ไขซิงก์ไปยังโมเดลทันทีหรือไม่ |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | เลเบิลทางลัดเวลา |

## รายละเอียด binary search ของปฏิทินญี่ปุ่นหลายยุค

ปฏิทินญี่ปุ่นอาจมีการเปลี่ยนยุคกลางเดือน เมื่อแสดงมุมมองเดือนในป็อปอัปปฏิทินด้วย `calendarLocale="ja-JP"` เมธอด `eraOfDays` ของ state ref จะมอบหมายให้ `DateLocaleUtils.eraOfDays()` ซึ่งส่งไปยัง `DateJapaneseUtils.eraOfDays()` — การใช้งานปลั๊กอิน `DateLocaleNotGregorianProvider` ของญี่ปุ่น — เพื่อตรวจหาเดือนหลายยุคและระบุวันเปลี่ยน

อัลกอริทึมทำงานดังนี้:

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

การเขียนทับแบบตายตัวจัดการการเปลี่ยน `至徳`/`嘉慶` ในสิงหาคม 1387 (ปฏิทินจูเลียน) ซึ่ง Intl.DateTimeFormat อาจให้เลเบิลยุคที่ไม่สอดคล้องกัน

## เหตุการณ์ DOM แบบเนทีฟ

อินพุตทริกเกอร์และป็อปอัปส่งต่อเหตุการณ์ DOM มาตรฐานส่วนใหญ่ เหตุการณ์ที่ใช้บ่อย: `onFocus`, `onBlur` การเปลี่ยนค่าถูกจัดการอัตโนมัติผ่านการผูก `$model`/`$field`

## สถานะปิดใช้งาน

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง เลือกวันที่ แล้วล้างด้วยปุ่ม ×

## ระบบปฏิทินหลายแบบ

ป็อปอัปเป็นไปตาม `calendarLocale`; provider ของปฏิทินที่ไม่ใช่เกรกอเรียนแต่ละชนิดต้องเปิดใช้งานก่อน (`Date*Utils.enable()`) เปิดตัวเลือกใดก็ได้เพื่อดูส่วนหัว ชื่อเดือน และการจัดการยุคตามปฏิทินนั้น อินพุตตัวเลขยังคง `y/m/d` แบบเกรกอเรียนเว้นแต่ `displayFormat` เป็นฟังก์ชัน

## วันที่และเวลา

ส่วนเวลาจะตรวจหาจาก `displayFormat` ป็อปอัปด้านล่างเพิ่มคอลัมน์ชั่วโมง / นาที / วินาที และทางลัด Start / Noon / End; ตัวเลือกที่สองหยุดที่ระดับนาที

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
