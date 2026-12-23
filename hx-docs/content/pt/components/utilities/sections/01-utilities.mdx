# Utilitários

Funções utilitárias e provedores de contexto exportados por `@hxbl/components`.

---

## Construir conteúdo

Constrói o conteúdo de um menu de ações a partir de definições de ação/grupo.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utilitários de dados / atributos

| Exportação | Propósito |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Resolve um `$model` filho, materializando silenciosamente `{}` quando o slot é `null` / `undefined` (apenas slots de objeto) |
| `HxDataPropToAttrValueComputer` | Registro por componente que mapeia props para atributos `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Chave de registro (`'HxCommon'`) para o computador compartilhado |
| `HxDataAttributesUtils` | Auxiliares para calcular/normalizar atributos de dados |
| `HxConsole` / `HxConsoleDelegate` | Invólucro de console usado pela biblioteca; suporta delegados personalizados |

## Utilitários de entrada

Funções de fábrica para handlers de eventos de entrada.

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

## Proteção contra eventos repetidos

`DOMUtils` descarta eventos repetidos em pares tag/evento configurados enquanto um
handler anterior ainda está em execução. A configuração padrão protege `click` em
`button`, o que cobre padrões como enviar um formulário duas vezes.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Como um evento protegido é tratado:

- Antes do handler rodar, um atributo transitório `data-hx-aemt-<event>` é escrito no
  elemento. Se esse atributo já estiver presente, o evento repetido é ignorado e o
  handler não é chamado.
- Um handler síncrono libera a proteção assim que retorna; um handler que retorna
  uma Promise a mantém até a promise ser resolvida. Apenas a Promise do próprio
  handler é rastreada — trabalho assíncrono iniciado em outro lugar (por exemplo dentro
  de um ouvinte de modelo) não é coberto.
- Uma promise que não seja resolvida após 10 segundos registra um erro via
  `HxConsole`. Adicione `data-hx-aemt-suppress-error-report=""` ao elemento para optar
  por não receber esse relatório; a proteção ainda é mantida até a promise ser resolvida.
- Exceções síncronas mantêm sua semântica normal, e eventos não configurados são
  repassados sem alteração.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` expõe a mesma verificação
para handlers personalizados. Chame-o de forma síncrona dentro do ouvinte e remova o
atributo de proteção retornado quando o handler terminar.

---

## Utilitário de paginação

Lê e normaliza dados de paginação de um modelo (ou da raiz `$model` quando `$field` é omitido). `writePaginationData` é a contraparte de gravação usada por `HxTable`. O `computePaginationData` de nível inferior é privado do módulo.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` é o mapeador opcional no nível da prop `($model, value, context) => Partial<HxPaginationData>`. Todos os campos numéricos são convertidos com `Number`; `pageNumber` tem padrão `1`, `pageSize` tem padrão `allowedPageSizes[0]`, `totalPages` tem padrão `1`.

---

## Utilitários de upload

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` detecta o formato pelos magic bytes. Uploads de galeria aceitam JPEG, PNG, GIF, WEBP, BMP, APNG e AVIF.

---

## Verificação de accept

Normaliza uma string ou array accept em um valor de atributo `accept` unido por vírgulas. Retorna `undefined` para um resultado vazio — não é uma função de validação.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

A validação de tipo de arquivo em si é feita pelo componente de upload contra o valor `accept` do navegador e os magic bytes; `useAcceptCheck` apenas avisa sobre configuração incorreta no modo galeria.

---

## Padrões de ícone SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## String / Número / Arquivo / Formato / Ambiente

| Exportação | Propósito |
|--------|---------|
| `StringUtils` | Auxiliares de string (caixa, trim, verificações de vazio, …) |
| `StringChange` | Conjunto de auxiliares de diff de caracteres usado pela edição do format-input |
| `NumberUtils` | Auxiliares de formatação/análise de números conscientes de locale |
| `FileUtils.sizeToStr(size)` | `[value, unit]` a partir de uma contagem de bytes |
| `HxFmt` / `HxFormatSettings` | Formatador compartilhado usado por rótulos e exibição de data/valor |
| `AnyUtils` | Pequenos auxiliares genéricos |
| `DeviceCheck` | Verificações de capacidade de navegador/dispositivo |
| `BodyScrollLock` | Baseado em `body-scroll-lock`; usado por overlays |

## Provedores de contexto

Provedores internos que usam `EventEmitter` para comunicação entre componentes:

