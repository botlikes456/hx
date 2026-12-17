# EventEmitter

轻量、具 TypeScript 类型之发布/订阅事件发射器。响应式系统于内用之，亦导出为独立之器。

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

订阅一事件。返 `this` 以便连缀。

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

发一事件。有听者则返 `true`，否则 `false`。

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

除一特定之听者。

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

登记一次性之听者。一发即自除。

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

除诸听者。若无名，则尽清之。

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## 听者之异常

`emit` 同步呼听者，而不捕其异常。抛错之听者传其错，且止余之听者。响应式系统自裹其分发于 `try/catch`，以 `console.error` 记之，故响应式之听者相隔离——裸 `EventEmitter` 则不然。

## 型

```ts
type Listener = (...args: any[]) => void;
```

## 式：连缀

诸变之法皆返 `this`：

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## 式：与响应式并用

响应式系统于内用 `EventEmitter`，以作基于路径之事件路由。亦可独立用之，以应凡发布/订阅之需：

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
