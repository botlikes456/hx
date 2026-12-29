# Tooltip

## Grundlegende Verwendung

Ein Zubehör — keine eigenständige Komponente — das jede Komponente mit gemeinsamen Props über die gemeinsame `tooltip`-Prop anhängen kann. Unterstützt 12 Platzierungspositionen, Viewport-bewusstes Umklappen und RTL-Spiegelung. Wird in einem Portal durch `HxTooltipProvider` gerendert, den `HxRoot` bereits enthält.

## Verwendung

Jede Komponente mit gemeinsamen Props kann eine `tooltip`-Prop anhängen; `usePropsToDomExpose` verdrahtet automatisch `onMouseEnter` / `onMouseLeave`. Es gibt keine fokusbasierte Tooltip-Verdrahtung.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` akzeptiert eine Zeichenfolge, ein beliebiges `ReactNode` oder ein Optionsobjekt. Objektfelder: `content` (erforderlich), `position`, `zIndex`, `showDelay`, `hideDelay`. Die Verzögerungen sind Überschreibungen pro Instanz; `showDelay` wird auf mindestens 100 ms begrenzt. Ein angezeigter Tooltip blendet sich nach `hideDelay` (Standard 5 s) automatisch aus und bei jedem Scrollen oder Resize eines Vorfahren.

## Positionen

`HxTooltipPosition` — 12 Platzierungen:

| Familie | Positionen |
|--------|-----------|
| Oben | `top` `top-left` `top-right` |
| Unten | `bottom` `bottom-left` `bottom-right` |
| Links | `left` `left-top` `left-bottom` |
| Rechts | `right` `right-top` `right-bottom` |

Wenn an der angeforderten Position kein Platz ist, klappt der Tooltip einmal auf die Gegenseite um (`top`↔`bottom`, `left`↔`right`); passt keine von beiden, bleibt er an der angeforderten Position. Oben-/Unten-Varianten prüfen nur den vertikalen Platz und Links-/Rechts-Varianten nur den horizontalen Platz.

## Kontext-API

Komponenten, die volle Kontrolle benötigen, können den Tooltip-Kontext verwenden (bereitgestellt von `HxTooltipProvider` oder verschachtelt in `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

Der Kontext stellt außerdem generisches `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` bereit, plus `onShow` / `offShow` und `onHide` / `offHide` zum Beobachten des Tooltip-Lebenszyklus.

## Konfiguration

`configHxTooltip` passt die globalen Standardwerte an:

| Einstellung | Standard | Hinweise |
|---------|---------|-------|
| `zIndex` | `1500` | min. 15 |
| `showDelay` | `300` | ms, min. 100 |
| `hideDelay` | `5000` | ms, min. 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | Design-System-Padding-Tokens |
| `arrowSize` | `8` | px, min. 0 |
| `minTriggerSize` | `40` | px, min. 0; führt schulterausgerichtete Pfeile |
| `animationGapSize` | `16` | px, min. 0; Abstand in der „ready/located“-Bewegung |
| `gapToEdge` | `0` | px, min. 0; Mindestabstand zum Viewport-Rand |

## Platzierung

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
