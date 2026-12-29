# FormatInput

## Grundlegende Verwendung

Formatiertes Eingabefeld für Zahlen, Ganzzahlen, Datums-, Uhrzeit- und Datetime-Werte. Erstellt über `HxInputBox(HxFormatInputDispatcher)`. Erbt alle `HxInputBox`-HOC-Props, einschließlich `prefix`-/`suffix`-Arrays.

`HxWithCheckFormatInput` ergänzt Validierung (siehe [WithCheck](/components/with-check)).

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Muster-String oder geparstes Musterobjekt |
| `options` | `HxFormatInputDateTimeOptions` | — | Nur Datetime: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Bei Fokus den gesamten Text auswählen |
| `emitChangeOnBlur` | `boolean` | `false` | Das Modell wird bei jeder Änderung still geschrieben; das Änderungs-Event wird bei Blur oder Enter ausgelöst |
| `emitChangeDelay` | `number` | `150` | Verzögerung vor dem Änderungs-Event, wenn `emitChangeOnBlur` `false` ist; `0` sendet synchron aus |
| `toModel` | `(display, context) => model` | vom Kit bereitgestellt | Wandelt den Anzeigetext in einen Modellwert um; jedes Kit installiert seinen eigenen Konverter |
| `fromModel` | `(model, context) => display` | vom Kit bereitgestellt | Wandelt den Modellwert in den Anzeigetext um; jedes Kit installiert seinen eigenen Konverter |

Dazu alle `HxInputBox`-HOC-Props: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Das native `type`-Attribut ist fest auf `"text"` gesetzt.

`forceUseEnFormat` und `datetimeCharPlaceholderOnEmpty` sind **globale Konfigurationsschlüssel**, keine Komponenten-Props. Das musterspezifische Äquivalent zum Erzwingen von EN ist das Token `e`; das Flag für Datetime-Platzhalter pro Instanz liegt in `options.charPlaceholderOnEmpty`.

Ein nicht erkanntes Muster degradiert still zu einem einfachen `HxInput` und protokolliert einen Konsolenfehler.

## Zahlenmuster-Syntax

Feste Reihenfolge: `@n[u][g][d{N}][f{N}[x]][e]`. Bloßes `@n` ist gültig.

| Token | Beschreibung |
|-------|-------------|
| `u` | Vorzeichenlos — kein führendes Minus |
| `g` | Gruppierung — Tausendertrennzeichen |
| `d{N}` | Maximale Ganzzahlstellen (`d0` bedeutet, der Ganzzahlteil muss `0` sein) |
| `f{N}` | Maximale Nachkommastellen |
| `x` | Feste Anzeige: die **Modellanzeige** auf mindestens `N` Nachkommastellen auffüllen. Zusätzliche Nachkommastellen des Modells bleiben erhalten; die getippte Eingabe ist weiterhin auf `N` begrenzt |
| `e` | Die Locale `en` für Trennzeichen/Gruppierung erzwingen |

Gruppierungs- und Dezimaltrennzeichen folgen der aktuellen Sprache (`333` westlich oder `223` indisch); `e` erzwingt `en`. Die Zahlenformatierung schneidet ab, statt zu runden. Die Grenzen von `d` / `f` sind Bearbeitungsschutz — ein Modellwert außerhalb des Bereichs wird unverändert angezeigt.

Beispiele:
- `@nugd7` → vorzeichenlose gruppierte Ganzzahl, max. 7 Stellen
- `@nd5f2` → vorzeichenbehaftete Dezimalzahl, 5 Ganzzahl- + 2 Nachkommastellen
- `@nugd7f2x` → vorzeichenlos, gruppiert, Anzeige auf 2 Nachkommastellen aufgefüllt

`toModel` liefert eine `number`, wenn die Umwandlung verlustfrei ist, andernfalls den kanonischen String. Ungültiger Text wird unverändert durchgereicht.

## Ganzzahlmuster-Syntax

Muster: `@i[l{low}][u{upper}][z]`

