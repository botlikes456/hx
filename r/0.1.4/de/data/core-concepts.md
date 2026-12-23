# Kernkonzepte

## Reaktive Objekte

Ein **reaktives Objekt** ist ein JavaScript-Objekt, das in einen `Proxy` gehüllt ist. Jeder Lesezugriff und Schreibzugriff auf eine Eigenschaft wird abgefangen und verfolgt, was die automatische Änderungserkennung ermöglicht.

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

### Wurzel vs. verschachtelt

- **ReactiveRoot** — das von `reactive()` erzeugte Objekt auf oberster Ebene. Es besitzt die vollständige API: Event-Auslösung und Änderungs-Listener.
- **ReactiveObject** — jedes verschachtelte Objekt oder Array. Es delegiert Operationen an seine Wurzel.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Proxy-Identität

Das Wurzelobjekt ist eine stabile Referenz, aber **jeder Lesezugriff auf ein verschachteltes Objekt oder Array liefert einen frischen Proxy-Wrapper**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Objekt- und Array-Werte sind daher bei verschiedenen Lesezugriffen niemals referenzgleich; nur primitive Werte sind mit `===` gleich. Verlasse dich niemals auf Referenzidentität bei verschachtelten Objekten oder Arrays — keine `===`-Vergleiche, keine `WeakMap`-Schlüssel, kein Speichern eines verschachtelten Proxys mit der Erwartung, dass ein späterer Lesezugriff denselben Wrapper liefert. Die Identität eines verschachtelten Werts ist sein **Pfad-String** (`user.address.city`, `items.[0]`), nicht seine Objektreferenz.

Um zu entscheiden, ob zwei verschachtelte Werte dasselbe **Objekt** sind, entpacke beide und vergleiche — die Referenz des rohen Ziels **ist** stabil:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` beantwortet auch die Frage nach dem „selben Objekt“, **sofern beide Werte aus derselben Wurzel stammen** — innerhalb einer Wurzel entspricht ein Pfad genau einem Wert. Über Wurzeln hinweg sind identische Pfade bedeutungslos — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` ist für zwei völlig verschiedene Objekte `true`. Um über Wurzeln hinweg zu vergleichen, vergleiche auch die Wurzeln (die Wurzel selbst ist eine stabile Referenz):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Die stabile rohe Referenz ist auch genau der Grund, warum und wann du `revoke` brauchst (nächster Abschnitt): Verwende es, wann immer ein referenzgleiches Objekt erforderlich ist — `WeakMap`-Schlüssel, Memoization-Caches, Deduplizierung oder Übergabe von Daten an nicht-reaktiven Code. Der Kompromiss: Das entpackte Objekt ist vom Event-System abgetrennt, sodass Schreibvorgänge darauf keine Events mehr aussenden — verwende `revoke` zum Vergleich und um die reaktive Welt zu verlassen, nicht um Daten zu mutieren, die du weiterhin verfolgen willst.

### Widerruf

Ein reaktives Objekt zurück in einfaches JavaScript entpacken:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Änderungs-Events

Jede Änderung, die einen gespeicherten Wert tatsächlich ändert, sendet ein `ValueChangedEvent` mit vollständigem Kontext aus. Schreibvorgänge mit demselben Wert, das Löschen eines fehlenden Schlüssels und das Setzen von `length` eines Arrays auf seinen aktuellen Wert sind stumm:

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

### Regeln für die Pfadabgleichung

Vier Zuhörmodi:

| Muster | Trifft zu auf |
|---------|---------|
| `*` | Alles im gesamten reaktiven Baum |
| `path.*` | Jeden Nachfahren von `path` (aber nicht das Ersetzen von `path` selbst) |
| `a.*.b` | `b` bei jedem einzelnen Segment von `a` |
| `path` | Nur exakte Übereinstimmung |

Ein `*`-Segment entspricht genau einem Segment (einschließlich Array-Indizes), wenn ein weiteres Segment folgt, und dem gesamten Teilbaum, wenn es das letzte Segment ist. Es gibt kein rekursives `**`-Muster.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

Das `*` in der Mitte von `items.*.name` entspricht jedem Array-Element und löst daher für `items.[0].name`, `items.[1].name` und so weiter aus. Beachte, dass ein abschließendes `items.*` den gesamten Teilbaum bedeutet, während `items.*.name` ein Segment plus `name` bedeutet.

`.` und `*` sind reservierte Zeichen: Ein Eigenschaftsname mit `.` wird in mehrere Pfadsegmente zerlegt, und eine Eigenschaft namens `*` wird als Wildcard behandelt, sodass keiner von beiden über die Pfadnotation als wörtliche Eigenschaft adressiert werden kann.

Eine wörtlich `*` genannte Eigenschaft sendet trotzdem Events aus: Ihre Änderung wird einmal an Wildcard-Listener zugestellt (die Zustellung dedupliziert die exakten Segment- und Wildcard-Zweige).

### Array-Änderungen

Array-Mutationen (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) werden automatisch erkannt:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Eine Mutationsmethode löst EIN Event auf Array-Ebene aus, dessen `pathToRoot` `items` ist. `oldValue` ist eine flache Kopie, die zum Zeitpunkt der Änderung erstellt wird — der einzige Weg, festzuhalten, wie das Array vor einer In-Place-Mutation aussah —, während `newValue` eine **lebende Referenz auf das aktuelle Array** ist: Es ist der Wert, den du jetzt lesen würdest, sodass spätere Mutationen sich darin widerspiegeln. Erstelle selbst eine Momentaufnahme von `event.newValue` (z. B. mit `slice()`), wenn du einen historischen Zustand behalten musst. Das doppelte `length`-Event wird unterdrückt. Ein abschließender Wildcard wie `items.*` erfordert ein Kindsegment und empfängt diese Events auf Array-Ebene daher **nicht** — höre stattdessen auf `items`. Eine direkte Index-Zuweisung löst bei `items.[index]` aus. Das Setzen von `items.length = n` löst ein einzelnes Event auf Array-Ebene mit demselben Vertrag aus: `oldValue` als Kopie, `newValue` als lebende Referenz.

## ValueChangedEvent im Detail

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

## Stumm-Modi

Steuere, ob Änderungs-Events ausgelöst werden:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Modus | Verhalten |
|------|----------|
| `loud` | Alle Events werden normal ausgelöst; übergib es ausdrücklich, da `setValueSilent` standardmäßig `mute-all` verwendet |
| `mute-all` | Für die gesamte Operation werden keine Events ausgelöst |
| `mute-leaf` | Nur der letzte Schreibvorgang ist stumm; die Zwischenpfaderstellung löst weiterhin aus |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
