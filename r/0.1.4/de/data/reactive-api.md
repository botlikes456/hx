# Reaktive API-Referenz

## `reactive(target, options?)`

Erstellt ein reaktives Wurzelobjekt. Liefert einen Proxy, der bei jeder verschachtelten Änderung Änderungs-Events auslöst.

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

Die Wurzel muss ein Objekt sein. Das Übergeben eines Arrays wirft `Error('Root cannot be an array.')`; Arrays werden als verschachtelte Eigenschaften unterstützt (`reactive({ items: [] })`).

### Optionen

`ReactiveOptions` ist derzeit leer und für zukünftige Erweiterungen reserviert. Um auf Änderungen zu hören, verwende `ERO.on(state, '*', listener)`; es gibt keine `onChanged`-Callback-Option.

---

## `ERO` — ExposedReactiveObject

`ERO` ist die Singleton-statische Klasse, die die öffentliche API bereitstellt. Alle Methoden sind statisch.

```
import { ERO } from '@hxbl/data';
```

---

## Pfadnotationen

Wertpfade und Event-Muster verwenden dasselbe Punkt-/Klammerformat:

| Notation | Beispiel | Verwendet von | Bedeutung |
|----------|---------|---------|---------|
| Punktpfad | `user.address.city` | alle | Zugriff auf verschachtelte Eigenschaften |
| Array-Index | `items.[0].name` | alle | Ein Array-Element; Verkettung für verschachtelte Arrays |
| Relativer Pfad | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relativ zum angegebenen Objekt |
| Punktrelativ | `./city`, `../name`, `../../age` | dieselben | `./` steigt vom Objekt ab, `../` wechselt zum Parent |
| Absolut | `/user.name` | dieselben | Von der Wurzel aus; nur das führende `/` ist besonders, Segmente verwenden weiterhin `.` |
| Globaler Wildcard | `*` | `on`, `off`, `emit` | Jede Änderung |
| Teilbaum-Wildcard | `user.*` | dieselben | Jeder Nachfahre von `user`, nicht `user` selbst |
| Mittlerer Wildcard | `items.*.name` | dieselben | `name` bei jedem einzelnen Segment von `items` |
| Führender Wildcard | `*.name` | dieselben | `name` bei jeder Wurzeleigenschaft |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Wildcards sind nur Muster für `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` und `pathOf` behandeln `*` als wörtlichen Segmentnamen. `.` und `*` sind reserviert, sodass Eigenschaftsnamen, die `.` enthalten oder gleich `*` sind, nicht über Pfadnotation adressiert werden können.

---

### `ERO.on(obj, path, listener)`

Änderungen an einem Pfad abonnieren.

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

Ein `*`-Segment, dem ein weiteres Segment folgt, entspricht genau einem Segment (einschließlich Array-Indizes), z. B. `items.*.name`. Ein abschließender Wildcard wie `user.*` entspricht dem gesamten Teilbaum. `.` und `*` sind reservierte Zeichen, sodass Eigenschaftsnamen, die `.` enthalten oder gleich `*` sind, nicht als wörtliche Pfadsegmente adressiert werden können.

Der Callback empfängt das vollständige `ValueChangedEvent`.

---

### `ERO.off(obj, path, listener)`

Abonnement aufheben.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Der Pfad muss genau dem entsprechen, was an `ERO.on()` übergeben wurde.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Ein Änderungs-Event manuell auslösen, ohne das Objekt zu ändern.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Für ein Array-Element übergib den bloßen Index-String (`'2'`, nicht `'[2]'`); er wird intern als `[2]` verpackt.

Nützlich für benutzerdefinierte Mutationsmuster oder die Synchronisation mit externem Zustand.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Das Änderungs-Event erstellen, das `ERO.emit` auslösen würde, ohne es auszulösen.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Kein Listener läuft und das Objekt wird nicht verändert. `oldValue` / `newValue` sind die angegebenen Werte, nicht aus dem Objekt gelesen.

---

### `ERO.isReactiveRoot(obj)`

Type Guard für `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Type Guard für jedes reaktive Objekt (Wurzel oder verschachtelt).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Das reaktive Wurzelobjekt von jedem verschachtelten Nachfahren aus ermitteln.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Den Parent ermitteln. Liefert `undefined`, wenn obj die Wurzel ist.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Absoluter Pfad von der Wurzel zu diesem Objekt.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Pfadsegment vom Parent zu diesem Objekt.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Einen absoluten Pfad auflösen. Unterstützt relative Durchquerung.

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

Einen Wert lesen. Funktioniert sowohl bei einfachen als auch bei reaktiven Objekten. Bei reaktiven Objekten werden relative/absolute Pfade unterstützt.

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

Einen Wert setzen. Löst bei reaktiven Objekten Events aus. Erstellt Zwischenpfade automatisch.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Mit relativen Pfaden:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Ohne Event-Auslösung setzen. Arbeitet direkt auf dem zugrunde liegenden einfachen Objekt. `mode` ist standardmäßig `mute-all`:

- `mute-all` (Standard): überhaupt keine Änderungs-Events
- `mute-leaf`: nur das Blatt ist stumm; die Zwischenpfaderstellung löst aus
- `loud`: sendet alle Änderungs-Events aus, wie `ERO.setValue`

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

Entpacken. Liefert das einfache JavaScript-Objekt ohne Proxys.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Erstellt ein reaktives Stub-Objekt, das bei jedem Zugriff Fehler protokolliert. Nützlich für Tests oder Platzhalterzustände.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Wie `pathOf`, liefert aber `undefined` für Null-/Undefined-Eingaben (ohne Ausnahme).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` und `ERO.loosePathOf()` sind auch auf der Fassade verfügbar; `loosePathOf` liefert `undefined` statt eine Ausnahme für eine fehlende Eingabe zu werfen.

---

## Fehler und Listener-Ausnahmen

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` werfen bei einem nicht-reaktiven Ziel: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` oder `Cannot expose a non-reactive object value.`
- Während der Zustellung wird ein werfender Listener abgefangen und mit `console.error` gemeldet; spätere Listener laufen weiterhin.
- `set` / `setValue` löschen eine Objekteigenschaft, wenn das letzte Pfadsegment `null` oder `undefined` erhält. Bei einem Array-Index wird der Slot stattdessen auf `null` gesetzt.
- Schreibvorgänge mit demselben Wert, das Löschen eines fehlenden Schlüssels und das Setzen von `length` auf seinen aktuellen Wert sind stumm (kein Event).
- Die Zuweisung eines reaktiven Objekts in ein anderes reaktives Objekt speichert sein entpacktes Ziel; `reactive(existingReactive)` entpackt zuerst. `indexOf` / `lastIndexOf` / `includes` auf reaktiven Arrays entpacken den gesuchten Wert automatisch.
