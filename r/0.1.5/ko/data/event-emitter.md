# EventEmitter

경량의 TypeScript 타입 지정 pub/sub 이벤트 이미터. 반응형 시스템 내부에서 사용되지만 독립형 유틸리티로도 내보냅니다.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

이벤트를 구독합니다. 체이닝을 위해 `this`를 반환합니다.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

이벤트를 발생시킵니다. 리스너가 있었다면 `true`, 없었다면 `false`를 반환합니다.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

특정 리스너를 제거합니다.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

일회성 리스너를 등록합니다. 한 번 발생한 뒤 자동으로 제거됩니다.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

모든 리스너를 제거합니다. 이벤트 이름이 없으면 전부 지웁니다.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## 리스너 예외

`emit`은 리스너를 동기적으로 호출하며 그 예외를 잡지 않습니다. 예외를 던지는 리스너는 오류를 전파하고 나머지 리스너 실행을 중단합니다. 반응형 시스템은 자체 디스패치를 `try/catch`로 감싸고 `console.error`로 기록하므로 반응형 리스너는 격리되지만, 순수 `EventEmitter`는 그렇지 않습니다.

## 타입

```ts
type Listener = (...args: any[]) => void;
```

## 패턴: 체이닝

모든 변경 메서드가 `this`를 반환합니다.

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## 패턴: 반응형과 함께 사용

반응형 시스템은 경로 기반 이벤트 라우팅에 `EventEmitter`를 내부적으로 사용합니다. 임의의 pub/sub 요구에 독립적으로 사용할 수도 있습니다.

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
```EOF
