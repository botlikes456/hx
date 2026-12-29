# Hilfsfunktionen

Hilfsfunktionen und Kontext-Provider, die von `@hxbl/components` exportiert werden.

---

## Inhalt erstellen

Konstruiert Aktionsmenü-Inhalt aus Aktions-/Gruppendefinitionen.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Daten- / Attribut-Hilfsfunktionen

| Export | Zweck |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Löst ein Kind-`$model` auf und materialisiert stillschweigend `{}`, wenn der Slot `null` / `undefined` ist (nur Objekt-Slots) |
| `HxDataPropToAttrValueComputer` | Registry pro Komponente, die Props auf `data-hx-*`-Attribute abbildet |
| `HxCommonDataPropToAttrValueComputerKey` | Registry-Schlüssel (`'HxCommon'`) für den gemeinsamen Computer |
| `HxDataAttributesUtils` | Hilfsfunktionen zum Berechnen/Normalisieren von Datenattributen |
| `HxConsole` / `HxConsoleDelegate` | Konsolen-Wrapper der Bibliothek; unterstützt benutzerdefinierte Delegates |

## Eingabe-Hilfsfunktionen

Factory-Funktionen für Event-Handler von Eingaben.

```ts
import {
  createHxInputFocusHandler,
  createHxInputKeyDownHandler,
  createHxInputCompositionStartHandler,
  createHxInputCompositionEndHandler,
  createHxInputBlurHandler,
} from '@hxbl/components';
```

---

## Schutz vor wiederholten Events

`DOMUtils` verwirft wiederholte Events für konfigurierte Tag-/Event-Paare, solange ein vorheriger Handler noch läuft. Die Standardkonfiguration schützt `click` auf `button`, was Muster wie das doppelte Absenden eines Formulars abdeckt.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

So wird ein geschütztes Event behandelt:

- Bevor der Handler läuft, wird ein temporäres Attribut `data-hx-aemt-<event>` auf das Element geschrieben. Ist dieses Attribut bereits vorhanden, wird das wiederholte Event ignoriert und der Handler nicht aufgerufen.
- Ein synchroner Handler gibt den Schutz frei, sobald er zurückkehrt; ein Handler, der ein Promise zurückgibt, hält ihn, bis das Promise erfüllt ist. Nur das eigene Promise des Handlers wird verfolgt — asynchrone Arbeit, die anderswo gestartet wird (zum Beispiel in einem Modell-Listener), ist nicht abgedeckt.
- Ein Promise, das nach 10 Sekunden nicht erfüllt ist, protokolliert einen Fehler über `HxConsole`. Füge `data-hx-aemt-suppress-error-report=""` zum Element hinzu, um diese Meldung abzuwählen; der Schutz bleibt bis zur Erfüllung des Promises erhalten.
- Synchrone Würfe behalten ihre normalen Semantiken, und nicht konfigurierte Events werden unverändert durchgereicht.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` stellt dieselbe Prüfung für benutzerdefinierte Handler bereit. Rufe sie synchron innerhalb des Listeners auf und entferne das zurückgegebene Schutzattribut, wenn der Handler fertig ist.

---

## Pagination-Hilfsfunktion

Liest und normalisiert Pagination-Daten aus einem Modell (oder aus der `$model`-Wurzel, wenn `$field` weggelassen wird). `writePaginationData` ist das Gegenstück zum Zurückschreiben, verwendet von `HxTable`. Das niedrigere `computePaginationData` ist modulintern.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` ist der optionale Mapper auf Prop-Ebene `($model, value, context) => Partial<HxPaginationData>`. Alle numerischen Felder werden mit `Number` erzwungen; `pageNumber` ist standardmäßig `1`, `pageSize` `allowedPageSizes[0]`, `totalPages` `1`.

---

