# @hxbl/data

Proxy-basierte reaktive Datenverwaltung für TypeScript. Keine Abhängigkeiten, tree-shakeable, vollständige Typsicherheit.

## Kernfunktionen

- **Verschachtelte Reaktivität** — Objekte und Arrays werden automatisch in Proxys gehüllt
- **Pfadbasierte Änderungsverfolgung** — abonniere Änderungen auf jeder Tiefe mit Punktnotation-Pfaden
- **Wildcard-Listening** — alle Änderungen (`*`), einen Zweig-Teilbaum (`user.*`) oder ein beliebiges einzelnes Segment (`items.*.name`) abgleichen
- **Hierarchienavigation** — im reaktiven Baum auf- und absteigen: Parent, Wurzel, Pfadauflösung
- **Widerruf** — reaktive Objekte zurück in einfaches JavaScript entpacken
- **Typisierte Pfad-Hilfsfunktionen** — sicheres tiefes `get`/`set` mit vollständiger Typinferenz

## Installation

```bash
pnpm add @hxbl/data
```

## Schnelles Beispiel

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## API-Übersicht

| Kategorie | API | Beschreibung |
|----------|-----|-------------|
| Erstellung | `reactive()` | Ein reaktives Wurzelobjekt erstellen (Arrays müssen verschachtelt sein, keine Wurzeln) |
| Zuhören | `ERO.on()` | Änderungen abonnieren |
| | `ERO.off()` | Abonnement aufheben |
| | `ERO.emit()` | Änderungs-Event manuell auslösen |
| | `ERO.changeEventOf()` | Ein Änderungs-Event erzeugen, ohne es auszulösen |
| Prüfung | `ERO.isReactiveRoot()` | Prüfen, ob ein Objekt eine reaktive Wurzel ist |
| | `ERO.isReactiveObject()` | Prüfen, ob ein Objekt reaktiv ist |
| Navigation | `ERO.rootOf()` | Wurzel von jedem verschachtelten Objekt aus ermitteln |
| | `ERO.parentOf()` | Parent ermitteln |
| | `ERO.pathOf()` | Pfad zu/von jedem Knoten auflösen |
| | `ERO.pathToRoot()` | Absoluten Pfad von der Wurzel ermitteln |
| | `ERO.pathToParent()` | Pfadsegment vom Parent ermitteln |
| | `ERO.loosePathOf()` | Wie `pathOf`, liefert aber `undefined` bei Null-Eingabe |
| Wertzugriff | `ERO.getValue()` | Wert an einem Pfad lesen (einfach oder reaktiv) |
| | `ERO.setValue()` | Wert an einem Pfad setzen (löst Events aus) |
| | `ERO.setValueSilent()` | Wert ohne Events setzen |
| Widerruf | `ERO.revoke()` | Reaktiv → einfaches Objekt entpacken |
| Hilfsfunktionen | `ERO.fake()` | Ein reaktives Stub-Objekt erstellen |
| | `get()` / `set()` | Pfaddurchquerung auf niedriger Ebene |
| | `parsePath()` | `"a.b.[0].c"` in Segmente zerlegen |
| | `EventEmitter` | Eigenständiges Pub/Sub |
