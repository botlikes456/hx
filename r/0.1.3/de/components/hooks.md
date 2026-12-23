# Hooks

React-Hooks, die von `@hxbl/components` exportiert werden.

---

## useHxInputCompositionHandlers

Kapselt IME-Kompositionsevents für ein Eingabefeld und puffert Text, während eine CJK-Komposition aktiv ist, damit das Modell nicht mitten in der Komposition aktualisiert wird.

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

Solange `compositionRef.current.enabled` `true` ist, werden Textänderungen in `compositionRef.current.text` gepuffert, statt das Modell zu erreichen. `onCompositionEnd` löscht das Flag und leitet den endgültigen Text an `onTextValueChange` weiter.

---

## useHxInputValueChangeAndCommit

Verdrahtet den Anzeigetext eines Eingabefelds mit einem `@hxbl/data`-Modell, mit zwei Aktualisierungsstrategien: entprellt (Standard) und nur-bei-Blur. Es ist der gemeinsame Kern von `HxInput`, `HxTextarea` und `HxFormatInput`; verwende diese Komponenten, sofern du kein benutzerdefiniertes Eingabefeld baust.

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

- `onTextValueChange(text)` — bei jeder Änderung und am Ende einer IME-Komposition aufrufen.
- `commitCurrentValue(text)` — bei Blur und Enter aufrufen: synchronisiert das Modell mit dem Anzeigetext und löst das Änderungs-Event aus, wenn sich der Wert tatsächlich geändert hat.

`emitChangeOnBlur` wählt die Strategie. Wenn `true`, schreibt jeder Tastendruck das Modell still und nur Blur / Enter löst aus; wenn `false`, werden Aktualisierungen nach `emitChangeDelay` Millisekunden Inaktivität ausgelöst, und `0` löst sofort aus.

`valueBeforeEmitRef` ist ein `MutableRefObject<ValueBeforeEmitRefType<T>>`, das den zuletzt ausgelösten Anzeigewert zusammen mit dem `$model` / `$field` hält, zu dem er gehört. Der Hook leitet es aus dem aktuellen Modellwert neu ab, wenn sich diese Bindung ändert, sodass ein erneutes Binden eines gemounteten Eingabefelds kein fälschliches Änderungs-Event auslöst.

---

## useSelectOptions

Lädt die Optionsliste für eine Select-ähnliche Komponente und hält sie in einem Ref.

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

