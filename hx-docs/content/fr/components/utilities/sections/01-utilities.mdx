# Utilitaires

Fonctions utilitaires et fournisseurs de contexte exportés par `@hxbl/components`.

---

## Construction de contenu

Construit le contenu du menu d'actions à partir de définitions d'action/groupe.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utilitaires de données / d'attributs

| Export | Rôle |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Résout un `$model` enfant, en matérialisant silencieusement `{}` lorsque l'emplacement est `null` / `undefined` (emplacements d'objet uniquement) |
| `HxDataPropToAttrValueComputer` | Registre par composant associant les props aux attributs `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Clé de registre (`'HxCommon'`) du calculateur partagé |
| `HxDataAttributesUtils` | Assistants pour calculer/normaliser les attributs de données |
| `HxConsole` / `HxConsoleDelegate` | Enveloppe de console utilisée par la bibliothèque ; prend en charge des délégués personnalisés |

## Utilitaires de champ de saisie

Fonctions fabriques pour les gestionnaires d'événements de champ de saisie.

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

<a id="repeated-event-guard"></a>

## Garde contre les événements répétés

`DOMUtils` ignore les événements répétés sur les paires balise/événement configurées tant qu'un gestionnaire antérieur est encore en cours d'exécution. La configuration par défaut protège `click` sur `button`, ce qui couvre des cas comme la soumission d'un formulaire deux fois.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Traitement d'un événement protégé :

- Avant l'exécution du gestionnaire, un attribut transitoire `data-hx-aemt-<event>` est écrit sur l'élément. Si cet attribut est déjà présent, l'événement répété est ignoré et le gestionnaire n'est pas appelé.
- Un gestionnaire synchrone libère la garde dès qu'il s'achève ; un gestionnaire qui renvoie une Promise la conserve jusqu'à ce que la promesse soit réglée. Seule la Promise du gestionnaire lui-même est suivie — le travail asynchrone lancé ailleurs (par exemple dans un écouteur de modèle) n'est pas couvert.
- Une promesse non réglée après 10 secondes consigne une erreur via `HxConsole`. Ajouter `data-hx-aemt-suppress-error-report=""` à l'élément pour désactiver ce rapport ; la garde reste malgré tout tenue jusqu'au règlement de la promesse.
- Les exceptions synchrones conservent leur sémantique normale, et les événements non configurés passent sans modification.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` expose la même vérification pour les gestionnaires personnalisés. L'appeler de façon synchrone dans l'écouteur, et supprimer l'attribut de garde renvoyé lorsque le gestionnaire se termine.

---

## Utilitaire de pagination

Lit et normalise les données de pagination depuis un modèle (ou depuis la racine `$model` lorsque `$field` est omis). `writePaginationData` est la contrepartie d'écriture utilisée par `HxTable`. Le `computePaginationData` de plus bas niveau est privé au module.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` est le mappeur facultatif au niveau de la prop `($model, value, context) => Partial<HxPaginationData>`. Tous les champs numériques sont convertis avec `Number` ; `pageNumber` vaut `1` par défaut, `pageSize` vaut `allowedPageSizes[0]`, `totalPages` vaut `1`.

---

