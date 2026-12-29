# Concepts fondamentaux

## Objets réactifs

Un **objet réactif** est un objet JavaScript enveloppé dans un `Proxy`. Toute lecture/écriture de propriété est interceptée et suivie, ce qui permet une détection automatique des changements.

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

### Racine vs imbriqué

- **ReactiveRoot** — l'objet de premier niveau créé par `reactive()`. Dispose de l'API complète : déclencheurs d'événements, écouteurs de changement.
- **ReactiveObject** — tout objet ou tableau imbriqué. Délègue les opérations à sa racine.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identité du proxy

L'objet racine est une référence stable, mais **chaque lecture d'un objet ou tableau imbriqué renvoie un nouvel enveloppement proxy** :

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Les valeurs d'objet et de tableau ne sont donc jamais égales par référence d'une lecture à l'autre ; seules les valeurs primitives se comparent avec `===`. Ne jamais se fier à l'identité de référence pour des objets ou tableaux imbriqués — pas de comparaisons `===`, pas de clés `WeakMap`, pas de stockage d'un proxy imbriqué en espérant qu'une lecture ultérieure renvoie le même enveloppement. L'identité d'une valeur imbriquée est son **chemin sous forme de chaîne** (`user.address.city`, `items.[0]`), et non sa référence d'objet.

Pour déterminer si deux valeurs imbriquées sont le **même objet**, déballer les deux et comparer — la référence de la cible brute **est** stable :

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` répond aussi à la question « même objet », **à condition que les deux valeurs proviennent de la même racine** — au sein d'une racine, un chemin correspond exactement à une valeur. Entre racines, des chemins identiques n'ont pas de sens — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` vaut `true` pour deux objets complètement différents. Pour comparer entre racines, comparer aussi les racines (la racine elle-même est une référence stable) :

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

La référence brute stable est aussi exactement pourquoi et quand `revoke` est nécessaire (section suivante) : l'utiliser chaque fois qu'un objet égal par référence est requis — clés `WeakMap`, caches de mémoïsation, déduplication, ou transmission de données à du code non réactif. Le compromis : l'objet déballé est détaché du système d'événements, donc les écritures sur celui-ci n'émettent plus d'événements — révoquer pour comparer et pour quitter le monde réactif, pas pour muter des données que l'on souhaite encore suivre.

### Révocation

Déballer un objet réactif vers du JavaScript brut :

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Événements de changement

Chaque modification qui change réellement une valeur stockée émet un `ValueChangedEvent` avec le contexte complet. Les écritures de même valeur, la suppression d'une clé absente et le réglage de `length` d'un tableau à sa valeur actuelle sont silencieux :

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

### Règles de correspondance des chemins

Quatre modes d'écoute :

| Schéma | Correspond à |
|---------|---------|
| `*` | Tout dans l'arbre réactif entier |
| `path.*` | Tout descendant de `path` (mais pas le remplacement de `path` lui-même) |
| `a.*.b` | `b` sur n'importe quel segment unique de `a` |
| `path` | Correspondance exacte uniquement |

Un segment `*` correspond à exactement un segment (y compris les indices de tableau) lorsqu'il est suivi d'un autre segment, et correspond à tout le sous-arbre lorsqu'il est le dernier segment. Il n'existe pas de schéma récursif `**`.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

Le `*` au milieu de `items.*.name` correspond à n'importe quel élément de tableau, donc il se déclenche pour `items.[0].name`, `items.[1].name`, etc. Noter que `items.*` (en fin) désigne tout le sous-arbre, tandis que `items.*.name` désigne un segment plus `name`.

`.` et `*` sont des caractères réservés : un nom de propriété contenant `.` est découpé en plusieurs segments de chemin, et une propriété nommée `*` est traitée comme un joker, donc aucune des deux ne peut être adressée comme propriété littérale via la notation de chemin.

Une propriété littéralement nommée `*` émet quand même des événements : son changement est transmis une fois aux écouteurs à joker (la distribution déduplique les branches segment exact et joker).

### Changements de tableau

Les mutations de tableau (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) sont automatiquement détectées :

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Une méthode de mutation déclenche UN événement au niveau du tableau dont `pathToRoot` est `items`. `oldValue` est une copie superficielle prise au moment du changement — le seul moyen de capturer l'aspect du tableau avant une mutation sur place — tandis que `newValue` est une **référence vivante au tableau actuel** : c'est la valeur qui serait lue maintenant, donc les mutations ultérieures s'y reflètent. Faire un instantané de `event.newValue` soi-même (par exemple `slice()`) lorsqu'il faut conserver un état historique. L'événement `length` dupliqué est supprimé. Un joker final tel que `items.*` nécessite un segment enfant, donc il ne reçoit **pas** ces événements au niveau du tableau — écouter plutôt `items`. L'affectation directe d'un indice se déclenche à `items.[index]`. Définir `items.length = n` déclenche un unique événement au niveau du tableau avec le même contrat de copie `oldValue` / référence vivante `newValue`.

## ValueChangedEvent en détail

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

## Modes de silence

Contrôler si les événements de changement se déclenchent :

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Mode | Comportement |
|------|----------|
| `loud` | Tous les événements se déclenchent normalement ; le passer explicitement, puisque `setValueSilent` utilise `mute-all` par défaut |
| `mute-all` | Aucun événement ne se déclenche pour toute l'opération |
| `mute-leaf` | Seule la dernière écriture est silencieuse ; la création des chemins intermédiaires se déclenche toujours |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