Der Hook abonniert außerdem Options-Lade-/Änderungs-Events und schreibt den neuen Wert über `$model` / `$field` zurück, wenn `captureValueChangeOnOptionsChange` true ist. Verwende `useHxSelectOptions()` für den Low-Level-Event-Kontext (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Greift auf den Popup-Kontext zu, den `HxPopupProvider` bereitstellt. Verwende es innerhalb von Popup-Inhalt, um das Popup zu steuern.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` erfordert das Trigger-Element und Render-Optionen, daher wird das Öffnen normalerweise von der Trigger-Komponente statt von Popup-Inhalt gesteuert. `on` / `off` / `emit` stellen einen benutzerdefinierten Event-Kanal bereit, der zwischen Trigger und Popup-Inhalt geteilt wird.

---

## usePopupVisibleRef

Sichtbarkeitsverwalter auf Trigger-Seite für `HxPopup`, zur Verwendung zusammen mit `useHxPopup` gedacht. Er bündelt die drei Dinge, die ein Popup-Trigger immer braucht:

- Erkennung von `focusin` / `click` außerhalb — schließt das Popup, wenn die Interaktion sowohl außerhalb des Triggers als auch des Popups landet,
- Erkennung von `scroll` / `resize` bei Vorfahren — ruft `relayout` auf, solange das Popup offen ist, und schließt es, wenn der Trigger aus dem Sichtbereich scrollt,
- den Popup-Kontext selbst — als `context` zurückgegeben, sodass der Trigger `useHxPopup` nicht separat aufrufen muss.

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

`visibleRef.current` bietet `show(disabled, options?)`, `hide()`, `isVisible()` und `clean()`.

`isVisible()` fragt das Popup-Portal nach seinem Lebenszyklus-Zustand (`useHxPopup().isVisible`), sodass Trigger und Popup immer übereinstimmen. Es meldet `true` ab dem Moment, in dem das Popup angezeigt wird, bis die Schließen-Animation abgeschlossen ist.

`options` ist ein `HxPopupRenderOptions` — `position` / `alignTo` erzwingen die Platzierung, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` dimensionieren das Popup. Dieselben Optionen werden wiederverwendet, wenn ein Vorfahre scrollt oder seine Größe ändert und das Popup neu layoutet.

Verwende `visibleRef.current.show()` / `.hide()` statt `context.show()` / `context.hide()`: `show` ruft bereits `context.show(elementRef.current, options)` auf, und `hide` ruft bereits `context.hide()` auf. Beide aufzurufen sendet `popup-hide` zweimal. `clean()` entfernt nur die Listener und ist für die Aufräumarbeit beim Unmounten gedacht.

Das Argument `disabled` verhindert nicht, dass das Popup sich öffnet — es entscheidet nur, ob die installierten Listener reagieren. Sichere den Aufruf mit deiner eigenen `!disabled`-Prüfung.

Die Options-Callbacks werden beim ersten Render erfasst und nie neu gebaut, halte sie also rein oder referenziere nur stabile Refs. `ignoreFocusIn` / `ignoreClick` ersetzen die Standardprüfung, statt sie zu erweitern: Sobald angegeben, läuft der eingebaute „Ziel liegt in `elementRef`“-Test nicht mehr, sodass die Rückgabe `false` bedeutet „dieses Event nicht ignorieren“.

---

## useHxTabHeader

Greift auf den eventgesteuerten Kontext der umgebenden Tab-Kopfzeile zu. Er hat nur Listener-Registrierung. Aus dem Paket-Barrel exportiert.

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

Greift auf den eventgesteuerten Kontext des umgebenden Tab-Bodys zu: `checkActive(callback)`, `checkActiveable(callback)` und `active({markOrIndex, activeCheck?, activeableCheck?})` — Letzteres lässt eine Komponente innerhalb eines Tabs einen Tab selbst aktivieren (`activeCheck` überspringt ein bereits aktives Ziel, `activeableCheck` beachtet Sichtbarkeit/Deaktivierung, beide standardmäßig `true`). Aus dem Paket-Barrel exportiert. Außerhalb des Tabs-Teilbaums erreichst du es mit `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Greift auf den eventgesteuerten Kontext des Tabs-Containers zu. Er hat keine Felder `tabs` / `activeMark` / `switchToTab`. Aus dem Paket-Barrel exportiert. Außerhalb des Tabs-Teilbaums erreichst du ihn mit `findClosestHxTabs(useHxContext())`.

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

Jede Methode hat `on…`- / `off…`-Listener-Gegenstücke. Siehe `HxTabsContext` für die vollständige Liste.

---

## useHxHierarchy

Liest den Hierarchiekontext des nächstgelegenen `HxHierarchyProvider`. Komponentenkontexte (Tabs, Tab-Body, Tab-Kopfzeile, Panel, Overlay-Instanz, Tabelle, Tabellen-Body, Tabellenzeile, Tabellenzelle) werden in eine Kette gehüllt, die den React-Baum spiegelt, sodass jede Komponente einen Vorfahren-Kontext per Name erreichen kann. Portal-Inhalte lösen zu ihren Vorfahren am Deklarationsort auf.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` bindet den nächstgelegenen Hierarchiekontext für die Lebensdauer des Elements an ein DOM-Element; das Element trägt `data-hx-hierarchy-context` mit dem registrierten Namen und einem symboltypisierten Handle. Aus einfachem DOM-Code ist dieselbe Information ohne React erreichbar:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Der DOM-Durchlauf sammelt nur DOM-gebundene Vorfahren; React-Baum-Vorfahren jenseits davon sind von jedem Eintrag aus über `closest()` / `ancestors()` erreichbar.

---

## useHxUpload

Greift auf den Upload-Event-Kontext zu. Er legt die Dateiliste nicht direkt offen. **Nicht aus dem Paket-Barrel exportiert** — intern für die Upload-Implementierung.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Jede Methode hat `on…`- / `off…`-Listener-Gegenstücke (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Prüft, dass Galerie-Uploads Bild-`accept`-Typen deklarieren, und protokolliert eine Konsolenwarnung/-tabelle, wenn nicht. Es gibt nichts zurück. **Nicht aus dem Paket-Barrel exportiert.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

Die Signatur ist `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Um einen Accept-String zu normalisieren, verwende `computeAccept(accept)` — es liefert einen kommagetrennten String oder `undefined`, kein Prädikat.

---

## useFuncResultRef

Erstellt ein Ref, dessen `current`-Wert das Ergebnis von `func` ist, einmal beim Mounten ausgewertet.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Anders als `useRef(func())` — bei dem das Argument bei jedem Render neu ausgewertet und das Ergebnis verworfen wird — läuft `func` hier genau einmal (als Lazy-`useState`-Initialisierer). Das zurückgegebene Objekt behält über Renders hinweg eine stabile Identität, sodass es sicher in Effekt-Abhängigkeitsarrays gesetzt werden kann.

`func` wird nie erneut aufgerufen und darf daher nicht von sich ändernden Props oder Zuständen abhängen; spätere Änderungen werden ignoriert, wie bei einem `useRef`-Initialisiererargument.

---

## Gemeinsame interne Hooks

Diese werden exportiert, um benutzerdefinierte Komponenten auf denselben Grundlagen zu bauen.

| Hook | Signatur / Ergebnis |
|------|--------------------|
| `useDataMonitor(options)` | Liest `$visible` / `$disabled` / `$readonly` / `$change` aus Komponenten-Props und abonniert Monitore; liefert `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Führt die `$check`-Regel aus, wenn sich ein überwachtes Feld ändert, und registriert sie für manuellen Dispatch; liefert `{error?: HxCheckResultWithLevel}`. Eine Regel ohne `on` verwendet `$supplyOn`, mit keinem von beiden läuft sie nur bei manuellem Dispatch. `elementRef` ist das Ref des Nachrichtenelements, das an den Dispatch übergeben wird |
| `computeMonitorPaths(on, $model, def)` | Normalisiert einen Pfad oder ein Pfad-Array zu absoluten Wurzelpfaden |
| `useForceUpdate()` | Liefert einen Dispatch, der **nur die aufrufende Komponente** neu rendert (nie eine andere Komponente oder den Provider) |
| `useDualRef(fRef)` | Liefert ein Ref, das am Element gesetzt wird und das weitergereichte Ref damit synchron hält: gesetzt beim Anhängen des Elements, gelöscht beim Abhängen |
| `useDelayedFunc(defaultTimeout = 100)` | Liefert `{delay(key, func, timeout?), clear(key?)}`; asynchrone Funktionen werden abgewartet und Fehler protokolliert |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Führt den Attribut-Computer der Komponente aus, entfernt verbrauchte Props und fügt die Tooltip-Hover-Verdrahtung hinzu |
