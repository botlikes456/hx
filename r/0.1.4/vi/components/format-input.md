# FormatInput

## Cách dùng cơ bản

Đầu vào có định dạng cho số, số nguyên, ngày, giờ và ngày giờ. Được tạo qua `HxInputBox(HxFormatInputDispatcher)`. Kế thừa toàn bộ props của HOC `HxInputBox`, bao gồm các mảng `prefix` / `suffix`.

`HxWithCheckFormatInput` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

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

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Chuỗi mẫu hoặc đối tượng mẫu đã phân tích |
| `options` | `HxFormatInputDateTimeOptions` | — | Chỉ dành cho ngày giờ: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Chọn toàn bộ văn bản khi focus |
| `emitChangeOnBlur` | `boolean` | `false` | Model được ghi âm thầm mỗi khi thay đổi; sự kiện change phát sinh khi blur hoặc Enter |
| `emitChangeDelay` | `number` | `150` | Độ trễ trước khi phát sự kiện change khi `emitChangeOnBlur` là `false`; `0` phát đồng bộ |
| `toModel` | `(display, context) => model` | do kit cung cấp | Chuyển văn bản hiển thị thành giá trị model; mỗi kit cài bộ chuyển đổi riêng |
| `fromModel` | `(model, context) => display` | do kit cung cấp | Chuyển giá trị model thành văn bản hiển thị; mỗi kit cài bộ chuyển đổi riêng |

Ngoài ra còn có toàn bộ props của HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Thuộc tính `type` gốc được cố định là `"text"`.

`forceUseEnFormat` và `datetimeCharPlaceholderOnEmpty` là **khóa cấu hình toàn cục**, không phải prop của thành phần. Tương đương theo từng mẫu của việc buộc EN là token `e`; cờ placeholder ngày giờ theo từng phiên bản nằm ở `options.charPlaceholderOnEmpty`.

Mẫu không được nhận diện sẽ âm thầm hạ cấp thành `HxInput` thường và ghi lỗi ra console.

## Cú pháp mẫu số

Thứ tự cố định: `@n[u][g][d{N}][f{N}[x]][e]`. `@n` trần là hợp lệ.

| Token | Mô tả |
|-------|-------------|
| `u` | Không dấu — không có dấu trừ đứng đầu |
| `g` | Nhóm — dấu phân cách hàng nghìn |
| `d{N}` | Số chữ số nguyên tối đa (`d0` nghĩa là phần nguyên phải là `0`) |
| `f{N}` | Số chữ số thập phân tối đa |
| `x` | Hiển thị cố định: đệm **phần hiển thị của model** tới ít nhất `N` chữ số thập phân. Các chữ số thập phân thừa trong model được giữ nguyên; đầu vào gõ vẫn bị giới hạn ở `N` |
| `e` | Buộc locale `en` cho dấu phân cách/nhóm |

Dấu phân cách nhóm và thập phân theo ngôn ngữ hiện tại (`333` kiểu phương Tây hoặc `223` kiểu Ấn Độ); `e` buộc dùng `en`. Định dạng số cắt bỏ chứ không làm tròn. Các giới hạn `d` / `f` là chốt chặn khi chỉnh sửa — giá trị model ngoài phạm vi được hiển thị nguyên vẹn.

Ví dụ:
- `@nugd7` → số nguyên không dấu, có nhóm, tối đa 7 chữ số
- `@nd5f2` → số thập phân có dấu, 5 chữ số nguyên + 2 chữ số thập phân
- `@nugd7f2x` → không dấu, có nhóm, hiển thị được đệm tới 2 chữ số thập phân

`toModel` trả về `number` khi chuyển đổi không mất dữ liệu, ngược lại trả về chuỗi chuẩn. Văn bản không hợp lệ được chuyển nguyên trạng.

## Cú pháp mẫu số nguyên

Mẫu: `@i[l{low}][u{upper}][z]`

