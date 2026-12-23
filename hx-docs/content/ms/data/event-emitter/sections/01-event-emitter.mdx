# EventEmitter

Pemancar peristiwa pub/sub yang ringan dan bertaip TypeScript. Digunakan secara dalaman oleh sistem reaktif, tetapi juga dieksport sebagai utiliti berdiri sendiri.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Langgan peristiwa. Mengembalikan `this` untuk rantaian.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Cetuskan peristiwa. Mengembalikan `true` jika terdapat pendengar, `false` jika sebaliknya.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Buang pendengar tertentu.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Daftarkan pendengar sekali sahaja. Dicetuskan sekali kemudian dibuang secara automatik.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Buang semua pendengar. Jika tiada nama peristiwa, kosongkan semuanya.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Pengecualian Pendengar

`emit` memanggil pendengar secara segerak dan tidak menangkap pengecualian mereka. Pendengar yang melempar ralat akan menyebarkan ralat dan membatalkan pendengar yang selebihnya. Sistem reaktif membalut penghantarannya sendiri dalam `try/catch` dan mencatat dengan `console.error`, jadi pendengar reaktif diasingkan — `EventEmitter` mentah tidak.

## Jenis

```ts
type Listener = (...args: any[]) => void;
```

## Corak: Rantaian

Semua kaedah mutasi mengembalikan `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Corak: Penggunaan dengan Reaktif

Sistem reaktif menggunakan `EventEmitter` secara dalaman untuk penghalakan peristiwa berasaskan laluan. Anda boleh menggunakannya secara bebas untuk sebarang keperluan pub/sub:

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