Ein leichtgewichtiges Muster für einfache Ganzzahlen — keine Vorzeichenregeln, keine Gruppierung, keine Dezimalstellen. Mindestens eine Grenze (`l` / `u`) ist erforderlich; ein bloßes `@i` degradiert.

| Token | Beschreibung |
|-------|-------------|
| `l{low}` | Niedrigster erlaubter Wert, kann negativ sein. Weggelassen = `0` oder `-Infinity`, wenn `u` negativ ist |
| `u{upper}` | Höchster erlaubter Wert, kann negativ sein; weggelassen = unbegrenzt |
| `z` | Die Anzeige auf die Stellenbreite von `upper` mit führenden Nullen auffüllen; wird ignoriert, wenn `min < 0` oder `max` unbegrenzt ist |

Verhaltenshinweise:
- Negative Eingaben werden durch die Domäne aktiviert: Wenn `min < 0` (z. B. `@il-5u59`), wird ein führendes Minus tippbar.
- Ein negatives `max` allein (`@iu-10`) bedeutet nach unten unbegrenzt: Die Domäne ist `(-∞, -10]`.
- Grenzen werden als Strings verglichen, sodass Werte jeder Größe exakt bleiben; Werte jenseits von `Number.MAX_SAFE_INTEGER` bleiben als Strings im Modell.

Beispiele:
- `@iu23z` → Stundeneingabe 0-23, auf 2 Stellen aufgefüllt
- `@il-100u-10` → komplett negative Domäne
- `@iu-10` → alles unter -10

## Datetime-Muster-Syntax

Muster: `@d[/-ymd ][:hns]`. Die Zeichen nach `@d` legen Anzeigereihenfolge und Trennzeichen fest.

- `y` Jahr, `m` Monat, `d` Tag
- `h` Stunde, `n` Minute, `s` Sekunde
- `/`, `-`, `:` Trennzeichen; ein Leerzeichen trennt Datum und Uhrzeit

Gültige Formen sind unter anderem `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` und kompakte Formen wie `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Beim Bearbeiten wird `.` für `/`, `-`, `:` akzeptiert und `T` für das Leerzeichen.

Grammatikregeln (Verstöße protokollieren einen Fehler und degradieren):

- Datumsteile müssen zusammenhängend sein: `yd` ist ungültig.
- Uhrzeitteile müssen zusammenhängend und in der Reihenfolge `h < n < s` stehen; `s` erfordert `n`.
- Ein Trennzeichen erfordert mindestens zwei Teile in seiner Gruppe.
- `h` mit einem Datumsteil erfordert `d`.
- Minute/Sekunde ohne Stunde verbietet Datumsteile vollständig.
- Das Leerzeichen-Trennzeichen erfordert sowohl eine Datums- als auch eine Uhrzeitgruppe.

### Datetime-Optionen und Modellwert

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` gibt immer den vollständigen `valueFormat`-String aus; Teile, die im getippten Muster fehlen, kommen aus `options.defaultValue`, andernfalls aus `0`. Ein reines Uhrzeitmuster wie `@d:hns` schreibt daher `0000/00/00T14:30:00`, sofern du `valueFormat` nicht setzt (zum Beispiel `'h:n:s'`).

Es gibt **keine Bereichsvalidierung**: `2024/13/40` wird akzeptiert und aufgefüllt durchgereicht. Es gibt außerdem in keinem Kit Pfeiltasten-Schrittsteuerungen.

## Weiteres Verhalten

