# Utilità

Funzioni di utilità e provider di contesto esportati da `@hxbl/components`.

---

## Costruzione di contenuti

Costruisce il contenuto di un menu di azioni da definizioni di azioni/gruppi.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utilità dati / attributi

| Export | Scopo |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Risolve un `$model` figlio, materializzando silenziosamente `{}` quando lo slot è `null` / `undefined` (solo slot oggetto) |
| `HxDataPropToAttrValueComputer` | Registro per componente che mappa prop su attributi `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Chiave del registro (`'HxCommon'`) per il computer condiviso |
| `HxDataAttributesUtils` | Helper per calcolare/normalizzare gli attributi data |
| `HxConsole` / `HxConsoleDelegate` | Wrapper di console usato dalla libreria; supporta delegate personalizzati |

## Utilità di input

Funzioni factory per i gestori di eventi di input.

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

## Guardia di eventi ripetuti

`DOMUtils` scarta gli eventi ripetuti sulle coppie tag/evento configurate mentre un
gestore precedente è ancora in esecuzione. La configurazione predefinita protegge `click` su `button`,
che copre pattern come l'invio di un form due volte.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Come viene gestito un evento protetto:

- Prima dell'esecuzione del gestore, un attributo transitorio `data-hx-aemt-<event>` viene
  scritto sull'elemento. Se quell'attributo è già presente, l'evento ripetuto viene ignorato e il gestore non viene chiamato.
- Un gestore sincrono rilascia la guardia appena ritorna; un gestore che
  restituisce una Promise la mantiene fino al completamento della promise. Viene tracciata solo la Promise del gestore stesso — il lavoro asincrono
  avviato altrove (ad esempio dentro un listener del modello) non è coperto.
- Una promise che non si è risolta dopo 10 secondi registra un errore tramite
  `HxConsole`. Aggiungi `data-hx-aemt-suppress-error-report=""` all'elemento per disattivare
  quella segnalazione; la guardia resta comunque attiva fino al completamento della promise.
- Le eccezioni sincrone mantengono la loro semantica normale e gli eventi non configurati
  passano invariati.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` espone lo stesso controllo
per i gestori personalizzati. Chiamalo in modo sincrono dentro il listener e rimuovi l'attributo
di guardia restituito quando il gestore termina.

---

## Utilità di paginazione

Legge e normalizza i dati di paginazione da un modello (o dalla radice `$model` quando `$field` è omesso). `writePaginationData` è la controparte di scrittura usata da `HxTable`. Il `computePaginationData` di livello inferiore è privato del modulo.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` è il mapper facoltativo a livello di prop `($model, value, context) => Partial<HxPaginationData>`. Tutti i campi numerici vengono convertiti con `Number`; `pageNumber` usa `1` per impostazione predefinita, `pageSize` `allowedPageSizes[0]`, `totalPages` `1`.

---

## Utilità di upload

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` rileva il formato dai magic bytes. Gli upload in gallery accettano JPEG, PNG, GIF, WEBP, BMP, APNG e AVIF.

---

## Controllo accept

Normalizza una stringa o un array accept in un valore di attributo `accept` unito da virgole. Restituisce `undefined` per un risultato vuoto — non è una funzione di validazione.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

La validazione del tipo di file stessa viene eseguita dal componente upload rispetto al valore `accept` del browser e ai magic bytes; `useAcceptCheck` avvisa solo della configurazione errata della modalità gallery.

---

## Valori predefiniti delle icone SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Stringa / numero / file / formato / ambiente

| Export | Scopo |
|--------|---------|
| `StringUtils` | Helper per stringhe (maiuscole/minuscole, trim, controlli di vuoto, …) |
| `StringChange` | Insieme di helper di diff tra caratteri usato dalla modifica di format-input |
| `NumberUtils` | Helper di formattazione/parsing numerico consapevole della locale |
| `FileUtils.sizeToStr(size)` | `[value, unit]` da un conteggio di byte |
| `HxFmt` / `HxFormatSettings` | Formattatore condiviso usato da etichette e visualizzazione di date/valori |
| `AnyUtils` | Piccoli helper generici |
| `DeviceCheck` | Controlli delle capacità di browser/dispositivo |
| `BodyScrollLock` | Basato su `body-scroll-lock`; usato dagli overlay |

## Provider di contesto

Provider interni che usano `EventEmitter` per la comunicazione tra componenti:

