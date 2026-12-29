# Khái niệm cốt lõi

## Đối tượng reactive

Một **đối tượng reactive** là một đối tượng JavaScript được bọc trong một `Proxy`. Mọi lần đọc/ghi thuộc tính đều bị chặn và theo dõi, cho phép phát hiện thay đổi tự động.

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### Root và lồng nhau

- **ReactiveRoot** — đối tượng cấp cao nhất được tạo bởi `reactive()`. Có API đầy đủ: kích hoạt sự kiện, trình lắng nghe thay đổi.
- **ReactiveObject** — bất kỳ đối tượng hoặc mảng lồng nhau nào. Ủy quyền các thao tác cho gốc của nó.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Danh tính proxy

Đối tượng gốc là một tham chiếu ổn định, nhưng **mỗi lần đọc một đối tượng hoặc mảng lồng nhau đều trả về một wrapper proxy mới**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Do đó các giá trị đối tượng và mảng không bao giờ bằng nhau về tham chiếu qua các lần đọc; chỉ giá trị nguyên thủy mới so sánh bằng với `===`. Đừng bao giờ dựa vào danh tính tham chiếu cho đối tượng hoặc mảng lồng nhau — không so sánh `===`, không dùng làm khóa `WeakMap`, không lưu một proxy lồng nhau và kỳ vọng lần đọc sau trả về cùng wrapper. Danh tính của một giá trị lồng nhau là **chuỗi đường dẫn** của nó (`user.address.city`, `items.[0]`), không phải tham chiếu đối tượng.

Để quyết định hai giá trị lồng nhau có phải cùng một **đối tượng** hay không, hãy gỡ bọc cả hai và so sánh — tham chiếu của target thô **thì** ổn định:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` cũng trả lời câu hỏi "cùng đối tượng", **miễn là cả hai giá trị đều đến từ cùng một gốc** — trong một gốc, một đường dẫn ánh xạ tới đúng một giá trị. Qua các gốc khác nhau, đường dẫn trùng nhau vô nghĩa — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` là `true` cho hai đối tượng hoàn toàn khác nhau. Để so sánh qua các gốc, hãy so sánh cả các gốc (bản thân gốc là một tham chiếu ổn định):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Tham chiếu thô ổn định cũng chính là lý do và thời điểm bạn cần `revoke` (mục tiếp theo): dùng nó bất cứ khi nào cần một đối tượng bằng nhau về tham chiếu — khóa `WeakMap`, cache memoization, khử trùng lặp, hoặc trao dữ liệu cho code không reactive. Sự đánh đổi: đối tượng đã gỡ bọc tách khỏi hệ thống sự kiện, nên ghi vào nó không còn phát sự kiện — hãy revoke để so sánh và rời thế giới reactive, không phải để thay đổi dữ liệu bạn vẫn muốn theo dõi.

### Thu hồi

Gỡ bọc một đối tượng reactive trở lại JavaScript thuần:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Sự kiện thay đổi

Mọi thay đổi thực sự làm đổi một giá trị được lưu đều phát một `ValueChangedEvent` với ngữ cảnh đầy đủ. Ghi cùng giá trị, xóa một khóa không tồn tại, và đặt `length` của mảng về giá trị hiện tại đều là âm thầm:

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### Quy tắc khớp đường dẫn

Bốn chế độ lắng nghe:

| Pattern | Matches |
|---------|---------|
| `*` | Mọi thứ trong toàn bộ cây reactive |
| `path.*` | Mọi hậu duệ của `path` (nhưng không phải việc thay thế chính `path`) |
| `a.*.b` | `b` trên bất kỳ đoạn đơn nào của `a` |
| `path` | Chỉ khớp chính xác |

Một đoạn `*` khớp đúng một đoạn (bao gồm chỉ số mảng) khi nó được theo sau bởi một đoạn khác, và khớp toàn bộ cây con khi nó là đoạn cuối. Không có mẫu `**` đệ quy.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`*` ở giữa `items.*.name` khớp bất kỳ phần tử mảng nào, nên nó phát cho `items.[0].name`, `items.[1].name`, v.v. Lưu ý `items.*` (ở cuối) nghĩa là toàn bộ cây con, còn `items.*.name` nghĩa là một đoạn cộng `name`.

`.` và `*` là ký tự dành riêng: tên thuộc tính chứa `.` được tách thành nhiều đoạn đường dẫn, và thuộc tính tên `*` được xử lý như wildcard, nên không cái nào có thể được địa chỉ hóa như thuộc tính nguyên văn qua ký pháp đường dẫn.

Một thuộc tính tên đúng nghĩa `*` vẫn phát sự kiện: thay đổi của nó được gửi một lần tới các trình lắng nghe wildcard (việc phân phát khử trùng lặp các nhánh khớp-đoạn-chính-xác và wildcard).

### Thay đổi mảng

Các thay đổi mảng (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) được phát hiện tự động:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Một phương thức thay đổi kích hoạt MỘT sự kiện cấp mảng có `pathToRoot` là `items`. `oldValue` là bản sao nông được chụp lúc thay đổi — cách duy nhất để nắm bắt mảng trông thế nào trước một phép thay đổi tại chỗ — trong khi `newValue` là **tham chiếu sống tới mảng hiện tại**: đó là giá trị bạn sẽ đọc bây giờ, nên các thay đổi sau đó được phản ánh trong nó. Hãy tự chụp `event.newValue` (ví dụ `slice()`) khi bạn cần giữ một trạng thái lịch sử. Sự kiện `length` trùng lặp bị chặn. Một wildcard cuối như `items.*` cần một đoạn con, nên nó **không** nhận các sự kiện cấp mảng này — hãy lắng nghe trên `items` thay thế. Gán trực tiếp theo chỉ số phát tại `items.[index]`. Đặt `items.length = n` phát một sự kiện cấp mảng duy nhất với cùng hợp đồng bản sao `oldValue` / tham chiếu sống `newValue`.

## ValueChangedEvent chi tiết

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## Chế độ im lặng

Kiểm soát việc sự kiện thay đổi có phát hay không:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Mode | Behavior |
|------|----------|
| `loud` | Mọi sự kiện phát bình thường; truyền rõ ràng, vì `setValueSilent` mặc định là `mute-all` |
| `mute-all` | Không sự kiện nào phát cho toàn bộ thao tác |
| `mute-leaf` | Chỉ lần ghi cuối là im lặng; việc tạo đường dẫn trung gian vẫn phát |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
