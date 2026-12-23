# EventEmitter

Um emissor de eventos pub/sub leve e tipado em TypeScript. Usado internamente pelo sistema reativo, mas também exportado como utilitário independente.

```ts
import { EventEmitter } from '@hxbl/data';
```

## API

### `on(eventName, listener)`

Inscreve-se em um evento. Retorna `this` para encadeamento.

```ts
const emitter = new EventEmitter();

emitter.on('click', (x, y) => {
  console.log(`click at ${x}, ${y}`);
});
```

### `emit(eventName, ...args)`

Dispara um evento. Retorna `true` se havia ouvintes, `false` caso contrário.

```ts
emitter.emit('click', 100, 200); // "click at 100, 200" → returns true
emitter.emit('unknown');         // no listeners → returns false
```

### `off(eventName, listener)`

Remove um ouvinte específico.

```ts
const handler = (msg: string) => console.log(msg);

emitter.on('log', handler);
emitter.emit('log', 'hello');     // fires

emitter.off('log', handler);
emitter.emit('log', 'world');     // does NOT fire
```

### `once(eventName, listener)`

Registra um ouvinte de uso único. Dispara uma vez e então se remove automaticamente.

```ts
emitter.once('init', () => {
  console.log('runs only once');
});

emitter.emit('init'); // fires
emitter.emit('init'); // no listener → returns false
```

### `offAll(eventName?)`

Remove todos os ouvintes. Se nenhum nome de evento, limpa tudo.

```ts
emitter.on('a', () => {});
emitter.on('a', () => {});
emitter.on('b', () => {});

emitter.offAll('a');  // removes 'a' listeners only
emitter.offAll();     // removes everything
```

## Exceções de ouvintes

`emit` chama os ouvintes de forma síncrona e não captura suas exceções. Um ouvinte que lança exceção propaga o erro e aborta os ouvintes restantes. O sistema reativo envolve seu próprio despacho em `try/catch` e registra com `console.error`, então ouvintes reativos são isolados — um `EventEmitter` bruto não é.

## Tipo

```ts
type Listener = (...args: any[]) => void;
```

## Padrão: encadeamento

Todos os métodos de mutação retornam `this`:

```ts
emitter
  .on('start', () => console.log('started'))
  .on('stop', () => console.log('stopped'))
  .emit('start');
```

## Padrão: uso com reativo

O sistema reativo usa `EventEmitter` internamente para roteamento de eventos baseado em caminho. Você pode usá-lo de forma independente para qualquer necessidade de pub/sub:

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
