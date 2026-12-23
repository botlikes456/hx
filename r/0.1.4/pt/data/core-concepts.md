# Conceitos centrais

## Objetos reativos

Um **objeto reativo** é um objeto JavaScript envolvido em um `Proxy`. Qualquer leitura/escrita de propriedade é interceptada e rastreada, permitindo detecção automática de alterações.

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### Raiz vs aninhado

- **ReactiveRoot** — o objeto de nível superior criado por `reactive()`. Tem a API completa: disparadores de evento, ouvintes de alteração.
- **ReactiveObject** — qualquer objeto ou array aninhado. Delega operações à sua raiz.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identidade de proxy

O objeto raiz é uma referência estável, mas **cada leitura de um objeto ou array aninhado retorna um novo invólucro proxy**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Valores de objeto e array, portanto, nunca são iguais por referência entre leituras; apenas valores primitivos comparam iguais com `===`. Nunca dependa da identidade de referência para objetos ou arrays aninhados — sem comparações `===`, sem chaves de `WeakMap`, sem armazenar um proxy aninhado esperando que uma leitura posterior retorne o mesmo invólucro. A identidade de um valor aninhado é sua **string de caminho** (`user.address.city`, `items.[0]`), não sua referência de objeto.

Para decidir se dois valores aninhados são o mesmo **objeto**, desembrulhe ambos e compare — a referência do alvo bruto **é** estável:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` também responde à pergunta "mesmo objeto", **desde que ambos os valores venham da mesma raiz** — dentro de uma raiz um caminho mapeia para exatamente um valor. Entre raízes, caminhos idênticos não significam nada — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` é `true` para dois objetos completamente diferentes. Para comparar entre raízes, compare as raízes também (a própria raiz é uma referência estável):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

A referência bruta estável é também exatamente por que e quando você precisa de `revoke` (próxima seção): use-o sempre que um objeto igual por referência for necessário — chaves de `WeakMap`, caches de memoização, deduplicação ou entrega de dados a código não reativo. O compromisso: o objeto desembrulhado é destacado do sistema de eventos, então escritas nele não emitem mais eventos — revogue para comparação e para sair do mundo reativo, não para mutar dados que você ainda quer rastrear.

### Revocação

Desembrulhe um objeto reativo de volta para JavaScript simples:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Eventos de alteração

Toda modificação que realmente altera um valor armazenado dispara um `ValueChangedEvent` com contexto completo. Escritas com o mesmo valor, exclusão de uma chave ausente e definição de um `length` de array para seu valor atual são silenciosas:

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### Regras de correspondência de caminho

Quatro modos de escuta:

| Padrão | Corresponde a |
|---------|---------|
| `*` | Tudo na árvore reativa inteira |
| `path.*` | Qualquer descendente de `path` (mas não a substituição do próprio `path`) |
| `a.*.b` | `b` em qualquer segmento único de `a` |
| `path` | Apenas correspondência exata |

Um segmento `*` corresponde a exatamente um segmento (incluindo índices de array) quando é seguido por outro segmento, e corresponde a toda a subárvore quando é o último segmento. Não existe padrão recursivo `**`.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

O `*` no meio de `items.*.name` corresponde a qualquer elemento de array, então dispara para `items.[0].name`, `items.[1].name` e assim por diante. Observe que `items.*` (no final) significa toda a subárvore, enquanto `items.*.name` significa um segmento mais `name`.

`.` e `*` são caracteres reservados: um nome de propriedade contendo `.` é dividido em vários segmentos de caminho, e uma propriedade chamada `*` é tratada como curinga, então nenhuma das duas pode ser endereçada como propriedade literal por notação de caminho.

Uma propriedade literalmente chamada `*` ainda emite eventos: sua alteração é entregue uma vez aos ouvintes curinga (o despacho deduplica os ramos de segmento exato e curinga).

### Alterações em arrays

Mutações de array (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) são detectadas automaticamente:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Um método de mutação dispara UM evento no nível do array cujo `pathToRoot` é `items`. `oldValue` é uma cópia rasa tirada no momento da alteração — a única forma de capturar como o array era antes de uma mutação no local — enquanto `newValue` é uma **referência viva ao array atual**: é o valor que você leria agora, então mutações posteriores são refletidas nele. Faça um snapshot do próprio `event.newValue` (por exemplo `slice()`) quando precisar manter um estado histórico. O evento `length` duplicado é suprimido. Um curinga final como `items.*` requer um segmento filho, então **não** recebe esses eventos no nível do array — escute em `items` em vez disso. Atribuição direta por índice dispara em `items.[index]`. Definir `items.length = n` dispara um único evento no nível do array com o mesmo contrato de `oldValue` como cópia / `newValue` como referência viva.

## ValueChangedEvent em detalhe

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## Modos de silêncio

Controle se os eventos de alteração disparam:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Modo | Comportamento |
|------|----------|
| `loud` | Todos os eventos disparam normalmente; passe-o explicitamente, já que `setValueSilent` tem padrão `mute-all` |
| `mute-all` | Nenhum evento dispara para toda a operação |
| `mute-leaf` | Apenas a escrita final é silenciosa; a criação intermediária de caminho ainda dispara |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