- Kopieren committet zuerst einen ausstehenden Anzeigewert (wenn `emitChangeOnBlur` aktiv ist) und schreibt dann den **Modellwert** (nicht den Anzeigetext) in die Zwischenablage und ruft `preventDefault` auf.
- Drop wird blockiert, sofern du keine `onDrop`-Prop übergibst.
- Bei Blur wird die Anzeige aus dem Modell neu abgeleitet und neu geschrieben, wenn sie abweicht.
- Während einer aktiven IME-Komposition wird Text ohne Kit-Korrektur durchgereicht; der korrigierte Wert wird am Ende der Komposition committet.
- Das Löschen eines Gruppierungs- oder Datumstrennzeichens ist ein No-op, der die Schreibmarke daran vorbeibewegt; Backspace und Delete landen auf verschiedenen Seiten eines Trennzeichens.
- Exportierte Konstanten: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern` sowie die Klassen der Zahlen-/Ganzzahl-/Datetime-Kits und Parser.

## Native DOM-Events

Dieselbe praktische Empfehlung wie bei [HxInput](/components/input): `onChange` / `onInput` sind verfügbar, aber meist redundant — Wertänderungen werden von `$model` / `$field` behandelt. `onFocus` / `onBlur` / `onKeyDown` sind am häufigsten nützlich.

## Verzögerte Ausgabe-Wettlaufsbedingung (bekannte Einschränkung)

Bei `emitChangeOnBlur: false` und einer positiven `emitChangeDelay` (Standard 150 ms) wird das Modell bei jedem Tastendruck still aktualisiert, während das Änderungs-Event nach der Verzögerung ausgelöst wird. Wenn der Modellwert in diesem Fenster **extern** geändert wird, kann das verzögerte Event veraltete `old`-/`new`-Werte tragen.

- Die **Anzeige** ist nie betroffen: Sie wird beim Rendern aus dem Modellwert abgeleitet.
- Nur die Event-Nutzlast kann veraltet sein; Konsumenten sollten das Modell als Quelle der Wahrheit behandeln.
- `emitChangeOnBlur: true` hat keine solche Wettlaufsbedingung — Events werden einmal bei Blur ausgelöst.

## Globale Konfiguration

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` wird bedingungslos neu zugewiesen, sodass ein Konfigurationsaufruf, der es weglässt, es auf den übergebenen Wert zurücksetzt (verwende das vollständige Objekt).

## Muster-Kits

Eingebaute Kits: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, registriert in `HxFormatInputPatternKitsInner`. Die abstrakte Basisklasse wird nicht aus dem Paket-Barrel exportiert, sodass benutzerdefinierte Kits derzeit nicht durch Erweitern erstellt werden können; `HxFormatInputPatternKitsInner.register(builder)` akzeptiert einen Builder, der `[kit, remainingProps]` oder `false` liefert.

## Feste Nachkommastellen

## Mit Validierung

Die Validierung läuft bei Änderung. Tippe `0` ein oder leere das Feld.

## Datumsmuster

Datumsmuster verwenden das Präfix `@d` und steuern Feldreihenfolge und Trennzeichen. Beim Bearbeiten wird `.` für `/`, `-`, `:` akzeptiert und `T` steht für das Leerzeichen.

Modellwerte bleiben in `options.valueFormat` (Standard `y/m/dTh:n:s`) unabhängig vom Anzeigemuster — das Feld `@d-mdy` oben liest trotzdem `2026/12/09` aus dem Modell und rendert es als `12-09-2026`.

## Ganzzahl-Kit

Ganzzahlmuster verwenden das Präfix `@i` und sind absichtlich leichter als das Zahlen-Kit (`@n`): keine Gruppierung, keine Dezimalstellen, keine Vorzeichen-Tokens — nur eine optionale Unter-/Obergrenze und Nullauffüllung. Mindestens eine Grenze (`l` oder `u`) ist erforderlich; ein bloßes `@i` degradiert. Grenzen werden als Strings verglichen, sodass Werte jenseits von `Number.MAX_SAFE_INTEGER` exakt bleiben.

| Muster | Bedeutung |
|---------|---------|
| `@iu23z` | 0–23, mit führender Null angezeigt (`09`) |
| `@il-100u-10` | komplett negative Domäne, das Vorzeichen wird tippbar |
| `@iu-10` | nach unten unbegrenzt, bis -10 |

Vergleiche mit dem Zahlen-Kit unten: `@nugd7` gruppiert Ziffern und ist vorzeichenlos; `@nd5f2` erlaubt ein Vorzeichen und zwei Dezimalstellen.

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
