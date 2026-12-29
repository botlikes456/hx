# ButtonBar

## Utilisation de base

Barre horizontale regroupant des boutons en sections leading (gauche) et tailing (droite). Étend `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Boutons à gauche |
| `tailing` | `ReactNode` | — | Boutons à droite |
| `gapX` | size token | `'xs'` | Espacement horizontal entre les boutons |
| `gapY` | size token | `'xs'` | Espacement vertical entre les boutons |
| `paddingX` | size token | `'lg'` | Padding horizontal |
| `paddingT` | size token | `'md'` | Padding supérieur |
| `paddingB` | size token | `'md'` | Padding inférieur |

Hérite de toutes les props `HxFlex` sauf `justifyContent` et `children`.

## Logique de justification

| état | `justify-content` |
|-------|-------------------|
| `leading` et `tailing` présents | `space-between` |
| `leading` seul | `start` |
| `tailing` seul | `end` |

La valeur est écrite dans `data-hx-justify-content` (`start` / `end`, et non `flex-start` / `flex-end`).

## HxCompactButtonBar

Identique à `HxButtonBar` mais avec `paddingX`, `paddingT` et `paddingB` tous définis à `'none'` ; `gapX` / `gapY` restent `'xs'`.

## Événements DOM natifs

Identiques à `HxFlex` : tous les événements `<div>` sont transmis, rarement nécessaires pour un conteneur de mise en page.

## Configuration globale

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Boutons groupés

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