| Provedor | API de contexto |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + ouvintes `on…` / `off…` |
| `HxTabHeaderProvider` | registro de ouvintes: `checkActive`, `active` + ouvintes `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + ouvintes `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + ouvintes `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + ouvintes `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Esses provedores são orientados a eventos, não contêineres de estado. Os módulos de provedor `select-options`, `tabs`, `panel` e `overlay` são reexportados pelo barrel do pacote; os provedores de upload e overlay-internal permanecem internos. `HxOverlayInternalProvider` não existe; o componente real é `HxOverlayInternalContextProvider`.

---

## Kits de padrão (FormatInput)

Implementações de kits de padrão integrados e o registro usado por `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

A classe base abstrata (`AbstractHxFormatInputPatternKit`) **não** é exportada pelo barrel do pacote, então kits externos não podem atualmente ser criados estendendo-a. Registre via `HxFormatInputPatternKitsInner.register(builder)`; um padrão não reconhecido é rebaixado silenciosamente para um `HxInput` simples e registra um erro no console.

---

## Localização de datas

`DateLocaleFormatUtils` fornece formatação consciente de locale para partes individuais de data/hora usando `Intl.DateTimeFormat.formatToParts()`. Toda formatação é **baseada em UTC** — as datas são passadas como `UTCDate` (um invólucro sem fuso horário sobre o `Date` do JS), então o fuso horário do hospedeiro nunca afeta a saída.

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

### Arquitetura de plugins

Calendários não gregorianos (japonês, Minguo, budista, coreano, copta, etíope, hebraico, islâmico ×3, persa, indiano, chinês) são gerenciados por um sistema de plugins que implementa a interface `DateLocaleNotGregorianProvider`. Cada plugin declara seus próprios métodos `accept()`, `calendar()`, `supportedLanguages()` e opcionais `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. A navegação no calendário precisa adicionalmente de um provedor de deslocamento que implemente `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / ganchos de limite), registrado via `DateMoveUtils.enableNotGregorianMoveProvider()`.

Habilite o suporte a calendários específicos por locale:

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

O calendário copta abrange duas eras: **Anno Martyrum** (AM, Gregoriano 284+) e **Antes de Diocleciano**. Datas antes de Diocleciano retornam o rótulo de era `"ق.د"` de `eraAs()`; o próprio ano é formatado sem prefixo adicional.

O calendário etíope abrange duas eras: **Anno Incarnationis** (A.I., Gregoriano 8+) e **Antes da Encarnação**. `eraAs()` retorna `"ዓ.ዓ."` para amárico e `"A.A."` para datas de Antes da Encarnação em tigrínia (e `''` caso contrário). A era B.I. usa números de ano 5493–5500 (Gregoriano 1–8 CE).

A regra de ano bissexto do calendário persa segue o ICU (persncal.cpp): um
ciclo base de 33 anos com 8 anos bissextos (anos cujo resto está em `{1, 5, 9, 13, 17, 22, 26, 30}`),
substituído para os anos persas 1502–2987 por uma tabela de deslocamento de dia bissexto — cada entrada X
torna o ano X comum e o ano X+1 bissexto, movendo o dia bissexto um ano para frente.
Anos ≥ 2988 voltam à regra simples modulo 33. O provedor de deslocamento implementa
a mesma regra para que a navegação e a formatação sempre concordem com o Intl do runtime.

**Resolução de calendário** — os plugins devem ter sido `enable()`d antes que os calendários de locale estejam disponíveis; um locale não registrado recorre silenciosamente ao Gregoriano. Quando `gregorian` é `false`, `DateLocaleFormatUtils` resolve o calendário a partir do locale por meio de `CALENDAR_MAP`, que é populado a partir de `supportedLanguages()` de cada plugin habilitado:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` e `ps` isolados não são aceitos pelo plugin persa.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Gerenciado por plugin: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (não `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregoriano (o plugin coreano aceita o locale mas usa o calendário Gregoriano)

`HxDateTimeFormatCalendar` suporta todos os 18 valores de calendário ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugins de calendário personalizados

Implemente a interface `DateLocaleNotGregorianProvider` para adicionar suporte a calendários personalizados:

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

Para navegação no calendário, registre adicionalmente um provedor de deslocamento que implemente `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` lê o fim de semana e o primeiro dia da semana conscientes do locale a partir de dados CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Quando `gregorian` é `true`, toda a formatação usa o calendário Gregoriano. Quando `gregorian` é `false`, o calendário específico do locale de `CALENDAR_MAP` é usado, recorrendo ao Gregoriano se não existir mapeamento.
