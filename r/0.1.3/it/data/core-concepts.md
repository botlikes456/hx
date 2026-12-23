# Concetti fondamentali

## Oggetti reattivi

Un **oggetto reattivo** è un oggetto JavaScript avvolto in un `Proxy`. Ogni lettura/scrittura di proprietà viene intercettata e tracciata, abilitando il rilevamento automatico dei cambiamenti.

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

### Radice e annidati

- **ReactiveRoot** — l'oggetto di livello più alto creato da `reactive()`. Ha l'API completa: generazione di eventi, listener dei cambiamenti.
- **ReactiveObject** — qualsiasi oggetto o array annidato. Delega le operazioni alla propria radice.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identità del proxy

L'oggetto radice è un riferimento stabile, ma **ogni lettura di un oggetto o array annidato restituisce un nuovo wrapper proxy**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

I valori di tipo oggetto e array quindi non sono mai uguali per riferimento tra letture diverse; solo i valori primitivi sono uguali con `===`. Non fare mai affidamento sull'identità di riferimento per oggetti o array annidati — nessun confronto `===`, nessuna chiave `WeakMap`, nessun salvataggio di un proxy annidato aspettandosi che una lettura successiva restituisca lo stesso wrapper. L'identità di un valore annidato è il suo **percorso come stringa** (`user.address.city`, `items.[0]`), non il suo riferimento oggetto.

Per stabilire se due valori annidati sono lo stesso **oggetto**, estrai entrambi e confrontali — il riferimento del target grezzo **è** stabile:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

Anche `pathOf` risponde alla domanda "stesso oggetto", **purché entrambi i valori provengano dalla stessa radice** — all'interno di una radice un percorso mappa esattamente un valore. Tra radici diverse, percorsi identici non significano nulla — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` è `true` per due oggetti completamente diversi. Per confrontare tra radici diverse, confronta anche le radici (la radice stessa è un riferimento stabile):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Il riferimento grezzo stabile è anche esattamente il motivo e il momento in cui ti serve `revoke` (sezione successiva): usalo ogni volta che è richiesto un oggetto uguale per riferimento — chiavi `WeakMap`, cache di memoizzazione, deduplicazione o passaggio di dati a codice non reattivo. Il compromesso: l'oggetto estratto è scollegato dal sistema di eventi, quindi le scritture su di esso non emettono più eventi — usa revoke per il confronto e per uscire dal mondo reattivo, non per modificare dati che vuoi ancora tracciare.

### Revoca

Estrai un oggetto reattivo riportandolo a JavaScript semplice:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Eventi di cambiamento

Ogni modifica che cambia effettivamente un valore memorizzato genera un `ValueChangedEvent` con il contesto completo. Le scritture con lo stesso valore, l'eliminazione di una chiave assente e l'impostazione di `length` di un array al valore corrente sono silenziose:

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

### Regole di corrispondenza dei percorsi

Quattro modalità di ascolto:

| Pattern | Corrisponde a |
|---------|---------|
| `*` | Tutto nell'intero albero reattivo |
| `path.*` | Qualsiasi discendente di `path` (ma non alla sostituzione di `path` stesso) |
| `a.*.b` | `b` su qualsiasi singolo segmento di `a` |
| `path` | Solo corrispondenza esatta |

Un segmento `*` corrisponde esattamente a un segmento (inclusi gli indici di array) quando è seguito da un altro segmento, e corrisponde all'intero sottoalbero quando è l'ultimo segmento. Non esiste un pattern ricorsivo `**`.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

Il `*` in mezzo a `items.*.name` corrisponde a qualsiasi elemento dell'array, quindi scatta per `items.[0].name`, `items.[1].name` e così via. Nota che `items.*` (in coda) indica l'intero sottoalbero, mentre `items.*.name` indica un segmento più `name`.

`.` e `*` sono caratteri riservati: un nome di proprietà che contiene `.` viene diviso in più segmenti di percorso, e una proprietà chiamata `*` viene trattata come jolly, quindi nessuna delle due può essere indirizzata come proprietà letterale tramite la notazione a percorso.

Una proprietà chiamata letteralmente `*` emette comunque eventi: la sua modifica viene consegnata una sola volta ai listener con jolly (la distribuzione deduplica i rami di segmento esatto e jolly).

### Cambiamenti negli array

Le mutazioni degli array (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) vengono rilevate automaticamente:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Un metodo di mutazione genera UN evento a livello di array il cui `pathToRoot` è `items`. `oldValue` è una copia superficiale catturata al momento della modifica — l'unico modo per catturare com'era l'array prima di una mutazione in-place — mentre `newValue` è un **riferimento vivo all'array corrente**: è il valore che leggeresti adesso, quindi le mutazioni successive si riflettono in esso. Fai tu uno snapshot di `event.newValue` (ad esempio con `slice()`) quando devi conservare uno stato storico. L'evento `length` duplicato viene soppresso. Un jolly finale come `items.*` richiede un segmento figlio, quindi **non** riceve questi eventi a livello di array — ascolta invece `items`. L'assegnazione diretta per indice scatta su `items.[index]`. Impostare `items.length = n` genera un singolo evento a livello di array con lo stesso contratto di copia per `oldValue` / riferimento vivo per `newValue`.

## ValueChangedEvent in dettaglio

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

## Modalità di silenziamento

Controlla se gli eventi di cambiamento vengono emessi:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Modalità | Comportamento |
|------|----------|
| `loud` | Tutti gli eventi vengono emessi normalmente; passala esplicitamente, poiché `setValueSilent` usa `mute-all` per impostazione predefinita |
| `mute-all` | Nessun evento viene emesso per l'intera operazione |
| `mute-leaf` | Solo l'ultima scrittura è silenziosa; la creazione intermedia del percorso genera comunque eventi |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
