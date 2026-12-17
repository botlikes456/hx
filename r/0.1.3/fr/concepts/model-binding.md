# Liaison de modèle

Le modèle provient de [`@hxbl/data`](/data/overview) ; les composants s'y lient au moyen de deux props, `$model` et `$field`. Cette page couvre ce qu'est le modèle et les règles de liaison partagées par tous les composants.

## Ce qu'est un modèle réactif

`reactive()` enveloppe un objet brut dans un `Proxy`. Les lectures et écritures sont interceptées, les objets imbriqués sont enveloppés à l'accès, et chaque changement émet un événement portant l'ancienne valeur, la nouvelle valeur et le chemin depuis la racine :

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

L'objet racine doit être un objet ; les tableaux sont pris en charge comme propriétés imbriquées, et non comme racine. Les chemins adressent l'arbre avec la notation pointée (`user.name`, `items.[0].name`) et pilotent à la fois l'accès aux valeurs (`ERO.getValue` / `ERO.setValue`) et les abonnements (`ERO.on`). Voir la [vue d'ensemble de `@hxbl/data`](/data/overview) pour l'API complète de la couche de données.

## Comment les composants utilisent les données réactives

### Le schéma `$model` / `$field`

Chaque composant compatible avec les formulaires accepte :

- `$model` — un objet réactif (`HxObject<T>`).
- `$field` — un chemin dans cet objet (`ModelPath<T> | HxDataPath`).

Le composant lit avec `ERO.getValue(model, field)` et écrit avec `ERO.setValue(model, field, value)`, ou avec `ERO.setValueSilent()` lorsque l'écriture ne doit pas émettre d'événements de changement (par exemple, le debounce d'un champ de saisie).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Propagation automatique du modèle

`$model` est propagé aux descendants via `DOMUtils.interposeToChildren()`. Le déclarer une fois sur un conteneur et ses enfants peuvent se lier avec `$field` seul :

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Si aucun ancêtre ne fournit `$model`, un enfant lié reçoit `undefined` et lève une erreur lorsqu'il lit le champ. C'est intentionnel : un contrôle doté d'un `$field` mais sans modèle n'a aucune valeur à afficher ni à écrire, de sorte que la mauvaise configuration apparaît immédiatement au lieu de rendre un champ de saisie vide. Un `$field` qui se résout à `null` est différent — le conteneur matérialise `{}` à cet emplacement et l'enfant reste lié.

### Formes des chemins de champ

`$field` utilise la même notation que `@hxbl/data`, résolue par rapport au `$model` du composant :

| Forme | Exemple | Signification |
|------|---------|---------|
| Chemin pointé | `user.name` | Relatif à `$model` |
| Relatif pointé | `./name`, `../name` | Descendre depuis / remonter depuis `$model` |
| Absolu | `/user.name` | Depuis la racine réactive ; les segments utilisent toujours `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Les trois lient le même champ. Les jokers (`*`) sont uniquement des schémas d'événements ; ils ne sont pas acceptés dans `$field`.

### Props d'état réactives

`$visible`, `$disabled` et `$readonly` acceptent trois formes :

- `boolean` — une constante.
- `(model) => boolean` — évalué au montage et lorsque son identité change ; il n'est pas réévalué lors des changements du modèle, il convient donc aux valeurs qui restent statiques pendant la durée de vie du rendu du parent.
- `{on, handle, default}` — un moniteur. `on` est un chemin de modèle ou un tableau de chemins, `handle(event, model, context)` s'exécute lorsque l'un d'eux change, et `default` fournit la valeur initiale. `$visible` vaut `true` par défaut ; `$disabled` et `$readonly` valent `false` par défaut.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

La valeur initiale vient de `default` ; `handle` n'est pas exécuté pour la dériver. Un gestionnaire de moniteur doit traiter le modèle comme étant en lecture seule.

### Abonnements à granularité fine

Les composants s'abonnent aux chemins qu'ils utilisent réellement, via `ERO.on`. `useDataMonitor` traduit les props d'état ci-dessus en abonnements sur leurs chemins déclarés et appelle `forceUpdate()` uniquement lorsque `visible` / `disabled` / `readonly` change réellement, ou lorsqu'un gestionnaire `$change` demande un repaint. Les liaisons de valeur s'abonnent directement à leur chemin `$field` — `HxLabel`, par exemple, enregistre un écouteur sur le chemin lié afin que les écritures externes au modèle rafraîchissent le texte.

Une mutation réveille donc les composants liés à ce chemin, et non l'arbre React entier. C'est pourquoi un grand modèle peut être partagé par de nombreux composants sans transformer chaque frappe en rendu de tout l'arbre. Le coût est que le modèle n'est pas un état React : React ne remarquera pas une mutation directe à moins qu'un composant y soit abonné.
