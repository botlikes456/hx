# Hulpmiddelen

Hulpfuncties en contextproviders die worden geëxporteerd door `@hxbl/components`.

---

## Inhoud bouwen

Construeert inhoud voor een actiemenu op basis van actie-/groepdefinities.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Data-/attribuuthulpmiddelen

| Export | Doel |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Resolveert een kind-`$model`, en materialiseert stilzwijgend `{}` wanneer de slot `null` / `undefined` is (alleen object-slots) |
| `HxDataPropToAttrValueComputer` | Register per component dat props aan `data-hx-*`-attributen koppelt |
| `HxCommonDataPropToAttrValueComputerKey` | Registersleutel (`'HxCommon'`) voor de gedeelde computer |
| `HxDataAttributesUtils` | Helpers voor het berekenen/normaliseren van data-attributen |
| `HxConsole` / `HxConsoleDelegate` | Consolewrapper gebruikt door de bibliotheek; ondersteunt aangepaste delegates |

## Invoerhulpmiddelen

Fabrieksfuncties voor eventhandlers voor invoer.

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

## Herhaalde-eventbewaking

`DOMUtils` verwerpt herhaalde events op geconfigureerde tag-/eventparen terwijl een eerdere handler nog bezig is. De standaardconfiguratie bewaakt `click` op `button`, wat patronen zoals twee keer een formulier verzenden dekt.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Hoe een bewaakt event wordt afgehandeld:

- Voordat de handler draait, wordt een tijdelijk attribuut `data-hx-aemt-<event>` op het element geschreven. Als dat attribuut al aanwezig is, wordt het herhaalde event genegeerd en wordt de handler niet aangeroepen.
- Een synchrone handler geeft de bewaking vrij zodra deze terugkeert; een handler die een Promise teruggeeft, houdt deze vast tot de promise resolvet. Alleen de eigen Promise van de handler wordt gevolgd — asynchroon werk dat elders is gestart (bijvoorbeeld binnen een modellistener) valt er niet onder.
- Een promise die na 10 seconden niet is geresolved, logt een fout via `HxConsole`. Voeg `data-hx-aemt-suppress-error-report=""` toe aan het element om die melding uit te schakelen; de bewaking blijft wel vastgehouden tot de promise resolvet.
- Synchrone throws behouden hun normale semantiek, en niet-geconfigureerde events worden ongewijzigd doorgegeven.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` biedt dezelfde controle voor aangepaste handlers. Roep het synchroon aan binnen de listener, en verwijder het teruggegeven bewakingsattribuut wanneer de handler klaar is.

---

## Pagineringshulpmiddel

Leest en normaliseert pagineringsgegevens uit een model (of vanuit de root `$model` wanneer `$field` is weggelaten). `writePaginationData` is de bijbehorende terugschrijving die door `HxTable` wordt gebruikt. De lagere `computePaginationData` is modul-privé.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` is de optionele mapper op propniveau `($model, value, context) => Partial<HxPaginationData>`. Alle numerieke velden worden met `Number` gecoerced; `pageNumber` staat standaard op `1`, `pageSize` op `allowedPageSizes[0]`, `totalPages` op `1`.

---

