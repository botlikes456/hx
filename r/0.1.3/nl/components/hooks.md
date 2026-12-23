# Hooks

React-hooks geëxporteerd door `@hxbl/components`.

---

## useHxInputCompositionHandlers

Omhult IME-samenstellings-events voor een invoer, buffert tekst terwijl een CJK-samenstelling actief is zodat het model niet midden in de samenstelling wordt bijgewerkt.

```ts
import { useHxInputCompositionHandlers } from '@hxbl/components';

const { onCompositionStart, onCompositionEnd } = useHxInputCompositionHandlers({
  $model,
  context,
  compositionRef,      // { enabled, text }, shared with the value handlers
  onTextValueChange,   // receives the final text when composition ends
  onCompositionStart: onStart,   // optional, called after the built-in handling
  onCompositionEnd: onEnd        // optional, called after the built-in handling
});
```

Zolang `compositionRef.current.enabled` `true` is, worden tekstwijzigingen gebufferd in `compositionRef.current.text` in plaats van het model te bereiken. `onCompositionEnd` wist de vlag en stuurt de uiteindelijke tekst door naar `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Verbindt de weergavetekst van een invoer met een `@hxbl/data`-model, met twee updatestrategieën: gedebounced (standaard) en alleen bij blur. Het is de gedeelde kern van `HxInput`, `HxTextarea` en `HxFormatInput`; gebruik die componenten tenzij je een aangepaste invoer bouwt.

```ts
import { ERO } from '@hxbl/data';
import { useFuncResultRef, useHxInputValueChangeAndCommit } from '@hxbl/components';

const context = useHxContext();
const valueBeforeEmitRef = useFuncResultRef(() => ({
  $model,
  $field,
  value: fromModel(ERO.revoke(ERO.getValue($model, $field)), context)
}));
const compositionRef = useRef({ enabled: false, text: '' });

const { onTextValueChange, commitCurrentValue } = useHxInputValueChangeAndCommit({
  $model,
  $field,
  fromModelValue: fromModel,   // model value -> display string, required
  toModelValue: toModel,       // display string -> model value, identity when omitted
  emitChangeOnBlur,
  emitChangeDelay,
  context,
  valueBeforeEmitRef,
  compositionRef
});
```

- `onTextValueChange(text)` — aanroepen bij elke wijziging en aan het einde van een IME-samenstelling.
- `commitCurrentValue(text)` — aanroepen bij blur en op Enter: synchroniseert het model met de weergavetekst en emit het change-event wanneer de waarde daadwerkelijk is veranderd.

`emitChangeOnBlur` selecteert de strategie. Wanneer `true`, schrijft elke toetsaanslag stil naar het model en emitteert alleen blur / Enter; wanneer `false`, worden updates geëmitteerd na `emitChangeDelay` milliseconden inactiviteit, en `0` emitteert onmiddellijk.

`valueBeforeEmitRef` is een `MutableRefObject<ValueBeforeEmitRefType<T>>` die de laatst geëmitteerde weergavewaarde bijhoudt samen met het `$model` / `$field` waartoe deze behoort. De hook leidt deze opnieuw af uit de huidige modelwaarde wanneer die binding verandert, zodat een gemounte invoer opnieuw binden geen spurious change-event emitteert.

---

## useSelectOptions

Laadt de optielijst voor een select-achtige component en houdt deze in een ref.

```ts
import { useSelectOptions } from '@hxbl/components';

const optionsRef = useSelectOptions({
  $model,                       // required
  $field,                       // required
  captureValueChangeOnOptionsChange: true,  // default
  mainOptionsHolder: false      // true for the component that owns/loads the options
});

optionsRef.current; // { options: Array<HxSelectOption>, loaded: boolean }
```

De hook abonneert zich ook op optie-laad-/wijzigingsevents en schrijft de nieuwe waarde terug via `$model` / `$field` wanneer `captureValueChangeOnOptionsChange` waar is. Gebruik `useHxSelectOptions()` voor de low-level eventcontext (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Benadert de popupcontext die door `HxPopupProvider` wordt geleverd. Gebruik het binnen popupinhoud om de popup aan te sturen.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` vereist het triggerelement en de renderopties, dus openen wordt normaal aangestuurd door de triggercomponent in plaats van door popupinhoud. `on` / `off` / `emit` bieden een aangepast eventkanaal dat tussen de trigger en de popupinhoud wordt gedeeld.

