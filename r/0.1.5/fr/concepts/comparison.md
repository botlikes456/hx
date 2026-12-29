# Comparaison

HX n'est pas un remplacement direct d'une bibliothèque de composants contrôlés. La différence est plus facile à voir en trois couches : par rapport aux bibliothèques de composants en général, par rapport aux bibliothèques React spécifiquement, et par rapport aux bibliothèques Vue/Angular dont les frameworks fournissent déjà la réactivité.

## Différences avec les bibliothèques de composants générales

La plupart des bibliothèques de composants sont des collections de widgets : chaque composant reçoit des props et émet des événements, et l'application décide où réside l'état et comment il circule entre les composants. HX prend position sur cette question — elle fournit une couche de données avec les composants et fait de la liaison une partie de l'API des composants.

| Préoccupation | Bibliothèques de composants en général | HX |
|---------|-------------------------------|----|
| Propriété de l'état | Responsabilité de l'application ; les composants sont majoritairement sans état | `@hxbl/data` fait partie de la même famille de paquets que les composants |
| Liaison de données | Props et événements ; la liaison bidirectionnelle est laissée à l'application ou à une bibliothèque de formulaires | `$model` + `$field` sur le composant lui-même |
| Synchronisation entre composants | L'application transmet les données vers le bas ou introduit un store partagé | Le modèle émet des événements de changement au niveau du chemin ; chaque composant abonné à ce chemin se met à jour |
| Styles | Variable : CSS/SCSS, noms de classes, CSS-in-JS | Attributs `data-hx-*` et propriétés personnalisées CSS dans une couche en cascade |
| Runtime supplémentaire | Souvent un runtime de styles et/ou une bibliothèque de formulaires | Aucun runtime CSS-in-JS, aucune bibliothèque de formulaires |
| Opinion | Laisse généralement le choix de la gestion d'état | Impose le modèle et le style de liaison |

La synchronisation entre composants n'est pas une fonctionnalité distincte superposée à la liaison ; elle découle du système d'événements du modèle. Une écriture via le proxy émet un événement de changement portant le chemin, l'ancienne valeur et la nouvelle valeur. Chaque composant abonné à ce chemin — ou à un chemin générique correspondant — reçoit l'événement et se met à jour, où qu'il se trouve dans l'arbre React :

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Aucun contexte partagé, bus d'événements ni re-rendu du parent n'est impliqué. C'est la pièce qu'une bibliothèque de composants générale laisse à l'application : elle définit où une valeur est stockée, mais pas comment le reste de l'interface est informé du changement.

La conséquence est une bibliothèque plus étroite et plus prescriptive. Les contrôles, libellés, tableaux et sélecteurs restent cohérents sans effort, mais l'application adopte le système de modèle au lieu de brancher HX dans un conteneur d'état arbitraire.

## Différences avec les bibliothèques de composants React

Les bibliothèques de composants React suivent généralement la convention des composants contrôlés : un composant reçoit `value` et appelle `onChange`, et l'application stocke la valeur dans l'état React ou un store. HX remplace ce contrat par un modèle proxy mutable.

| Préoccupation | Bibliothèques de composants React typiques | HX |
|---------|-----------------------------------|----|
| Valeur du champ | `value` + `onChange` par champ | `$model` + `$field` ; le composant lit et écrit le modèle |
| Propriété de l'état | Remonté dans l'état React, souvent dupliqué dans une bibliothèque de formulaires et un cache serveur | Un objet réactif ; chaque composant lié le partage |
| Mises à jour | Une écriture d'état re-rend le sous-arbre du composant propriétaire | Abonnements au niveau du chemin ; seuls les composants liés au chemin modifié se mettent à jour |
| Champs liés | Les gestionnaires lisent et mettent à jour d'autres tranches d'état | Tout composant peut lire n'importe quel chemin à tout moment |
| Formulaires | Formik, React Hook Form ou des gestionnaires écrits à la main sont couramment ajoutés | `HxWithCheck` et les API de contexte de formulaire sont intégrés |
| Styles | CSS-in-JS ou noms de classes générés sont courants | Attributs `data-hx-*` et propriétés personnalisées CSS |
| Couplage | Le paquet d'interface est indépendant de toute bibliothèque d'état | Les composants sont conçus autour de `@hxbl/data` |

Le modèle de rendu de React reste inchangé : le modèle n'est pas un état React, et React ne le suit pas automatiquement. Les composants s'abonnent aux chemins qu'ils utilisent avec `ERO.on` et se mettent à jour lorsque ces chemins changent. Le modèle mental React le plus proche est le store mutable d'une bibliothèque de formulaires — mais le même modèle soutient aussi les tableaux, sélecteurs, panneaux et libellés simples, pas seulement la soumission de formulaires.

## Différences avec les bibliothèques Vue et Angular

Vue et Angular fournissent déjà la réactivité au niveau du framework, et leurs bibliothèques de composants s'appuient dessus. HX apporte une idée comparable à React, mais sous forme de modèle explicite adressé par chemin plutôt que de partie implicite du système de rendu.

| Préoccupation | Bibliothèques de composants Vue / Angular | HX |
|---------|-----------------------------------|----|
| Source de réactivité | Vue : `reactive()` / `ref()` ; Angular : observables RxJS, contrôles de formulaire et signaux | Un modèle proxy issu de `@hxbl/data` avec des événements de changement basés sur les chemins |
| Syntaxe de liaison | Vue : `v-model` ; Angular : `[(ngModel)]` ou `formControlName` | `$model` + `$field` avec un chemin sous forme de chaîne |
| Suivi des mises à jour | Vue suit les dépendances pendant le rendu ; Angular utilise la détection de changement, les observables ou les signaux | Les composants s'abonnent explicitement aux chemins avec `ERO.on` ; l'état React n'est pas impliqué |
| Validation | Modules de formulaire du framework ou validateurs tiers | `HxWithCheck` et API de contexte de formulaire, séparés du modèle |
| Couplage au framework | Lié au runtime du framework (compilateur de templates, DI, détection de changement) | La couche de données est agnostique du framework ; les composants sont réservés à React |

Un développeur Vue reconnaîtra le modèle basé sur un proxy, mais HX ne suit pas automatiquement les dépendances pendant le rendu : un composant doit s'abonner aux chemins qu'il affiche. Un développeur Angular venant des formulaires réactifs reconnaîtra les chemins explicites et la séparation entre modèle et validation, mais il n'y a pas d'objet `FormGroup`, de pipeline d'observables ni d'injection de dépendances à apprendre.

Le fil conducteur : Vue et Angular font de la réactivité une primitive du framework ; HX la conditionne en une couche de données explicite dans laquelle les composants React s'engagent, un chemin à la fois.
