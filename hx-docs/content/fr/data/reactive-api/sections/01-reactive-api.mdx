# Référence de l'API réactive

## `reactive(target, options?)`

Crée un objet racine réactif. Renvoie un proxy qui émet des événements de changement lors de toute modification imbriquée.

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

La racine doit être un objet. Passer un tableau lève `Error('Root cannot be an array.')` ; les tableaux sont pris en charge comme propriétés imbriquées (`reactive({ items: [] })`).

### Options

`ReactiveOptions` est actuellement vide et réservé à de futures extensions. Pour écouter les changements, utiliser `ERO.on(state, '*', listener)` ; il n'existe pas d'option de callback `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` est la classe statique singleton fournissant l'API publique. Toutes les méthodes sont statiques.

```
import { ERO } from '@hxbl/data';
```

---

## Notations de chemin

Les chemins de valeur et les schémas d'événements partagent le même format point/crochet :

| Notation | Exemple | Utilisé par | Signification |
|----------|---------|---------|---------|
| Chemin pointé | `user.address.city` | tous | Accès à une propriété imbriquée |
| Indice de tableau | `items.[0].name` | tous | Un élément de tableau ; chaîner pour les tableaux imbriqués |
| Chemin relatif | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relatif à l'objet donné |
| Relatif pointé | `./city`, `../name`, `../../age` | idem | `./` descend depuis l'objet, `../` remonte vers son parent |
| Absolu | `/user.name` | idem | Depuis la racine ; seul le `/` initial est spécial, les segments utilisent toujours `.` |
| Joker global | `*` | `on`, `off`, `emit` | Chaque changement |
| Joker de sous-arbre | `user.*` | idem | Tout descendant de `user`, pas `user` lui-même |
| Joker intermédiaire | `items.*.name` | idem | `name` sur n'importe quel segment unique de `items` |
| Joker initial | `*.name` | idem | `name` sur n'importe quelle propriété racine |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Les jokers ne sont que des schémas pour `ERO.on` / `off` / `emit` ; `get`, `set`, `getValue`, `setValue` et `pathOf` traitent `*` comme un nom de segment littéral. `.` et `*` sont réservés, donc les noms de propriété contenant `.` ou égaux à `*` ne peuvent pas être adressés via la notation de chemin.

---

### `ERO.on(obj, path, listener)`

S'abonner aux changements à un chemin.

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

Un segment `*` suivi d'un autre segment correspond à exactement un segment (indices de tableau inclus), par exemple `items.*.name`. Un `*` final correspond à tout le sous-arbre, par exemple `user.*`. `.` et `*` sont des caractères réservés, donc les noms de propriété contenant `.` ou égaux à `*` ne peuvent pas être adressés comme segments de chemin littéraux.

Le callback reçoit le `ValueChangedEvent` complet.

---

### `ERO.off(obj, path, listener)`

Se désabonner.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Le chemin doit correspondre exactement à celui passé à `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Déclencher manuellement un événement de changement sans modifier l'objet.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Pour un élément de tableau, passer la chaîne d'indice nue (`'2'`, et non `'[2]'`) ; elle est enveloppée en interne sous la forme `[2]`.

Utile pour des schémas de mutation personnalisés ou une synchronisation d'état externe.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Construire l'événement de changement que `ERO.emit` déclencherait, sans le déclencher.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Aucun écouteur ne s'exécute et l'objet n'est pas modifié. `oldValue` / `newValue` sont les valeurs fournies, et non lues depuis l'objet.

---

### `ERO.isReactiveRoot(obj)`

Garde de type pour `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Garde de type pour tout objet réactif (racine ou imbriqué).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Obtenir l'objet réactif racine depuis n'importe quel descendant imbriqué.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Obtenir le parent. Renvoie `undefined` si obj est la racine.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Chemin absolu de la racine à cet objet.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segment de chemin du parent à cet objet.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Résoudre un chemin absolu. Prend en charge la traversée relative.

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

Obtenir une valeur. Fonctionne sur les objets bruts et réactifs. Pour les objets réactifs, prend en charge les chemins relatifs/absolus.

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

Définir une valeur. Déclenche des événements sur les objets réactifs. Crée automatiquement les chemins intermédiaires.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Avec des chemins relatifs :

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Définir sans déclencher d'événements. Fonctionne directement sur l'objet brut sous-jacent. `mode` utilise `mute-all` par défaut :

- `mute-all` (par défaut) : aucun événement de changement
- `mute-leaf` : seule la feuille est silencieuse ; la création des chemins intermédiaires se déclenche
- `loud` : émet tous les événements de changement, comme `ERO.setValue`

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

Déballer. Renvoie l'objet JavaScript brut sans proxies.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Créer un objet réactif factice qui journalise des erreurs à tout accès. Utile pour les tests ou les états de remplacement.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Comme `pathOf` mais renvoie `undefined` pour une entrée nulle/indéfinie (sans lever d'erreur).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` et `ERO.loosePathOf()` sont également disponibles sur la façade ; `loosePathOf` renvoie `undefined` au lieu de lever une erreur pour une entrée manquante.

---

## Erreurs et exceptions des écouteurs

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` lèvent une erreur pour une cible non réactive : `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` ou `Cannot expose a non-reactive object value.`
- Pendant la distribution, un écouteur qui lève une erreur est intercepté et signalé avec `console.error` ; les écouteurs suivants s'exécutent quand même.
- `set` / `setValue` suppriment une propriété d'objet lorsque le dernier segment de chemin reçoit `null` ou `undefined`. Pour un indice de tableau, l'emplacement est défini à `null` à la place.
- Les écritures de même valeur, la suppression d'une clé absente et le réglage de `length` à sa valeur actuelle sont silencieux (aucun événement).
- Assigner un objet réactif dans un autre objet réactif stocke sa cible déballée ; `reactive(existingReactive)` déballe d'abord. `indexOf` / `lastIndexOf` / `includes` sur des tableaux réactifs déballent automatiquement la valeur recherchée.
