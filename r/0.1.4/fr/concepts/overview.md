# Pourquoi les données réactives

Les composants HX ne suivent pas le schéma des composants contrôlés. Un contrôle de formulaire n'est pas piloté par une prop `value` plus un callback `onChange` ; il se lie directement à un modèle mutable basé sur un proxy issu de [`@hxbl/data`](/data/overview). Le modèle est l'unique source de vérité, partagée par chaque composant qui le référence.

C'est la principale différence architecturale entre HX et la plupart des bibliothèques de composants React, et elle façonne la manière d'écrire les applications utilisant HX.

## La référence des composants contrôlés

Avec une bibliothèque de composants contrôlés, l'application possède l'état du formulaire dans l'état React. Chaque champ nécessite une valeur et un gestionnaire de changement, et les champs liés nécessitent des gestionnaires qui se lisent et se mettent à jour mutuellement :

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Les mêmes données doivent souvent être remontées vers un parent, transmises à nouveau vers le bas, copiées dans une bibliothèque de formulaires et maintenues en synchronisation avec un cache serveur. Chaque copie est un endroit supplémentaire où la valeur peut diverger.

## L'alternative réactive

Avec HX, l'application possède un objet réactif. Les composants le lisent et l'écrivent par chemin :

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Il n'y a aucun gestionnaire de changement à écrire, aucune propagation d'objet à chaque frappe, et aucune seconde copie des valeurs des champs. La saisie dans l'un ou l'autre champ de saisie met à jour le modèle ; tout autre élément lié au même chemin voit la nouvelle valeur. La logique métier peut lire `user.name` directement, à tout moment, sans demander à React l'état actuel.

Le compromis est délibéré : le modèle vit en dehors du cycle de rendu de React. Le muter ne re-rend pas l'arbre à lui seul — les composants s'abonnent aux chemins qui les intéressent, comme décrit dans [Liaison de modèle](/concepts/model-binding).
