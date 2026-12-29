# Kernconcepten

## Reactieve objecten

Een **reactief object** is een JavaScript-object gewikkeld in een `Proxy`. Elke property-read/-write wordt onderschept en gevolgd, wat automatische wijzigingsdetectie mogelijk maakt.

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

### Root versus genest

- **ReactiveRoot** — het top-level object gemaakt door `reactive()`. Heeft de volledige API: eventtriggers, change-listeners.
- **ReactiveObject** — elk genest object of array. Delegeert bewerkingen naar zijn root.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Proxy-identiteit

Het rootobject is een stabiele referentie, maar **elke read van een genest object of array geeft een verse proxywrapper terug**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Object- en arraywaarden zijn daardoor nooit referentie-gelijk over reads heen; alleen primitieve waarden vergelijken gelijk met `===`. Vertrouw nooit op referentie-identiteit voor geneste objecten of arrays — geen `===`-vergelijkingen, geen `WeakMap`-sleutels, geen geneste proxy opslaan en verwachten dat een latere read dezelfde wrapper teruggeeft. De identiteit van een geneste waarde is zijn **padstring** (`user.address.city`, `items.[0]`), niet zijn objectreferentie.

Om te beslissen of twee geneste waarden hetzelfde **object** zijn, pak je beide uit en vergelijk je ze — de referentie van het ruwe target **is** stabiel:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` beantwoordt ook de vraag "zelfde object", **mits beide waarden uit dezelfde root komen** — binnen één root koppelt een pad aan precies één waarde. Over roots heen zijn identieke paden betekenisloos — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` is `true` voor twee volledig verschillende objecten. Om over roots te vergelijken, vergelijk je ook de roots (de root zelf is een stabiele referentie):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

De stabiele ruwe referentie is ook precies waarom en wanneer je `revoke` nodig hebt (volgende sectie): gebruik het wanneer een referentie-gelijk object vereist is — `WeakMap`-sleutels, memoization-caches, deduplicatie, of data doorgeven aan niet-reactieve code. De afweging: het uitgepakte object is losgekoppeld van het eventsysteem, dus schrijvingen erop emitteren geen events meer — revoke voor vergelijking en voor het verlaten van de reactieve wereld, niet voor het muteren van data die je nog gevolgd wilt hebben.

### Intrekking

Pak een reactief object uit naar gewone JavaScript:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Change-events

Elke modificatie die daadwerkelijk een opgeslagen waarde wijzigt, vuurt een `ValueChangedEvent` met volledige context. Schrijvingen met dezelfde waarde, een ontbrekende sleutel verwijderen en de `length` van een array op zijn huidige waarde zetten zijn stil:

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

### Regels voor padmatching

Vier luistermodi:

| Patroon | Matcht |
|---------|---------|
| `*` | Alles in de hele reactieve boom |
| `path.*` | Elke afstammeling van `path` (maar niet de vervanging van `path` zelf) |
| `a.*.b` | `b` op elk enkel segment van `a` |
| `path` | Alleen exacte match |

Een `*`-segment matcht precies één segment (inclusief array-indexen) wanneer er nog een segment volgt, en matcht de hele subtree wanneer het het laatste segment is. Er is geen recursief `**`-patroon.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

De `*` in het midden van `items.*.name` matcht elk array-element, dus het vuurt voor `items.[0].name`, `items.[1].name`, enzovoort. Let op dat `items.*` (achteraan) de hele subtree betekent, terwijl `items.*.name` één segment plus `name` betekent.

`.` en `*` zijn gereserveerde tekens: een eigenschap met `.` in de naam wordt in meerdere padsegmenten gesplitst, en een eigenschap met de naam `*` wordt als wildcard behandeld, dus geen van beide kan via padnotatie als letterlijke eigenschap worden geadresseerd.

Een eigenschap die letterlijk `*` heet, emit nog steeds events: zijn wijziging wordt één keer aan wildcardlisteners afgeleverd (de dispatch dedupliceert de exacte-segment- en wildcardtakken).

### Arraywijzigingen

Array-mutaties (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) worden automatisch gedetecteerd:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Een mutatiemethode triggert ÉÉN event op arrayniveau waarvan `pathToRoot` gelijk is aan `items`. `oldValue` is een ondiepe kopie gemaakt op het moment van de wijziging — de enige manier om vast te leggen hoe de array er vóór een in-place mutatie uitzag — terwijl `newValue` een **live referentie naar de huidige array** is: het is de waarde die je nu zou lezen, dus latere mutaties worden erin weerspiegeld. Maak zelf een momentopname van `event.newValue` (bijv. `slice()`) wanneer je een historische state wilt bewaren. Het dubbele `length`-event wordt onderdrukt. Een trailing wildcard zoals `items.*` vereist een kindsegment, dus deze ontvangt deze events op arrayniveau **niet** — luister in plaats daarvan op `items`. Directe indextoewijzing vuurt op `items.[index]`. Het instellen van `items.length = n` vuurt één event op arrayniveau met hetzelfde contract van `oldValue`-kopie / `newValue`-live-referentie.

## ValueChangedEvent in detail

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

## Stiltemodi

Bepaal of change-events vuren:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Modus | Gedrag |
|------|----------|
| `loud` | Alle events vuren normaal; geef het expliciet mee, want `setValueSilent` staat standaard op `mute-all` |
| `mute-all` | Er vuren geen events voor de hele bewerking |
| `mute-leaf` | Alleen de laatste schrijving is stil; tussentijdse padcreatie vuurt nog steeds |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