Mẫu gọn cho số nguyên thuần — không quy tắc dấu, không nhóm, không thập phân. Bắt buộc phải có ít nhất một giới hạn (`l` / `u`); `@i` trần sẽ bị hạ cấp.

| Token | Mô tả |
|-------|-------------|
| `l{low}` | Giá trị nhỏ nhất cho phép, có thể âm. Bỏ qua = `0`, hoặc `-Infinity` khi `u` là số âm |
| `u{upper}` | Giá trị lớn nhất cho phép, có thể âm; bỏ qua = không giới hạn |
| `z` | Đệm số 0 cho phần hiển thị theo độ rộng chữ số của `upper`; bị bỏ qua khi `min < 0` hoặc `max` không giới hạn |

Ghi chú hành vi:
- Đầu vào âm được bật bởi miền giá trị: khi `min < 0` (ví dụ `@il-5u59`) dấu trừ đứng đầu trở nên có thể nhập.
- Chỉ có `max` âm (`@iu-10`) nghĩa là không giới hạn phía dưới: miền là `(-∞, -10]`.
- Các giới hạn so sánh như chuỗi, nên giá trị ở bất kỳ độ lớn nào vẫn chính xác; giá trị vượt `Number.MAX_SAFE_INTEGER` vẫn là chuỗi trong model.

Ví dụ:
- `@iu23z` → ô nhập giờ 0-23, đệm thành 2 chữ số
- `@il-100u-10` → miền hoàn toàn âm
- `@iu-10` → mọi giá trị dưới -10

## Cú pháp mẫu ngày giờ

Mẫu: `@d[/-ymd ][:hns]`. Các ký tự sau `@d` định nghĩa thứ tự hiển thị và dấu phân cách.

- `y` năm, `m` tháng, `d` ngày
- `h` giờ, `n` phút, `s` giây
- `/`, `-`, `:` là dấu phân cách; dấu cách phân tách ngày và giờ

Các dạng hợp lệ gồm `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, và các dạng gọn như `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Trong khi chỉnh sửa, `.` được chấp nhận thay cho `/`, `-`, `:` và `T` thay cho dấu cách.

Quy tắc ngữ pháp (vi phạm sẽ ghi lỗi và hạ cấp):

- Các phần ngày phải liền nhau: `yd` không hợp lệ.
- Các phần giờ phải liền nhau và theo thứ tự `h < n < s`; `s` yêu cầu `n`.
- Một dấu phân cách yêu cầu ít nhất hai phần trong nhóm của nó.
- `h` đi kèm bất kỳ phần ngày nào đều yêu cầu `d`.
- Phút/giây không có giờ sẽ cấm hoàn toàn các phần ngày.
- Dấu phân cách dấu cách yêu cầu cả nhóm ngày lẫn nhóm giờ.

