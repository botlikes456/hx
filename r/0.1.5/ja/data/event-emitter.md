# EventEmitter

軽量で TypeScript の型が付いた pub/sub イベントエミッターです。リアクティブシステムが内部的に使用していますが、単独のユーティリティとしてもエクスポートされています。

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

イベントを購読します。チェーン用に `this` を返します。

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

イベントを発行します。リスナーがあれば `true` を、なければ `false` を返します。

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

特定のリスナーを削除します。

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

一度だけ実行されるリスナーを登録します。1 回発行されると自動的に削除されます。

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

すべてのリスナーを削除します。イベント名を指定しない場合はすべてをクリアします。

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## リスナーの例外

`emit` はリスナーを同期的に呼び出し、その例外を捕捉しません。例外をスローするリスナーはエラーを伝播し、残りのリスナーの実行を中断します。リアクティブシステムは独自のディスパッチを `try/catch` で包み、`console.error` でログ出力するため、リアクティブなリスナーは隔離されますが、生の `EventEmitter` はそうではありません。

## 型

```ts
type Listener = (...args: any[]) => void;
```

## パターン: チェーン

すべての変更メソッドは `this` を返します:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## パターン: リアクティブとの併用

リアクティブシステムはパスベースのイベントルーティングに `EventEmitter` を内部的に使用しています。任意の pub/sub のニーズに独立して使うこともできます:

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
