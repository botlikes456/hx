# @hxbl/data

Gestion de données réactives basée sur un proxy pour TypeScript. Zéro dépendance, tree-shakeable, sûreté de typage complète.

## Fonctionnalités principales

- **Réactivité imbriquée** — les objets et tableaux sont automatiquement enveloppés dans des proxies
- **Suivi des changements par chemin** — s'abonner aux changements à n'importe quelle profondeur avec des chemins en notation pointée
- **Écoute par joker** — correspondre à tous les changements (`*`), à un sous-arbre (`user.*`), ou à n'importe quel segment unique (`items.*.name`)
- **Navigation dans la hiérarchie** — remonter/descendre l'arbre réactif : parent, racine, résolution de chemin
- **Révocation** — déballer les objets réactifs vers du JavaScript brut
- **Utilitaires de chemin typés** — `get`/`set` profonds sûrs avec inférence de type complète

## Installation

```bash
pnpm add @hxbl/data
```

## Exemple rapide

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Tableau de l'API

| Catégorie | API | Description |
|----------|-----|-------------|
| Création | `reactive()` | Créer un objet racine réactif (les tableaux doivent être imbriqués, pas racines) |
| Écoute | `ERO.on()` | S'abonner aux changements |
| | `ERO.off()` | Se désabonner |
| | `ERO.emit()` | Déclencher manuellement un événement de changement |
| | `ERO.changeEventOf()` | Construire un événement de changement sans l'émettre |
| Inspection | `ERO.isReactiveRoot()` | Vérifier si l'objet est une racine réactive |
| | `ERO.isReactiveObject()` | Vérifier si l'objet est réactif |
| Navigation | `ERO.rootOf()` | Obtenir la racine depuis n'importe quel objet imbriqué |
| | `ERO.parentOf()` | Obtenir le parent |
| | `ERO.pathOf()` | Résoudre le chemin vers/depuis n'importe quel nœud |
| | `ERO.pathToRoot()` | Obtenir le chemin absolu depuis la racine |
| | `ERO.pathToParent()` | Obtenir le segment de chemin depuis le parent |
| | `ERO.loosePathOf()` | Comme `pathOf`, mais renvoie `undefined` pour une entrée nulle |
| Accès aux valeurs | `ERO.getValue()` | Obtenir la valeur au chemin (brute ou réactive) |
| | `ERO.setValue()` | Définir la valeur au chemin (déclenche des événements) |
| | `ERO.setValueSilent()` | Définir la valeur sans événements |
| Révocation | `ERO.revoke()` | Déballer le réactif → objet brut |
| Utilitaires | `ERO.fake()` | Créer un objet réactif factice |
| | `get()` / `set()` | Traversée de chemin de bas niveau |
| | `parsePath()` | Analyser `"a.b.[0].c"` en segments |
| | `EventEmitter` | Pub/sub autonome |
