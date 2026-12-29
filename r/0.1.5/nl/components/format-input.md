# FormatInput

## Basisgebruik

Invoer met opmaak voor getallen, gehele getallen, datums, tijden en datum-tijden. Aangemaakt via `HxInputBox(HxFormatInputDispatcher)`. Erft alle HOC-props van `HxInputBox`, inclusief de arrays `prefix` / `suffix`.

`HxWithCheckFormatInput` voegt validatie toe (zie [WithCheck](/components/with-check)).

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Patroonstring of geparseerd patroonobject |
| `options` | `HxFormatInputDateTimeOptions` | — | Alleen datum/tijd: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Alle tekst selecteren bij focus |
| `emitChangeOnBlur` | `boolean` | `false` | Model wordt stil geschreven bij elke wijziging; het change-event wordt afgevuurd bij blur of Enter |
| `emitChangeDelay` | `number` | `150` | Vertraging voordat het change-event wordt afgevuurd wanneer `emitChangeOnBlur` `false` is; `0` vuurt synchroon af |
| `toModel` | `(display, context) => model` | door kit geleverd | Zet de weergavetekst om naar een modelwaarde; elke kit installeert zijn eigen converter |
| `fromModel` | `(model, context) => display` | door kit geleverd | Zet de modelwaarde om naar de weergavetekst; elke kit installeert zijn eigen converter |

Plus alle HOC-props van `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Het native `type`-attribuut is vastgezet op `"text"`.

`forceUseEnFormat` en `datetimeCharPlaceholderOnEmpty` zijn **globale configuratiesleutels**, geen componentprops. Het per-patroon equivalent van EN forceren is het token `e`; de per-instantie vlag voor de datum-tijd-placeholder zit in `options.charPlaceholderOnEmpty`.

Een niet-herkend patroon degradeert stilzwijgend naar een gewone `HxInput` en logt een consolefout.

## Syntaxis van getalpatronen

Vaste volgorde: `@n[u][g][d{N}][f{N}[x]][e]`. Een kale `@n` is geldig.

| Token | Beschrijving |
|-------|-------------|
| `u` | Niet-negatief — geen voorloopmin |
| `g` | Groepering — duizendtalscheidingstekens |
| `d{N}` | Maximaal aantal integercijfers (`d0` betekent dat het integerdeel `0` moet zijn) |
| `f{N}` | Maximaal aantal breukcijfers |
| `x` | Vaste weergave: vul de **modelweergave** aan tot minstens `N` breukcijfers. Extra breukcijfers van het model blijven behouden; getypte invoer is nog steeds beperkt tot `N` |
| `e` | Forceer de locale `en` voor scheidingstekens/groepering |

Groeperings- en decimaalscheidingstekens volgen de huidige taal (`333` westers of `223` Indiaas); `e` forceert `en`. Getalopmaak kapt af in plaats van af te ronden. De limieten van `d` / `f` zijn bewerkingsbeveiligingen — een modelwaarde buiten het bereik wordt ongewijzigd weergegeven.

Voorbeelden:
- `@nugd7` → niet-negatief gegroepeerd geheel getal, max 7 cijfers
- `@nd5f2` → decimaal met teken, 5 integer + 2 breukcijfers
- `@nugd7f2x` → niet-negatief, gegroepeerd, weergave aangevuld tot 2 breukcijfers

`toModel` geeft een `number` terug wanneer de conversie verliesloos is, anders de canonieke string. Ongeldige tekst wordt ongewijzigd doorgegeven.

## Syntaxis van integerpatronen

Patroon: `@i[l{low}][u{upper}][z]`

Een lichtgewicht patroon voor gewone gehele getallen — geen tekenregels, geen groepering, geen decimalen. Ten minste één grens (`l` / `u`) is vereist; een kale `@i` degradeert.

| Token | Beschrijving |
|-------|-------------|
| `l{low}` | Laagst toegestane waarde, mag negatief zijn. Weggelaten = `0`, of `-Infinity` wanneer `u` negatief is |
| `u{upper}` | Hoogst toegestane waarde, mag negatief zijn; weggelaten = onbegrensd |
| `z` | Vul de weergave met nullen tot de cijferbreedte van `upper`; genegeerd wanneer `min < 0` of `max` onbegrensd is |

Gedragsopmerkingen:
- Negatieve invoer wordt ingeschakeld door het domein: wanneer `min < 0` (bijv. `@il-5u59`) wordt een voorloopmin typbaar.
- Een negatieve `max` alleen (`@iu-10`) betekent onbegrensd naar beneden: het domein is `(-∞, -10]`.
- Grenzen worden als strings vergeleken, dus waarden van elke grootte zijn exact; waarden boven `Number.MAX_SAFE_INTEGER` blijven als strings in het model.

Voorbeelden:
- `@iu23z` → uurinvoer 0-23, aangevuld tot 2 cijfers
- `@il-100u-10` → volledig negatief domein
- `@iu-10` → alles onder -10

## Syntaxis van datum-tijdpatronen

Patroon: `@d[/-ymd ][:hns]`. De tekens na `@d` bepalen de weergavevolgorde en scheidingstekens.

- `y` jaar, `m` maand, `d` dag
- `h` uur, `n` minuut, `s` seconde
- `/`, `-`, `:` scheidingstekens; een spatie scheidt datum en tijd

Geldige vormen zijn onder andere `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` en compacte vormen zoals `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Tijdens het bewerken wordt `.` geaccepteerd voor `/`, `-`, `:` en `T` voor de spatie.

