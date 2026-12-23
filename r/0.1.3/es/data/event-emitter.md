# EventEmitter

Un emisor de eventos pub/sub ligero y tipado en TypeScript. Lo usa internamente el sistema reactivo, pero también se exporta como utilidad independiente.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Suscribirse a un evento. Devuelve `this` para encadenar.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Disparar un evento. Devuelve `true` si había escuchas, `false` en caso contrario.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Eliminar una escucha específica.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Registrar una escucha de un solo uso. Se dispara una vez y luego se elimina automáticamente.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Eliminar todas las escuchas. Si no se da un nombre de evento, limpia todo.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Excepciones de escuchas

`emit` llama a las escuchas de forma síncrona y no captura sus excepciones. Una escucha que lanza propaga el error y aborta las escuchas restantes. El sistema reactivo envuelve su propio despacho en `try/catch` y registra con `console.error`, por lo que las escuchas reactivas están aisladas; un `EventEmitter` sin procesar no lo está.

## Tipo

```ts
type Listener = (...args: any[]) => void;
```

## Patrón: encadenamiento

Todos los métodos de mutación devuelven `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Patrón: uso con reactivo

El sistema reactivo usa `EventEmitter` internamente para el enrutamiento de eventos basado en rutas. Puedes usarlo de forma independiente para cualquier necesidad de pub/sub:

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