## Uploadhulpmiddelen

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` detecteert het formaat via magic bytes. Galerij-uploads accepteren JPEG, PNG, GIF, WEBP, BMP, APNG en AVIF.

---

## Accept-controle

Normaliseert een accept-string of -array naar een kommagescheiden waarde voor het `accept`-attribuut. Het geeft `undefined` terug voor een leeg resultaat — het is geen validatiefunctie.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Bestandstypevalidatie zelf wordt door de uploadcomponent gedaan tegen de browser-`accept`-waarde en magic bytes; `useAcceptCheck` waarschuwt alleen over foutconfiguratie in galerijmodus.

---

## SVG-pictogramstandaarden

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## String / getal / bestand / formaat / omgeving

| Export | Doel |
|--------|---------|
| `StringUtils` | Stringhelpers (hoofdletters, trimmen, leegtecontroles, …) |
| `StringChange` | Set van tekenverschilhulpen gebruikt bij het bewerken van format-input |
| `NumberUtils` | Locatiebewuste helpers voor getalopmaak/parsen |
| `FileUtils.sizeToStr(size)` | `[value, unit]` uit een aantal bytes |
| `HxFmt` / `HxFormatSettings` | Gedeelde formatter gebruikt door labels en datum-/waardeweergave |
| `AnyUtils` | Kleine generieke helpers |
| `DeviceCheck` | Controles van browser-/apparaatmogelijkheden |
| `BodyScrollLock` | Gebaseerd op `body-scroll-lock`; gebruikt door overlays |

## Contextproviders

Interne providers die `EventEmitter` gebruiken voor communicatie tussen componenten:

| Provider | Context-API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + `on…` / `off…`-listeners |
| `HxTabHeaderProvider` | listenerregistratie: `checkActive`, `active` + `on…` / `off…`-listeners |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + `on…` / `off…`-listeners |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + `on…` / `off…`-listeners |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + `on…` / `off…`-listeners |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Deze providers zijn eventgestuurd, geen statuscontainers. De providermodules `select-options`, `tabs`, `panel` en `overlay` worden opnieuw geëxporteerd uit de package-barrel; de upload- en overlay-interne providers blijven intern. `HxOverlayInternalProvider` bestaat niet; de werkelijke component is `HxOverlayInternalContextProvider`.

---

## Patronenkits (FormatInput)

Ingebouwde implementaties van patronenkits en het register dat door `HxFormatInput` wordt gebruikt:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

De abstracte basisklasse (`AbstractHxFormatInputPatternKit`) wordt **niet** geëxporteerd uit de package-barrel, dus externe kits kunnen momenteel niet worden geschreven door deze uit te breiden. Registreer via `HxFormatInputPatternKitsInner.register(builder)`; een niet-herkend patroon degradeert stilzwijgend naar een gewone `HxInput` en logt een consolefout.

---

## Datumlokalisatie

`DateLocaleFormatUtils` biedt locatiebewuste opmaak voor afzonderlijke datum-/tijdonderdelen met `Intl.DateTimeFormat.formatToParts()`. Alle opmaak is **UTC-gebaseerd** — datums worden doorgegeven als `UTCDate` (een tijdzonevrije wrapper over de JS `Date`), zodat de tijdzone van de host de uitvoer nooit beïnvloedt.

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

### Pluginarchitectuur

Niet-Gregoriaanse kalenders (Japans, Minguo, boeddhistisch, Koreaans, Koptisch, Ethiopisch, Hebreeuws, islamitisch ×3, Perzisch, Indiaas, Chinees) worden beheerd via een pluginsysteem dat de interface `DateLocaleNotGregorianProvider` implementeert. Elke plugin declareert zijn eigen `accept()`, `calendar()`, `supportedLanguages()`, en optionele methoden `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. Kalendernavigatie vereist daarnaast een move-provider die `DateMoveNotGregorianProvider` implementeert (`moveYear` / `moveMonth` / grenshaken), geregistreerd via `DateMoveUtils.enableNotGregorianMoveProvider()`.

Schakel locatiespecifieke kalenderondersteuning in:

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

De Koptische kalender omvat twee tijdperken: **Anno Martyrum** (AM, Gregoriaans 284+) en **Before Diocletian**. Before-Diocletian-datums geven het tijdperklabel `"ق.د"` terug uit `eraAs()`; het jaar zelf wordt geformatteerd zonder extra voorvoegsel.

De Ethiopische kalender omvat twee tijdperken: **Anno Incarnationis** (A.I., Gregoriaans 8+) en **Before Incarnation**. `eraAs()` geeft `"ዓ.ዓ."` terug voor Amharisch en `"A.A."` voor Tigrinya Before-Incarnation-datums (en `''` anders). Het B.I.-tijdperk gebruikt jaartallen 5493–5500 (Gregoriaans 1–8 n.C.).

De schrikkelregel van de Perzische kalender volgt ICU (persncal.cpp): een basiscyclus van 33 jaar met 8 schrikkeljaren (jaren waarvan de rest in `{1, 5, 9, 13, 17, 22, 26, 30}` valt), overschreven voor Perzische jaren 1502–2987 door een verschuivingstabel voor de schrikkeldag — elk item X maakt jaar X gewoon en jaar X+1 schrikkel, waardoor de schrikkeldag één jaar naar voren schuift. Jaren ≥ 2988 vallen terug op de gewone mod-33-regel. De move-provider implementeert dezelfde regel zodat navigatie en opmaak altijd overeenkomen met de Intl-runtime.

**Kalenderresolutie** — plugins moeten `enable()`d zijn voordat locale-kalenders beschikbaar zijn; een niet-geregistreerde locale valt stilzwijgend terug op Gregoriaans. Wanneer `gregorian` `false` is, resolveert `DateLocaleFormatUtils` de kalender uit de locale via de `CALENDAR_MAP`, die wordt gevuld vanuit de `supportedLanguages()` van elke ingeschakelde plugin:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

Kale `fa` en kale `ps` worden niet geaccepteerd door de Perzische plugin.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Pluginbeheerd: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (niet `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregoriaans (de Koreaanse plugin accepteert de locale maar gebruikt de Gregoriaanse kalender)

`HxDateTimeFormatCalendar` ondersteunt alle 18 ECMA-402-kalenderwaarden:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Aangepaste kalenderplugins

Implementeer de interface `DateLocaleNotGregorianProvider` om ondersteuning voor een aangepaste kalender toe te voegen:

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

Registreer voor kalendernavigatie daarnaast een move-provider die `DateMoveNotGregorianProvider` implementeert:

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

`DateLocaleFormatUtils.getWeekInfo()` leest locatiebewuste weekend- en eerste-weekdaggegevens uit CLDR-gegevens:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Wanneer `gregorian` `true` is, gebruikt alle opmaak de Gregoriaanse kalender. Wanneer `gregorian` `false` is, wordt de locatiespecifieke kalender uit `CALENDAR_MAP` gebruikt, met terugval op Gregoriaans als er geen koppeling bestaat.
