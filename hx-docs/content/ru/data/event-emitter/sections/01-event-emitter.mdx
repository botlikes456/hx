# EventEmitter

Лёгкий типизированный на TypeScript эмиттер событий pub/sub. Используется внутри реактивной системы, но также экспортируется как отдельная утилита.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Подписка на событие. Возвращает `this` для цепочки.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Испускает событие. Возвращает `true`, если были слушатели, и `false` в противном случае.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Удаляет конкретный слушатель.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Регистрирует одноразовый слушатель. Срабатывает один раз и затем автоматически удаляется.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Удаляет все слушатели. Если имя события не указано, очищает всё.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Исключения слушателей

`emit` вызывает слушатели синхронно и не перехватывает их исключения. Слушатель, выбросивший исключение, распространяет ошибку и прерывает оставшиеся слушатели. Реактивная система оборачивает свою рассылку в `try/catch` и логирует через `console.error`, поэтому реактивные слушатели изолированы — а обычный `EventEmitter` нет.

## Тип

```ts
type Listener = (...args: any[]) => void;
```

## Шаблон: цепочка вызовов

Все методы изменения возвращают `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Шаблон: использование с реактивностью

Реактивная система использует `EventEmitter` внутри для маршрутизации событий по путям. Вы можете независимо использовать его для любых задач pub/sub:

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
