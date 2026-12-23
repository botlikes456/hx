# Riferimento API reattiva

## `reactive(target, options?)`

Crea un oggetto radice reattivo. Restituisce un proxy che emette eventi di cambiamento su qualsiasi modifica annidata.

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

La radice deve essere un oggetto. Passare un array genera `Error('Root cannot be an array.')`; gli array sono supportati come proprietà annidate (`reactive({ items: [] })`).

### Opzioni

`ReactiveOptions` al momento è vuoto ed è riservato a estensioni future. Per ascoltare i cambiamenti, usa `ERO.on(state, '*', listener)`; non esiste un'opzione callback `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` è la classe statica singleton che fornisce l'API pubblica. Tutti i metodi sono statici.

```
import { ERO } from '@hxbl/data';
```

---

## Notazioni dei percorsi

I percorsi dei valori e i pattern degli eventi condividono lo stesso formato a punti/quadre:

| Notazione | Esempio | Usata da | Significato |
|----------|---------|---------|---------|
| Percorso a punti | `user.address.city` | tutti | Accesso a proprietà annidate |
| Indice di array | `items.[0].name` | tutti | Un elemento dell'array; concatena per array annidati |
| Percorso relativo | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relativo all'oggetto fornito |
| Relativo con punti | `./city`, `../name`, `../../age` | idem | `./` scende dall'oggetto, `../` risale al genitore |
| Assoluto | `/user.name` | idem | Dalla radice; solo il `/` iniziale è speciale, i segmenti usano comunque `.` |
| Jolly globale | `*` | `on`, `off`, `emit` | Ogni cambiamento |
| Jolly di sottoalbero | `user.*` | idem | Qualsiasi discendente di `user`, non `user` stesso |
| Jolly centrale | `items.*.name` | idem | `name` su qualsiasi singolo segmento di `items` |
| Jolly iniziale | `*.name` | idem | `name` su qualsiasi proprietà della radice |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

I jolly sono solo pattern per `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` e `pathOf` trattano `*` come nome letterale di un segmento. `.` e `*` sono riservati, quindi i nomi di proprietà che contengono `.` o sono uguali a `*` non possono essere indirizzati tramite la notazione a percorso.

---

### `ERO.on(obj, path, listener)`

Iscriviti ai cambiamenti a un percorso.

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

Un segmento `*` seguito da un altro segmento corrisponde esattamente a un segmento (indici di array inclusi), ad esempio `items.*.name`. Un `*` finale corrisponde all'intero sottoalbero, ad esempio `user.*`. `.` e `*` sono caratteri riservati, quindi i nomi di proprietà che contengono `.` o sono uguali a `*` non possono essere indirizzati come segmenti letterali di percorso.

La callback riceve l'intero `ValueChangedEvent`.

---

### `ERO.off(obj, path, listener)`

Annulla l'iscrizione.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Il percorso deve corrispondere esattamente a quello passato a `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Emette manualmente un evento di cambiamento senza modificare l'oggetto.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Per un elemento di array, passa la stringa di solo indice (`'2'`, non `'[2]'`); viene avvolta internamente come `[2]`.

Utile per pattern di mutazione personalizzati o per la sincronizzazione con stato esterno.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Costruisce l'evento di cambiamento che `ERO.emit` emetterebbe, senza emetterlo.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Nessun listener viene eseguito e l'oggetto non viene modificato. `oldValue` / `newValue` sono i valori forniti, non letti dall'oggetto.

---

### `ERO.isReactiveRoot(obj)`

Type guard per `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Type guard per qualsiasi oggetto reattivo (radice o annidato).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Ottiene l'oggetto radice reattivo da qualsiasi discendente annidato.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Ottiene il genitore. Restituisce `undefined` se obj è la radice.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Percorso assoluto dalla radice a questo oggetto.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segmento di percorso dal genitore a questo oggetto.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Risolve un percorso assoluto. Supporta l'attraversamento relativo.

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

Legge un valore. Funziona sia su oggetti semplici sia reattivi. Per gli oggetti reattivi supporta percorsi relativi/assoluti.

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

Imposta un valore. Genera eventi sugli oggetti reattivi. Crea automaticamente percorsi intermedi.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Con percorsi relativi:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Imposta senza generare eventi. Lavora direttamente sull'oggetto semplice sottostante. `mode` usa `mute-all` per impostazione predefinita:

- `mute-all` (predefinito): nessun evento di cambiamento
- `mute-leaf`: solo la foglia è silenziosa; la creazione intermedia del percorso genera eventi
- `loud`: emette tutti gli eventi di cambiamento, come `ERO.setValue`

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

Estrae. Restituisce l'oggetto JavaScript semplice senza proxy.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Crea un oggetto reattivo fittizio che registra errori a ogni accesso. Utile per test o stati segnaposto.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Come `pathOf`, ma restituisce `undefined` per input null/undefined (senza generare errori).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` e `ERO.loosePathOf()` sono disponibili anche sulla facade; `loosePathOf` restituisce `undefined` invece di generare un errore per un input mancante.

---

## Errori ed eccezioni dei listener

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` generano un errore per un target non reattivo: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` o `Cannot expose a non-reactive object value.`
- Durante la distribuzione, un listener che genera un errore viene catturato e segnalato con `console.error`; i listener successivi continuano comunque a essere eseguiti.
- `set` / `setValue` eliminano una proprietà di un oggetto quando l'ultimo segmento del percorso riceve `null` o `undefined`. Per un indice di array lo slot viene invece impostato a `null`.
- Le scritture con lo stesso valore, l'eliminazione di una chiave assente e l'impostazione di `length` al valore corrente sono silenziose (nessun evento).
- Assegnare un oggetto reattivo a un altro oggetto reattivo memorizza il suo target estratto; `reactive(existingReactive)` prima estrae. `indexOf` / `lastIndexOf` / `includes` sugli array reattivi estraggono automaticamente il valore cercato.