## Upload-Hilfsfunktionen

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` erkennt das Format anhand von Magic Bytes. Galerie-Uploads akzeptieren JPEG, PNG, GIF, WEBP, BMP, APNG und AVIF.

---

## Accept-Prüfung

Normalisiert einen Accept-String oder ein -Array zu einem mit Komma verbundenen `accept`-Attributwert. Für ein leeres Ergebnis gibt es `undefined` zurück — es ist keine Validierungsfunktion.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Die Dateityp-Validierung selbst erfolgt durch die Upload-Komponente anhand des `accept`-Werts des Browsers und der Magic Bytes; `useAcceptCheck` warnt nur bei einer Fehlkonfiguration im Galeriemodus.

---

## SVG-Symbol-Standardwerte

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## String / Zahl / Datei / Format / Umgebung

| Export | Zweck |
|--------|---------|
| `StringUtils` | String-Hilfsfunktionen (Groß-/Kleinschreibung, Trimmen, Leerheitsprüfungen, …) |
| `StringChange` | Zeichen-Diff-Hilfsset für die FormatInput-Bearbeitung |
| `NumberUtils` | Lokalisierungsbewusste Hilfsfunktionen zum Formatieren/Parsen von Zahlen |
| `FileUtils.sizeToStr(size)` | `[value, unit]` aus einer Byteanzahl |
| `HxFmt` / `HxFormatSettings` | Gemeinsamer Formatierer für Labels und Datums-/Wertanzeige |
| `AnyUtils` | Kleine generische Hilfsfunktionen |
| `DeviceCheck` | Browser-/Gerätefähigkeitsprüfungen |
| `BodyScrollLock` | Basiert auf `body-scroll-lock`; verwendet von Overlays |

## Kontext-Provider

Interne Provider, die `EventEmitter` für die Kommunikation zwischen Komponenten verwenden:

| Provider | Kontext-API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + `on…`- / `off…`-Listener |
| `HxTabHeaderProvider` | Listener-Registrierung: `checkActive`, `active` + `on…`- / `off…`-Listener |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + `on…`- / `off…`-Listener |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + `on…`- / `off…`-Listener |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + `on…`- / `off…`-Listener |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Diese Provider sind ereignisgesteuert, keine Zustandscontainer. Die Provider-Module für `select-options`, `tabs`, `panel` und `overlay` werden aus dem Paket-Barrel re-exportiert; die Provider für Upload und Overlay-Interna bleiben intern. `HxOverlayInternalProvider` existiert nicht; die tatsächliche Komponente ist `HxOverlayInternalContextProvider`.

---

## Pattern-Kits (FormatInput)

Eingebaute Pattern-Kit-Implementierungen und die von `HxFormatInput` verwendete Registry:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

Die abstrakte Basisklasse (`AbstractHxFormatInputPatternKit`) wird **nicht** aus dem Paket-Barrel exportiert, daher können externe Kits derzeit nicht durch Erweitern erstellt werden. Registriere über `HxFormatInputPatternKitsInner.register(builder)`; ein unbekanntes Muster wird stillschweigend auf ein einfaches `HxInput` herabgestuft und protokolliert einen Konsolenfehler.

---

## Datumslokalisierung

`DateLocaleFormatUtils` bietet lokalisierungsbewusste Formatierung für einzelne Datums-/Zeitteile mit `Intl.DateTimeFormat.formatToParts()`. Die gesamte Formatierung ist **UTC-basiert** — Daten werden als `UTCDate` übergeben (ein zeitzonenfreier Wrapper um das JS-`Date`), sodass die Host-Zeitzone die Ausgabe nie beeinflusst.

```ts
import { DateLocaleFormatUtils, UTCDate } from '@hxbl/components';

const date = UTCDate.of(2025, 6, 6); // 2025-07-06

// Locale-aware part formatting
DateLocaleFormatUtils.formatYear(date, 'ja-JP', false);  // "7年" (era is a separate part)
DateLocaleFormatUtils.formatYear(date, 'ja-JP', true);   // "2025" (forced Gregorian, digits only)
DateLocaleFormatUtils.formatMonth(date, 'zh-CN', false); // "7月"
DateLocaleFormatUtils.formatDay(date, 'en-US', true);    // "6"
DateLocaleFormatUtils.formatWeekday(date, 'zh-CN', true); // "日" (weekday prefix omitted)
DateLocaleFormatUtils.formatEra(date, 'ja-JP', false);   // "令和"
```

### Plugin-Architektur

Nicht-gregorianische Kalender (japanisch, Minguo, buddhistisch, koreanisch, koptisch, äthiopisch, hebräisch, islamisch ×3, persisch, indisch, chinesisch) werden über ein Plugin-System verwaltet, das die Schnittstelle `DateLocaleNotGregorianProvider` implementiert. Jedes Plugin deklariert seine eigenen Methoden `accept()`, `calendar()`, `supportedLanguages()` und optional `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. Die Kalendernavigation benötigt zusätzlich einen Move-Provider, der `DateMoveNotGregorianProvider` implementiert (`moveYear` / `moveMonth` / Boundary-Hooks), registriert über `DateMoveUtils.enableNotGregorianMoveProvider()`.

Lokalisierungsspezifische Kalenderunterstützung aktivieren:

```ts
import {
  DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils,
  DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils,
  DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils,
  DatePersianUtils
} from '@hxbl/components';

DateCopticUtils.enable();           // ar-EG → coptic (Anno Martyrum)
DateEthiopicUtils.enable();         // am-ET / ti-ET → ethiopic (Incarnation Era)
DateJapaneseUtils.enable();         // ja / ja-JP → japanese
DateMinguoUtils.enable();           // zh-TW / zh-Hant-TW → roc (Minguo)
DateKoreanUtils.enable();           // ko / ko-KR / ko-KP → Gregorian (no special calendar)
DateBuddhistUtils.enable();         // th / th-TH → buddhist
DateHebrewUtils.enable();           // he / he-IL → hebrew
DateIslamicUtils.enable();          // ar-DZ / ar-MA / ar-TN → islamic
DateIslamicCivilUtils.enable();     // ar-AE / ar-IQ / ar-SY / ... → islamic-civil
DateIslamicUmalquraUtils.enable();  // ar-SA / ar-OM / ar-YE / ... → islamic-umalqura
DateIndianUtils.enable();           // hi / hi-IN / en-IN → indian
DatePersianUtils.enable();          // fa / fa-IR / ckb-IR / ... → persian
DateChineseUtils.enable();          // zh-CN → chinese

DateCopticUtils.disable();          // Remove the Coptic plugin (each plugin also exposes disable())
```

