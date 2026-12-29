# Referência da API reativa

## `reactive(target, options?)`

Cria um objeto raiz reativo. Retorna um proxy que dispara eventos de alteração em qualquer modificação aninhada.

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

A raiz deve ser um objeto. Passar um array lança `Error('Root cannot be an array.')`; arrays são suportados como propriedades aninhadas (`reactive({ items: [] })`).

### Opções

`ReactiveOptions` está atualmente vazio e reservado para extensões futuras. Para escutar alterações, use `ERO.on(state, '*', listener)`; não há opção de callback `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` é a classe estática singleton que fornece a API pública. Todos os métodos são estáticos.

```
import { ERO } from '@hxbl/data';
```

---

## Notações de caminho

Caminhos de valor e padrões de evento compartilham o mesmo formato de ponto/colchete:

| Notação | Exemplo | Usado por | Significado |
|----------|---------|---------|---------|
| Caminho com pontos | `user.address.city` | todos | Acesso a propriedade aninhada |
| Índice de array | `items.[0].name` | todos | Um elemento de array; encadeie para arrays aninhados |
| Caminho relativo | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relativo ao objeto informado |
| Relativo com pontos | `./city`, `../name`, `../../age` | os mesmos | `./` desce do objeto, `../` move para seu pai |
| Absoluto | `/user.name` | os mesmos | A partir da raiz; apenas o `/` inicial é especial, os segmentos ainda usam `.` |
| Curinga global | `*` | `on`, `off`, `emit` | Toda alteração |
| Curinga de subárvore | `user.*` | os mesmos | Qualquer descendente de `user`, não o próprio `user` |
| Curinga do meio | `items.*.name` | os mesmos | `name` em qualquer segmento único de `items` |
| Curinga inicial | `*.name` | os mesmos | `name` em qualquer propriedade raiz |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Curingas são apenas padrões para `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` e `pathOf` tratam `*` como um nome de segmento literal. `.` e `*` são reservados, então nomes de propriedade contendo `.` ou iguais a `*` não podem ser endereçados por notação de caminho.

---

### `ERO.on(obj, path, listener)`

Inscreve-se em alterações em um caminho.

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

Um segmento `*` seguido por outro segmento corresponde a exatamente um segmento (índices de array incluídos), por exemplo `items.*.name`. Um `*` final corresponde a toda a subárvore, por exemplo `user.*`. `.` e `*` são caracteres reservados, então nomes de propriedade contendo `.` ou iguais a `*` não podem ser endereçados como segmentos de caminho literais.

O callback recebe o `ValueChangedEvent` completo.

---

### `ERO.off(obj, path, listener)`

Cancela a inscrição.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

O caminho deve corresponder exatamente ao que foi passado a `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Dispara manualmente um evento de alteração sem modificar o objeto.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Para um elemento de array, passe a string do índice puro (`'2'`, não `'[2]'`); ela é envolvida internamente como `[2]`.

Útil para padrões de mutação personalizados ou sincronização de estado externo.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Constrói o evento de alteração que `ERO.emit` dispararia, sem dispará-lo.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Nenhum ouvinte roda e o objeto não é modificado. `oldValue` / `newValue` são os valores informados, não lidos do objeto.

---

### `ERO.isReactiveRoot(obj)`

Guarda de tipo para `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Guarda de tipo para qualquer objeto reativo (raiz ou aninhado).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Obtém o objeto reativo raiz a partir de qualquer descendente aninhado.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Obtém o pai. Retorna `undefined` se obj for a raiz.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Caminho absoluto da raiz até este objeto.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segmento de caminho do pai até este objeto.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Resolve um caminho absoluto. Suporta travessia relativa.

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

Obtém um valor. Funciona tanto em objetos simples quanto reativos. Para objetos reativos, suporta caminhos relativos/absolutos.

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

Define um valor. Dispara eventos em objetos reativos. Cria caminhos intermediários automaticamente.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Com caminhos relativos:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Define sem disparar eventos. Funciona diretamente no objeto simples subjacente. `mode` tem padrão `mute-all`:

- `mute-all` (padrão): nenhum evento de alteração
- `mute-leaf`: apenas a folha é silenciosa; a criação intermediária de caminho dispara
- `loud`: emite todos os eventos de alteração, o mesmo que `ERO.setValue`

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

Desembrulha. Retorna o objeto JavaScript simples sem proxies.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Cria um objeto reativo stub que registra erros em qualquer acesso. Útil para testes ou estados de placeholder.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Como `pathOf`, mas retorna `undefined` para entrada nula/undefined (sem lançar exceção).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` e `ERO.loosePathOf()` também estão disponíveis na fachada; `loosePathOf` retorna `undefined` em vez de lançar exceção para uma entrada ausente.

---

## Erros e exceções de ouvintes

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` lançam exceção para um alvo não reativo: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` ou `Cannot expose a non-reactive object value.`
- Durante o despacho, um ouvinte que lança exceção é capturado e reportado com `console.error`; ouvintes posteriores ainda rodam.
- `set` / `setValue` excluem uma propriedade de objeto quando o segmento final do caminho recebe `null` ou `undefined`. Para um índice de array o slot é definido como `null` em vez disso.
- Escritas com o mesmo valor, exclusão de uma chave ausente e definição de `length` para seu valor atual são silenciosas (sem evento).
- Atribuir um objeto reativo a outro objeto reativo armazena seu alvo desembrulhado; `reactive(existingReactive)` desembrulha primeiro. `indexOf` / `lastIndexOf` / `includes` em arrays reativos desembrulham automaticamente o valor pesquisado.
