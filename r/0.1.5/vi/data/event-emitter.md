# EventEmitter

Một event emitter pub/sub nhẹ, có kiểu TypeScript. Được dùng nội bộ bởi hệ thống reactive, nhưng cũng được xuất khẩu như một tiện ích độc lập.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Đăng ký theo dõi một sự kiện. Trả về `this` để chuỗi.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Phát một sự kiện. Trả về `true` nếu có trình lắng nghe, `false` nếu không.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Gỡ một trình lắng nghe cụ thể.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Đăng ký một trình lắng nghe dùng một lần. Phát một lần rồi tự gỡ.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Gỡ mọi trình lắng nghe. Nếu không có tên sự kiện, xóa tất cả.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Ngoại lệ của trình lắng nghe

`emit` gọi các trình lắng nghe đồng bộ và không bắt ngoại lệ của chúng. Một trình lắng nghe ném lỗi sẽ lan truyền lỗi và hủy các trình lắng nghe còn lại. Hệ thống reactive bọc việc phân phát của chính nó trong `try/catch` và ghi log bằng `console.error`, nên các trình lắng nghe reactive được cô lập — một `EventEmitter` thô thì không.

## Kiểu

```ts
type Listener = (...args: any[]) => void;
```

## Mẫu: Chuỗi

Mọi phương thức thay đổi trả về `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Mẫu: Dùng với Reactive

Hệ thống reactive dùng `EventEmitter` nội bộ cho việc định tuyến sự kiện theo đường dẫn. Bạn có thể dùng nó độc lập cho mọi nhu cầu pub/sub:

```ts
class Store {
  private events = new EventEmitter();

  subscribe(listener: () => void) {
    return this.events.on('change', listener);
  }

  unsubscribe(listener: () => void) {
    this.events.off('change', listener);
  }

  protected notify() {
    this.events.emit('change');
  }
}
```