Der koptische Kalender umfasst zwei Epochen: **Anno Martyrum** (AM, gregorianisch 284+) und **Before Diocletian**. Daten vor Diokletian geben den Epochennamen `"ق.د"` aus `eraAs()` zurück; das Jahr selbst wird ohne zusätzlichen Präfix formatiert.

Der äthiopische Kalender umfasst zwei Epochen: **Anno Incarnationis** (A.I., gregorianisch 8+) und **Before Incarnation**. `eraAs()` gibt `"ዓ.ዓ."` für Amharisch und `"A.A."` für Tigrinya bei Daten vor der Inkarnation zurück (und sonst `''`). Die B.I.-Epoche verwendet die Jahreszahlen 5493–5500 (gregorianisch 1–8 n. Chr.).

Die Schaltjahrregel des persischen Kalenders folgt ICU (persncal.cpp): ein Basis-Zyklus von 33 Jahren mit 8 Schaltjahren (Jahre, deren Rest in `{1, 5, 9, 13, 17, 22, 26, 30}` liegt), überschrieben für persische Jahre 1502–2987 durch eine Tabelle zur Schalttagverschiebung — jeder Eintrag X macht Jahr X zum Gemeinjahr und Jahr X+1 zum Schaltjahr, indem er den Schalttag ein Jahr vorverlegt. Jahre ≥ 2988 fallen auf die einfache Modulo-33-Regel zurück. Der Move-Provider implementiert dieselbe Regel, damit Navigation und Formatierung immer mit der Intl-Laufzeit übereinstimmen.

**Kalenderauflösung** — Plugins müssen mit `enable()` aktiviert werden, bevor lokalisierte Kalender verfügbar sind; eine nicht registrierte Lokalisierung fällt stillschweigend auf den gregorianischen Kalender zurück. Wenn `gregorian` `false` ist, löst `DateLocaleFormatUtils` den Kalender aus der Lokalisierung über die `CALENDAR_MAP` auf, die aus `supportedLanguages()` jedes aktivierten Plugins befüllt wird:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

Die nackten Codes `fa` und `ps` werden vom persischen Plugin nicht akzeptiert.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Plugin-verwaltet: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (nicht `zh-TW`) → `chinese`, `ko` / `ko-KR` → gregorianisch (das koreanische Plugin akzeptiert die Lokalisierung, verwendet aber den gregorianischen Kalender)

`HxDateTimeFormatCalendar` unterstützt alle 18 ECMA-402-Kalenderwerte:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Eigene Kalender-Plugins

Implementiere die Schnittstelle `DateLocaleNotGregorianProvider`, um eigene Kalenderunterstützung hinzuzufügen:

```ts
import type { DateLocaleNotGregorianProvider } from '@hxbl/components';
import { DateLocaleFormatUtils } from '@hxbl/components';

const myPlugin: DateLocaleNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  calendar() { return 'dangi'; },
  supportedLanguages() { return ['my-LOCALE']; },
  eraAs(date, partsOf, lang) { /* custom era formatting */ },
  yearAs(date, partsOf, lang) { /* custom year formatting */ },
  yearHeaderLabel(value, era, year, lang) { /* custom year label */ },
  monthHeaderLabel(value, era, year, month, lang) { /* custom month label */ },
  eraOfDays(days, lang) { /* era markers per day */ },
};

DateLocaleFormatUtils.enableNotGregorianLocaleProvider(myPlugin);
DateLocaleFormatUtils.disableNotGregorianLocaleProvider(myPlugin);
```

Für die Kalendernavigation registriere zusätzlich einen Move-Provider, der `DateMoveNotGregorianProvider` implementiert:

```ts
import { DateMoveUtils, type DateMoveNotGregorianProvider } from '@hxbl/components';

const myMovePlugin: DateMoveNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  moveYear(date, yearOffset, lang) { /* ... */ },
  moveMonth(date, monthOffset, lang) { /* ... */ },
  isPreviousYearAllowed(lang, firstDayOfCurrentMonthOfGregory) { /* ... */ },
  // isNextYearAllowed / isPreviousMonthAllowed / isNextMonthAllowed ...
};

DateMoveUtils.enableNotGregorianMoveProvider(myMovePlugin);
```

`DateLocaleFormatUtils.getWeekInfo()` liest lokalisierungsbewusste Wochenenden und den ersten Wochentag aus CLDR-Daten:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Wenn `gregorian` `true` ist, verwendet die gesamte Formatierung den gregorianischen Kalender. Wenn `gregorian` `false` ist, wird der lokalisierungsspezifische Kalender aus `CALENDAR_MAP` verwendet, mit Rückfall auf den gregorianischen Kalender, wenn keine Zuordnung existiert.
