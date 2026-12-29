# EventEmitter

Un émetteur d'événements pub/sub léger et typé en TypeScript. Utilisé en interne par le système réactif, mais aussi exporté comme utilitaire autonome.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

S'abonner à un événement. Renvoie `this` pour le chaînage.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Déclencher un événement. Renvoie `true` s'il y avait des écouteurs, `false` sinon.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Supprimer un écouteur spécifique.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Enregistrer un écouteur à usage unique. Se déclenche une fois puis se supprime automatiquement.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Supprimer tous les écouteurs. Sans nom d'événement, tout effacer.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Exceptions des écouteurs

`emit` appelle les écouteurs de manière synchrone et n'intercepte pas leurs exceptions. Un écouteur qui lève une erreur propage l'erreur et interrompt les écouteurs restants. Le système réactif enveloppe sa propre distribution dans un `try/catch` et journalise avec `console.error`, donc les écouteurs réactifs sont isolés — un `EventEmitter` brut ne l'est pas.

## Type

```ts
type Listener = (...args: any[]) => void;
```

## Schéma : chaînage

Toutes les méthodes de mutation renvoient `this` :

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Schéma : utilisation avec la réactivité

Le système réactif utilise `EventEmitter` en interne pour le routage des événements basé sur les chemins. Il est possible de l'utiliser indépendamment pour tout besoin de pub/sub :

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
