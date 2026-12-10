# Checkbox

## Utilisation de base

Case à cocher unique liée à un champ de modèle. La valeur est comparée à une paire de valeurs configurable.

`HxWithCheckCheckbox` ajoute la validation (voir [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | La 1re valeur = cochée, la 2e = décochée. Le 3e élément facultatif `(modelValue) => boolean` n’est appelé que lorsque la valeur du modèle n’est égale à aucune des deux premières |
| `text` | `ReactNode` | — | Texte du libellé affiché à côté de la case à cocher |
| `enterToSwitchValue` | `boolean` | `false` | La touche Entrée bascule la valeur |
| `spaceToSwitchValue` | `boolean` | `true` | La touche Espace bascule la valeur |

## Rendu et événements

Le contrôle effectue le rendu d’un `<span role="checkbox">` ARIA, et non d’un `<input>` natif ; le basculement appelle `ERO.setValue` et déclenche un nouveau rendu. Par conséquent, aucun événement natif `change` n’est émis : réagir via `$model` / `$field` ou `onClick` sur la racine.

`$disabled` bloque le clic et le clavier et retire le contrôle de l’ordre de tabulation. `$visible` est disponible via `HxEditSingleFieldProps`.

Tous les événements standard de `<div>` sont transmis — couramment utilisés : `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Configuration globale

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Paire de valeurs personnalisée

## Avec validation

La validation s’exécute au changement. Décocher la case.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