---

## usePopupVisibleRef

Zichtbaarheidsbeheer aan de triggerzijde voor `HxPopup`, ontworpen om samen met `useHxPopup` te worden gebruikt. Het bundelt de drie dingen die een popuptrigger altijd nodig heeft:

- detectie van `focusin` / `click` buiten — sluit de popup wanneer de interactie buiten zowel de trigger als de popup landt,
- detectie van `scroll` / `resize` van voorouders — roept `relayout` aan terwijl de popup open is, en sluit deze wanneer de trigger uit het zicht scrollt,
- de popupcontext zelf — teruggegeven als `context`, zodat de trigger `useHxPopup` niet apart hoeft aan te roepen.

```ts
import { usePopupVisibleRef } from '@hxbl/components';

const triggerRef = useRef<HTMLDivElement>(null);
const { context, visibleRef } = usePopupVisibleRef({
  elementRef: triggerRef,
  beforeHideByFocusInOrClickOutPopup: () => triggerRef.current?.removeAttribute('data-hx-focus'),
  onFocusInOrClickInPopup: () => triggerRef.current?.setAttribute('data-hx-focus', '')
});

visibleRef.current.show(disabled, {minWidth, maxHeight, position: 'bottom'});  // open
visibleRef.current.hide();                                                    // close
```

`visibleRef.current` biedt `show(disabled, options?)`, `hide()`, `isVisible()` en `clean()`.

`isVisible()` vraagt het popupportaal om zijn lifecycle-status (`useHxPopup().isVisible`), zodat de trigger en de popup altijd overeenkomen. Het rapporteert `true` vanaf het moment dat de popup wordt getoond tot de sluitanimatie is voltooid.

`options` is een `HxPopupRenderOptions` — `position` / `alignTo` forceren de plaatsing, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` bepalen de popupmaat. Dezelfde opties worden hergebruikt wanneer een voorouder scrollt of resizet en de popup opnieuw indeelt.

Gebruik `visibleRef.current.show()` / `.hide()` in plaats van `context.show()` / `context.hide()`: `show` roept al `context.show(elementRef.current, options)` aan, en `hide` roept al `context.hide()` aan. Beide aanroepen emitteert `popup-hide` twee keer. `clean()` verwijdert alleen de listeners en is bedoeld voor opruimen bij unmount.

Het argument `disabled` voorkomt niet dat de popup opent — het bepaalt alleen of de geïnstalleerde listeners reageren. Bewaak de aanroep met je eigen `!disabled`-controle.

De optie-callbacks worden vastgelegd bij de eerste render en nooit opnieuw gebouwd, dus houd ze puur of verwijs alleen naar stabiele refs. `ignoreFocusIn` / `ignoreClick` vervangen de standaardcontrole in plaats van deze uit te breiden: zodra ze zijn meegegeven, draait de ingebouwde test "target bevindt zich in `elementRef`" niet meer, dus `false` retourneren betekent "dit event niet negeren".

---

## useHxTabHeader

Benadert de eventgestuurde context van de omsluitende tabbladkop. Deze heeft alleen listenerregistratie. Geëxporteerd uit de package-barrel.

```ts
import { useHxTabHeader } from './tab-header-provider';

const tabHeader = useHxTabHeader();
tabHeader.onCheckActive(listener);   // answer check requests
tabHeader.offCheckActive(listener);
tabHeader.onActive(listener);        // hear activation requests
tabHeader.offActive(listener);
```

---

## useHxTabBody

Benadert de eventgestuurde context van de omsluitende tabbody: `checkActive(callback)`, `checkActiveable(callback)` en `active({markOrIndex, activeCheck?, activeableCheck?})` — de laatste laat een component in een tabblad zelf een tabblad activeren (`activeCheck` slaat een al actief target over, `activeableCheck` respecteert zichtbaarheid/uitgeschakeld, beide standaard `true`). Geëxporteerd uit de package-barrel. Buiten de tabs-subtree bereik je het met `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Benadert de eventgestuurde context van de tabs-container. Deze heeft geen velden `tabs` / `activeMark` / `switchToTab`. Geëxporteerd uit de package-barrel. Buiten de tabs-subtree bereik je het met `findClosestHxTabs(useHxContext())`.

