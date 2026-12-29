# Toast

## Basisgebruik

Niet-blokkerende melding met optionele automatische sluiting. Gebouwd op `HxOverlay` met toast-rolpositionering.

Een toast is een **sjabloon**: geef het een `id`, render het één keer en open het vervolgens met `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Vooraf gebouwde varianten

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `id` | `string` | — | **Vereist.** Sjabloon-id gebruikt door `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Toasttype of aangepast pictogram |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Schermhoek waarin de toast verschijnt |
| `message` | `ReactNode` | — | Inhoud van het toastbericht |
| `dismissDelay` | `boolean \| number` | — | `true` = globale standaard (5000 ms); `number` = die vertraging, afgekapt op minstens 2000 ms; `false` of weggelaten = geen automatische sluiting |
| `leadingFooter` | `ReactNode` | — | Footerinhoud links |
| `tailingFooter` | `ReactNode` | — | Footerinhoud rechts |
| `onDismissed` | `($model, context) => void` | — | Wordt afgevuurd wanneer de toast wordt gesloten — via de knop Sluiten of via de sluitvertraging (geen eventobject, dus geen `ev`-parameter). Gekoppeld via de hide-acceptatiecontrole, dus het vuurt maximaal één keer per toastinstantie |

`HxToastProps` laat `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` en `children` weg. De breedte is vastgezet op `"md"`, en klikken op de backdrop / Escape sluiten een toast nooit.

## Vooraf gebouwd gedrag

| Component | Automatisch sluiten | Standaardknop |
|-----------|-------------|----------------|
| `HxInfoToast` | Ja (5000 ms) | Sluiten |
| `HxSuccessToast` | Ja (5000 ms) | Sluiten |
| `HxWarnToast` | Ja (5000 ms) | Sluiten |
| `HxErrorToast` | Nee | Sluiten |

De vooraf gebouwde varianten laten `type`, `leadingFooter` en `tailingFooter` weg: hun knop Sluiten kan niet worden overschreven.

## Sluitvertraging

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
