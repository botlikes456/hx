# Button

## Utilisation de base

Effectue le rendu d’un `<button type="button">`. Déclencheur d’action principal dans les formulaires et les dialogues.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenu du libellé du bouton |
| `color` | `HxColor` | `'primary'` | Palette de couleurs |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Style visuel |
| `uppercase` | `boolean` | `true` | `text-transform: uppercase` en CSS. Lorsque le texte provient de `$field`, la mise en majuscules est désactivée, sauf si `valueUseI18N` est défini |
| `valueUseI18N` | `boolean` | `false` | Applique la traduction i18n à la valeur du champ de modèle lorsque `$field` est défini. Sans effet lorsque `text` est utilisé |
| `$model` | `HxObject<T>` | — | Modèle réactif pour la liaison de valeur et d’état désactivé |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Lorsqu’il est défini, le texte du bouton est lu depuis ce champ de modèle et `text` est ignoré ; `uppercase` est désactivé, sauf si `valueUseI18N` est défini |
| `$visible` | `VisiblePropValue<T>` | `true` | Mêmes trois formes que `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Booléen, fonction évaluée au montage ou au nouveau rendu du parent, ou moniteur `{on, handle}` pour un état piloté par le modèle |
| `$change` | `ChangePropValue<T>` | — | Écouteur(s) invoqué(s) avec `(event, model, context)` lorsqu’un chemin surveillé change |

## Événements DOM natifs

`onClick` est l’événement principal de Button. Tous les autres événements standard de `<button>` sont transmis, mais rarement nécessaires :

`onClick` est protégé par le mécanisme d'événements répétés (AEMT) : tant qu'un gestionnaire est en cours, un second `click` sur le même bouton est ignoré. Un gestionnaire synchrone libère la garde à son retour ; un gestionnaire qui renvoie une promesse la conserve jusqu'à ce qu'elle se règle. Voir [Utilities](/components/utilities#repeated-event-guard) pour les règles de la garde.

**Couramment utilisés** : `onClick`.

**Disponibles mais généralement inutiles** (le composant les gère en interne) : la valeur et l’état désactivé via `$model`/`$disabled`.

**Disponibles si nécessaire** : `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Attributs natifs exclus** : `disabled` (utiliser `$disabled`), `type` (fixé à `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Tous les autres attributs standard de `<button>` (notamment `autoFocus`, `form`, `name`) sont transmis.

## Configuration globale

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## État réactif

## Tous les styles

Toutes les combinaisons `color` × `variant`. Les boutons sont en majuscules par défaut (prop `uppercase`) ; `link` ignore le remplissage et se comporte comme du texte en ligne.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
