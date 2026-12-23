# Utilidades

Funciones utilitarias y proveedores de contexto exportados por `@hxbl/components`.

---

## Construcción de contenido

Construye contenido de menú de acciones a partir de definiciones de acción/grupo.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utilidades de datos / atributos

| Exportación | Propósito |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Resuelve un `$model` hijo, materializando silenciosamente `{}` cuando la ranura es `null` / `undefined` (solo ranuras de objeto) |
| `HxDataPropToAttrValueComputer` | Registro por componente que mapea props a atributos `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Clave de registro (`'HxCommon'`) para el ordenador compartido |
| `HxDataAttributesUtils` | Ayudantes para calcular/normalizar atributos de datos |
| `HxConsole` / `HxConsoleDelegate` | Contenedor de consola usado por la biblioteca; admite delegados personalizados |

## Utilidades de entrada

Funciones de fábrica para manejadores de eventos de entrada.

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

## Protección de eventos repetidos

`DOMUtils` descarta eventos repetidos en pares etiqueta/evento configurados mientras un manejador anterior sigue ejecutándose. La configuración predeterminada protege `click` en `button`, lo que cubre patrones como enviar un formulario dos veces.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Cómo se maneja un evento protegido:

- Antes de que se ejecute el manejador, se escribe un atributo transitorio `data-hx-aemt-<event>` en el elemento. Si ese atributo ya está presente, el evento repetido se ignora y el manejador no se llama.
- Un manejador síncrono libera la protección en cuanto retorna; un manejador que devuelve una Promesa la mantiene hasta que la promesa se resuelve. Solo se rastrea la propia Promesa del manejador: el trabajo asíncrono iniciado en otro lugar (por ejemplo dentro de un escucha del modelo) no está cubierto.
- Una promesa que no se ha resuelto después de 10 segundos registra un error mediante `HxConsole`. Añade `data-hx-aemt-suppress-error-report=""` al elemento para excluirte de ese informe; la protección se sigue manteniendo hasta que la promesa se resuelve.
- Los lanzamientos síncronos conservan su semántica normal, y los eventos no configurados pasan sin cambios.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` expone la misma comprobación para manejadores personalizados. Llámalo de forma síncrona dentro del escucha y elimina el atributo de protección devuelto cuando termine el manejador.

---

## Utilidad de paginación

Lee y normaliza los datos de paginación de un modelo (o desde la raíz de `$model` cuando se omite `$field`). `writePaginationData` es la contraparte de escritura usada por `HxTable`. El `computePaginationData` de nivel inferior es privado del módulo.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` es el mapeador opcional a nivel de prop `($model, value, context) => Partial<HxPaginationData>`. Todos los campos numéricos se convierten con `Number`; `pageNumber` toma `1` por defecto, `pageSize` toma `allowedPageSizes[0]`, `totalPages` toma `1`.

---

## Utilidades de upload

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` detecta el formato a partir de bytes mágicos. Las subidas de galería aceptan JPEG, PNG, GIF, WEBP, BMP, APNG y AVIF.

---

## Comprobación de accept

Normaliza una cadena o array de accept en un valor de atributo `accept` unido por comas. Devuelve `undefined` para un resultado vacío: no es una función de validación.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

La validación del tipo de archivo en sí la realiza el componente de upload contra el valor `accept` del navegador y los bytes mágicos; `useAcceptCheck` solo advierte de una mala configuración del modo galería.

---

## Valores predeterminados de iconos SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Cadena / Número / Archivo / Formato / Entorno

| Exportación | Propósito |
|--------|---------|
| `StringUtils` | Ayudantes de cadena (mayúsculas/minúsculas, recorte, comprobaciones de vacío, …) |
| `StringChange` | Conjunto de ayudantes de diferencias de caracteres usado por la edición de format-input |
| `NumberUtils` | Ayudantes de formato/interpretación de números conscientes de la configuración regional |
| `FileUtils.sizeToStr(size)` | `[value, unit]` a partir de un recuento de bytes |
| `HxFmt` / `HxFormatSettings` | Formateador compartido usado por etiquetas y visualización de fechas/valores |
| `AnyUtils` | Pequeños ayudantes genéricos |
| `DeviceCheck` | Comprobaciones de capacidades de navegador/dispositivo |
| `BodyScrollLock` | Basado en `body-scroll-lock`; usado por las superposiciones |

## Proveedores de contexto

Proveedores internos que usan `EventEmitter` para la comunicación entre componentes:

