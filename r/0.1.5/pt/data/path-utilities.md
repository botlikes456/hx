# Utilitários de caminho

`@hxbl/data` fornece funções de caminho independentes (`get`, `set`, `parsePath`) e poderosos utilitários de tipo em TypeScript para acesso seguro a objetos profundos.

## `parsePath(path)`

Divide uma string de caminho delimitada por pontos em segmentos.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Lê profundamente um valor. Retorna `undefined` se qualquer segmento não existir.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Seguro em tipos — o tipo de retorno é inferido a partir do caminho:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Grava profundamente um valor. Cria objetos/arrays intermediários automaticamente. Muta no local.

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

Comportamento de array:
- Índice fora dos limites → o array é estendido com preenchimentos `null`
- O próximo segmento é `[N]` → cria um array intermediário
- O próximo segmento é propriedade → cria um objeto intermediário

Semântica de null:
- O segmento final é uma propriedade de objeto e o valor é `null` / `undefined` → a propriedade é **excluída**
- O segmento final é um índice de array e o valor é `null` / `undefined` → o slot é definido como `null`

## Tipos em nível de tipo

### `ModelPath<T>`

União de todas as strings de caminho válidas para o tipo `T`. Lida com objetos e arrays aninhados.

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

Tipos de array geram caminhos `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Obtém o tipo do valor em um caminho específico. Retorna `never` para caminhos inválidos.

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

Como `PathValue`, mas `P` é restrito a `ModelPath<T>` — apenas caminhos válidos são permitidos no nível de tipo.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Sempre `'.'`. Usado internamente por tipos condicionais.

## Usando tipos com funções

Os tipos em nível de tipo se integram às funções de runtime:

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## Casos extremos

### Tratamento de intermediários nulos

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Acesso por índice não array

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Exclusão via set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
