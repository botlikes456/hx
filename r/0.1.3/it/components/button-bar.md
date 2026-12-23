# ButtonBar

## Utilizzo base

Barra orizzontale che raggruppa i bottoni in sezioni iniziale (sinistra) e finale (destra). Estende `HxFlex`.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Bottoni a sinistra |
| `tailing` | `ReactNode` | — | Bottoni a destra |
| `gapX` | token di dimensione | `'xs'` | Spazio orizzontale tra i bottoni |
| `gapY` | token di dimensione | `'xs'` | Spazio verticale tra i bottoni |
| `paddingX` | token di dimensione | `'lg'` | Padding orizzontale |
| `paddingT` | token di dimensione | `'md'` | Padding superiore |
| `paddingB` | token di dimensione | `'md'` | Padding inferiore |

Eredita tutte le prop di `HxFlex` tranne `justifyContent` e `children`.

## Logica di giustificazione

| Stato | `justify-content` |
|-------|-------------------|
| Sia `leading` sia `tailing` presenti | `space-between` |
| Solo `leading` | `start` |
| Solo `tailing` | `end` |

Il valore viene scritto come `data-hx-justify-content` (`start` / `end`, non `flex-start` / `flex-end`).

## HxCompactButtonBar

Uguale a `HxButtonBar` ma con `paddingX`, `paddingT` e `paddingB` impostati tutti a `'none'`; `gapX` / `gapY` restano `'xs'`.

## Eventi DOM nativi

Come `HxFlex`: tutti gli eventi di `<div>` vengono inoltrati, raramente necessari per un contenitore di layout.

## Configurazione globale

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Bottoni raggruppati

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