```ts
import { useHxTabs } from './tabs-provider';

const tabs = useHxTabs();
tabs.getActiveMarkAndIndex((index, mark) => { /* ... */ });
tabs.checkActive(markOrIndex, active => { /* ... */ });
tabs.checkActiveable(markOrIndex, activeable => { /* ... */ });
tabs.active(markOrIndex);        // request activation
tabs.doActive(index, mark);      // perform activation after validation
tabs.activeChanged(active, index, mark);
```

Elke methode heeft `on…` / `off…`-listenertegenhangers. Zie `HxTabsContext` voor de volledige lijst.

---

## useHxHierarchy

Leest de hiërarchiecontext van de dichtstbijzijnde `HxHierarchyProvider`. Componentcontexten (tabs, tabbody, tabkop, panel, overlay-instantie, tabel, tabelbody, tabelrij, tabelcel) worden gewikkeld in een keten die de React-boom spiegelt, zodat elke component een vooroudercontext op naam kan bereiken. Portaalinhoud resolveert naar de voorouders van de declaratieplaats.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` bindt de dichtstbijzijnde hiërarchiecontext gedurende de levensduur van het element aan een DOM-element; het element draagt `data-hx-hierarchy-context` met de geregistreerde naam en een symbol-gesleutelde handle. Vanuit gewone DOM-code is dezelfde informatie zonder React bereikbaar:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

De DOM-walk verzamelt alleen DOM-gebonden voorouders; React-boomvoorouders daarbuiten zijn vanuit elk item bereikbaar via `closest()` / `ancestors()`.

---

## useHxUpload

Benadert de upload-eventcontext. Deze stelt de bestandslijst niet direct bloot. **Niet geëxporteerd uit de package-barrel** — intern voor de uploadimplementatie.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Elke methode heeft `on…` / `off…`-listenertegenhangers (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Controleert of uploads in galerijmodus afbeeldings-`accept`-typen declareren en logt een consolewaarschuwing/-tabel wanneer dat niet zo is. Het retourneert niets. **Niet geëxporteerd uit de package-barrel.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

De signatuur is `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Gebruik `computeAccept(accept)` om een accept-string te normaliseren — het retourneert een kommagescheiden string of `undefined`, geen predicaat.

---

## useFuncResultRef

Maakt een ref aan waarvan de `current`-waarde het resultaat van `func` is, één keer geëvalueerd bij mount.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Anders dan `useRef(func())` — waarbij het argument bij elke render opnieuw wordt geëvalueerd en het resultaat wordt weggegooid — draait `func` hier precies één keer (als een luie `useState`-initializer). Het teruggegeven object behoudt een stabiele identiteit over renders, dus het is veilig om in effectafhankelijkheidsarrays te zetten.

`func` wordt nooit opnieuw aangeroepen, dus het mag niet afhangen van veranderende props of state; latere wijzigingen worden genegeerd, net als bij een argument voor een `useRef`-initializer.

---

## Gedeelde interne hooks

Deze worden geëxporteerd om aangepaste componenten op dezelfde fundamenten te bouwen.

| Hook | Signatuur / resultaat |
|------|--------------------|
| `useDataMonitor(options)` | Leest `$visible` / `$disabled` / `$readonly` / `$change` uit componentprops en abonneert monitors; retourneert `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Voert de `$check`-regel uit wanneer een bewaakt veld verandert en registreert deze voor handmatige dispatch; retourneert `{error?: HxCheckResultWithLevel}`. Een regel zonder `on` gebruikt `$supplyOn`, met geen van beide draait deze alleen bij handmatige dispatch. `elementRef` is de ref van het berichtelement dat aan de dispatch wordt meegegeven |
| `computeMonitorPaths(on, $model, def)` | Normaliseert een pad of padarray naar absolute rootpaden |
| `useForceUpdate()` | Retourneert een dispatch die **alleen de aanroepende component** opnieuw rendert (nooit een andere component of de provider) |
| `useDualRef(fRef)` | Retourneert een ref om op het element te zetten en houdt de doorgegeven ref ermee in sync: ingesteld wanneer het element wordt gekoppeld, gewist wanneer het wordt losgekoppeld |
| `useDelayedFunc(defaultTimeout = 100)` | Retourneert `{delay(key, func, timeout?), clear(key?)}`; async-functies worden ge-awaited en fouten worden gelogd |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Draait de attribuutcomputer van de component, trimt verbruikte props en voegt de tooltip-hoverbedrading toe |
