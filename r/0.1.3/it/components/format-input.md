# FormatInput

## Utilizzo base

Input formattato per numeri, interi, date, ore e date-ora. Creato tramite `HxInputBox(HxFormatInputDispatcher)`. Eredita tutte le prop dell'HOC `HxInputBox`, inclusi gli array `prefix` / `suffix`.

`HxWithCheckFormatInput` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Stringa di pattern o oggetto pattern analizzato |
| `options` | `HxFormatInputDateTimeOptions` | — | Solo datetime: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Seleziona tutto il testo al focus |
| `emitChangeOnBlur` | `boolean` | `false` | Il modello viene scritto silenziosamente a ogni cambiamento; l'evento di cambiamento scatta su blur o Invio |
| `emitChangeDelay` | `number` | `150` | Ritardo prima dell'emissione dell'evento di cambiamento quando `emitChangeOnBlur` è `false`; `0` emette in modo sincrono |
| `toModel` | `(display, context) => model` | fornito dal kit | Converte il testo visualizzato in un valore del modello; ogni kit installa il proprio convertitore |
| `fromModel` | `(model, context) => display` | fornito dal kit | Converte il valore del modello nel testo visualizzato; ogni kit installa il proprio convertitore |

Più tutte le prop dell'HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. L'attributo nativo `type` è fisso a `"text"`.

`forceUseEnFormat` e `datetimeCharPlaceholderOnEmpty` sono **chiavi di configurazione globali**, non prop del componente. L'equivalente per pattern del forzare EN è il token `e`; il flag del segnaposto datetime per istanza vive in `options.charPlaceholderOnEmpty`.

Un pattern non riconosciuto ripiega silenziosamente su un semplice `HxInput` e registra un errore in console.

## Sintassi del pattern numerico

Ordine fisso: `@n[u][g][d{N}][f{N}[x]][e]`. Il semplice `@n` è valido.

| Token | Descrizione |
|-------|-------------|
| `u` | Senza segno — nessun meno iniziale |
| `g` | Raggruppamento — separatori delle migliaia |
| `d{N}` | Numero massimo di cifre intere (`d0` significa che la parte intera deve essere `0`) |
| `f{N}` | Numero massimo di cifre frazionarie |
| `x` | Visualizzazione fissa: riempie la **visualizzazione del modello** ad almeno `N` cifre frazionarie. Le cifre frazionarie extra del modello vengono conservate; l'input digitato è comunque limitato a `N` |
| `e` | Forza la locale `en` per separatori/raggruppamento |

I separatori di raggruppamento e decimali seguono la lingua corrente (`333` occidentale o `223` indiana); `e` forza `en`. La formattazione numerica tronca anziché arrotondare. I limiti `d` / `f` sono guardie di modifica — un valore del modello fuori intervallo viene visualizzato invariato.

Esempi:
- `@nugd7` → intero raggruppato senza segno, max 7 cifre
- `@nd5f2` → decimale con segno, 5 intere + 2 frazionarie
- `@nugd7f2x` → senza segno, raggruppato, visualizzazione riempita a 2 cifre frazionarie

`toModel` restituisce un `number` quando la conversione è senza perdite, altrimenti la stringa canonica. Il testo non valido passa così com'è.

## Sintassi del pattern intero

Pattern: `@i[l{low}][u{upper}][z]`

Un pattern leggero per interi semplici — nessuna regola di segno, nessun raggruppamento, nessun decimale. È richiesto almeno un limite (`l` / `u`); un `@i` da solo viene declassato.

| Token | Descrizione |
|-------|-------------|
| `l{low}` | Valore minimo consentito, può essere negativo. Omesso = `0`, o `-Infinity` quando `u` è negativo |
| `u{upper}` | Valore massimo consentito, può essere negativo; omesso = senza limite |
| `z` | Riempie la visualizzazione con zeri fino alla larghezza in cifre di `upper`; ignorato quando `min < 0` o `max` è senza limite |

Note di comportamento:
- L'input negativo è abilitato dal dominio: quando `min < 0` (ad esempio `@il-5u59`) un meno iniziale diventa digitabile.
- Un `max` negativo da solo (`@iu-10`) significa senza limite inferiore: il dominio è `(-∞, -10]`.
- I limiti vengono confrontati come stringhe, quindi valori di qualsiasi grandezza sono esatti; i valori oltre `Number.MAX_SAFE_INTEGER` restano come stringhe nel modello.

Esempi:
- `@iu23z` → input ora 0-23, riempito a 2 cifre
- `@il-100u-10` → dominio tutto negativo
- `@iu-10` → qualsiasi valore sotto -10

## Sintassi del pattern data-ora

Pattern: `@d[/-ymd ][:hns]`. I caratteri dopo `@d` definiscono ordine di visualizzazione e separatori.

- `y` anno, `m` mese, `d` giorno
- `h` ora, `n` minuto, `s` secondo
- `/`, `-`, `:` separatori; uno spazio separa data e ora

