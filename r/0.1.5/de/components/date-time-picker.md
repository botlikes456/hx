# DateTimePicker

## Grundlegende Verwendung

Datums- und Uhrzeit-Picker mit kalenderbasiertem Popup. Unterstützt mehrere Kalendersysteme (gregorianisch, japanisch, Minguo, buddhistisch usw.), i18n und Tastaturnavigation.

`HxWithCheckDateTimePicker` ergänzt Validierung (siehe [WithCheck](/components/with-check)).

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

`calendarLocale` wirkt nur, wenn der passende Provider aktiviert ist (`DateJapaneseUtils.enable()` registriert auch den Move-Provider). Ohne Provider fällt der Picker still auf gregorianisch zurück.

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Anzeigeformat-String, -Muster oder -Funktion (die Funktion erhält ein `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | automatisch erkannt | Welche Datetime-Teile verfügbar sind (Datum, Uhrzeit oder beides). Die Erkennung liest den Format-String; bei einer Funktion als `displayFormat` fällt sie auf das globale `datetimeValueFormat` zurück, daher gib `availableParts` für fortgeschrittene Funktionsformate ausdrücklich an |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Standardwert, wenn das Modell leer ist |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Wertformat für die Modellbindung (fällt auf das globale `datetimeValueFormat` zurück) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Erster Wochentag |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Wochenendtage-Konfiguration |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Eine bestimmte Locale oder den gregorianischen Kalender erzwingen |
| `enterToOpenPopup` | `boolean` | `false` | Popup mit der Eingabetaste öffnen |
| `spaceToOpenPopup` | `boolean` | `true` | Popup mit der Leertaste öffnen |
| `popupPosition` | `'top' \| 'bottom'` | — | Das Popup unter/halb bzw. über dem Trigger erzwingen, statt automatisch zu erkennen |
| `popupAlignTo` | `'left' \| 'right'` | — | Horizontale Ausrichtung am Trigger erzwingen; logisch, also in RTL gespiegelt |
| `clearable` | `boolean` | `false` | Schaltfläche zum Leeren anzeigen |
| `placeholder` | `boolean` | `true` | Platzhalter anzeigen, wenn leer |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Platzhaltertext |
| `calendarIcon` | `ReactNode` | — | Benutzerdefiniertes Kalender-Icon |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Label der Fußzeilen-Schaltfläche „Heute“; wählt heute zum Tagesbeginn aus |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Label der Schaltfläche „Leeren“ |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Label der Schaltfläche „Bestätigen“ (angezeigt, wenn `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Label des Uhrzeit-Kurzbefehls „Start“ |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Label des Uhrzeit-Kurzbefehls „Mittag“ |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Label des Uhrzeit-Kurzbefehls „Ende“ |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` hält Popup-Bearbeitungen als Entwurf, übernommen durch Klicken auf einen Tag oder OK; `'immediate'` synchronisiert jede Bearbeitung sofort ins Modell |
| `zIndex` | `number` | — | Popup-z-index |
| `gapToEdge` | `number` | — | Minimaler Abstand zwischen Popup und Viewport-Rand |

Der Modellwert kann auch eine `Date`-Instanz sein; sie wird über ihre Local-Time-Getter gelesen. Ein Wert, der unter `valueFormat` nicht geparst werden kann, rendert den Platzhalter, nicht den rohen String.

## Unterstützter Datumsbereich

Der DateTimePicker arbeitet innerhalb eines festen gregorianischen Datumsbereichs vom **0001/01/01** bis zum **9999/12/31**. Diese Grenze gilt für alle Kalendersysteme.

### Globale Grenzen

| Grenze | Gregorianisches Datum | Verhalten |
|----------|---------------|----------|
| Untergrenze | 0001/01/01 | Die AD-Epoche. Jahr 1 hat kein Vorjahr. Januar des Jahres 1 hat keinen Vormonat. Es gibt kein Jahr 0 (1 v. Chr. → 1 n. Chr.). |
| Obergrenze | 9999/12/31 | Das maximal darstellbare Datum. Jahr 9999 hat kein Folgejahr. Dezember des Jahres 9999 hat keinen Folgemonat. |

Wenn eine der Grenzen erreicht ist, sind die entsprechenden **Navigationsschaltflächen für vorheriges/nächstes Jahr und vorheriger/nächster Monat im Popup-Kopf deaktiviert**.

### Nicht-gregorianische Kalender

Nicht-gregorianische Kalender bilden ihre Navigationsgrenzen auf dieselbe gregorianische Epoche (0001/01/01) und Obergrenze (9999/12/31) ab, ausgedrückt in ihren eigenen Kalenderbegriffen. Jeder Kalender implementiert präzise Schwellen auf Tagesebene, die Teilmonatsfenster an den Grenzen berücksichtigen:

| Kalender | Untergrenze (Kalenderdatum) | Obergrenze (Kalenderdatum) |
|----------|---------------------------|---------------------------|
| Gregorianisch | 0001/01/01 | 9999/12/31 |
| Japanisch | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddhistisch | 544/01/03 | 10542/12/31 |
| Hebräisch | 3761/04/18 | 13760/02/28 |
| Islamisch (tabellarisch) | −640/05/20 | 9666/03/30 |
| Islamisch (zivil) | −640/05/18 | 9666/04/02 |
| Islamisch (Umalqura) | −640/05/18 | 9666/04/02 |
| Persisch | −621/10/11 | 9378/10/10 |
| Koptisch | −284/05/08 | 9716/02/21 |
| Äthiopisch | 5493/05/08 | 9992/02/21 |
| Indisch (Saka) | −78/10/11 | 9921/10/10 |

> **Warum diese drei am 01/03 beginnen:** Die japanischen, Minguo- und buddhistischen Kalender verwendeten vor der gregorianischen Reform im Jahr 1582 den julianischen Kalender. Die zusätzlichen Schaltjahre des julianischen Kalenders summierten sich zu einer Drift von +12 Tagen, und die Reform von 1582 entfernte 10 Tage, sodass zur Epoche ein Netto-Offset von +2 Tagen blieb. Daher entsprechen die Kalendertage 01/01–02 dem gregorianischen 12/30–31 v. Chr. (auf die AD-Epoche begrenzt), und **01/03** ist der erste Tag, der auf den gregorianischen 0001/01/01 abbildet.

> **Hinweis:** Islamische Kalendervarianten (tabellarisch, zivil, Umalqura) implementieren **Jahr-/Monatsverschiebungen** (`moveYear`/`moveMonth`) über die gemeinsame `DateMoveAnyMonthsProvider`-Superklasse (denselben 12-Monats-Mechanismus wie Indisch und Persisch) sowie sowohl die Monats- als auch die Jahres-Panels über das gemeinsame Panel-Skelett.

### Verhalten von Parser und Format-Eingabe

Datums-Parsing und Format-Input-Komponenten behandeln Bereichsgrenzen anders als der Picker:

| Schicht | Bereichsvalidierung |
|-------|-----------------|
| `DateParseUtils.parseValue` | Keine semantische Validierung. Akzeptiert beliebige Ziffernwerte (z. B. wird Monat `"61"` akzeptiert). Validiert nur die String-Struktur (Trennzeichenabgleich, abschließende Zeichen). |
| `DateParseUtils.fromParsed` / `toParsed` | Begrenzt das Jahr auf `[0, 9999]` und andere Teile auf `[0, 99]`. Validiert nicht, ob Monat ≤ 12 oder Tag ≤ 31 ist. |
| `HxFormatInput` (datetime) | Nur strukturelle Validierung: Ziffernanzahl pro Feld (Jahr=4, andere=2) und Trennzeichenpositionen. Es gibt **keine Bereichsvalidierung** — `2024/13/40` wird akzeptiert und durchgeschrieben. |
| Negative Zahlen | Nicht unterstützt. `-` wird als Datumstrennzeichen behandelt, nie als Vorzeichen. |

### Rückfall auf Format-Input

Wenn das Anzeigeformat kein vollständiges Datum enthält (`y`/`m`/`d` alle vorhanden —
z. B. ein reines Uhrzeit- oder Jahr-Monat-Format), kann kein Kalender-Popup angezeigt werden. Statt
zu werfen, degradiert der Picker zu einem einfachen `HxFormatInput`. Dies ist ein weicher
Hinweis auf eine Fehlkonfiguration und kein funktionaler reiner Uhrzeitmodus.

Das Rückfallmuster hängt von der Form von `displayFormat` ab:

- Ein String, der mit `@d` beginnt, wird unverändert als Eingabemuster verwendet.
- Ein dayjs-String oder eine Funktion wird aus seinen erkannten Teilen neu aufgebaut, auf `availableParts` beschränkt, wenn angegeben; andernfalls wird der gemeinsame Standard (`y/m/dTh:n:s`) verwendet.

Der Rückfall wird auch bei inkonsistenten Uhrzeitteilen ausgelöst (`hasSecond && !hasMinute && !hasHour` oder `hasMinute && !hasHour`). Verwende ein vollständiges Datums-Anzeigeformat (oder setze `availableParts` ausdrücklich für die dayjs-/Funktionsformen), um das Kalender-Popup zu erhalten.

## Kalendersysteme

Der DateTimePicker unterstützt mehrere Kalendersysteme über die `calendarLocale`-Prop. Aktiviere zuerst den Provider (`Date*Utils.enable()`); das Deaktivieren entfernt die Zuordnung.

- **Gregorianisch** (Standard) — `calendarLocale="gregory"` oder weggelassen
- **Japanisch kaiserlich** — `calendarLocale="ja-JP"` (epochenbasiert: Reiwa, Heisei, Showa usw.). Das Eingabefeld zeigt beim Muster `@d` das numerische gregorianische `y/m/d`; Epochentext erscheint im Popup-Kopf und in der `formatted()`-Ausgabe. Verwende eine Anzeigeformat-Funktion, wenn das Eingabefeld die Epoche zeigen muss.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Buddhistisch (B.E.)** — `calendarLocale="th"` (Thailand)
- **Chinesisch** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (nicht `zh-TW`)
- **Koreanisch** — `calendarLocale="ko-KR"` / `ko` (der Provider akzeptiert die Locale, verwendet aber den gregorianischen Kalender)
- **Koptisch** — `calendarLocale="ar-EG"` (Ägypten, Anno Martyrum)
- **Äthiopisch** — `calendarLocale="am-ET"` oder `"ti-ET"` (Äthiopien/Eritrea, Inkarnationsära)
- **Hebräisch** — `calendarLocale="he-IL"` (Israel)
- **Islamisch (tabellarisch)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islamisch (zivil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islamisch (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persisch** — `calendarLocale="fa-IR"` (Iran; Monats- und Jahres-Panels zeigen persische Monate mit BC/10k-Grenzmarkern)
- **Indisch (Saka)** — `calendarLocale="hi-IN"` (Indien; Monats- und Jahres-Panels zeigen Saka-Monate mit BC/10k-Grenzmarkern)

Siehe [Date Localization utilities](/components/utilities#date-localization) für die vollständige Kalenderzuordnung.

### Gewohnheiten gregorianischer Locales

Locales, die auf den gregorianischen Kalender auflösen, folgen weiterhin ihren eigenen Sprachgewohnheiten für die Wochenkopfzeile, Wochentagsnamen und Datumsreihenfolge des Popups. Der Wochenbeginn folgt den ICU-Wochendaten (`Intl.Locale.getWeekInfo`):

| Locale | Schrift | Wochenbeginn | Hinweise |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamesisch) | Latein | Montag (Thứ 2) | Wochentagskopfzeilen verwenden schmale Labels |
| `ms-MY` (Malaiisch) | Latein | Montag (Isnin) | |
| `id-ID` (Indonesisch) | Latein | Sonntag (Minggu) | |
| `lo-LA` (Laotisch) | Lao | Sonntag | Laos verwendet offiziell den buddhistischen Kalender (ພ.ສ.), aber der buddhistische Provider deckt nur `th-*` ab, daher löst `lo-LA` auf gregorianisch auf |
| `my-MM` (Birmanisch) | Myanmar | Sonntag (တနင်္ဂနွေ) | Myanmar verwendet offiziell den birmanischen Kalender, aber kein Provider deckt ihn ab, daher löst `my-MM` auf gregorianisch auf |
| `mn-MN` (Mongolisch) | Kyrillisch | Montag (Даваа) | |
| `de-DE` (Deutsch) | Latein | Montag (Montag) | Gepunktete Ordnungszahlen-Tage (10. Juni) |
| `nl-NL` (Niederländisch) | Latein | Montag (maandag) | Monatsnamen in Kleinschreibung |
| `fr-FR` (Französisch) | Latein | Montag (lundi) | Schmale Wochentags-Labels (L, M, M, J, V, S, D) |
| `ru-RU` (Russisch) | Kyrillisch | Montag (понедельник) | Genitivmonate; Jahr mit „г.“ markiert |
| `es-ES` (Spanisch) | Latein | Montag (lunes) | Verbindung „de“ (10 de junio de 2025) |
| `pt-BR` (Brasilianisches Portugiesisch) | Latein | Sonntag (domingo) | Monatsnamen in Kleinschreibung |
| `it-IT` (Italienisch) | Latein | Montag (lunedì) | Monatsnamen in Kleinschreibung |
| `tr-TR` (Türkisch) | Latein | Montag (Pazartesi) | Datum-zuerst-Reihenfolge mit nachgestelltem Wochentag (10 Haziran 2025 Salı) |
| `pl-PL` (Polnisch) | Latein | Montag (poniedziałek) | Genitivmonate; schmale Wochentags-Labels (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukrainisch) | Kyrillisch | Montag (понеділок) | Genitivmonate; Jahr mit „р.“ markiert |
| `en-US` (Englisch, US) | Latein | Sonntag | Monat-zuerst-Datumsreihenfolge (June 10, 2025) |
| `en-GB` (Englisch, GB) | Latein | Montag | Tag-zuerst-Datumsreihenfolge (10 June 2025) |

### Kalender-Panels

Die Monats- und Jahres-Panels des Popups basieren auf einem gemeinsamen
Walk-and-Re-Anchoring-Skelett (`DateLocaleNotGregorianHelper`); gregorianisch-julianische
Kalender (Japanisch, Minguo, Buddhistisch) ergänzen die Kurzmonatbehandlung für 1582/10 über
`DateLocaleGregorianAndJulianHelper`.

- **Japanisch** — vollständige Jahres- und Monats-Panels; Monate sind epochenbasiert, daher
  zeigt ein Monat die Epoche seines ersten Tages, wenn sie sich vom Vormonat
  unterscheidet (Januar zeigt immer die Epoche des Jahres) sowie die zusätzlichen Epochen-
  namen, die im Monat erscheinen — z. B. 1989/01 (Shōwa→Heisei am
  7.) und 1926/12 (Taishō→Shōwa am 25.). Das Jahres-Panel arbeitet auf
  dem sequenziellen Jahr (= gregorianisches Jahr, mit Korrekturen an der Vorreform-
  grenze) und gibt die Epoche über Jahre hinweg vorwärts weiter; die einzigen
  Jahre mit drei Epochen sind 1387 (元中/至徳/嘉慶) und 749
  (天平/天平感宝/天平勝宝), beide Nanboku-chō-Epochenüberlappungen, ausdrücklich
  behandelt. Der einzige Monat mit drei Epochen ist 1387/8; der Kurzmonat
  1582/10 (21 Tage, Tage 5-14 übersprungen) wird über den gemeinsamen
  Gregorian-and-Julian-Helfer behandelt.
- **Minguo / Buddhistisch** — vollständige Jahres- und Monats-Panels, einschließlich der Epochen-
  grenze (Minguo −1 ↔ 1), der Überquerung der Reform von 1582 und der Kalendergrenzen.
- **Indisch (Saka)** — vollständige Jahres- und Monats-Panels; die Saka-Kalendergrenzen
  [−78, 9921] hinterlassen unvollständige Jahre an beiden Enden, daher sind Monate 1-9 von −78
  als `bc` markiert und Monate 11-12 von 9921 als `y10k`.
- **Persisch** — vollständige Jahres- und Monats-Panels; die persischen Grenzen [−621, 9378]
  hinterlassen unvollständige Jahre an beiden Enden, daher sind Monate 1-9 von −621 als `bc`
  markiert und Monate 11-12 von 9378 als `y10k`.
- **Islamisch (tabellarisch / zivil / Umalqura)** — vollständige Jahres- und Monats-Panels;
  die islamischen Grenzen [−640, 9666] hinterlassen unvollständige Jahre an beiden Enden, daher
  sind Monate 1-4 von −640 als `bc` markiert und Monate 5-12 von 9666 als `y10k`. Das
  Jahres-Panel durchläuft 353 Tage pro Kalenderjahr (islamische Jahre haben 354/355
  Tage) und weicht über den Landemonat auf Muharram 1 zurück; an der unteren Grenze
  verankert seine erste Zelle bei −640/1/1 (gregorianisch 1 v. Chr. 8/17), vor den
  ersten darstellbaren Tagen des Kalenders — wie erwartet, ebenso wie der persische −621/1/1-
  Anker.
- **Koptisch / Äthiopisch** — vollständige Jahres- und Monats-Panels; das Monats-Panel zeigt
  **13 Monatszellen** (12 × 30-Tage-Monate plus den 5/6-Tage-Schaltmonat).
  Die koptischen Grenzen [−284, 9716] hinterlassen unvollständige Jahre an beiden Enden, daher
  sind Monate 1-4 von −284 als `bc` markiert und Monate 3-13 von 9716 als `y10k`; die
  äthiopischen Grenzen (B.I. 5493–5500, A.I. 1–9992) markieren entsprechend Monate 1-4 von
  5493 als `bc` und Monate 3-13 von 9992 als `y10k`.

- **Hebräisch** — vollständige Jahres- und Monats-Panels; die hebräischen Grenzen [3761, 13760]
  hinterlassen unvollständige Jahre an beiden Enden, daher sind Monate 1-3 von 3761 als `bc`
  markiert und Monate 3-12 von 13760 als `y10k`. Monate sind in der zivilen
  Sequenz beginnend mit Tishrei nummeriert; in einem Schaltjahr wird Adar in
  Adar I / Adar II geteilt und das Raster hängt einen 13. Monat (Elul) an. Das Jahres-
  panel durchläuft 353 Tage pro Kalenderjahr und korrigiert das Jahr iterativ
  (hebräische Jahre haben 353/354/355 Tage, Schaltjahre 383/384/385) und schreitet
  355 Tage pro Jahr fort mit einem Schaltmonat-Übersprung.

Jede Zelle im Jahres-Panel enthält den **ersten Tag ihres Kalenderjahres** in ICU-
Semantik; an den Kalenderrändern kann das Zellendatum außerhalb des gregorianischen
[0001, 9999]-Bereichs liegen (z. B. Minguo −1911/1/1 und Saka −78/1/1 verankern in 1 v. Chr.) —
dies ist erwartet. Ein Klick auf eine Zelle wendet den Jahres-Offset der Zelle auf das
Zustandsdatum an und verwendet niemals direkt das Zellendatum.

### Epochenanzeige und Erkennung von Monaten mit mehreren Epochen

Bei Verwendung des **japanischen Kalenders** (`ja-JP`) kann ein einzelner Kalendermonat zwei Epochen überspannen. Das tritt auf, wenn ein japanischer Epochenwechsel in einen gregorianischen Monat fällt, z. B. 1912/07 (Meiji→Taishō am 30.), 1989/01 (Shōwa→Heisei am 8.), 2019/05 (Heisei→Reiwa am 1.) oder der Übergang `至徳`/`嘉慶` im August 1387.

Die Methoden `yearHeaderLabel`, `monthHeaderLabel` und `eraOfDays` auf `HxDateTimePickerStateRef` delegieren an `DateLocaleUtils`, das nicht-gregorianische Aufrufe an das entsprechende `DateLocaleNotGregorianProvider`-Plugin leitet (z. B. `DateJapaneseUtils` für Japanisch). Die `eraOfDays`-Implementierung des Plugins:

1. Prüft mit `DateLocaleFormatUtils.formatDateInNumeric()`, ob der erste und der letzte Tag des angezeigten Monats zu unterschiedlichen Epochen gehören.
2. Wenn sie sich unterscheiden, führt es eine **Binärsuche** über die Tage des Monats durch, um den exakten Grenztag zu finden, an dem die Epoche wechselt.
3. Die Binärsuche funktioniert, indem wiederholt die Epoche des mittleren Tages geprüft wird:
   - Liegt der Mittelpunkt noch in der ersten Epoche, wird in der rechten Hälfte gesucht.
   - Liegt der Mittelpunkt in der neuen Epoche, wird er als Kandidatengrenze vermerkt und in der linken Hälfte gesucht.
4. Sobald er gefunden ist, wird der Grenztag in einer `Map<Date, string>` mit dem neuen Epochen-Label markiert.

Ein spezieller hartcodierter Fall existiert für den Übergang `至徳`/`嘉慶` im August 1387, bei dem die Epochenerkennung der Intl-API mehrdeutige Ergebnisse liefert.

## Grenzen und Exporte

- Es gibt keine `min`/`max`-Datums-Props und keine `step`-Props für die Uhrzeit. Die einzigen Grenzen sind der feste gregorianische Bereich 0001–9999; Uhrzeitfelder akzeptieren jede Ganzzahl, die `@iu23z` / `@iu59z` / `@iu59z` erlaubt.
- Das Jahres-Panel zeigt 25 Jahre pro Seite.
- Die Popup-Breite wird **nicht** gezwungen, dem Trigger zu entsprechen (`sameWidthAtMinimum: false`).
- Exportierte Hilfsfunktionen: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` und die Popup-Prop-Typen. (Die Popup-State-Typen sind intern und werden nicht aus dem Paket-Barrel re-exportiert.)

## Interner State-Ref

`useHxDateTimePickerPopupStateRef` ist der zentrale Zustandsverwaltungs-Hook für das DateTimePicker-Popup. Er stellt Folgendes bereit:

| Methode | Beschreibung |
|--------|-------------|
| `modelValue()` | Den Wert aus dem Modell holen (oder `null`/`undefined`, wenn leer) |
| `stateValue()` | Den internen Zustandswert holen (aufgefüllt; kann nach Navigation vom Modell abweichen) |
| `formatted()` | Formatierte Labels holen (Epoche, Jahr, Monat, Tag, Wochentage) |
| `yearHeaderLabel(era, year)` | Jahres-Label für die Kopfzeile holen |
| `monthHeaderLabel(era, year, month)` | Monats-Label für die Kopfzeile holen |
| `eraOfDays(days)` | Epochen-Labels pro Tag holen (für die Anzeige von Monaten mit mehreren Epochen) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Kalender-Navigationsgrenzen gegen den angezeigten Monat prüfen |
| `currentDatePanel()` | Das aktuelle Panel holen (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Das Datums-Panel umschalten |
| `gregorian()` | Prüfen, ob der gregorianische Modus aktiv ist |
| `language()` | Aktuellen Sprachcode holen |
| `weekdays()` | Wochentags-Labels für das Raster berechnen |
| `days(weekdays)` | Tageszellen für das Kalenderraster berechnen |
| `months()` | Monatszellen für das Monats-Panel berechnen |
| `years()` | Jahreszellen für das Jahres-Panel berechnen |
| `changeYear(yearOffset, applyToModel)` | Um einen Jahres-Offset navigieren |
| `changeMonth(monthOffset, applyToModel)` | Um einen Monats-Offset navigieren |
| `changeDayTo(year, month, day, applyToModel, force)` | Einen bestimmten Tag auswählen; `force` übernimmt auch im `'default'`-Sync-Modus |
| `changeTimeTo(hour, minute, second, applyToModel)` | Die Uhrzeitfelder setzen |
| `syncValueImmediate()` | Ob `valueSyncMode` `'immediate'` ist |
| `syncToModel()` | Den aktuellen Zustand ins Modell übernehmen |
| `clearModelValue()` | Den Modellwert leeren |
| `clearState()` | Den gesamten gecachten Zustand leeren; der nächste Zugriff liest erneut aus dem Modell |

## Internes Event-System

Der Picker verwendet `EventEmitter` für die Trigger-Popup-Kommunikation:

| Event | Beschreibung |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Im Panel wurde ein Wert ausgewählt |
| `EvtHxDateTimePicker_ValueClear` | Wert wurde geleert |
| `EvtHxDateTimePicker_ClosePopup` | Schließen des Popups angefordert |
| `EvtHxDateTimePicker_GetPicker` | Den Picker-DOM-Knoten holen |
| `EvtHxDateTimePicker_SwitchDatePanel` | Zwischen Tages-/Monats-/Jahres-Panels wechseln |
| `EvtHxDateTimePicker_DaySelected` | Eine Tageszelle wurde ausgewählt |
| `EvtHxDateTimePicker_MonthSelected` | Eine Monatszelle wurde ausgewählt |
| `EvtHxDateTimePicker_MonthMoved` | Monatsnavigation angefordert |
| `EvtHxDateTimePicker_YearSelected` | Eine Jahreszelle wurde ausgewählt |
| `EvtHxDateTimePicker_YearMoved` | Jahresnavigation angefordert |
| `EvtHxDateTimePicker_ArrowKey` | Pfeiltaste gedrückt |
| `EvtHxDateTimePicker_SelectHovered` | Die aktuell überfahrene Zelle auswählen |
| `EvtHxDateTimePicker_HoverChange` | Hover-Hervorhebung bewegt |

## Zeiteingabe-Zeile

Wenn das Muster einen Uhrzeitteil hat, zeigt das Popup zwischen Tages-Panel und Fußzeile eine Zeiteingabe-Zeile: Ganzzahleingaben für die im Anzeigeformat enthaltenen Uhrzeitfelder (`h` Stunde, `n` Minute, `s` Sekunde — z. B. `:h`, `:hn` oder `:hns`; Stunde/Minute/Sekunde verwenden `@iu23z` / `@iu59z` / `@iu59z`), verbunden durch statische Doppelpunkte und als ein Steuerelement gestaltet, plus drei Uhrzeit-Kurzbefehle: **Start** (`00:00:00`), **Mittag** (`12:00:00`) und **Ende** (`23:59:59`).

- Das Tippen der zweiten Ziffer eines Felds rückt den Fokus automatisch zum nächsten Feld vor
- Ziffern außerhalb des Bereichs (z. B. `66` für Minute) werden vom Ganzzahl-Kit abgelehnt und rücken nie vor
- Ein geleertes Feld zeigt bei Blur `00`
- Kurzbefehl-Buttons füllen nur die im Anzeigeformat vorhandenen Felder; fehlende Felder behalten ihren Modellwert

## Wertsynchronisierung

Standardmäßig (`valueSyncMode: 'default'`) sind Popup-Bearbeitungen ein **Entwurf**: Das Wählen eines Tages, Navigieren von Jahren/Monaten, die Heute-Schaltfläche und Uhrzeitbearbeitungen aktualisieren nur den Panel-Zustand.

- Mit einem Uhrzeitteil übernimmt nur die Schaltfläche **OK** den gesamten Panel-Wert und schließt das Popup; ein Klick auf einen Tag aktualisiert den Entwurf.
- Ohne Uhrzeitteil übernimmt ein Klick auf einen Tag sofort und schließt das Popup.
- Mit `valueSyncMode: 'immediate'` synchronisiert jede Bearbeitung sofort ins Modell, und die OK-Schaltfläche wird nicht angezeigt.

Die Schaltfläche **Leeren** leert das Modell und schließt das Popup — Leeren ist eine abschließende Aktion, sodass der Entwurf danach nicht mehr übernommen werden kann.

## Tastaturnavigation

Das Popup ist vollständig per Tastatur bedienbar. Solange es offen ist, wandert der echte Fokus zum Popup-Container und die aktuelle Zelle des Rasters ist eine visuelle Hervorhebung (dasselbe Muster wie bei den Select-Optionen); Pfeiltasten bewegen die Hervorhebung, und Enter/Leertaste wählen die hervorgehobene Zelle aus. Maus-Hover treibt dieselbe Hervorhebung, sodass das Element unter der Maus und das Tastaturziel immer synchron bleiben.

- **Enter** — Popup öffnen (wenn `enterToOpenPopup` gesetzt ist); bei offenem Popup die hervorgehobene Rasterzelle auswählen
- **Leertaste** — Popup öffnen (wenn `spaceToOpenPopup` gesetzt ist, Standard); bei offenem Popup die hervorgehobene Rasterzelle auswählen
- **Pfeil hoch / runter** am Trigger — Das Popup direkt öffnen
- **Delete / Backspace (Mac)** am Trigger — Den Wert leeren, wenn `clearable`
- **Panel-Wechsel** — Die Monats-/Jahres-Kopfzeilen-Labels wechseln das Raster-Panel; die Auswahl eines Monats (Enter/Leertaste/Klick) kehrt zum Tages-Panel zurück, die Auswahl eines Jahres zum Monats-Panel, wobei die Hervorhebung auf die Zustandszelle des neuen Panels umgesetzt wird
- **Escape** — Popup schließen, Fokus kehrt zum Eingabefeld zurück
- **Pfeiltasten** — Die Hervorhebung im Tages-/Monats-/Jahres-Raster bewegen (links/rechts ±1 Zelle, hoch/runter ±1 Zeile; die erste Spalte links bricht in die vorherige Zeile um, die letzte Spalte rechts in die nächste Zeile; BC/y10k-Zellen werden übersprungen; der 12. Monat nach unten geht zum 13. Monat)
- **Erste Zeile hoch** — Das Raster zum Monats-/Jahres-Label in der Kopfzeile verlassen; **letzte Zeile runter** — in die erste Zeiteingabe (wenn ein Uhrzeitteil existiert) oder die Heute-Schaltfläche
- **Tab / Umschalt+Tab** — Durch die Panel-Blöcke bewegen (Kopfzeile → Raster → Uhrzeitzeile → Fußzeile) und innerhalb ihrer; das Tab am Ende der Fußzeile fließt natürlich aus dem Popup (wie beim Select-Filter), das Umschalt+Tab am Anfang der Kopfzeile kehrt zum Eingabefeld zurück
- **Uhrzeiteingaben** — Ziffern tippen (automatisch durch die Minuten-/Sekundenfelder vorrücken, wenn das Format sie enthält, andernfalls zur Start-of-Day-Schnellschaltfläche); bei Cursor 0 bewegt links zum vorherigen Feld, am Ende bewegt rechts zum nächsten Feld oder zur Schnellschaltfläche

## Globale Konfiguration

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Verfügbare Konfigurationsoptionen:

| Option | Typ | Standard | Beschreibung |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Standard-Wertformat |
| `clearable` | `boolean` | `false` | Schaltfläche zum Leeren anzeigen |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Erster Wochentag |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Wochenendtage |
| `forceGregorian` | `boolean` | `true` | Wenn `true`, `calendarLocale` weglassen, um gregorianisch zu erzwingen und die App-Sprache zu ignorieren. Auf `false` setzen, um dem Kalender der Kontextsprache zu folgen |
| `enterToOpenPopup` | `boolean` | `false` | Popup mit Enter öffnen |
| `spaceToOpenPopup` | `boolean` | `true` | Popup mit Leertaste öffnen |
| `zIndex` | `number` | — | Basis-z-index des Popups |
| `gapToEdge` | `number` | — | Abstand des Popups zum Viewport-Rand |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | i18n-Schlüssel des Platzhalters |
| `placeholder` | `boolean` | `true` | Platzhalter anzeigen |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | i18n-Schlüssel der Schaltfläche „Heute“ |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | i18n-Schlüssel der Schaltfläche „Leeren“ |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | i18n-Schlüssel der Schaltfläche „Bestätigen“ |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Ob Bearbeitungen sofort ins Modell synchronisiert werden |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Labels der Uhrzeit-Kurzbefehle |

## Japanischer Kalender mit mehreren Epochen: Details der Binärsuche

Der japanische Kalender kann Epochenwechsel mitten im Monat haben. Bei der Anzeige einer Monatsansicht im Kalender-Popup mit `calendarLocale="ja-JP"` delegiert die `eraOfDays`-Methode des State-Refs an `DateLocaleUtils.eraOfDays()`, das an `DateJapaneseUtils.eraOfDays()` leitet — die Implementierung des japanischen `DateLocaleNotGregorianProvider`-Plugins —, um Monate mit mehreren Epochen zu erkennen und den Übergangstag genau zu bestimmen.

Der Algorithmus funktioniert wie folgt:

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

Ein hartcodierter Override behandelt den Übergang `至徳`/`嘉慶` im August 1387 (julianischer Kalender), bei dem `Intl.DateTimeFormat` möglicherweise inkonsistente Epochen-Labels erzeugt.

## Native DOM-Events

Das Trigger-Eingabefeld und das Popup reichen die meisten Standard-DOM-Events durch. Häufig verwendet: `onFocus`, `onBlur`. Wertänderungen werden automatisch über die `$model`/`$field`-Bindung behandelt.

## Deaktivierter Zustand

## Mit Validierung

Die Validierung läuft bei Änderung. Wähle ein Datum und leere es danach mit der ×-Schaltfläche.

## Mehrere Kalendersysteme

Das Popup folgt `calendarLocale`; der Provider jedes nicht-gregorianischen Kalenders muss zuerst aktiviert werden (`Date*Utils.enable()`). Öffne einen beliebigen Picker, um die kalenderspezifische Kopfzeile, Monatsnamen und Epochenbehandlung zu sehen. Das numerische Eingabefeld behält den gregorianischen `y/m/d`, sofern `displayFormat` keine Funktion ist.

## Datum und Uhrzeit

Uhrzeitteile werden aus `displayFormat` erkannt. Die Popups unten ergänzen Stunden-/Minuten-/Sekundenspalten und die Kurzbefehle Start / Mittag / Ende; der zweite Picker endet bei Minuten.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```
