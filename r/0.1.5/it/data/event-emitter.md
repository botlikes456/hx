# EventEmitter

Un leggero emitter pub/sub tipizzato con TypeScript. Usato internamente dal sistema reattivo, ma esportato anche come utilità autonoma.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Iscriviti a un evento. Restituisce `this` per il chaining.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Emette un evento. Restituisce `true` se c'erano listener, `false` altrimenti.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Rimuove un listener specifico.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Registra un listener monouso. Scatta una volta poi si rimuove automaticamente.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Rimuove tutti i listener. Se non viene specificato un nome di evento, azzera tutto.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Eccezioni dei listener

`emit` chiama i listener in modo sincrono e non cattura le loro eccezioni. Un listener che genera un errore propaga l'errore e interrompe i listener rimanenti. Il sistema reattivo avvolge la propria distribuzione in `try/catch` e registra l'errore con `console.error`, quindi i listener reattivi sono isolati — un `EventEmitter` grezzo non lo è.

## Tipo

```ts
type Listener = (...args: any[]) => void;
```

## Pattern: chaining

Tutti i metodi di mutazione restituiscono `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Pattern: uso con il sistema reattivo

Il sistema reattivo usa `EventEmitter` internamente per l'instradamento degli eventi basato sul percorso. Puoi usarlo indipendentemente per qualsiasi esigenza pub/sub:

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
