# Radio

## Utilisation de base

Bouton radio unique lié à un champ de modèle.

`HxWithCheckRadio` ajoute la validation (voir [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | La 1re valeur = cochée, la 2e = décochée. Le 3e élément facultatif `(modelValue) => boolean` n’est appelé que lorsque la valeur du modèle n’est égale à aucune des deux premières |
| `allowUnchecked` | `boolean` | `false` | Autorise la désélection d’un bouton radio déjà coché ; s’applique au clic et au clavier |
| `text` | `ReactNode` | — | Texte du libellé à côté du bouton radio |
| `enterToSwitchValue` | `boolean` | `false` | La touche Entrée bascule |
| `spaceToSwitchValue` | `boolean` | `true` | La touche Espace bascule |
| `$visible` | `VisiblePropValue<T>` | `true` | Mêmes trois formes que `$disabled`, via `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Bloque le clic et le clavier et retire le contrôle de l’ordre de tabulation |
| `$change` | `ChangePropValue<T>` | — | Écouteur(s) invoqué(s) avec `(event, model, context)` lorsqu’un chemin surveillé change |

## Rendu et événements

Le contrôle effectue le rendu d’un `<span role="radio">` ARIA, et non d’un `<input>` natif. Le basculement appelle uniquement `ERO.setValue` et déclenche un nouveau rendu ; aucun événement natif `change` n’est donc émis : réagir via `$model` / `$field` ou `onClick` sur la racine.

## Configuration globale

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Autoriser la désélection

## Avec validation

La validation s’exécute au changement. Cliquer à nouveau sur le bouton radio coché pour le désélectionner.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
