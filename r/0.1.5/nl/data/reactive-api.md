# Reactieve API-referentie

## `reactive(target, options?)`

Maakt een reactief rootobject. Geeft een proxy terug die change-events afvuurt bij elke geneste modificatie.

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

De root moet een object zijn. Een array meegeven gooit `Error('Root cannot be an array.')`; arrays worden ondersteund als geneste eigenschappen (`reactive({ items: [] })`).

### Opties

`ReactiveOptions` is momenteel leeg en gereserveerd voor toekomstige uitbreidingen. Om op wijzigingen te luisteren, gebruik je `ERO.on(state, '*', listener)`; er is geen `onChanged`-callbackoptie.

---

## `ERO` — ExposedReactiveObject

`ERO` is de singleton statische klasse die de publieke API biedt. Alle methoden zijn statisch.

```
import { ERO } from '@hxbl/data';
```

---

## Padnotaties

Waardepaden en eventpatronen delen hetzelfde dot/bracket-formaat:

| Notatie | Voorbeeld | Gebruikt door | Betekenis |
|----------|---------|---------|---------|
| Puntpad | `user.address.city` | alle | Geneste eigenschapstoegang |
| Array-index | `items.[0].name` | alle | Eén array-element; keten voor geneste arrays |
| Relatief pad | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relatief aan het meegegeven object |
| Punt-relatief | `./city`, `../name`, `../../age` | hetzelfde | `./` daalt af van het object, `../` gaat naar zijn parent |
| Absoluut | `/user.name` | hetzelfde | Vanaf de root; alleen de leidende `/` is speciaal, segmenten gebruiken nog steeds `.` |
| Globale wildcard | `*` | `on`, `off`, `emit` | Elke wijziging |
| Subtree-wildcard | `user.*` | hetzelfde | Elke afstammeling van `user`, niet `user` zelf |
| Midden-wildcard | `items.*.name` | hetzelfde | `name` op elk enkel segment van `items` |
| Leidende wildcard | `*.name` | hetzelfde | `name` op elke root-eigenschap |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Wildcards zijn alleen patronen voor `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` en `pathOf` behandelen `*` als een letterlijke segmentnaam. `.` en `*` zijn gereserveerd, dus eigenschappen met `.` in de naam of gelijk aan `*` kunnen niet via padnotatie worden geadresseerd.

---

### `ERO.on(obj, path, listener)`

Abonneer op wijzigingen op een pad.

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

Een `*`-segment gevolgd door een ander segment matcht precies één segment (inclusief array-indexen), bijv. `items.*.name`. Een trailing `*` matcht de hele subtree, bijv. `user.*`. `.` en `*` zijn gereserveerde tekens, dus eigenschappen met `.` in de naam of gelijk aan `*` kunnen niet als letterlijke padsegmenten worden geadresseerd.

De callback ontvangt het volledige `ValueChangedEvent`.

---

### `ERO.off(obj, path, listener)`

Afmelden.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Het pad moet exact overeenkomen met wat aan `ERO.on()` is meegegeven.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Een change-event handmatig afvuren zonder het object te wijzigen.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Voor een array-element geef je de kale indexstring mee (`'2'`, niet `'[2]'`); deze wordt intern als `[2]` gewikkeld.

Nuttig voor aangepaste mutatiepatronen of externe statussynchronisatie.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Bouw het change-event dat `ERO.emit` zou afvuren, zonder het af te vuren.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Er draait geen listener en het object wordt niet gewijzigd. `oldValue` / `newValue` zijn de meegegeven waarden, niet uit het object gelezen.

---

### `ERO.isReactiveRoot(obj)`

Typeguard voor `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Typeguard voor elk reactief object (root of genest).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Haal het reactieve rootobject op vanuit elke geneste afstammeling.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Haal de parent op. Geeft `undefined` terug als obj de root is.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Absoluut pad van root naar dit object.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Padsegment van parent naar dit object.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Los een absoluut pad op. Ondersteunt relatieve traversering.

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

Haal een waarde op. Werkt op zowel gewone als reactieve objecten. Voor reactieve objecten ondersteunt het relatieve/absolute paden.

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

Stel een waarde in. Triggert events op reactieve objecten. Maakt automatisch tussenliggende paden aan.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Met relatieve paden:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Stel in zonder events te triggeren. Werkt direct op het onderliggende gewone object. `mode` staat standaard op `mute-all`:

- `mute-all` (standaard): helemaal geen change-events
- `mute-leaf`: alleen het blad is stil; tussentijdse padcreatie vuurt
- `loud`: emits alle change-events, hetzelfde als `ERO.setValue`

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

Pak uit. Geeft het gewone JavaScript-object terug zonder proxies.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Maak een stub-reactief object dat fouten logt bij elke toegang. Nuttig voor tests of placeholderstatussen.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Zoals `pathOf`, maar geeft `undefined` terug voor null/undefined-invoer (gooit niet).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` en `ERO.loosePathOf()` zijn ook beschikbaar op de facade; `loosePathOf` geeft `undefined` terug in plaats van te gooien bij ontbrekende invoer.

---

## Fouten en listener-exceptions

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` gooien voor een niet-reactief target: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.`, of `Cannot expose a non-reactive object value.`
- Tijdens dispatch wordt een gooiende listener opgevangen en gemeld met `console.error`; latere listeners draaien nog steeds.
- `set` / `setValue` verwijderen een objecteigenschap wanneer het laatste padsegment `null` of `undefined` ontvangt. Voor een array-index wordt de slot in plaats daarvan op `null` gezet.
- Schrijvingen met dezelfde waarde, een ontbrekende sleutel verwijderen en `length` op zijn huidige waarde zetten zijn stil (geen event).
- Een reactief object in een ander reactief object toewijzen slaat zijn uitgepakte target op; `reactive(existingReactive)` pakt eerst uit. `indexOf` / `lastIndexOf` / `includes` op reactieve arrays pakken de gezochte waarde automatisch uit.
