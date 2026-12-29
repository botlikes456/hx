# EventEmitter

Ein leichtgewichtiger, TypeScript-typisierter Pub/Sub-Event-Emitter. Er wird intern vom reaktiven System verwendet, aber auch als eigenständige Hilfsklasse exportiert.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Ein Event abonnieren. Liefert `this` für Verkettung.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Ein Event auslösen. Liefert `true`, wenn Listener vorhanden waren, andernfalls `false`.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Einen bestimmten Listener entfernen.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Einen einmaligen Listener registrieren. Er wird einmal ausgelöst und danach automatisch entfernt.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Alle Listener entfernen. Ohne Event-Namen wird alles gelöscht.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Listener-Ausnahmen

`emit` ruft Listener synchron auf und fängt ihre Ausnahmen nicht ab. Ein werfender Listener reicht den Fehler weiter und bricht die verbleibenden Listener ab. Das reaktive System hüllt seine eigene Zustellung in `try/catch` und protokolliert mit `console.error`, sodass reaktive Listener isoliert sind — ein roher `EventEmitter` ist es nicht.

## Typ

```ts
type Listener = (...args: any[]) => void;
```

## Muster: Verkettung

Alle Mutationsmethoden liefern `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Muster: Einsatz mit reaktiven Daten

Das reaktive System verwendet `EventEmitter` intern für pfadbasiertes Event-Routing. Du kannst es unabhängig für beliebige Pub/Sub-Anforderungen einsetzen:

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
