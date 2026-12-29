# EventEmitter

一个轻量、TypeScript 类型化的发布／订阅事件发射器。由响应式系统内部使用，同时也作为独立工具导出。

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

订阅事件。返回 `this` 以支持链式调用。

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

触发事件。若有监听器返回 `true`，否则返回 `false`。

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

移除指定监听器。

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

注册一次性监听器。触发一次后自动移除。

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

移除所有监听器。若未指定事件名，则清空全部。

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## 监听器异常

`emit` 同步调用监听器，且不捕获其异常。抛出异常的监听器会传播错误并中止后续监听器。响应式系统将自身的分发包裹在 `try/catch` 中并用 `console.error` 记录，因此响应式监听器是隔离的——原生 `EventEmitter` 则不是。

## 类型

```ts
type Listener = (...args: any[]) => void;
```

## 模式：链式调用

所有变更方法都返回 `this`：

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## 模式：配合响应式使用

响应式系统内部使用 `EventEmitter` 进行基于路径的事件路由。你可以独立地将其用于任何发布／订阅需求：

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
