# Pagination

## Utilisation de base

Contrôle de navigation entre pages avec sélecteur de taille de page facultatif.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Obligatoire.** Modèle réactif ; une copie normalisée interne pilote le rendu et les changements sont réécrits dedans (ou via `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle pour `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Tailles de page disponibles. Le `pageSize` courant est fusionné puis la liste est triée |
| `showPageSize` | `boolean` | `false` | N'a d'effet qu'avec une taille unique : affiche la taille en texte en lecture seule. Avec plusieurs tailles, le sélecteur est toujours rendu |
| `gapX` | `HxGap` | `'xs'` | Espacement horizontal entre les contrôles |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Convertit une forme de modèle non standard en données de pagination |
| `write` | `($model, data, context) => void` | — | Réécriture personnalisée (remplace l'écriture par défaut dans le modèle) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Texte ou clé i18n après le numéro de page, par exemple le `/` dans `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Texte ou clé i18n après le nombre de tailles de page, par exemple `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Texte ou clé i18n avant le nombre total d'éléments, par exemple `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Texte ou clé i18n après le nombre total d'éléments, par exemple `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Texte ou clé i18n entre le total et la taille de page, par exemple `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Affiche un indicateur rotatif sur le contrôle tant qu'un callback de changement est en cours (position `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback asynchrone au changement de page ; le changement est annulé si la promesse est rejetée |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback asynchrone au changement de taille de page ; le changement est annulé si la promesse est rejetée |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Déclenché une fois après l'application et la réécriture d'un changement de numéro de page / de taille ; les erreurs sont journalisées et n'annulent jamais le changement |

## Notes de rendu

Le bouton de page précédente est désactivé en page 1 ; le bouton de page suivante n'est pas rendu sur la dernière page. Le total des éléments est rendu avec le format de séparateur de milliers `nf0`.

## Callbacks de changement

`onPageNumberChange` / `onPageSizeChange` reçoivent un **instantané simple** des données de pagination internes comme `data`. Modifier `totalPages` / `totalItems` sur l'instantané dans le callback est la façon prise en charge de refléter le résultat du serveur — les champs modifiés sont automatiquement réécrits dans `$model` et le contrôle se redessine. Un callback de taille de page peut aussi réinitialiser `pageNumber` (par exemple revenir en page 1 après un changement de taille) ; modifier le champ qui a déclenché le changement lui-même n'a aucun effet. Lorsque la promesse retournée est rejetée, le champ déclencheur revient à sa valeur précédente dans le modèle interne et dans `$model`.

Tant qu'un callback est en cours, le contrôle bloque les interactions suivantes avec une superposition pleine taille (clics de souris inclus). La prop `loading` contrôle seulement la visibilité de l'indicateur rotatif pendant cette période — le blocage des interactions s'applique dans tous les modes. La saisie clavier sur un popup déjà ouvert n'est pas couverte par la superposition.

`onPageChanged` se déclenche après la résolution de `onPageNumberChange` / `onPageSizeChange` et la réécriture de l'instantané (éventuellement modifié) dans `$model`, une fois par interaction réussie. Contrairement aux deux autres callbacks, son rejet n'annule rien — le changement reste appliqué et l'erreur est journalisée dans la console. L'utiliser pour un travail de suivi qui ne doit pas bloquer le changement, comme le rafraîchissement du corps d'un tableau lié au même modèle de pagination (`HxTable` branche le rafraîchissement de son corps sur ce callback).

## Rendu conditionnel

- Les boutons précédent/suivant et la liste déroulante de numéro de page ne sont rendus que lorsque `totalPages > 1`.
- Le sélecteur de taille de page est rendu lorsque la liste fusionnée des tailles contient plus d'une entrée. Avec une seule entrée, `showPageSize` affiche à la place la taille en texte en lecture seule.
- Le libellé de virgule du total n'est rendu que lorsqu'un élément de taille de page existe.

## Modèle interne (`HxPaginationData`)

| Champ | Type | Description |
|-------|------|-------------|
| `pageSize` | `number` | Éléments par page |
| `pageNumber` | `number` | Page courante (base 1) |
| `totalPages` | `number` | Nombre total de pages |
| `totalItems` | `number` | Nombre total d'éléments |

> **Ne pas attacher d'écouteurs `ERO.on` aux champs de données de pagination.** Le composant synchronise son état de page interne et le modèle en plusieurs étapes à chaque changement, si bien que les écouteurs de champ recevraient plusieurs événements par interaction et observeraient des valeurs intermédiaires. Réagir aux changements de pagination via `onPageNumberChange` / `onPageSizeChange` — ils se déclenchent une fois par interaction, après l'écriture dans le modèle, et leur rejet provoque un retour à la valeur précédente.

## Utilitaire

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Configuration globale

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Sélecteur de taille de page

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
