# WithCheck

## Cách dùng cơ bản

HOC kiểm tra hợp lệ và thành phần thông báo độc lập. Kiểm tra hợp lệ dữ liệu model thông qua các hàm `handle` tùy chỉnh được kích hoạt bởi việc theo dõi trường reactive.

---

## HxWithCheck (HOC)

Bọc bất kỳ thành phần reactive nào bằng kiểm tra hợp lệ. Bên trong đăng ký theo dõi thay đổi trường qua `ERO.on()`, gọi hàm `handle` khi các trường được theo dõi thay đổi, và hiển thị kết quả dưới dạng thông báo lỗi/cảnh báo bên dưới thành phần được bọc.

Có hai điểm vào:

- `HxWithCheckWithSupplyOn(C, options)` cung cấp đường dẫn theo dõi lúc tạo qua `options.$supplyOn` bắt buộc.
- `HxWithCheck(C)` cung cấp `$supplyOn` cho từng phiên bản qua props.

Khi cả hai cùng hiện diện, `options.$supplyOn` lúc tạo được ưu tiên hơn prop của phiên bản.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

Với `HxWithCheck(C)`, hãy truyền `$supplyOn` trên từng phiên bản thay vào đó:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$check` | `DynamicCheck` | — | Quy tắc kiểm tra hợp lệ (một quy tắc), xem DynamicCheck bên dưới |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Trả về đường dẫn trường cần theo dõi; được dùng làm `on` cho các quy tắc không tự khai báo `on`. Có trên `HxWithCheck`; tùy chọn lúc tạo được ưu tiên |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Luôn render phần tử DOM thông báo để tránh dịch chuyển bố cục |
| `$domCheckBox` | thuộc tính HTML | — | Thuộc tính thêm trên `<div>` bọc ngoài |
| `$domCheckMsg` | thuộc tính HTML | — | Thuộc tính thêm trên `<span>` thông báo |

Mọi prop của thành phần được bọc cũng được chấp nhận và truyền qua cho nó. HOC tự phân giải `$visible`, `$disabled` và `$readonly` — cùng các dạng boolean / hàm / monitor như mọi thành phần khác (dạng hàm được đánh giá khi mount / khi cha render lại và không theo thay đổi model; hãy dùng dạng monitor cho thay đổi do model điều khiển) — và truyền các boolean đã phân giải xuống, nên thành phần được bọc và `<div>` bọc ngoài luôn nhất quán về trạng thái. Các prop bố cục (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) được `<div>` bọc ngoài tiêu thụ thay vì thành phần được bọc, và các giá trị `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` đã phân giải được ghi lên `<div data-hx-with-check-box="">` chứa bố cục cùng với chúng, để `<div>` bọc ngoài có thể được style từ bên ngoài. Phần tử bọc cũng mang `data-hx-with-check=""`, nhưng chỉ khi có khai báo quy tắc `$check`.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` nhận một quy tắc duy nhất. Chạy nhiều kiểm tra cho cùng một trường bên trong một `handle` và trả về lỗi đầu tiên; khi kiểm tra phụ thuộc vào các trường khác, hãy liệt kê tất cả trong `on`.

