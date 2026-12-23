# ButtonBar

## Grundlegende Verwendung

Horizontale Leiste, die Buttons in führende (links) und nachgestellte (rechts) Bereiche gruppiert. Erweitert `HxFlex`.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Buttons auf der linken Seite |
| `tailing` | `ReactNode` | — | Buttons auf der rechten Seite |
| `gapX` | Größen-Token | `'xs'` | Horizontaler Abstand zwischen Buttons |
| `gapY` | Größen-Token | `'xs'` | Vertikaler Abstand zwischen Buttons |
| `paddingX` | Größen-Token | `'lg'` | Horizontales Padding |
| `paddingT` | Größen-Token | `'md'` | Padding oben |
| `paddingB` | Größen-Token | `'md'` | Padding unten |

Erbt alle `HxFlex`-Props außer `justifyContent` und `children`.

## Ausrichtungslogik

| Zustand | `justify-content` |
|-------|-------------------|
| Sowohl `leading` als auch `tailing` vorhanden | `space-between` |
| Nur `leading` | `start` |
| Nur `tailing` | `end` |

Der Wert wird als `data-hx-justify-content` geschrieben (`start` / `end`, nicht `flex-start` / `flex-end`).

## HxCompactButtonBar

Wie `HxButtonBar`, aber mit `paddingX`, `paddingT` und `paddingB` alle auf `'none'` gesetzt; `gapX` / `gapY` bleiben `'xs'`.

## Native DOM-Events

Wie bei `HxFlex`: alle `<div>`-Events werden durchgereicht, für einen Layout-Container selten nötig.

## Globale Konfiguration

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Gruppierte Buttons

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
