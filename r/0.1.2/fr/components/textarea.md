# Textarea

## Utilisation de base

Champ de saisie de texte multiligne. Effectue le rendu d’un `<textarea>`.

`HxWithCheckTextarea` ajoute la validation (voir [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `selectAll` | `boolean` | `true` | Sélectionne tout le texte au focus |
| `autoRows` | `boolean \| number` | — | Croissance automatique pour s’adapter au contenu. `true` croît sans limite ; un nombre plafonne la hauteur à ce nombre de lignes et ne prend effet que s’il est supérieur à `rows` (sinon la croissance automatique est désactivée). Un `max-height` CSS s’applique toujours en mode `true` |
| `rows` | `number` | `5` | Nombre initial de lignes visibles. Non borné par instance ; la valeur globale par défaut est bornée à au moins `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Comportement de redimensionnement par l’utilisateur ; `dir-x` est horizontal, `dir-y` est vertical |
| `placeholder` | `ReactNode` | — | Superposition de placeholder rendue à l’intérieur du cadre, et non via l’attribut natif `placeholder`. Affichée également dans les états désactivé et lecture seule lorsque la valeur est vide |
| `charLimit` | `number` | — | Affiche un compteur `<count> / <limit>` à côté de la zone de texte. Affichage uniquement, la saisie n’est pas tronquée. Masqué lorsque le champ est désactivé ou en lecture seule |
| `$domBox` | HTML attributes | — | Attributs supplémentaires sur le `<div>` enveloppe |
| `emitChangeOnBlur` | `boolean` | `false` | Le modèle est écrit silencieusement à chaque changement ; l’événement de changement est déclenché au blur ou sur Entrée |
| `emitChangeDelay` | `number` | `150` | Lorsque `emitChangeOnBlur` vaut `false`, délai avant l’émission de l’événement de changement. Les valeurs négatives sont ramenées à 0 |

`name` prend par défaut le chemin du modèle lorsqu’il est omis.

## Événements DOM natifs

**Couramment utilisés** : `onFocus`, `onBlur`, `onKeyDown` (par exemple Ctrl+Entrée pour valider).

**Disponibles mais généralement inutiles** : `onChange`, `onInput` — les changements de valeur sont gérés par la liaison réactive `$model`/`$field`.

**Disponibles si nécessaire** : `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (événements IME gérés en interne), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Attributs natifs exclus** : `disabled` (utiliser `$disabled`), `value`, `placeholder` (utiliser la prop `placeholder` du composant), `readOnly` (utiliser `$readonly`), `rows` (utiliser la prop `rows` du composant), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Tous les autres attributs standard de `<textarea>` (notamment `autoFocus`, `spellCheck`) sont transmis.

## Configuration globale

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Croissance automatique

## Avec validation

La validation s’exécute au changement. Supprimer suffisamment de texte pour descendre sous 10 caractères.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