Le forme valide includono `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` e forme compatte come `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Durante la modifica, `.` è accettato al posto di `/`, `-`, `:` e `T` al posto dello spazio.

Regole grammaticali (le violazioni registrano un errore e declassano):

- Le parti della data devono essere contigue: `yd` non è valido.
- Le parti dell'ora devono essere contigue e nell'ordine `h < n < s`; `s` richiede `n`.
- Un separatore richiede almeno due parti nel suo gruppo.
- `h` insieme a qualsiasi parte della data richiede `d`.
- Minuti/secondi senza ora vietano del tutto le parti della data.
- Il separatore spazio richiede sia un gruppo data sia un gruppo ora.

### Opzioni datetime e valore del modello

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` emette sempre la stringa completa di `valueFormat`; le parti mancanti dal pattern digitato provengono da `options.defaultValue`, altrimenti `0`. Quindi un pattern di solo orario come `@d:hns` scrive `0000/00/00T14:30:00` a meno che tu non imposti `valueFormat` (ad esempio `'h:n:s'`).

**Non c'è validazione dell'intervallo**: `2024/13/40` viene accettato e passato con padding. Non ci sono nemmeno controlli con step a frecce in nessun kit.

## Altri comportamenti

- La copia esegue prima il commit di qualsiasi valore visualizzato in sospeso (quando `emitChangeOnBlur` è attivo), poi scrive il valore del **modello** (non il testo visualizzato) negli appunti e chiama `preventDefault`.
- Il drop è bloccato a meno che tu non passi una prop `onDrop`.
- Al blur la visualizzazione viene ri-derivata dal modello e riscritta quando differisce.
- Mentre è attiva una composizione IME, il testo passa senza correzione del kit; il valore corretto viene eseguito al commit della fine della composizione.
- Eliminare un separatore di raggruppamento o di data è un no-op che sposta il cursore oltre esso; Backspace e Delete atterrano su lati diversi di un separatore.
- Costanti esportate: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, più le classi dei kit e dei parser numerico/intero/datetime.

## Eventi DOM nativi

Stessa guida pratica di [HxInput](/components/input): `onChange` / `onInput` sono disponibili ma di solito ridondanti — i cambiamenti di valore sono gestiti da `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` sono i più comunemente utili.

## Race di emissione ritardata (limitazione nota)

Con `emitChangeOnBlur: false` e un `emitChangeDelay` positivo (predefinito 150 ms), il modello viene aggiornato silenziosamente a ogni battuta di tasto mentre l'evento di cambiamento viene emesso dopo il ritardo. Se il valore del modello viene cambiato **esternamente** dentro quella finestra, l'evento ritardato può portare valori `old` / `new` obsoleti.

- La **visualizzazione** non è mai influenzata: è derivata dal valore del modello durante il render.
- Solo il payload dell'evento può essere obsoleto; i consumatori devono trattare il modello come fonte di verità.
- `emitChangeOnBlur: true` non ha questa race — gli eventi vengono emessi una sola volta al blur.

## Configurazione globale

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` viene riassegnato incondizionatamente, quindi una chiamata di configurazione che lo omette lo resetta al valore passato (usa l'oggetto completo).

## Kit di pattern

Kit integrati: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, registrati in `HxFormatInputPatternKitsInner`. La classe base astratta non è esportata dal barrel del pacchetto, quindi attualmente non si possono scrivere kit personalizzati estendendola; `HxFormatInputPatternKitsInner.register(builder)` accetta un builder che restituisce `[kit, remainingProps]` o `false`.

## Frazione fissa

## Con validazione

La validazione viene eseguita al cambiamento. Digita `0` o svuota il campo.

## Pattern di data

I pattern di data usano il prefisso `@d` e controllano l'ordine dei campi e i separatori. Durante la modifica, `.` è accettato al posto di `/`, `-`, `:` e `T` sostituisce lo spazio.

I valori del modello restano in `options.valueFormat` (predefinito `y/m/dTh:n:s`), indipendentemente dal pattern di visualizzazione — il campo `@d-mdy` qui sopra legge comunque `2026/12/09` dal modello e lo renderizza come `12-09-2026`.

## Kit interi

I pattern interi usano il prefisso `@i` e sono volutamente più leggeri del kit numerico (`@n`): niente raggruppamento, niente decimali, niente token di segno — solo un limite inferiore/superiore facoltativo e il padding con zeri. È richiesto almeno un limite (`l` o `u`); un `@i` da solo viene declassato. I limiti vengono confrontati come stringhe, quindi i valori oltre `Number.MAX_SAFE_INTEGER` restano esatti.

| Pattern | Significato |
|---------|---------|
| `@iu23z` | 0–23, visualizzato con zero iniziale (`09`) |
| `@il-100u-10` | dominio tutto negativo, il segno diventa digitabile |
| `@iu-10` | senza limite inferiore, fino a -10 |

Confronta con il kit numerico qui sotto: `@nugd7` raggruppa le cifre e non ha segno; `@nd5f2` consente un segno e due decimali.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
