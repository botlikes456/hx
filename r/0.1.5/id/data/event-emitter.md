# EventEmitter

Pub/sub event emitter ringan dengan tipe TypeScript. Digunakan secara internal oleh sistem reaktif, tetapi juga diekspor sebagai utilitas mandiri.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Berlangganan ke sebuah event. Mengembalikan `this` untuk chaining.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Memancarkan event. Mengembalikan `true` jika ada listener, `false` jika tidak.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Menghapus listener tertentu.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Mendaftarkan listener sekali pakai. Memancarkan sekali lalu otomatis menghapus diri.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Menghapus semua listener. Jika tanpa nama event, hapus semuanya.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Exception Listener

`emit` memanggil listener secara sinkron dan tidak menangkap exception-nya. Listener yang melempar error akan meneruskan error tersebut dan membatalkan listener berikutnya. Sistem reaktif membungkus dispatch-nya sendiri dalam `try/catch` dan mencatat dengan `console.error`, sehingga listener reaktif terisolasi — `EventEmitter` mentah tidak.

## Tipe

```ts
type Listener = (...args: any[]) => void;
```

## Pola: Chaining

Semua metode mutasi mengembalikan `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Pola: Penggunaan dengan Reaktif

Sistem reaktif menggunakan `EventEmitter` secara internal untuk perutean event berbasis path. Anda dapat menggunakannya secara independen untuk kebutuhan pub/sub apa pun:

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
