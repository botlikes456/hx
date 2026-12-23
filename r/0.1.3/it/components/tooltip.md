# Tooltip

## Utilizzo base

Un accessorio — non un componente autonomo — che qualsiasi componente che accetta prop comuni può collegare tramite la prop condivisa `tooltip`. Supporta 12 posizioni di posizionamento, il ribaltamento consapevole della viewport e il mirroring RTL. Renderizzato in un portale da `HxTooltipProvider`, che `HxRoot` già include.

## Uso

Qualsiasi componente che accetta prop comuni può collegare una prop `tooltip`; `usePropsToDomExpose` collega automaticamente `onMouseEnter` / `onMouseLeave`. Non esiste un collegamento del tooltip basato sul focus.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` accetta una stringa, qualsiasi `ReactNode` o un oggetto di opzioni. Campi dell'oggetto: `content` (obbligatorio), `position`, `zIndex`, `showDelay`, `hideDelay`. I ritardi sono override per istanza; `showDelay` viene limitato ad almeno 100 ms. Un tooltip mostrato si nasconde automaticamente dopo `hideDelay` (predefinito 5 s) e allo scorrimento o ridimensionamento di qualsiasi antenato.

## Posizioni

`HxTooltipPosition` — 12 posizionamenti:

| Famiglia | Posizioni |
|--------|-----------|
| Alto | `top` `top-left` `top-right` |
| Basso | `bottom` `bottom-left` `bottom-right` |
| Sinistra | `left` `left-top` `left-bottom` |
| Destra | `right` `right-top` `right-bottom` |

Se la posizione richiesta non ha spazio, il tooltip si ribalta una volta nella sua opposta (`top`↔`bottom`, `left`↔`right`); quando nessuna delle due entra resta nella posizione richiesta. Le varianti alto/basso verificano solo lo spazio verticale, e quelle sinistra/destra solo lo spazio orizzontale.

## API del contesto

I componenti che richiedono controllo completo possono usare il contesto del tooltip (fornito da `HxTooltipProvider` o annidato dentro `HxRoot`).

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

Il contesto espone anche `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` generici, più `onShow` / `offShow` e `onHide` / `offHide` per osservare il ciclo di vita del tooltip.

## Configurazione

`configHxTooltip` regola i valori predefiniti globali:

| Impostazione | Predefinito | Note |
|---------|---------|-------|
| `zIndex` | `1500` | min 15 |
| `showDelay` | `300` | ms, min 100 |
| `hideDelay` | `5000` | ms, min 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | token di padding del design system |
| `arrowSize` | `8` | px, min 0 |
| `minTriggerSize` | `40` | px, min 0; guida le frecce allineate alle spalle |
| `animationGapSize` | `16` | px, min 0; spazio nel movimento ready/located |
| `gapToEdge` | `0` | px, min 0; distanza minima dal bordo della viewport |

## Posizionamento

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
