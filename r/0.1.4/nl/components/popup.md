# Popup

## Basisgebruik

Aangrenzende popup-overlay gepositioneerd ten opzichte van een triggerelement. Het openbare toegangspunt is `HxPopupProvider`: deze neemt de trigger via de prop `trigger` en de popupbody als `children`. `HxPopup` zelf wordt niet geëxporteerd uit de package-barrel, dus render het niet direct.

Detecteert automatisch viewportgrenzen — geeft de voorkeur aan onder, valt terug op boven. Geef `position` / `alignTo` mee om de plaatsing te forceren. In RTL spiegelt de inline-uitlijning.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Vereist.** Triggerelement |
| `children` | `ReactNode` | — | **Vereist.** Popupinhoud |
| `sameWidthAtMinimum` | `boolean` | — | **Vereist.** Popup-min-breedte volgt de triggerbreedte; wanneer `false`, wordt de renderoptie `minWidth` genegeerd |
| `zIndex` | `number` | `2000` | CSS z-index, afgekapt op minstens `20` |
| `gapToEdge` | `number` | `5` | Minimale ruimte tussen de popup en de **viewport**-rand (px), afgekapt op minstens `2` |
| `steady` | `ReactNode` | — | Children in stabiele toestand die aanwezig blijven zelfs wanneer de popup gesloten is (bijv. datalader) |

Data-attributen (anders dan `data-hx-popup` / `data-hx-popup-state`) worden doorgegeven aan de popuproot.

## Renderopties (HxPopupRenderOptions)

Doorgegeven aan `show()` / `relayout()`. Breidt `HxRectRange` uit.

| Optie | Type | Standaard | Beschrijving |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | Forceer de popup boven / onder de trigger |
| `alignTo` | `'left' \| 'right'` | auto | Forceer horizontale uitlijning ten opzichte van de trigger. Logisch: `left` betekent inline-start, dus het spiegelt in RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Afmetingsbeperkingen. `minWidth` geldt alleen wanneer `sameWidthAtMinimum` van de provider `true` is |

## Uitgestelde portaalweergave

Het popupportaal wordt pas in de DOM gerenderd wanneer de popup wordt getoond. Wanneer verborgen, bestaan er geen portaal-DOM-nodes. Gebruik `steady` voor componenten die gemount moeten blijven ongeacht zichtbaarheid (bijv. `HxSelectOptionsHolder`).

## Lifecycle-statusmachine

```
hidden → prepare → prepared → active → hide → hidden
```

De stap `hide → hidden` wordt aangestuurd door de sluitovergang. Een op tijd gebaseerde terugval voltooit de stap altijd, zodat een popup waarvan de overgang nooit afgaat nooit blijft hangen in `hide`.

## Hook

`useHxPopup()` — toegankelijk binnen popupinhoud:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` sluit de popup; `relayout(triggerEl, options)` herberekent de positie; `show(triggerEl, options)` vereist het triggerelement. `isVisible(callback)` antwoordt synchroon op basis van de lifecycle-status van het portaal.

## Triggergedrag zit in `usePopupVisibleRef`

De popup installeert **niet** zelf detectie van klikken/focus buiten of herindeling bij scrollen/resizen van voorouders. Een aangepaste trigger moet `usePopupVisibleRef` hiervoor gebruiken; anders blijft de popup open.

Geneste popups gelden als binnen: een `HxPopupProvider` die in de inhoud van deze popup wordt gerenderd, registreert zijn popupelement bij de dichtstbijzijnde voorouder, zodat op een optie van een `HxSelect` (of een ander besturingselement met popup) in de inhoud klikken de buitenste popup niet sluit. Broederpopups blijven onafhankelijk en sluiten elkaar nog steeds.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Zie [Hooks](/components/hooks#usepopupvisibleref).

## Native DOM-events

`HxPopup` accepteert alleen data-attribuutprops (plus de hierboven genoemde afmetingsprops), geen standaard DOM-eventhandlers. Koppel handlers aan de trigger of aan elementen in de popupinhoud.

## Globale configuratie

| Instelling | Type | Standaard | Beschrijving |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | Basis-z-index van popuplagen, minimum `20` |
| `gapToEdge` | `number` | `5` | Minimale ruimte tussen popup en rand van de viewport (px), minimum `2` |
| `showAnimationTime` | `number` | `200` | Terugvalwacht in ms bij tonen. Alleen gebruikt wanneer geen overgang of animatie is gedeclareerd |
| `closeAnimationTime` | `number` | `50` | Terugvalwacht in ms bij sluiten |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Aangepaste trigger

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