- **`on`**: Đường dẫn trường model nào cần theo dõi. Khi bỏ qua, HOC dùng `$supplyOn` — tùy chọn lúc tạo trên `HxWithCheckWithSupplyOn` hoặc prop `$supplyOn` trên `HxWithCheck` (thường là `$field` của thành phần được bọc). Khi không có cả hai, quy tắc không chạy khi giá trị thay đổi: một cảnh báo được ghi log, và quy tắc chỉ chạy khi được [kích hoạt thủ công](#manual-check). Chỉ các thành phần có sẵn (tạo bằng `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) mới tự động cung cấp `$field`.
- **`handle`**: Được gọi khi một trường được theo dõi thay đổi, và khi quy tắc được kích hoạt thủ công. Trả về `undefined` để đạt, một `string` cho thông báo lỗi, hoặc `{ level, message }` cho thông báo cấp warn/error (warn=vàng, error=đỏ).
- **`scopes`**: Giới hạn quy tắc cho các lần kích hoạt thủ công có nêu một trong các scope này; thay đổi giá trị sẽ bỏ qua nó. Xem [Kiểm tra thủ công](#manual-check).

### Các mẫu phổ biến

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

Khi là `true`, phần tử DOM thông báo luôn tồn tại (với văn bản rỗng khi không có lỗi). Điều này ngăn dịch chuyển bố cục khi thông báo kiểm tra hợp lệ xuất hiện/biến mất.

Nó chỉ áp dụng khi có khai báo quy tắc `$check`: nếu không có `handle` khác null thì cờ này không có tác dụng, và không có DOM thông báo nào được render.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Kiểm tra thủ công

Mọi thành phần được kiểm tra hợp lệ đều đăng ký quy tắc của nó với provider, nên một lời gọi chạy tất cả, ví dụ khi submit. `useHxContext().checks.check(callback, options?)` chạy các quy tắc đã đăng ký và cập nhật thông báo của chúng. Callback nhận một đối tượng và được gọi bất đồng bộ: khi một quy tắc trả về thông báo, nó gọi `callback({ hasError: true, errors })` sau khi mọi quy tắc đã chạy và các thông báo đã được render; khi không quy tắc nào trả về thông báo, nó gọi `callback({ hasError: false })` sau khi các quy tắc đã chạy. `options` chấp nhận `scopes` (cùng các dạng như `$check.scopes`), cùng `autofocus` và `ignoreWarn`, có giá trị mặc định lấy từ `configHxWithCheckContext`.

- `hasError` là `true` khi có ít nhất một quy tắc trả về thông báo. Mức `warn` cũng được tính.
- `errors` liệt kê các kết quả theo thứ tự các quy tắc đã chạy, mỗi mục `{ error, context, el }`: `HxCheckResultWithLevel`, context của thành phần đã phát ra nó, và phần tử thông báo của nó.
- `el` chỉ hỗ trợ cuộn tới hoặc focus vào thông báo. Nó là phần tử thông báo khi phần tử đó được render, và không có khi quy tắc không render thông báo nào.
- `scopes` chọn các quy tắc cần chạy. Quy tắc có `scopes` chỉ chạy cho lần kích hoạt có nêu một trong các scope đó. Quy tắc có `HxAnyCheckScope` trong `scopes`, hoặc không có `scopes`, chạy ở mọi lần kích hoạt. Lần kích hoạt không có `scopes`, hoặc có `HxAnyCheckScope` trong mảng, chạy mọi quy tắc.

Mỗi quy tắc có ngân sách gọi là `invokeTimeout` (mặc định 100 ms, tối thiểu 100). Quy tắc ném lỗi đồng bộ, hoặc không báo lại trong ngân sách, làm lần kích hoạt thất bại theo hướng đóng: callback nhận `{ hasError: true, errors: [] }`. `errors` cố ý để rỗng thay vì là danh sách một phần, nên hãy coi `hasError: true` không có lỗi nghĩa là "một quy tắc không thể đánh giá được".

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

Quy tắc nhận một sự kiện thay đổi có `pathToParent` là `HxManualCheckField`, vì không có giá trị nào thay đổi.

---

## HxCheckMessage

Thông báo kiểm tra hợp lệ độc lập — hữu ích khi thông báo cần xuất hiện tách biệt khỏi ô nhập, hoặc cho kiểm tra hợp lệ đa trường không gắn với một ô nhập duy nhất.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$check` | `DynamicCheck` | — | Kiểm tra hợp lệ (một quy tắc) |
| `$checkProps` | `P` | — | Props được chuyển tiếp cho `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Trả về đường dẫn trường cần theo dõi; được dùng làm `on` cho các quy tắc không tự khai báo `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Luôn render DOM thông báo |

Trong khi thông báo được hiển thị, phần tử mang `data-hx-checked="warn"` hoặc `data-hx-checked="error"`.

---

## Các thành phần kiểm tra hợp lệ có sẵn

Mỗi thành phần được tạo qua `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (biến thể textarea và upload là các wrapper viết tay). Chúng chấp nhận mọi prop của thành phần gốc cùng với `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Thành phần | Gốc |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## Tạo thành phần kiểm tra hợp lệ tùy chỉnh

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

Khi `$supplyOn` được cung cấp — dù là tùy chọn lúc tạo trên `HxWithCheckWithSupplyOn` hay prop của phiên bản trên `HxWithCheck` — mọi `DynamicCheck` bỏ qua `on` sẽ dùng nó làm đường dẫn theo dõi. Nếu cả hai đều có, tùy chọn lúc tạo thắng. Đây là cách `HxWithCheckInput` hoạt động — `on` được suy ra từ `$field`.

## Cấu hình toàn cục

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
