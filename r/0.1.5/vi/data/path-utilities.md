# Tiện ích đường dẫn

`@hxbl/data` cung cấp các hàm đường dẫn độc lập (`get`, `set`, `parsePath`) và các tiện ích kiểu cấp TypeScript mạnh mẽ cho truy cập đối tượng sâu an toàn kiểu.

## `parsePath(path)`

Tách một chuỗi đường dẫn phân tách bằng dấu chấm thành các đoạn.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Đọc sâu một giá trị. Trả về `undefined` nếu bất kỳ đoạn nào không tồn tại.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

An toàn kiểu — kiểu trả về được suy luận từ đường dẫn:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Ghi sâu một giá trị. Tự động tạo các đối tượng/mảng trung gian. Thay đổi tại chỗ.

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

Hành vi mảng:
- Chỉ số ngoài phạm vi → mảng được mở rộng với các phần tử đệm `null`
- Đoạn kế tiếp là `[N]` → tạo mảng trung gian
- Đoạn kế tiếp là thuộc tính → tạo đối tượng trung gian

Ngữ nghĩa null:
- Đoạn cuối là thuộc tính đối tượng và giá trị là `null` / `undefined` → thuộc tính bị **xóa**
- Đoạn cuối là chỉ số mảng và giá trị là `null` / `undefined` → ô được đặt thành `null`

## Kiểu cấp kiểu

### `ModelPath<T>`

Hợp của tất cả chuỗi đường dẫn hợp lệ cho kiểu `T`. Xử lý đối tượng lồng nhau và mảng.

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

Kiểu mảng tạo ra đường dẫn `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Lấy kiểu giá trị tại một đường dẫn cụ thể. Trả về `never` cho đường dẫn không hợp lệ.

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

Giống `PathValue` nhưng `P` bị ràng buộc vào `ModelPath<T>` — chỉ cho phép đường dẫn hợp lệ ở cấp kiểu.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Luôn là `'.'`. Được dùng nội bộ bởi các kiểu có điều kiện.

## Dùng kiểu với hàm

Các kiểu cấp kiểu tích hợp với các hàm runtime:

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## Trường hợp biên

### Xử lý trung gian null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Truy cập chỉ số trên giá trị không phải mảng

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Xóa qua set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
