# Alert

## Basisgebruik

Modaal waarschuwingsdialoogvenster met een typespecifiek pictogram, bericht en footer. Gebouwd op `HxOverlay`.

Een alert is een **sjabloon**: geef het een `id`, render het één keer en open het vervolgens met `useHxOverlay().show(id, $model)`. Er wordt niets gerenderd tot `show` wordt aangeroepen.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` selecteert het pictogram en de kleur; een gewone `HxAlert` rendert **geen knoppen**, tenzij je `leadingFooter` / `tailingFooter` meegeeft.

## Vraagalert

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Vooraf gebouwde varianten

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Alle callbacks ontvangen `(event, $model, context)` en de alert sluit zichzelf nadat de callback is uitgevoerd. `yes` is vereist; `no` is optioneel.

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `id` | `string` | — | **Vereist.** Sjabloon-id gebruikt door `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Alerttype, of een aangepast pictogramelement |
| `message` | `ReactNode` | — | Berichttekst van de alert |
| `leadingFooter` | `ReactNode` | — | Footerinhoud links |
| `tailingFooter` | `ReactNode` | — | Footerinhoud rechts |

Vooraf gebouwde varianten voegen toe:

| Variant | Prop | Type |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (vereist), `no` | `(ev, $model, context) => void` |

`HxAlertProps` laat `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` en `children` weg uit de overlay-props. `width` wordt door het type geaccepteerd maar altijd geforceerd op `"sm"`. Klikken op de backdrop en Escape sluiten een alert niet.

## Typekoppelingen

| `kind` | Icoon | Kleur | Knoppen |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (blauw) | geen op gewone `HxAlert`; OK op `HxInfoAlert` |
| `'success'` | `Success` | `success` (groen) | OK op `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (oranje) | OK op `HxWarnAlert` |
| `'error'` | `Error` | `danger` (rood) | OK op `HxErrorAlert` |
| `'question'` | `Question` | `info` (blauw) | Ja / Nee op `HxQuestionAlert` |

## Bevestiging

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
