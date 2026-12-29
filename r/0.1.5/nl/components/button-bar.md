# ButtonBar

## Basisgebruik

Horizontale balk die knoppen groepeert in leading (links) en tailing (rechts). Breidt `HxFlex` uit.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Knoppen links |
| `tailing` | `ReactNode` | — | Knoppen rechts |
| `gapX` | size token | `'xs'` | Horizontale ruimte tussen knoppen |
| `gapY` | size token | `'xs'` | Verticale ruimte tussen knoppen |
| `paddingX` | size token | `'lg'` | Horizontale padding |
| `paddingT` | size token | `'md'` | Bovenste padding |
| `paddingB` | size token | `'md'` | Onderste padding |

Erft alle `HxFlex`-props behalve `justifyContent` en `children`.

## Uitlijningslogica

| Situatie | `justify-content` |
|-------|-------------------|
| Zowel `leading` als `tailing` aanwezig | `space-between` |
| Alleen `leading` | `start` |
| Alleen `tailing` | `end` |

De waarde wordt geschreven als `data-hx-justify-content` (`start` / `end`, niet `flex-start` / `flex-end`).

## HxCompactButtonBar

Zelfde als `HxButtonBar`, maar met `paddingX`, `paddingT` en `paddingB` allemaal op `'none'`; `gapX` / `gapY` blijven `'xs'`.

## Native DOM-events

Zelfde als `HxFlex`: alle `<div>`-events worden doorgegeven, zelden nodig voor een layoutcontainer.

## Globale configuratie

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Gegroepeerde knoppen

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
