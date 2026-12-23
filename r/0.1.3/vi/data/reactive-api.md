# Tham chiếu API reactive

## `reactive(target, options?)`

Tạo một đối tượng gốc reactive. Trả về một proxy phát sự kiện thay đổi khi có bất kỳ thay đổi lồng nhau nào.

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

Gốc phải là một đối tượng. Truyền một mảng sẽ ném `Error('Root cannot be an array.')`; mảng được hỗ trợ dưới dạng thuộc tính lồng nhau (`reactive({ items: [] })`).

### Tùy chọn

`ReactiveOptions` hiện đang rỗng và dành cho các phần mở rộng tương lai. Để lắng nghe thay đổi, dùng `ERO.on(state, '*', listener)`; không có tùy chọn callback `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` là lớp tĩnh singleton cung cấp API công khai. Mọi phương thức đều tĩnh.

```
import { ERO } from '@hxbl/data';
```

---

## Ký pháp đường dẫn

Đường dẫn giá trị và mẫu sự kiện chia sẻ cùng định dạng chấm/ngoặc vuông:

| Notation | Example | Used by | Meaning |
|----------|---------|---------|---------|
| Đường dẫn chấm | `user.address.city` | tất cả | Truy cập thuộc tính lồng nhau |
| Chỉ số mảng | `items.[0].name` | tất cả | Một phần tử mảng; chuỗi cho mảng lồng nhau |
| Đường dẫn tương đối | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Tương đối với đối tượng đã cho |
| Tương đối chấm | `./city`, `../name`, `../../age` | như trên | `./` đi xuống từ đối tượng, `../` đi lên parent của nó |
| Tuyệt đối | `/user.name` | như trên | Từ gốc; chỉ dấu `/` đầu tiên là đặc biệt, các đoạn vẫn dùng `.` |
| Wildcard toàn cục | `*` | `on`, `off`, `emit` | Mọi thay đổi |
| Wildcard cây con | `user.*` | như trên | Mọi hậu duệ của `user`, không phải chính `user` |
| Wildcard giữa | `items.*.name` | như trên | `name` trên bất kỳ đoạn đơn nào của `items` |
| Wildcard đầu | `*.name` | như trên | `name` trên bất kỳ thuộc tính gốc nào |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Wildcard chỉ là mẫu cho `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` và `pathOf` xử lý `*` như một tên đoạn nguyên văn. `.` và `*` là dành riêng, nên tên thuộc tính chứa `.` hoặc bằng `*` không thể được địa chỉ hóa qua ký pháp đường dẫn.

---

### `ERO.on(obj, path, listener)`

Đăng ký theo dõi thay đổi tại một đường dẫn.

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

Một đoạn `*` được theo sau bởi một đoạn khác khớp đúng một đoạn (bao gồm chỉ số mảng), ví dụ `items.*.name`. Một `*` ở cuối khớp toàn bộ cây con, ví dụ `user.*`. `.` và `*` là ký tự dành riêng, nên tên thuộc tính chứa `.` hoặc bằng `*` không thể được địa chỉ hóa như các đoạn đường dẫn nguyên văn.

Callback nhận toàn bộ `ValueChangedEvent`.

---

### `ERO.off(obj, path, listener)`

Hủy đăng ký theo dõi.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Đường dẫn phải khớp chính xác với những gì đã truyền cho `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Phát thủ công một sự kiện thay đổi mà không sửa đối tượng.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Với một phần tử mảng, truyền chuỗi chỉ số trần (`'2'`, không phải `'[2]'`); nó được bọc nội bộ thành `[2]`.

Hữu ích cho các mẫu thay đổi tùy chỉnh hoặc đồng bộ trạng thái bên ngoài.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Dựng sự kiện thay đổi mà `ERO.emit` sẽ phát, nhưng không phát nó.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Không trình lắng nghe nào chạy và đối tượng không bị sửa. `oldValue` / `newValue` là các giá trị đã cho, không đọc từ đối tượng.

---

### `ERO.isReactiveRoot(obj)`

Type guard cho `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Type guard cho bất kỳ đối tượng reactive nào (gốc hoặc lồng nhau).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Lấy đối tượng reactive gốc từ bất kỳ hậu duệ lồng nhau nào.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Lấy parent. Trả về `undefined` nếu obj là gốc.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Đường dẫn tuyệt đối từ gốc tới đối tượng này.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Đoạn đường dẫn từ parent tới đối tượng này.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Phân giải một đường dẫn tuyệt đối. Hỗ trợ duyệt tương đối.

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

Lấy một giá trị. Hoạt động trên cả đối tượng thuần lẫn reactive. Với đối tượng reactive, hỗ trợ đường dẫn tương đối/tuyệt đối.

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

Đặt một giá trị. Kích hoạt sự kiện trên đối tượng reactive. Tự động tạo đường dẫn trung gian.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Với đường dẫn tương đối:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Đặt mà không kích hoạt sự kiện. Hoạt động trực tiếp trên đối tượng thuần bên dưới. `mode` mặc định là `mute-all`:

- `mute-all` (mặc định): không có sự kiện thay đổi nào cả
- `mute-leaf`: chỉ lá là im lặng; việc tạo đường dẫn trung gian vẫn phát
- `loud`: phát mọi sự kiện thay đổi, giống `ERO.setValue`

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

Gỡ bọc. Trả về đối tượng JavaScript thuần không có proxy.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Tạo một đối tượng reactive giả lập ghi log lỗi ở mọi lần truy cập. Hữu ích cho test hoặc trạng thái giữ chỗ.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Giống `pathOf` nhưng trả về `undefined` cho đầu vào null/undefined (không ném lỗi).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` và `ERO.loosePathOf()` cũng có sẵn trên facade; `loosePathOf` trả về `undefined` thay vì ném lỗi khi thiếu đầu vào.

---

## Lỗi và ngoại lệ của trình lắng nghe

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` ném lỗi cho target không reactive: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.`, hoặc `Cannot expose a non-reactive object value.`
- Trong lúc phân phát, một trình lắng nghe ném lỗi bị bắt và báo cáo bằng `console.error`; các trình lắng nghe sau vẫn chạy.
- `set` / `setValue` xóa một thuộc tính đối tượng khi đoạn đường dẫn cuối nhận `null` hoặc `undefined`. Với một chỉ số mảng, ô được đặt thành `null` thay thế.
- Ghi cùng giá trị, xóa khóa không tồn tại, và đặt `length` về giá trị hiện tại đều im lặng (không sự kiện).
- Gán một đối tượng reactive vào một đối tượng reactive khác lưu target đã gỡ bọc của nó; `reactive(existingReactive)` gỡ bọc trước. `indexOf` / `lastIndexOf` / `includes` trên mảng reactive tự động gỡ bọc giá trị được tìm.
