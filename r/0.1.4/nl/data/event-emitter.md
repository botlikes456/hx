# EventEmitter

Een lichtgewicht, TypeScript-getypeerde pub/sub-eventemitter. Intern gebruikt door het reactieve systeem, maar ook geëxporteerd als zelfstandig hulpmiddel.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Abonneer op een event. Geeft `this` terug voor ketening.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Vuurt een event. Geeft `true` terug als er listeners waren, anders `false`.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Verwijdert een specifieke listener.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Registreert een one-shot-listener. Vuurt één keer en verwijdert zichzelf daarna automatisch.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Verwijdert alle listeners. Zonder eventnaam wordt alles gewist.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Listener-exceptions

`emit` roept listeners synchroon aan en vangt hun exceptions niet op. Een gooiende listener propageert de fout en breekt de resterende listeners af. Het reactieve systeem wikkelt zijn eigen dispatch in `try/catch` en logt met `console.error`, dus reactieve listeners zijn geïsoleerd — een ruwe `EventEmitter` niet.

## Type

```ts
type Listener = (...args: any[]) => void;
```

## Patroon: ketening

Alle mutatiemethoden geven `this` terug:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Patroon: gebruik met reactief

Het reactieve systeem gebruikt `EventEmitter` intern voor padgebaseerde eventroutering. Je kunt het onafhankelijk gebruiken voor elke pub/sub-behoefte:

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
