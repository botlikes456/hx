# DateTimePicker

## Cách dùng cơ bản

Picker ngày giờ với popup dựa trên lịch. Hỗ trợ nhiều hệ lịch (Gregory, Nhật, Minguo, Phật lịch, v.v.), i18n và điều hướng bàn phím.

`HxWithCheckDateTimePicker` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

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

`calendarLocale` chỉ có tác dụng khi provider tương ứng được bật (`DateJapaneseUtils.enable()` cũng đăng ký provider move). Không có provider, picker âm thầm quay về Gregory.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Chuỗi/mẫu định dạng hiển thị, hoặc hàm (hàm nhận một `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | tự phát hiện | Các phần ngày giờ nào khả dụng (ngày, giờ, hoặc cả hai). Việc phát hiện đọc chuỗi định dạng; với `displayFormat` dạng hàm, nó dự phòng về `datetimeValueFormat` toàn cục, nên hãy truyền `availableParts` rõ ràng cho định dạng hàm nâng cao |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Giá trị mặc định khi model rỗng |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Định dạng giá trị cho liên kết model (dự phòng về `datetimeValueFormat` toàn cục) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Ngày đầu tuần |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Cấu hình ngày cuối tuần |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Buộc một locale hoặc lịch Gregory cụ thể |
| `enterToOpenPopup` | `boolean` | `false` | Mở popup khi nhấn Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Mở popup khi nhấn Space |
| `popupPosition` | `'top' \| 'bottom'` | — | Buộc popup ở dưới / trên trigger thay vì tự động phát hiện |
| `popupAlignTo` | `'left' \| 'right'` | — | Buộc căn chỉnh ngang với trigger; theo logic, nên được lật trong RTL |
| `clearable` | `boolean` | `false` | Hiển thị nút xóa |
| `placeholder` | `boolean` | `true` | Hiển thị placeholder khi rỗng |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Văn bản placeholder |
| `calendarIcon` | `ReactNode` | — | Biểu tượng lịch tùy chỉnh |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Nhãn nút footer "Today"; chọn hôm nay ở đầu ngày |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Nhãn nút "Clear" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Nhãn nút "Confirm" (hiển thị khi `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Nhãn lối tắt thời gian "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Nhãn lối tắt thời gian "Noon" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Nhãn lối tắt thời gian "End" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` giữ chỉnh sửa trong popup làm bản nháp, được chốt bằng cách nhấn một ngày hoặc OK; `'immediate'` đồng bộ mọi chỉnh sửa vào model ngay lập tức |
| `zIndex` | `number` | — | z-index của popup |
| `gapToEdge` | `number` | — | Khoảng cách tối thiểu giữa popup và mép viewport |

Giá trị model cũng có thể là một instance `Date`; nó được đọc qua các getter giờ địa phương của nó. Giá trị không thể phân tích theo `valueFormat` sẽ render placeholder, không phải chuỗi thô.

## Phạm vi ngày được hỗ trợ

Picker ngày giờ hoạt động trong phạm vi ngày Gregory cố định từ **0001/01/01** đến **9999/12/31**. Giới hạn này áp dụng trên mọi hệ lịch.

### Giới hạn toàn cục

| Boundary | Gregorian Date | Behavior |
|----------|---------------|----------|
| Giới hạn dưới | 0001/01/01 | Kỷ nguyên AD. Năm 1 không có năm trước. Tháng 1 năm 1 không có tháng trước. Không có năm 0 (1 BC → 1 AD). |
| Giới hạn trên | 9999/12/31 | Ngày tối đa biểu diễn được. Năm 9999 không có năm sau. Tháng 12 năm 9999 không có tháng sau. |

Khi chạm một trong hai giới hạn, các **nút điều hướng năm trước/sau và tháng trước/sau tương ứng bị vô hiệu hóa** trong đầu trang popup.

### Lịch phi Gregory

Các lịch phi Gregory ánh xạ giới hạn điều hướng của chúng về cùng kỷ nguyên Gregory (0001/01/01) và giới hạn trên (9999/12/31), diễn đạt theo thuật ngữ lịch của chính chúng. Mỗi lịch cài đặt ngưỡng chính xác theo từng ngày, tính đến các cửa sổ tháng riêng phần ở biên:

| Calendar | Lower Bound (calendar date) | Upper Bound (calendar date) |
|----------|---------------------------|---------------------------|
| Gregory | 0001/01/01 | 9999/12/31 |
| Nhật | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Phật lịch | 544/01/03 | 10542/12/31 |
| Do Thái | 3761/04/18 | 13760/02/28 |
| Hồi giáo (tabular) | −640/05/20 | 9666/03/30 |
| Hồi giáo (civil) | −640/05/18 | 9666/04/02 |
| Hồi giáo (Umalqura) | −640/05/18 | 9666/04/02 |
| Ba Tư (Persian) | −621/10/11 | 9378/10/10 |
| Coptic | −284/05/08 | 9716/02/21 |
| Ethiopic | 5493/05/08 | 9992/02/21 |
| Ấn Độ (Saka) | −78/10/11 | 9921/10/10 |

> **Vì sao ba lịch này bắt đầu ở 01/03:** Lịch Nhật, Minguo và Phật lịch dùng lịch Julius trước cải cách Gregory năm 1582. Các năm nhuận thêm của lịch Julius tích lũy độ lệch +12 ngày, và cải cách 1582 bỏ 10 ngày, còn lại độ lệch ròng +2 ngày ở kỷ nguyên. Vì vậy ngày 01/01–02 của lịch ánh xạ sang 12/30–31 BC Gregory (bị giới hạn về kỷ nguyên AD), và **01/03** là ngày đầu tiên ánh xạ sang Gregory 0001/01/01.

> **Lưu ý:** Các biến thể lịch Hồi giáo (tabular, civil, Umalqura) cài đặt **thao tác di chuyển** năm/tháng (`moveYear`/`moveMonth`) qua lớp cha dùng chung `DateMoveAnyMonthsProvider` (cùng cơ chế 12 tháng dùng bởi Ấn Độ và Ba Tư), và cả bảng tháng lẫn bảng năm qua khung bảng dùng chung.

### Hành vi phân tích và định dạng đầu vào

Phân tích ngày và các thành phần format-input xử lý biên phạm vi khác với picker:

| Layer | Range Validation |
|-------|-----------------|
| `DateParseUtils.parseValue` | Không kiểm tra ngữ nghĩa. Chấp nhận mọi giá trị chữ số (ví dụ tháng `"61"` vẫn được chấp nhận). Chỉ kiểm tra cấu trúc chuỗi (khớp dấu phân cách, ký tự thừa). |
| `DateParseUtils.fromParsed` / `toParsed` | Giới hạn năm trong `[0, 9999]`, các phần khác trong `[0, 99]`. Không kiểm tra tháng ≤ 12 hay ngày ≤ 31. |
| `HxFormatInput` (datetime) | Chỉ kiểm tra cấu trúc: số chữ số mỗi trường (năm=4, khác=2) và vị trí dấu phân cách. **Không có kiểm tra phạm vi** — `2024/13/40` được chấp nhận và ghi thẳng. |
| Số âm | Không được hỗ trợ. `-` được xử lý như dấu phân cách ngày, không bao giờ như dấu âm. |

### Dự phòng sang FormatInput

Khi định dạng hiển thị không chứa ngày đầy đủ (có đủ `y`/`m`/`d` — ví dụ định dạng chỉ giờ hoặc năm-tháng), không thể hiển thị popup lịch. Thay vì ném lỗi, picker hạ cấp thành `HxFormatInput` thuần. Đây là chỉ báo cấu hình sai nhẹ chứ không phải chế độ chỉ-giờ chức năng.

Mẫu dự phòng phụ thuộc vào dạng `displayFormat`:

- Chuỗi bắt đầu bằng `@d` được dùng làm mẫu input nguyên văn.
- Chuỗi dayjs hoặc hàm được dựng lại từ các phần đã phát hiện, giới hạn theo `availableParts` khi được cung cấp; nếu không, dùng mặc định chung (`y/m/dTh:n:s`).

Dự phòng cũng kích hoạt với các phần thời gian không nhất quán (`hasSecond && !hasMinute && !hasHour`, hoặc `hasMinute && !hasHour`). Dùng định dạng hiển thị ngày đầy đủ (hoặc đặt `availableParts` rõ ràng cho dạng dayjs/hàm) để có popup lịch.

## Các hệ lịch

Picker ngày giờ hỗ trợ nhiều hệ lịch qua prop `calendarLocale`. Bật provider trước (`Date*Utils.enable()`); vô hiệu hóa nó sẽ gỡ ánh xạ.

- **Gregory** (mặc định) — `calendarLocale="gregory"` hoặc bỏ trống
- **Nhật Hoàng gia** — `calendarLocale="ja-JP"` (dựa trên kỷ nguyên: Reiwa, Heisei, Showa, v.v.). Ô input hiển thị `y/m/d` dạng số Gregory cho mẫu `@d`; văn bản kỷ nguyên xuất hiện trong đầu trang popup và trong đầu ra `formatted()`. Dùng hàm định dạng hiển thị nếu input phải hiển thị kỷ nguyên.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Đài Loan)
- **Phật lịch (B.E.)** — `calendarLocale="th"` (Thái Lan)
- **Trung Quốc** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (không phải `zh-TW`)
- **Hàn Quốc** — `calendarLocale="ko-KR"` / `ko` (provider chấp nhận locale nhưng dùng lịch Gregory)
- **Coptic** — `calendarLocale="ar-EG"` (Ai Cập, Anno Martyrum)
- **Ethiopic** — `calendarLocale="am-ET"` hoặc `"ti-ET"` (Ethiopia/Eritrea, Incarnation Era)
- **Do Thái** — `calendarLocale="he-IL"` (Israel)
- **Hồi giáo (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Hồi giáo (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Hồi giáo (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Ba Tư (Persian)** — `calendarLocale="fa-IR"` (Iran; bảng tháng và năm hiển thị tháng Ba Tư với dấu biên BC/10k)
- **Ấn Độ (Saka)** — `calendarLocale="hi-IN"` (Ấn Độ; bảng tháng và năm hiển thị tháng Saka với dấu biên BC/10k)

Xem [Tiện ích bản địa hóa ngày](/components/utilities#date-localization) để có ánh xạ lịch đầy đủ.

### Thói quen theo ngôn ngữ của lịch Gregory

Các locale phân giải sang lịch Gregory vẫn tuân theo thói quen ngôn ngữ riêng của chúng cho đầu trang tuần, tên ngày trong tuần và thứ tự ngày của popup. Ngày bắt đầu tuần theo dữ liệu tuần ICU (`Intl.Locale.getWeekInfo`):

| Locale | Script | Week Start | Notes |
|--------|--------|-----------|-------|
| `vi-VN` (Tiếng Việt) | Latin | Thứ Hai (Thứ 2) | Tiêu đề ngày trong tuần dùng nhãn ngắn |
| `ms-MY` (Mã Lai) | Latin | Thứ Hai (Isnin) | |
| `id-ID` (Indonesia) | Latin | Chủ Nhật (Minggu) | |
| `lo-LA` (Lào) | Lào | Chủ Nhật | Lào chính thức dùng lịch Phật giáo (ພ.ສ.), nhưng provider Phật lịch chỉ bao phủ `th-*`, nên `lo-LA` phân giải sang Gregory |
| `my-MM` (Miến Điện) | Myanmar | Chủ Nhật (တနင်္ဂနွေ) | Miến Điện chính thức dùng lịch Miến Điện, nhưng không provider nào bao phủ nó, nên `my-MM` phân giải sang Gregory |
| `mn-MN` (Mông Cổ) | Cyrillic | Thứ Hai (Даваа) | |
| `de-DE` (Đức) | Latin | Thứ Hai (Montag) | Ngày thứ tự có dấu chấm (10. Juni) |
| `nl-NL` (Hà Lan) | Latin | Thứ Hai (maandag) | Tên tháng viết thường |
| `fr-FR` (Pháp) | Latin | Thứ Hai (lundi) | Nhãn ngày trong tuần ngắn (L, M, M, J, V, S, D) |
| `ru-RU` (Nga) | Cyrillic | Thứ Hai (понедельник) | Tháng cách tính; năm đánh dấu bằng "г." |
| `es-ES` (Tây Ban Nha) | Latin | Thứ Hai (lunes) | Từ nối "de" (10 de junio de 2025) |
| `pt-BR` (Bồ Đào Nha Brazil) | Latin | Chủ Nhật (domingo) | Tên tháng viết thường |
| `it-IT` (Ý) | Latin | Thứ Hai (lunedì) | Tên tháng viết thường |
| `tr-TR` (Thổ Nhĩ Kỳ) | Latin | Thứ Hai (Pazartesi) | Thứ tự ngày trước với ngày trong tuần ở cuối (10 Haziran 2025 Salı) |
| `pl-PL` (Ba Lan) | Latin | Thứ Hai (poniedziałek) | Tháng cách tính; nhãn ngày trong tuần ngắn (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukraina) | Cyrillic | Thứ Hai (понеділок) | Tháng cách tính; năm đánh dấu bằng "р." |
| `en-US` (Tiếng Anh, Mỹ) | Latin | Chủ Nhật | Thứ tự tháng trước (June 10, 2025) |
| `en-GB` (Tiếng Anh, Anh) | Latin | Thứ Hai | Thứ tự ngày trước (10 June 2025) |

### Bảng lịch

Các bảng tháng và năm của popup được xây trên một khung đi-bộ-và-neo-lại dùng chung (`DateLocaleNotGregorianHelper`); các lịch Gregory-và-Julius (Nhật, Minguo, Phật lịch) thêm cách xử lý tháng ngắn 1582/10 qua `DateLocaleGregorianAndJulianHelper`.

- **Nhật** — bảng năm và tháng đầy đủ; tháng dựa trên kỷ nguyên, nên một tháng hiển thị kỷ nguyên của ngày đầu tiên khi khác với tháng trước (tháng 1 luôn hiển thị kỷ nguyên của năm) cộng các tên kỷ nguyên bổ sung xuất hiện trong tháng — ví dụ 1989/01 (Shōwa→Heisei vào ngày 7) và 1926/12 (Taishō→Shōwa vào ngày 25). Bảng năm hoạt động trên năm tuần tự (= năm Gregory, với các chỉnh sửa biên trước cải cách) và lan truyền kỷ nguyên về phía trước qua các năm; các năm duy nhất có ba kỷ nguyên là 1387 (元中/至徳/嘉慶) và 749 (天平/天平感宝/天平勝宝), cả hai đều là chồng lấn kỷ nguyên Nanboku-chō, được xử lý tường minh. Tháng duy nhất có ba kỷ nguyên là 1387/8; tháng ngắn 1582/10 (21 ngày, bỏ ngày 5-14) được xử lý qua helper Gregory-và-Julius dùng chung.
- **Minguo / Phật lịch** — bảng năm và tháng đầy đủ, bao gồm biên kỷ nguyên (Minguo −1 ↔ 1), giao cải cách 1582 và các giới hạn lịch.
- **Ấn Độ (Saka)** — bảng năm và tháng đầy đủ; giới hạn lịch Saka [−78, 9921] để lại năm riêng phần ở cả hai đầu, nên tháng 1-9 của −78 được đánh dấu `bc` và tháng 11-12 của 9921 được đánh dấu `y10k`.
- **Ba Tư (Persian)** — bảng năm và tháng đầy đủ; giới hạn Ba Tư [−621, 9378] để lại năm riêng phần ở cả hai đầu, nên tháng 1-9 của −621 được đánh dấu `bc` và tháng 11-12 của 9378 được đánh dấu `y10k`.
- **Hồi giáo (tabular / civil / Umalqura)** — bảng năm và tháng đầy đủ; giới hạn Hồi giáo [−640, 9666] để lại năm riêng phần ở cả hai đầu, nên tháng 1-4 của −640 được đánh dấu `bc` và tháng 5-12 của 9666 được đánh dấu `y10k`. Bảng năm đi 353 ngày mỗi năm lịch (năm Hồi giáo có 354/355 ngày) và lùi về Muharram 1 qua tháng hạ cánh; ở giới hạn dưới, ô đầu tiên của nó neo tại −640/1/1 (Gregory 1 BCE 8/17), trước những ngày biểu diễn được đầu tiên của lịch — như dự kiến, giống neo −621/1/1 của Ba Tư.
- **Coptic / Ethiopic** — bảng năm và tháng đầy đủ; bảng tháng hiển thị **13 ô tháng** (12 tháng × 30 ngày cộng tháng nhuận 5/6 ngày). Giới hạn Coptic [−284, 9716] để lại năm riêng phần ở cả hai đầu, nên tháng 1-4 của −284 được đánh dấu `bc` và tháng 3-13 của 9716 được đánh dấu `y10k`; giới hạn Ethiopic (B.I. 5493–5500, A.I. 1–9992) tương tự đánh dấu tháng 1-4 của 5493 là `bc` và tháng 3-13 của 9992 là `y10k`.

- **Do Thái** — bảng năm và tháng đầy đủ; giới hạn Do Thái [3761, 13760] để lại năm riêng phần ở cả hai đầu, nên tháng 1-3 của 3761 được đánh dấu `bc` và tháng 3-12 của 13760 được đánh dấu `y10k`. Các tháng được đánh số theo trình tự dân sự bắt đầu từ Tishrei; trong năm nhuận Adar được tách thành Adar I / Adar II và lưới nối thêm tháng thứ 13 (Elul). Bảng năm đi 353 ngày mỗi năm lịch và chỉnh năm lặp lại (năm Do Thái có 353/354/355 ngày, năm nhuận 383/384/385), bước 355 ngày mỗi năm với bước bỏ tháng nhuận.

Mỗi ô bảng năm chứa **ngày đầu tiên của năm lịch của nó** theo ngữ nghĩa ICU; ở biên lịch, ngày ô có thể nằm ngoài phạm vi Gregory [0001, 9999] (ví dụ Minguo −1911/1/1 và Saka −78/1/1 neo ở 1 BCE) — điều này là dự kiến. Nhấn vào một ô áp dụng độ lệch năm của ô cho ngày trạng thái và không bao giờ dùng ngày ô trực tiếp.

### Hiển thị kỷ nguyên và phát hiện tháng nhiều kỷ nguyên

Khi dùng **lịch Nhật** (`ja-JP`), một tháng lịch đơn lẻ có thể trải qua hai kỷ nguyên. Điều này xảy ra khi chuyển tiếp kỷ nguyên Nhật rơi vào trong một tháng Gregory, ví dụ 1912/07 (Meiji→Taishō vào ngày 30), 1989/01 (Shōwa→Heisei vào ngày 8), 2019/05 (Heisei→Reiwa vào ngày 1), hoặc chuyển tiếp `至徳`/`嘉慶` vào tháng 8 năm 1387.

Các phương thức `yearHeaderLabel`, `monthHeaderLabel` và `eraOfDays` trên `HxDateTimePickerStateRef` ủy quyền cho `DateLocaleUtils`, vốn định tuyến các lời gọi phi Gregory tới plugin `DateLocaleNotGregorianProvider` tương ứng (ví dụ `DateJapaneseUtils` cho Nhật). Cài đặt `eraOfDays` của plugin:

1. Kiểm tra ngày đầu và ngày cuối của tháng đang hiển thị có thuộc các kỷ nguyên khác nhau hay không bằng `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Nếu khác nhau, thực hiện **tìm kiếm nhị phân** trên các ngày của tháng để tìm ngày ranh giới chính xác nơi kỷ nguyên chuyển tiếp.
3. Tìm kiếm nhị phân hoạt động bằng cách liên tục kiểm tra kỷ nguyên của ngày giữa:
   - Nếu ngày giữa vẫn ở kỷ nguyên đầu, tìm ở nửa phải.
   - Nếu ngày giữa ở kỷ nguyên mới, ghi lại nó làm ranh giới ứng viên và tìm ở nửa trái.
4. Khi tìm thấy, ngày ranh giới được đánh dấu bằng nhãn kỷ nguyên mới trong một `Map<Date, string>`.

Có một trường hợp viết cứng đặc biệt cho chuyển tiếp `至徳`/`嘉慶` vào tháng 8 năm 1387, nơi phát hiện kỷ nguyên của Intl API cho ra kết quả mơ hồ.

## Giới hạn và xuất khẩu

- Không có prop ngày `min` / `max` và không có prop `step` thời gian. Giới hạn duy nhất là phạm vi Gregory cố định 0001–9999; các trường thời gian chấp nhận bất kỳ số nguyên nào được `@iu23z` / `@iu59z` / `@iu59z` cho phép.
- Bảng năm hiển thị 25 năm mỗi trang.
- Chiều rộng popup **không** bị buộc bằng trigger (`sameWidthAtMinimum: false`).
- Các helper được xuất khẩu: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` và các kiểu prop popup. (Các kiểu trạng thái popup là nội bộ và không được xuất khẩu lại từ barrel của gói.)

## Tham chiếu trạng thái nội bộ

`useHxDateTimePickerPopupStateRef` là hook quản lý trạng thái cốt lõi cho popup của picker ngày giờ. Nó cung cấp những thứ sau:

| Method | Description |
|--------|-------------|
| `modelValue()` | Lấy giá trị từ model (hoặc `null`/`undefined` khi rỗng) |
| `stateValue()` | Lấy giá trị trạng thái nội bộ (đã điền; có thể khác model sau khi điều hướng) |
| `formatted()` | Lấy nhãn đã định dạng (kỷ nguyên, năm, tháng, ngày, ngày trong tuần) |
| `yearHeaderLabel(era, year)` | Lấy nhãn năm cho đầu trang |
| `monthHeaderLabel(era, year, month)` | Lấy nhãn tháng cho đầu trang |
| `eraOfDays(days)` | Lấy nhãn kỷ nguyên cho từng ngày (cho hiển thị tháng nhiều kỷ nguyên) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Kiểm tra giới hạn điều hướng lịch so với tháng đang hiển thị |
| `currentDatePanel()` | Lấy bảng hiện tại (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Chuyển bảng ngày |
| `gregorian()` | Kiểm tra chế độ Gregory có đang hoạt động hay không |
| `language()` | Lấy mã ngôn ngữ hiện tại |
| `weekdays()` | Tính nhãn ngày trong tuần cho lưới |
| `days(weekdays)` | Tính ô ngày cho lưới lịch |
| `months()` | Tính ô tháng cho bảng tháng |
| `years()` | Tính ô năm cho bảng năm |
| `changeYear(yearOffset, applyToModel)` | Điều hướng theo độ lệch năm |
| `changeMonth(monthOffset, applyToModel)` | Điều hướng theo độ lệch tháng |
| `changeDayTo(year, month, day, applyToModel, force)` | Chọn một ngày cụ thể; `force` chốt ngay cả ở chế độ đồng bộ `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Đặt các trường thời gian |
| `syncValueImmediate()` | Cho biết `valueSyncMode` có phải `'immediate'` hay không |
| `syncToModel()` | Chốt trạng thái hiện tại vào model |
| `clearModelValue()` | Xóa giá trị model |
| `clearState()` | Xóa toàn bộ trạng thái đã lưu đệm; lần truy cập tiếp theo đọc lại từ model |

## Hệ thống sự kiện nội bộ

Picker dùng `EventEmitter` để giao tiếp giữa trigger và popup:

| Event | Description |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Giá trị được chọn trong bảng |
| `EvtHxDateTimePicker_ValueClear` | Giá trị bị xóa |
| `EvtHxDateTimePicker_ClosePopup` | Yêu cầu đóng popup |
| `EvtHxDateTimePicker_GetPicker` | Lấy nút DOM của picker |
| `EvtHxDateTimePicker_SwitchDatePanel` | Chuyển giữa các bảng ngày / tháng / năm |
| `EvtHxDateTimePicker_DaySelected` | Một ô ngày được chọn |
| `EvtHxDateTimePicker_MonthSelected` | Một ô tháng được chọn |
| `EvtHxDateTimePicker_MonthMoved` | Yêu cầu điều hướng tháng |
| `EvtHxDateTimePicker_YearSelected` | Một ô năm được chọn |
| `EvtHxDateTimePicker_YearMoved` | Yêu cầu điều hướng năm |
| `EvtHxDateTimePicker_ArrowKey` | Nhấn phím mũi tên |
| `EvtHxDateTimePicker_SelectHovered` | Chọn ô hiện đang được di chuột |
| `EvtHxDateTimePicker_HoverChange` | Điểm nổi bật hover được di chuyển |

## Hàng nhập thời gian

Khi mẫu có phần thời gian, popup hiển thị một hàng nhập thời gian giữa bảng ngày và footer: các input số nguyên cho các trường thời gian có trong định dạng hiển thị (`h` giờ, `n` phút, `s` giây — ví dụ `:h`, `:hn` hoặc `:hns`; giờ/phút/giây dùng `@iu23z` / `@iu59z` / `@iu59z`), nối bằng dấu hai chấm tĩnh và tạo kiểu thành một điều khiển, cộng ba lối tắt thời gian: **Start** (`00:00:00`), **Noon** (`12:00:00`) và **End** (`23:59:59`).

- Gõ chữ số thứ hai của một trường tự động chuyển focus sang trường kế tiếp
- Chữ số ngoài phạm vi (ví dụ `66` cho phút) bị bộ integer kit từ chối và không bao giờ chuyển tiếp
- Trường bị xóa trống hiển thị `00` khi blur
- Nút lối tắt chỉ điền các trường có trong định dạng hiển thị; các trường vắng mặt giữ giá trị model của chúng

## Đồng bộ giá trị

Theo mặc định (`valueSyncMode: 'default'`), các chỉnh sửa trong popup là **bản nháp**: chọn ngày, điều hướng năm/tháng, nút today và chỉnh sửa thời gian chỉ cập nhật trạng thái bảng.

- Khi có phần thời gian, chỉ nút **OK** chốt toàn bộ giá trị bảng và đóng popup; nhấn một ngày cập nhật bản nháp.
- Khi không có phần thời gian, nhấn một ngày chốt ngay và đóng popup.
- Với `valueSyncMode: 'immediate'`, mọi chỉnh sửa đồng bộ vào model ngay lập tức, và nút OK không hiển thị.

Nút **Clear** làm rỗng model và đóng popup — xóa là hành động kết thúc, nên bản nháp không thể được chốt sau đó.

## Điều hướng bàn phím

Popup có thể vận hành hoàn toàn bằng bàn phím. Khi nó đang mở, focus thực sự chuyển vào container popup và ô hiện tại của lưới là điểm nổi bật thị giác (cùng mẫu như tùy chọn select); mũi tên di chuyển điểm nổi bật, và Enter/Space chọn ô đang nổi bật. Hover chuột điều khiển cùng điểm nổi bật, nên phần tử dưới chuột và mục tiêu bàn phím luôn đồng bộ.

- **Enter** — Mở popup (khi đặt `enterToOpenPopup`); khi đang mở, chọn ô lưới đang nổi bật
- **Space** — Mở popup (khi đặt `spaceToOpenPopup`, mặc định); khi đang mở, chọn ô lưới đang nổi bật
- **Arrow Up / Down** trên trigger — Mở popup trực tiếp
- **Delete / Backspace (Mac)** trên trigger — Xóa giá trị khi `clearable`
- **Chuyển bảng** — Nhãn đầu trang tháng/năm chuyển bảng lưới; chọn tháng (Enter/Space/click) quay về bảng ngày, chọn năm về bảng tháng, với điểm nổi bật được trỏ lại ô trạng thái của bảng mới
- **Escape** — Đóng popup, focus quay về input
- **Phím mũi tên** — Di chuyển điểm nổi bật trong lưới ngày/tháng/năm (trái/phải ±1 ô, lên/xuống ±1 hàng; cột đầu sang trái quay vòng về hàng trước, cột cuối sang phải tới hàng sau; bỏ qua ô BC/y10k; tháng 12 xuống sang tháng 13)
- **Hàng đầu lên** — Rời lưới tới nhãn tháng/năm đầu trang; **hàng cuối xuống** — vào input thời gian đầu tiên (khi có phần thời gian) hoặc nút Today
- **Tab / Shift+Tab** — Di chuyển qua các khối bảng (đầu trang → lưới → hàng thời gian → footer) và bên trong chúng; Tab ở cuối footer thoát khỏi popup tự nhiên (giống bộ lọc select), Shift+Tab ở đầu đầu trang quay về input
- **Input thời gian** — Gõ chữ số (tự chuyển qua trường phút/giây khi định dạng có chúng, nếu không thì tới nút nhanh start-of-day); ở con trỏ 0, trái di chuyển tới trường trước, ở cuối, phải di chuyển tới trường kế tiếp hoặc nút nhanh

## Cấu hình toàn cục

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Các tùy chọn cấu hình khả dụng:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Định dạng giá trị mặc định |
| `clearable` | `boolean` | `false` | Hiển thị nút xóa |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Ngày đầu tuần |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Ngày cuối tuần |
| `forceGregorian` | `boolean` | `true` | Khi `true`, bỏ `calendarLocale` để buộc Gregory và bỏ qua ngôn ngữ ứng dụng. Đặt `false` để theo lịch của ngôn ngữ ngữ cảnh |
| `enterToOpenPopup` | `boolean` | `false` | Mở popup khi nhấn Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Mở popup khi nhấn Space |
| `zIndex` | `number` | — | z-index cơ sở của popup |
| `gapToEdge` | `number` | — | Khoảng cách popup tới mép viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Khóa i18n placeholder |
| `placeholder` | `boolean` | `true` | Hiển thị placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Khóa i18n nút "Today" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Khóa i18n nút "Clear" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Khóa i18n nút "Confirm" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Chỉnh sửa có đồng bộ vào model ngay lập tức hay không |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Nhãn lối tắt thời gian |

## Lịch Nhật nhiều kỷ nguyên: chi tiết tìm kiếm nhị phân

Lịch Nhật có thể có chuyển tiếp kỷ nguyên giữa tháng. Khi hiển thị bảng tháng trong popup lịch với `calendarLocale="ja-JP"`, phương thức `eraOfDays` của state ref ủy quyền cho `DateLocaleUtils.eraOfDays()`, vốn định tuyến tới `DateJapaneseUtils.eraOfDays()` — cài đặt plugin `DateLocaleNotGregorianProvider` của Nhật — để phát hiện tháng nhiều kỷ nguyên và xác định chính xác ngày chuyển tiếp.

Thuật toán hoạt động như sau:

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

Một ghi đè viết cứng xử lý chuyển tiếp `至徳`/`嘉慶` vào tháng 8 năm 1387 (lịch Julius), nơi Intl.DateTimeFormat có thể tạo nhãn kỷ nguyên không nhất quán.

## Sự kiện DOM gốc

Input trigger và popup chuyển tiếp hầu hết sự kiện DOM chuẩn. Thường dùng: `onFocus`, `onBlur`. Thay đổi giá trị được xử lý tự động qua liên kết `$model`/`$field`.

## Trạng thái bị vô hiệu hóa

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Chọn một ngày, sau đó xóa bằng nút ×.

## Nhiều hệ lịch

Popup tuân theo `calendarLocale`; provider của mỗi lịch phi Gregory phải được bật trước (`Date*Utils.enable()`). Mở bất kỳ picker nào để xem tiêu đề đặc thù theo lịch, tên tháng và cách xử lý kỷ nguyên. Input số giữ dạng Gregory `y/m/d` trừ khi `displayFormat` là một hàm.

## Ngày và giờ

Các phần thời gian được phát hiện từ `displayFormat`. Các popup bên dưới thêm các cột giờ / phút / giây và các lối tắt Start / Noon / End; picker thứ hai dừng ở phút.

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
