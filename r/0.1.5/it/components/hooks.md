# Hooks

Hook React esportati da `@hxbl/components`.

---

## useHxInputCompositionHandlers

Avvolge gli eventi di composizione IME per un input, bufferizzando il testo mentre è attiva una composizione CJK, così il modello non viene aggiornato a metà composizione.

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

Mentre `compositionRef.current.enabled` è `true`, i cambiamenti di testo vengono bufferizzati in `compositionRef.current.text` invece di raggiungere il modello. `onCompositionEnd` azzera il flag e inoltra il testo finale a `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Collega il testo visualizzato di un input a un modello `@hxbl/data`, con due strategie di aggiornamento: con debounce (predefinita) e solo al blur. È il nucleo condiviso di `HxInput`, `HxTextarea` e `HxFormatInput`; usa quei componenti a meno che tu non stia costruendo un input personalizzato.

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

- `onTextValueChange(text)` — da chiamare a ogni cambiamento e alla fine della composizione IME.
- `commitCurrentValue(text)` — da chiamare su blur e su Invio: sincronizza il modello con il testo visualizzato ed emette l'evento di cambiamento quando il valore è effettivamente cambiato.

`emitChangeOnBlur` seleziona la strategia. Quando è `true`, ogni battuta di tasto scrive silenziosamente il modello e solo blur / Invio emettono; quando è `false`, gli aggiornamenti vengono emessi dopo `emitChangeDelay` millisecondi di inattività, e `0` emette immediatamente.

`valueBeforeEmitRef` è un `MutableRefObject<ValueBeforeEmitRefType<T>>` che contiene l'ultimo valore visualizzato emesso insieme al `$model` / `$field` a cui appartiene. L'hook lo ri-deriva dal valore corrente del modello quando quel binding cambia, così il rebinding di un input montato non emette un evento di cambiamento spurio.

---

## useSelectOptions

Carica l'elenco di opzioni per un componente simile a una select e lo mantiene in un ref.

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

L'hook si iscrive anche agli eventi di caricamento/cambiamento delle opzioni e riscrive il nuovo valore tramite `$model` / `$field` quando `captureValueChangeOnOptionsChange` è true. Usa `useHxSelectOptions()` per il contesto di eventi di basso livello (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Accede al contesto del popup fornito da `HxPopupProvider`. Usalo dentro il contenuto del popup per controllarlo.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` richiede l'elemento trigger e le opzioni di render, quindi l'apertura è di solito guidata dal componente trigger anziché dal contenuto del popup. `on` / `off` / `emit` forniscono un canale di eventi personalizzato condiviso tra trigger e contenuto del popup.

---

## usePopupVisibleRef

Gestore di visibilità lato trigger per `HxPopup`, progettato per essere usato insieme a `useHxPopup`. Raggruppa le tre cose che un trigger di popup ha sempre bisogno:

- rilevamento di `focusin` / `click` esterni — chiude il popup quando l'interazione cade fuori sia dal trigger sia dal popup,
- rilevamento di `scroll` / `resize` degli antenati — chiama `relayout` mentre il popup è aperto e lo chiude quando il trigger scorre fuori vista,
- il contesto del popup stesso — restituito come `context`, così il trigger non deve chiamare `useHxPopup` separatamente.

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

`visibleRef.current` espone `show(disabled, options?)`, `hide()`, `isVisible()` e `clean()`.

`isVisible()` chiede lo stato del ciclo di vita al portale del popup (`useHxPopup().isVisible`), così trigger e popup concordano sempre. Riporta `true` dal momento in cui il popup viene mostrato fino al completamento dell'animazione di chiusura.

`options` è un `HxPopupRenderOptions` — `position` / `alignTo` forzano il posizionamento, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` dimensionano il popup. Le stesse opzioni vengono riutilizzate quando un antenato scorre o si ridimensiona e il popup si rilayouta.

Usa `visibleRef.current.show()` / `.hide()` invece di `context.show()` / `context.hide()`: `show` chiama già `context.show(elementRef.current, options)` e `hide` chiama già `context.hide()`. Chiamarli entrambi emette `popup-hide` due volte. `clean()` disinstalla solo i listener ed è pensato per la pulizia allo smontaggio.

L'argomento `disabled` non impedisce al popup di aprirsi — decide solo se i listener installati reagiscono. Proteggi la chiamata con il tuo controllo `!disabled`.

Le callback di opzione vengono catturate al primo render e non vengono mai ricostruite, quindi tienile pure o riferisci solo ref stabili. `ignoreFocusIn` / `ignoreClick` sostituiscono il controllo predefinito invece di estenderlo: una volta forniti, il test integrato "il target è dentro `elementRef`" non viene più eseguito, quindi restituire `false` significa "non ignorare questo evento".

---

## useHxTabHeader

Accede al contesto guidato da eventi dell'intestazione della scheda che lo racchiude. Ha solo la registrazione dei listener. Esportato dal barrel del pacchetto.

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

Accede al contesto guidato da eventi del corpo della scheda che lo racchiude: `checkActive(callback)`, `checkActiveable(callback)` e `active({markOrIndex, activeCheck?, activeableCheck?})` — quest'ultimo permette a un componente dentro una scheda di attivare da solo una scheda (`activeCheck` salta un target già attivo, `activeableCheck` rispetta visibilità/disabilitazione, entrambi predefiniti `true`). Esportato dal barrel del pacchetto. Fuori dal sottoalbero tabs, raggiungilo con `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Accede al contesto guidato da eventi del contenitore delle schede. Non ha campi `tabs` / `activeMark` / `switchToTab`. Esportato dal barrel del pacchetto. Fuori dal sottoalbero tabs, raggiungilo con `findClosestHxTabs(useHxContext())`.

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