## Utilitaires de téléversement

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` détecte le format à partir des octets magiques. Les téléversements en galerie acceptent JPEG, PNG, GIF, WEBP, BMP, APNG et AVIF.

---

## Vérification d'accept

Normalise une chaîne ou un tableau accept en une valeur d'attribut `accept` jointe par des virgules. Il renvoie `undefined` pour un résultat vide — ce n'est pas une fonction de validation.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

La validation du type de fichier est effectuée par le composant de téléversement par rapport à la valeur `accept` du navigateur et aux octets magiques ; `useAcceptCheck` avertit uniquement en cas de mauvaise configuration du mode galerie.

---

## Valeurs par défaut des icônes SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Chaîne / Nombre / Fichier / Format / Environnement

| Export | Rôle |
|--------|---------|
| `StringUtils` | Assistants de chaîne (casse, suppression d'espaces, vérifications de vacuité, etc.) |
| `StringChange` | Ensemble d'assistants de différence de caractères utilisé par l'édition du format-input |
| `NumberUtils` | Assistants de formatage/analyse de nombres sensibles à la locale |
| `FileUtils.sizeToStr(size)` | `[value, unit]` à partir d'un nombre d'octets |
| `HxFmt` / `HxFormatSettings` | Formateur partagé utilisé par les labels et l'affichage des dates/valeurs |
| `AnyUtils` | Petits assistants génériques |
| `DeviceCheck` | Vérifications des capacités du navigateur/de l'appareil |
| `BodyScrollLock` | Basé sur `body-scroll-lock` ; utilisé par les superpositions |

## Fournisseurs de contexte

Fournisseurs internes utilisant `EventEmitter` pour la communication entre composants :

| Fournisseur | API de contexte |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + écouteurs `on…` / `off…` |
| `HxTabHeaderProvider` | enregistrement d'écouteurs : `checkActive`, `active` + écouteurs `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + écouteurs `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + écouteurs `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + écouteurs `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Ces fournisseurs sont pilotés par événements, et non des conteneurs d'état. Les modules de fournisseur `select-options`, `tabs`, `panel` et `overlay` sont réexportés depuis le barrel du package ; les fournisseurs de téléversement et de superposition interne restent internes. `HxOverlayInternalProvider` n'existe pas ; le composant réel est `HxOverlayInternalContextProvider`.

---

## Kits de motifs (FormatInput)

Implémentations de kits de motifs intégrés et registre utilisés par `HxFormatInput` :

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

La classe de base abstraite (`AbstractHxFormatInputPatternKit`) n'est **pas** exportée depuis le barrel du package ; les kits externes ne peuvent donc pas actuellement être créés en l'étendant. S'enregistrer via `HxFormatInputPatternKitsInner.register(builder)` ; un motif non reconnu se rétrograde silencieusement en `HxInput` simple et consigne une erreur dans la console.

---

## Localisation des dates

`DateLocaleFormatUtils` fournit un formatage sensible à la locale pour les parties individuelles de date/heure en utilisant `Intl.DateTimeFormat.formatToParts()`. Tout le formatage est **basé sur UTC** — les dates sont transmises sous forme de `UTCDate` (un conteneur sans fuseau horaire autour du `Date` JS), de sorte que le fuseau horaire de l'hôte n'affecte jamais la sortie.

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

### Architecture des plugins

Les calendriers non grégoriens (japonais, minguo, bouddhique, coréen, copte, éthiopien, hébreu, islamique ×3, persan, indien, chinois) sont gérés par un système de plugins implémentant l'interface `DateLocaleNotGregorianProvider`. Chaque plugin déclare ses propres méthodes `accept()`, `calendar()`, `supportedLanguages()`, et éventuellement `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. La navigation dans le calendrier nécessite en plus un fournisseur de déplacement implémentant `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / hooks de limite), enregistré via `DateMoveUtils.enableNotGregorianMoveProvider()`.

Activer la prise en charge des calendriers spécifiques à la locale :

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

Le calendrier copte couvre deux ères : **Anno Martyrum** (AM, grégorien 284+) et **avant Dioclétien**. Les dates antérieures à Dioclétien renvoient le label d'ère `"ق.د"` depuis `eraAs()` ; l'année elle-même est formatée sans préfixe supplémentaire.

Le calendrier éthiopien couvre deux ères : **Anno Incarnationis** (A.I., grégorien 8+) et **avant l'Incarnation**. `eraAs()` renvoie `"ዓ.ዓ."` pour l'amharique et `"A.A."` pour les dates tigrigna antérieures à l'Incarnation (et `''` sinon). L'ère B.I. utilise les numéros d'année 5493–5500 (grégorien 1–8 apr. J.-C.).

La règle des années bissextiles du calendrier persan suit ICU (persncal.cpp) : un cycle de base de 33 ans comportant 8 années bissextiles (les années dont le reste appartient à `{1, 5, 9, 13, 17, 22, 26, 30}`), remplacé pour les années persanes 1502–2987 par une table de décalage du jour bissextile — chaque entrée X rend l'année X commune et l'année X+1 bissextile, déplaçant le jour bissextile d'un an. Les années ≥ 2988 reviennent à la règle simple modulo 33. Le fournisseur de déplacement implémente la même règle afin que la navigation et le formatage soient toujours cohérents avec l'Intl d'exécution.

**Résolution du calendrier** — les plugins doivent être `enable()` avant que les calendriers de locale ne soient disponibles ; une locale non enregistrée revient silencieusement au grégorien. Lorsque `gregorian` vaut `false`, `DateLocaleFormatUtils` résout le calendrier à partir de la locale via le `CALENDAR_MAP`, qui est alimenté par les `supportedLanguages()` de chaque plugin activé :

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

Les simples `fa` et `ps` ne sont pas acceptés par le plugin persan.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Gérés par plugin : `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (pas `zh-TW`) → `chinese`, `ko` / `ko-KR` → grégorien (le plugin coréen accepte la locale mais utilise le calendrier grégorien)

`HxDateTimeFormatCalendar` prend en charge les 18 valeurs de calendrier ECMA-402 :

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugins de calendrier personnalisés

Implémenter l'interface `DateLocaleNotGregorianProvider` pour ajouter la prise en charge d'un calendrier personnalisé :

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

Pour la navigation dans le calendrier, enregistrer en plus un fournisseur de déplacement implémentant `DateMoveNotGregorianProvider` :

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

`DateLocaleFormatUtils.getWeekInfo()` lit les jours de week-end et le premier jour de la semaine sensibles à la locale à partir des données CLDR :

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Lorsque `gregorian` vaut `true`, tout le formatage utilise le calendrier grégorien. Lorsque `gregorian` vaut `false`, le calendrier spécifique à la locale issu du `CALENDAR_MAP` est utilisé, avec repli sur le grégorien en l'absence de mappage.