| Proveedor | API de contexto |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + escuchas `on…` / `off…` |
| `HxTabHeaderProvider` | registro de escuchas: `checkActive`, `active` + escuchas `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + escuchas `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + escuchas `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + escuchas `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Estos proveedores están impulsados por eventos, no son contenedores de estado. Los módulos de proveedor `select-options`, `tabs`, `panel` y `overlay` se reexportan desde el barrel del paquete; los proveedores de upload y de superposición interna permanecen internos. `HxOverlayInternalProvider` no existe; el componente real es `HxOverlayInternalContextProvider`.

---

## Kits de patrones (FormatInput)

Implementaciones integradas de kits de patrones y el registro usado por `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

La clase base abstracta (`AbstractHxFormatInputPatternKit`) **no** se exporta desde el barrel del paquete, por lo que actualmente no se pueden crear kits externos ampliándola. Regístrate mediante `HxFormatInputPatternKitsInner.register(builder)`; un patrón no reconocido se degrada silenciosamente a un `HxInput` simple y registra un error en consola.

---

## Localización de fechas

`DateLocaleFormatUtils` proporciona formato consciente de la configuración regional para partes individuales de fecha/hora usando `Intl.DateTimeFormat.formatToParts()`. Todo el formato se basa en **UTC**: las fechas se pasan como `UTCDate` (un contenedor sin zona horaria sobre el `Date` de JS), por lo que la zona horaria del host nunca afecta a la salida.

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

### Arquitectura de plugins

Los calendarios no gregorianos (japonés, Minguo, budista, coreano, copto, etíope, hebreo, islámico ×3, persa, indio, chino) se gestionan mediante un sistema de plugins que implementa la interfaz `DateLocaleNotGregorianProvider`. Cada plugin declara sus propios métodos `accept()`, `calendar()`, `supportedLanguages()` y, opcionalmente, `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. La navegación del calendario además necesita un proveedor de movimiento que implemente `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / ganchos de límites), registrado mediante `DateMoveUtils.enableNotGregorianMoveProvider()`.

Habilita el soporte de calendario específico de la configuración regional:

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

El calendario copto abarca dos eras: **Anno Martyrum** (AM, gregoriano 284+) y **Before Diocletian**. Las fechas anteriores a Diocleciano devuelven la etiqueta de era `"ق.د"` desde `eraAs()`; el año en sí se formatea sin prefijo adicional.

El calendario etíope abarca dos eras: **Anno Incarnationis** (A.I., gregoriano 8+) y **Before Incarnation**. `eraAs()` devuelve `"ዓ.ዓ."` para amárico y `"A.A."` para tigriña en fechas anteriores a la Encarnación (y `''` en otro caso). La era B.I. usa números de año 5493–5500 (gregoriano 1–8 d. C.).

La regla de año bisiesto del calendario persa sigue ICU (persncal.cpp): un ciclo base de 33 años con 8 años bisiestos (años cuyo resto está en `{1, 5, 9, 13, 17, 22, 26, 30}`), sobrescrita para los años persas 1502–2987 mediante una tabla de desplazamiento de día bisiesto: cada entrada X hace que el año X sea común y el año X+1 bisiesto, moviendo el día bisiesto un año hacia adelante. Los años ≥ 2988 vuelven a la regla simple mod-33. El proveedor de movimiento implementa la misma regla para que la navegación y el formato siempre coincidan con el Intl en tiempo de ejecución.

**Resolución de calendario** — los plugins deben ser `enable()` antes de que los calendarios de configuración regional estén disponibles; una configuración regional no registrada recurre silenciosamente al gregoriano. Cuando `gregorian` es `false`, `DateLocaleFormatUtils` resuelve el calendario de la configuración regional mediante `CALENDAR_MAP`, que se rellena a partir de los `supportedLanguages()` de cada plugin habilitado:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` simple y `ps` simple no son aceptados por el plugin persa.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Gestionados por plugin: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (no `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregoriano (el plugin coreano acepta la configuración regional pero usa el calendario gregoriano)

`HxDateTimeFormatCalendar` admite los 18 valores de calendario de ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugins de calendario personalizados

Implementa la interfaz `DateLocaleNotGregorianProvider` para añadir soporte de calendario personalizado:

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

Para la navegación del calendario, registra además un proveedor de movimiento que implemente `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` lee el fin de semana y el primer día de la semana conscientes de la configuración regional a partir de los datos CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Cuando `gregorian` es `true`, todo el formato usa el calendario gregoriano. Cuando `gregorian` es `false`, se usa el calendario específico de la configuración regional de `CALENDAR_MAP`, recurriendo al gregoriano si no existe una asignación.