| Provider | API del contesto |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + listener `on…` / `off…` |
| `HxTabHeaderProvider` | registrazione dei listener: `checkActive`, `active` + listener `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + listener `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + listener `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + listener `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Questi provider sono guidati da eventi, non contenitori di stato. I moduli dei provider `select-options`, `tabs`, `panel` e `overlay` sono riesportati dal barrel del pacchetto; i provider di upload e overlay-internal restano interni. `HxOverlayInternalProvider` non esiste; il componente reale è `HxOverlayInternalContextProvider`.

---

## Kit di pattern (FormatInput)

Implementazioni integrate dei kit di pattern e registro usato da `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

La classe base astratta (`AbstractHxFormatInputPatternKit`) **non** è esportata dal barrel del pacchetto, quindi attualmente i kit esterni non possono essere scritti estendendola. Registrati tramite `HxFormatInputPatternKitsInner.register(builder)`; un pattern non riconosciuto ripiega silenziosamente su un semplice `HxInput` e registra un errore in console.

---

## Localizzazione delle date

`DateLocaleFormatUtils` fornisce formattazione consapevole della locale per singole parti di data/ora usando `Intl.DateTimeFormat.formatToParts()`. Tutta la formattazione è **basata su UTC** — le date vengono passate come `UTCDate` (un wrapper senza fuso orario sul `Date` JS), quindi il fuso orario dell'host non influenza mai l'output.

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

### Architettura dei plugin

I calendari non gregoriani (giapponese, Minguo, buddhista, coreano, copto, etiope, ebraico, islamico ×3, persiano, indiano, cinese) sono gestiti tramite un sistema di plugin che implementa l'interfaccia `DateLocaleNotGregorianProvider`. Ogni plugin dichiara i propri metodi `accept()`, `calendar()`, `supportedLanguages()` e facoltativamente `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. La navigazione del calendario richiede inoltre un provider di spostamento che implementa `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / hook di confine), registrato tramite `DateMoveUtils.enableNotGregorianMoveProvider()`.

Abilita il supporto al calendario specifico della locale:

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

Il calendario copto comprende due ere: **Anno Martyrum** (AM, gregoriano 284+) e **Before Diocletian**. Le date Before-Diocletian restituiscono l'etichetta di era `"ق.د"` da `eraAs()`; l'anno stesso viene formattato senza un prefisso aggiuntivo.

Il calendario etiope comprende due ere: **Anno Incarnationis** (A.I., gregoriano 8+) e **Before Incarnation**. `eraAs()` restituisce `"ዓ.ዓ."` per l'amarico e `"A.A."` per il tigrino per le date Before-Incarnation (e `''` altrimenti). L'era B.I. usa numeri di anno 5493–5500 (gregoriano 1–8 d.C.).

La regola dei bisestili del calendario persiano segue ICU (persncal.cpp): un ciclo base di 33 anni
con 8 anni bisestili (anni il cui resto è in `{1, 5, 9, 13, 17, 22, 26, 30}`),
sovrascritta per gli anni persiani 1502–2987 da una tabella di scostamento del giorno bisestile — ogni voce X
rende l'anno X comune e l'anno X+1 bisestile, spostando il giorno bisestile avanti di un anno.
Gli anni ≥ 2988 tornano alla semplice regola mod-33. Il provider di spostamento implementa
la stessa regola, così navigazione e formattazione concordano sempre con l'Intl del runtime.

**Risoluzione del calendario** — i plugin devono essere `enable()`d prima che i calendari della locale siano disponibili; una locale non registrata ripiega silenziosamente sul gregoriano. Quando `gregorian` è `false`, `DateLocaleFormatUtils` risolve il calendario dalla locale tramite `CALENDAR_MAP`, popolata dai `supportedLanguages()` di ogni plugin abilitato:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

Il solo `fa` e il solo `ps` non sono accettati dal plugin persiano.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Gestiti dai plugin: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (non `zh-TW`) → `chinese`, `ko` / `ko-KR` → gregoriano (il plugin coreano accetta la locale ma usa il calendario gregoriano)

`HxDateTimeFormatCalendar` supporta tutti i 18 valori di calendario ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugin di calendario personalizzati

Implementa l'interfaccia `DateLocaleNotGregorianProvider` per aggiungere il supporto a un calendario personalizzato:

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

Per la navigazione del calendario, registra inoltre un provider di spostamento che implementa `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` legge i dati CLDR su weekend e primo giorno della settimana consapevoli della locale:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Quando `gregorian` è `true`, tutta la formattazione usa il calendario gregoriano. Quando `gregorian` è `false`, viene usato il calendario specifico della locale da `CALENDAR_MAP`, ripiegando sul gregoriano se non esiste una mappatura.
