# Tooltip

## Basisgebruik

Een accessoire — geen zelfstandige component — dat elke component die algemene props accepteert kan koppelen via de gedeelde prop `tooltip`. Ondersteunt 12 plaatsingsposities, viewportbewuste omslag en RTL-spiegeling. Gerenderd in een portaal door `HxTooltipProvider`, die `HxRoot` al bevat.

## Gebruik

Elke component die algemene props accepteert, kan een `tooltip`-prop koppelen; `usePropsToDomExpose` koppelt `onMouseEnter` / `onMouseLeave` automatisch. Er is geen op focus gebaseerde tooltipkoppeling.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` accepteert een string, een willekeurige `ReactNode` of een optieobject. Objectvelden: `content` (vereist), `position`, `zIndex`, `showDelay`, `hideDelay`. De vertragingen zijn overschrijvingen per instantie; `showDelay` wordt afgekapt op minstens 100 ms. Een getoonde tooltip verbergt zichzelf automatisch na `hideDelay` (standaard 5 s), en bij elk scrollen of resizen van een voorouder.

## Posities

`HxTooltipPosition` — 12 plaatsingen:

| Familie | Posities |
|--------|-----------|
| Boven | `top` `top-left` `top-right` |
| Onder | `bottom` `bottom-left` `bottom-right` |
| Links | `left` `left-top` `left-bottom` |
| Rechts | `right` `right-top` `right-bottom` |

Als de gevraagde positie geen ruimte heeft, klapt de tooltip één keer om naar de tegenoverliggende positie (`top`↔`bottom`, `left`↔`right`); wanneer geen van beide past, blijft hij op de gevraagde positie. Varianten boven/onder controleren alleen verticale ruimte, en varianten links/rechts alleen horizontale ruimte.

## Context-API

Componenten die volledige controle nodig hebben, kunnen de tooltipcontext gebruiken (geleverd door `HxTooltipProvider` of genest in `HxRoot`).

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

De context biedt ook de generieke `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`, plus `onShow` / `offShow` en `onHide` / `offHide` om de tooltiplifecycle te observeren.

## Configuratie

`configHxTooltip` past de globale standaarden aan:

| Instelling | Standaard | Opmerkingen |
|---------|---------|-------|
| `zIndex` | `1500` | min 15 |
| `showDelay` | `300` | ms, min 100 |
| `hideDelay` | `5000` | ms, min 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | design-system-paddingtokens |
| `arrowSize` | `8` | px, min 0 |
| `minTriggerSize` | `40` | px, min 0; stuurt pijlen uitgelijnd op de schouder |
| `animationGapSize` | `16` | px, min 0; ruimte in de ready/located-beweging |
| `gapToEdge` | `0` | px, min 0; minimale afstand tot de rand van de viewport |

## Plaatsing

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