Grammaticaregels (schendingen loggen een fout en degraderen):

- Datumonderdelen moeten aaneengesloten zijn: `yd` is ongeldig.
- Tijdonderdelen moeten aaneengesloten zijn en in de volgorde `h < n < s`; `s` vereist `n`.
- Een scheidingsteken vereist ten minste twee onderdelen in zijn groep.
- `h` met een datumonderdeel vereist `d`.
- Minuut/seconde zonder uur verbiedt datumonderdelen volledig.
- Het spatie-scheidingsteken vereist zowel een datumgroep als een tijdgroep.

### Opties en modelwaarde voor datum/tijd

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` geeft altijd de volledige `valueFormat`-string terug; onderdelen die ontbreken in het getypte patroon komen uit `options.defaultValue`, anders `0`. Een alleen-tijd-patroon zoals `@d:hns` schrijft dus `0000/00/00T14:30:00`, tenzij je `valueFormat` instelt (bijvoorbeeld `'h:n:s'`).

Er is **geen bereikvalidatie**: `2024/13/40` wordt geaccepteerd en met opvulling doorgegeven. Er zijn ook geen stappenknoppen met pijltjestoetsen in welke kit dan ook.

## Overig gedrag

- Kopiëren bevestigt eerst een eventuele wachtende weergavewaarde (wanneer `emitChangeOnBlur` aan staat), schrijft vervolgens de **modelwaarde** (niet de weergavetekst) naar het klembord en roept `preventDefault` aan.
- Neerzetten wordt geblokkeerd tenzij je een `onDrop`-prop meegeeft.
- Bij blur wordt de weergave opnieuw afgeleid uit het model en herschreven wanneer die afwijkt.
- Terwijl een IME-samenstelling actief is, wordt tekst doorgegeven zonder kitcorrectie; de gecorrigeerde waarde wordt aan het einde van de samenstelling bevestigd.
- Een groeperings- of datumscheidingsteken verwijderen is een no-op die de cursor erlangs verplaatst; Backspace en Delete landen aan verschillende kanten van een scheidingsteken.
- Geëxporteerde constanten: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, plus de klassen voor de getal-/integer-/datum-tijd-kits en parsers.

## Native DOM-events

Dezelfde praktische richtlijn als [HxInput](/components/input): `onChange` / `onInput` zijn beschikbaar maar meestal overbodig — waardewijzigingen worden afgehandeld door `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` zijn het vaakst nuttig.

## Race bij uitgestelde emit (bekende beperking)

Met `emitChangeOnBlur: false` en een positieve `emitChangeDelay` (standaard 150 ms) wordt het model stil bijgewerkt bij elke toetsaanslag, terwijl het change-event na de vertraging wordt afgevuurd. Als de modelwaarde **extern** binnen dat venster wordt gewijzigd, kan het uitgestelde event verouderde `old` / `new`-waarden bevatten.

- De **weergave** wordt nooit beïnvloed: die wordt tijdens het renderen uit de modelwaarde afgeleid.
- Alleen de eventpayload kan verouderd zijn; consumers moeten het model als bron van waarheid beschouwen.
- `emitChangeOnBlur: true` heeft zo'n race niet — events worden één keer bij blur afgevuurd.

## Globale configuratie

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` wordt onvoorwaardelijk opnieuw toegewezen, dus een config-aanroep die het weglaat, zet het terug naar de meegegeven waarde (gebruik het volledige object).

## Patronenkits

Ingebouwde kits: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, geregistreerd in `HxFormatInputPatternKitsInner`. De abstracte basisklasse wordt niet geëxporteerd uit de package-barrel, dus aangepaste kits kunnen momenteel niet worden geschreven door deze uit te breiden; `HxFormatInputPatternKitsInner.register(builder)` accepteert een builder die `[kit, remainingProps]` of `false` teruggeeft.

## Vast breukdeel

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Typ `0` of maak het veld leeg.

## Datumpatronen

Datumpatronen gebruiken het voorvoegsel `@d` en bepalen de veldvolgorde en scheidingstekens. Tijdens het bewerken wordt `.` geaccepteerd in plaats van `/`, `-`, `:` en staat `T` voor de spatie.

Modelwaarden blijven in `options.valueFormat` (standaard `y/m/dTh:n:s`), onafhankelijk van het weergavepatroon — het veld `@d-mdy` hierboven leest nog steeds `2026/12/09` uit het model en rendert het als `12-09-2026`.

## Integer-kit

Integerpatronen gebruiken het voorvoegsel `@i` en zijn bewust lichter dan de getalkit (`@n`): geen groepering, geen decimalen, geen tekentokens — alleen een optionele onder-/bovengrens en nulopvulling. Ten minste één grens (`l` of `u`) is vereist; een kale `@i` degradeert. Grenzen worden als strings vergeleken, dus waarden boven `Number.MAX_SAFE_INTEGER` blijven exact.

| Patroon | Betekenis |
|---------|---------|
| `@iu23z` | 0–23, weergegeven met voorloopnul (`09`) |
| `@il-100u-10` | volledig negatief domein, teken wordt typbaar |
| `@iu-10` | naar beneden onbegrensd, tot -10 |

Vergelijk met de getalkit hieronder: `@nugd7` groepeert cijfers en is niet-negatief; `@nd5f2` staat een teken en twee decimalen toe.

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
