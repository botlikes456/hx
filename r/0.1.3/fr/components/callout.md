# Callout

## Utilisation de base

Message d'alerte en ligne avec icône et texte.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, ou élément d'icône personnalisé |
| `message` | `ReactNode` | — | Contenu du message |

`HxCalloutProps` étend `HxFlexProps` (sauf `direction`, `wrap` et `children`), donc `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, les props de cellule flex/grid et le pass-through d'attributs de données sont tous acceptés. `configHxCallout` fournit les valeurs par défaut de `border`, `borderRadius` et de l'espacement.

## Correspondances de kind

| `kind` | Icône | Couleur |
|--------|------|-------|
| `'info'` | `Info` | bleu |
| `'success'` | `Success` | vert |
| `'question'` | `Question` | primaire (bleu) |
| `'warn'` | `Exclamation` | jaune |
| `'error'` | `Error` | rouge |

## Événements DOM natifs

Tous les événements `<div>` standard sont transmis. Callout est un élément purement d'affichage — il a rarement besoin d'écouteurs d'événements en pratique.

## Configuration globale

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Kind question

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