### Tùy chọn ngày giờ và giá trị model

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` luôn phát chuỗi `valueFormat` đầy đủ; các phần thiếu trong mẫu được gõ sẽ lấy từ `options.defaultValue`, nếu không thì `0`. Vì vậy một mẫu chỉ có giờ như `@d:hns` sẽ ghi `0000/00/00T14:30:00` trừ khi bạn đặt `valueFormat` (ví dụ `'h:n:s'`).

**Không có kiểm tra miền**: `2024/13/40` được chấp nhận và chuyển nguyên trạng có đệm. Cũng không có điều khiển bước bằng phím mũi tên trong bất kỳ kit nào.

## Hành vi khác

- Copy trước tiên chốt giá trị hiển thị đang chờ (khi bật `emitChangeOnBlur`), sau đó ghi giá trị **model** (không phải văn bản hiển thị) vào clipboard và gọi `preventDefault`.
- Thả bị chặn trừ khi bạn truyền prop `onDrop`.
- Khi blur, phần hiển thị được suy dẫn lại từ model và được ghi lại nếu khác.
- Trong khi một phiên gõ IME đang hoạt động, văn bản được chuyển qua mà không có hiệu chỉnh của kit; giá trị đã hiệu chỉnh được chốt khi kết thúc composition.
- Xóa một dấu phân cách nhóm hoặc ngày là thao tác không làm gì ngoài việc dịch con trỏ qua nó; Backspace và Delete rơi vào hai phía khác nhau của dấu phân cách.
- Hằng số xuất khẩu: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, cùng các lớp kit và bộ phân tích number/integer/datetime.

## Sự kiện DOM gốc

Hướng dẫn thực tế giống [HxInput](/components/input): `onChange` / `onInput` có sẵn nhưng thường dư thừa — thay đổi giá trị được xử lý bởi `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` là những sự kiện hữu ích nhất.

## Tranh chấp phát trễ (Hạn chế đã biết)

Với `emitChangeOnBlur: false` và `emitChangeDelay` dương (mặc định 150 ms), model được cập nhật âm thầm ở mỗi lần gõ phím trong khi sự kiện change được phát sau độ trễ. Nếu giá trị model bị thay đổi **từ bên ngoài** trong khoảng thời gian đó, sự kiện trễ có thể mang giá trị `old` / `new` cũ.

- Phần **hiển thị** không bao giờ bị ảnh hưởng: nó được suy dẫn từ giá trị model trong lúc render.
- Chỉ payload của sự kiện có thể cũ; bên tiêu thụ nên coi model là nguồn sự thật.
- `emitChangeOnBlur: true` không có tranh chấp này — sự kiện được phát một lần khi blur.

## Cấu hình toàn cục

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` được gán lại vô điều kiện, nên một lời gọi cấu hình bỏ qua nó sẽ đặt lại về giá trị được truyền (hãy dùng đối tượng đầy đủ).

## Các kit mẫu

Các kit tích hợp sẵn: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, được đăng ký trong `HxFormatInputPatternKitsInner`. Lớp cơ sở trừu tượng không được xuất khẩu từ barrel của gói, nên hiện tại không thể tự viết kit tùy chỉnh bằng cách kế thừa nó; `HxFormatInputPatternKitsInner.register(builder)` chấp nhận một builder trả về `[kit, remainingProps]` hoặc `false`.

## Phân số cố định

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Nhập `0` hoặc xóa trường.

## Mẫu ngày

Mẫu ngày dùng tiền tố `@d` để điều khiển thứ tự trường và dấu phân cách. Trong khi chỉnh sửa, `.` được chấp nhận thay cho `/`, `-`, `:` và `T` đại diện cho dấu cách.

Giá trị trong model vẫn ở `options.valueFormat` (mặc định `y/m/dTh:n:s`), độc lập với mẫu hiển thị — trường `@d-mdy` ở trên vẫn đọc `2026/12/09` từ model và hiển thị thành `12-09-2026`.

## Bộ số nguyên

Mẫu số nguyên dùng tiền tố `@i` và cố ý nhẹ hơn bộ số (`@n`): không nhóm, không số thập phân, không token dấu — chỉ có giới hạn dưới/trên tùy chọn và đệm số 0. Bắt buộc phải có ít nhất một giới hạn (`l` hoặc `u`); `@i` trần sẽ bị hạ cấp. Các giới hạn so sánh như chuỗi, nên các giá trị vượt `Number.MAX_SAFE_INTEGER` vẫn chính xác.

| Mẫu | Ý nghĩa |
|---------|---------|
| `@iu23z` | 0–23, hiển thị với số 0 đứng đầu (`09`) |
| `@il-100u-10` | miền hoàn toàn âm, dấu trở nên có thể nhập |
| `@iu-10` | không giới hạn phía dưới, tối đa -10 |

So sánh với bộ số bên dưới: `@nugd7` nhóm chữ số và không dấu; `@nd5f2` cho phép dấu và hai số thập phân.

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