Ogni metodo ha le controparti listener `on…` / `off…`. Vedi `HxTabsContext` per l'elenco completo.

---

## useHxHierarchy

Legge il contesto di gerarchia del più vicino `HxHierarchyProvider`. I contesti dei componenti (tabs, tab body, tab header, panel, overlay instance, table, table body, table row, table cell) vengono avvolti in una catena che rispecchia l'albero React, così qualsiasi componente può raggiungere un contesto antenato per nome. Il contenuto dei portali si risolve negli antenati del punto di dichiarazione.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` collega il contesto di gerarchia più vicino a un elemento DOM per tutta la vita dell'elemento; l'elemento porta `data-hx-hierarchy-context` con il nome registrato e un handle con chiave symbol. Da codice DOM semplice si raggiungono le stesse informazioni senza React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Il percorso DOM raccoglie solo gli antenati legati al DOM; gli antenati dell'albero React oltre di essi sono raggiungibili da ciascuna voce tramite `closest()` / `ancestors()`.

---

## useHxUpload

Accede al contesto di eventi dell'upload. Non espone direttamente l'elenco dei file. **Non esportato dal barrel del pacchetto** — interno all'implementazione dell'upload.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Ogni metodo ha le controparti listener `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Verifica che gli upload in modalità gallery dichiarino tipi `accept` di immagini e registra un avviso/tabella in console quando non lo fanno. Non restituisce nulla. **Non esportato dal barrel del pacchetto.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

La firma è `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Per normalizzare una stringa accept, usa `computeAccept(accept)` — restituisce una stringa unita da virgole o `undefined`, non un predicato.

---

## useFuncResultRef

Crea un ref il cui valore `current` è il risultato di `func`, valutato una volta al mount.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

A differenza di `useRef(func())` — dove l'argomento viene rivalutato a ogni render e il risultato scartato — qui `func` viene eseguito esattamente una volta (come inizializzatore lazy di `useState`). L'oggetto restituito mantiene un'identità stabile tra i render, quindi è sicuro metterlo negli array di dipendenze degli effetti.

`func` non viene mai più chiamato, quindi non deve dipendere da prop o stato mutevoli; i cambiamenti successivi vengono ignorati, come per un argomento inizializzatore di `useRef`.

---

## Hook interni condivisi

Sono esportati per costruire componenti personalizzati sulle stesse basi.

| Hook | Firma / risultato |
|------|--------------------|
| `useDataMonitor(options)` | Legge `$visible` / `$disabled` / `$readonly` / `$change` dalle prop del componente e si iscrive ai monitor; restituisce `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Esegue la regola `$check` quando un campo monitorato cambia e la registra per l'invio manuale; restituisce `{error?: HxCheckResultWithLevel}`. Una regola senza `on` usa `$supplyOn`, senza nessuno dei due si esegue solo all'invio manuale. `elementRef` è il ref dell'elemento del messaggio passato all'invio |
| `computeMonitorPaths(on, $model, def)` | Normalizza un percorso o un array di percorsi in percorsi assoluti dalla radice |
| `useForceUpdate()` | Restituisce un dispatch che ri-renderizza **solo il componente chiamante** (mai un altro componente o il provider) |
| `useDualRef(fRef)` | Restituisce un ref da mettere sull'elemento e mantiene sincronizzato il ref inoltrato: impostato quando l'elemento è collegato, azzerato quando è scollegato |
| `useDelayedFunc(defaultTimeout = 100)` | Restituisce `{delay(key, func, timeout?), clear(key?)}`; le funzioni asincrone vengono attese e gli errori registrati |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Esegue il computer degli attributi del componente, rimuove le prop consumate e aggiunge il collegamento hover del tooltip |
