# Liên kết model

Model đến từ [`@hxbl/data`](/data/overview); các thành phần liên kết với nó qua hai prop, `$model` và `$field`. Trang này nói về model là gì và các quy tắc liên kết dùng chung cho mọi thành phần.

## Model reactive là gì

`reactive()` bọc một đối tượng thuần trong một `Proxy`. Việc đọc và ghi được chặn, các đối tượng lồng nhau được bọc khi truy cập, và mọi thay đổi phát một sự kiện mang theo giá trị cũ, giá trị mới và đường dẫn từ gốc:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

Đối tượng gốc phải là một đối tượng; mảng được hỗ trợ dưới dạng thuộc tính lồng nhau, không phải làm gốc. Đường dẫn địa chỉ hóa cây bằng ký pháp chấm (`user.name`, `items.[0].name`) và điều khiển cả truy cập giá trị (`ERO.getValue` / `ERO.setValue`) lẫn đăng ký theo dõi (`ERO.on`). Xem [tổng quan `@hxbl/data`](/data/overview) để có API đầy đủ của lớp dữ liệu.

## Cách thành phần dùng dữ liệu reactive

### Mẫu `$model` / `$field`

Mọi thành phần có khả năng biểu mẫu chấp nhận:

- `$model` — một đối tượng reactive (`HxObject<T>`).
- `$field` — một đường dẫn vào đối tượng đó (`ModelPath<T> | HxDataPath`).

Thành phần đọc bằng `ERO.getValue(model, field)` và ghi bằng `ERO.setValue(model, field, value)`, hoặc bằng `ERO.setValueSilent()` khi lần ghi không nên phát sự kiện thay đổi (ví dụ hoãn input).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Tự động truyền model

`$model` được truyền xuống các con qua `DOMUtils.interposeToChildren()`. Khai báo nó một lần trên một container và các con có thể liên kết chỉ với `$field`:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Nếu không có tổ tiên nào cung cấp `$model`, con đã liên kết nhận `undefined` và ném lỗi khi nó đọc trường. Điều này là cố ý: một điều khiển có `$field` nhưng không có model thì không có giá trị để hiển thị hay ghi, nên cấu hình sai lộ ra ngay thay vì render một input rỗng. Một `$field` phân giải thành `null` thì khác — container hiện thực hóa `{}` ở vị trí đó và con vẫn được liên kết.

### Các dạng đường dẫn trường

`$field` dùng cùng ký pháp như `@hxbl/data`, được phân giải dựa trên `$model` của thành phần:

| Form | Example | Meaning |
|------|---------|---------|
| Đường dẫn chấm | `user.name` | Tương đối với `$model` |
| Tương đối chấm | `./name`, `../name` | Đi xuống từ / đi lên từ `$model` |
| Tuyệt đối | `/user.name` | Từ gốc reactive; các đoạn vẫn dùng `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Cả ba đều liên kết cùng một trường. Wildcard (`*`) chỉ là mẫu sự kiện; chúng không được chấp nhận trong `$field`.

### Props trạng thái reactive

`$visible`, `$disabled` và `$readonly` chấp nhận ba dạng:

- `boolean` — một hằng số.
- `(model) => boolean` — được đánh giá khi mount và khi danh tính của nó thay đổi; nó không được đánh giá lại khi model thay đổi, nên phù hợp với các giá trị tĩnh trong suốt vòng đời render của cha.
- `{on, handle, default}` — một monitor. `on` là một đường dẫn model hoặc mảng đường dẫn, `handle(event, model, context)` chạy khi một trong chúng thay đổi, và `default` cung cấp giá trị ban đầu. `$visible` mặc định là `true`; `$disabled` và `$readonly` mặc định là `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

Giá trị ban đầu đến từ `default`; `handle` không được thực thi để suy ra nó. Trình xử lý monitor phải xem model là chỉ đọc.

### Đăng ký theo dõi chi tiết

Các thành phần đăng ký theo dõi các đường dẫn chúng thực sự dùng, qua `ERO.on`. `useDataMonitor` dịch các prop trạng thái ở trên thành các đăng ký theo dõi trên các đường dẫn đã khai báo của chúng và chỉ gọi `forceUpdate()` khi `visible` / `disabled` / `readonly` thực sự thay đổi, hoặc khi trình xử lý `$change` yêu cầu vẽ lại. Liên kết giá trị đăng ký trực tiếp theo đường dẫn `$field` của chúng — ví dụ `HxLabel` đăng ký một trình lắng nghe trên đường dẫn đã liên kết để các lần ghi model từ bên ngoài làm mới văn bản.

Do đó một lần thay đổi đánh thức các thành phần liên kết với đường dẫn đó, không phải toàn bộ cây React. Đây là lý do một model lớn có thể được nhiều thành phần chia sẻ mà không biến mỗi lần nhấn phím thành một lần render toàn cây. Cái giá là model không phải React state: React sẽ không nhận ra một lần thay đổi trực tiếp trừ khi một thành phần đăng ký theo dõi nó.
