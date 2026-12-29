# @hxbl/data

Quản lý dữ liệu reactive dựa trên proxy cho TypeScript. Không phụ thuộc, tree-shakeable, an toàn kiểu đầy đủ.

## Tính năng cốt lõi

- **Reactive lồng nhau** — đối tượng và mảng được tự động bọc trong proxy
- **Theo dõi thay đổi theo đường dẫn** — đăng ký theo dõi thay đổi ở bất kỳ độ sâu nào với đường dẫn ký pháp chấm
- **Theo dõi wildcard** — khớp mọi thay đổi (`*`), một cây con nhánh (`user.*`), hoặc bất kỳ đoạn đơn nào (`items.*.name`)
- **Điều hướng hierarchy** — đi lên/xuống cây reactive: parent, root, phân giải đường dẫn
- **Thu hồi** — gỡ bọc đối tượng reactive trở lại JavaScript thuần
- **Tiện ích đường dẫn có kiểu** — `get`/`set` sâu an toàn với suy luận kiểu đầy đủ

## Cài đặt

```bash
pnpm add @hxbl/data
```

## Ví dụ nhanh

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Bản đồ API

| Category | API | Description |
|----------|-----|-------------|
| Tạo | `reactive()` | Tạo đối tượng gốc reactive (mảng phải lồng nhau, không làm gốc) |
| Lắng nghe | `ERO.on()` | Đăng ký theo dõi thay đổi |
| | `ERO.off()` | Hủy đăng ký theo dõi |
| | `ERO.emit()` | Kích hoạt thủ công sự kiện thay đổi |
| | `ERO.changeEventOf()` | Dựng sự kiện thay đổi mà không phát nó |
| Kiểm tra | `ERO.isReactiveRoot()` | Kiểm tra đối tượng có phải gốc reactive hay không |
| | `ERO.isReactiveObject()` | Kiểm tra đối tượng có reactive hay không |
| Điều hướng | `ERO.rootOf()` | Lấy gốc từ bất kỳ đối tượng lồng nhau nào |
| | `ERO.parentOf()` | Lấy parent |
| | `ERO.pathOf()` | Phân giải đường dẫn tới/từ bất kỳ nút nào |
| | `ERO.pathToRoot()` | Lấy đường dẫn tuyệt đối từ gốc |
| | `ERO.pathToParent()` | Lấy đoạn đường dẫn từ parent |
| | `ERO.loosePathOf()` | Giống `pathOf`, nhưng trả về `undefined` cho đầu vào null |
| Truy cập giá trị | `ERO.getValue()` | Lấy giá trị tại đường dẫn (thuần hoặc reactive) |
| | `ERO.setValue()` | Đặt giá trị tại đường dẫn (kích hoạt sự kiện) |
| | `ERO.setValueSilent()` | Đặt giá trị không phát sự kiện |
| Thu hồi | `ERO.revoke()` | Gỡ bọc reactive → đối tượng thuần |
| Tiện ích | `ERO.fake()` | Tạo đối tượng reactive giả lập |
| | `get()` / `set()` | Duyệt đường dẫn cấp thấp |
| | `parsePath()` | Phân tích `"a.b.[0].c"` thành các đoạn |
| | `EventEmitter` | Pub/sub độc lập |
