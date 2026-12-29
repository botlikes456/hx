# DateTimePicker

## Basisgebruik

Datum- en tijdkiezer met een op een kalender gebaseerde popup. Ondersteunt meerdere kalendersystemen (Gregoriaans, Japans, Minguo, boeddhistisch, enz.), i18n en toetsenbordnavigatie.

`HxWithCheckDateTimePicker` voegt validatie toe (zie [WithCheck](/components/with-check)).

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

`calendarLocale` heeft alleen effect wanneer de bijbehorende provider is ingeschakeld (`DateJapaneseUtils.enable()` registreert ook de move-provider). Zonder provider valt de kiezer stilzwijgend terug op Gregoriaans.

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Weergaveformaat als string, patroon of functie (de functie ontvangt een `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | automatisch gedetecteerd | Welke datum/tijd-onderdelen beschikbaar zijn (datum, tijd of beide). Detectie leest de formaatstring; bij een functie als `displayFormat` valt deze terug op de globale `datetimeValueFormat`, dus geef `availableParts` expliciet mee voor geavanceerde functieformaten |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Standaardwaarde wanneer het model leeg is |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Waardeformaat voor modelbinding (valt terug op de globale `datetimeValueFormat`) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Eerste dag van de week |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Configuratie van weekenddagen |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Forceer een specifieke locale of de Gregoriaanse kalender |
| `enterToOpenPopup` | `boolean` | `false` | Popup openen met Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Popup openen met de spatiebalk |
| `popupPosition` | `'top' \| 'bottom'` | — | Forceer de popup onder / boven de trigger in plaats van automatisch detecteren |
| `popupAlignTo` | `'left' \| 'right'` | — | Forceer horizontale uitlijning met de trigger; logisch, dus gespiegeld in RTL |
| `clearable` | `boolean` | `false` | Wis-knop tonen |
| `placeholder` | `boolean` | `true` | Placeholder tonen wanneer leeg |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Placeholdertekst |
| `calendarIcon` | `ReactNode` | — | Aangepast kalenderpictogram |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Label van de "Vandaag"-knop in de footer; selecteert vandaag aan het begin van de dag |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Label van de "Wissen"-knop |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Label van de "Bevestigen"-knop (wordt getoond wanneer `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Label van de tijdsnelkoppeling "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Label van de tijdsnelkoppeling "Middag" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Label van de tijdsnelkoppeling "Einde" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` houdt popupbewerkingen als concept bij, bevestigd door op een dag of OK te klikken; `'immediate'` synchroniseert elke bewerking direct met het model |
| `zIndex` | `number` | — | z-index van de popup |
| `gapToEdge` | `number` | — | Minimale ruimte tussen de popup en de rand van de viewport |

De modelwaarde mag ook een `Date`-instantie zijn; deze wordt gelezen via de lokale-tijd-getters. Een waarde die niet kan worden geparseerd volgens `valueFormat`, toont de placeholder en niet de ruwe string.

## Ondersteund datumbereik

De datum-tijdkiezer werkt binnen een vast Gregoriaans datumbereik van **0001/01/01** tot en met **9999/12/31**. Deze grens geldt voor alle kalendersystemen.

### Globale grenzen

| Grens | Gregoriaanse datum | Gedrag |
|----------|---------------|----------|
| Ondergrens | 0001/01/01 | Het AD-tijdperk. Jaar 1 heeft geen vorig jaar. Januari van jaar 1 heeft geen vorige maand. Er is geen jaar 0 (1 v.C. → 1 n.C.). |
| Bovengrens | 9999/12/31 | De maximaal representeerbare datum. Jaar 9999 heeft geen volgend jaar. December van jaar 9999 heeft geen volgende maand. |

Wanneer een van de grenzen wordt bereikt, worden de bijbehorende navigatieknoppen voor **vorig/volgend jaar en vorige/volgende maand uitgeschakeld** in de popupheader.

### Niet-Gregoriaanse kalenders

Niet-Gregoriaanse kalenders koppelen hun navigatiegrenzen aan hetzelfde Gregoriaanse tijdperk (0001/01/01) en dezelfde bovengrens (9999/12/31), uitgedrukt in hun eigen kalendertermen. Elke kalender implementeert nauwkeurige drempels op dagniveau, rekening houdend met gedeeltelijke maandvensters aan de randen:

| Kalender | Ondergrens (kalenderdatum) | Bovengrens (kalenderdatum) |
|----------|---------------------------|---------------------------|
| Gregoriaans | 0001/01/01 | 9999/12/31 |
| Japans | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Boeddhistisch | 544/01/03 | 10542/12/31 |
| Hebreeuws | 3761/04/18 | 13760/02/28 |
| Islamitisch (tabellarisch) | −640/05/20 | 9666/03/30 |
| Islamitisch (burgerlijk) | −640/05/18 | 9666/04/02 |
| Islamitisch (Umalqura) | −640/05/18 | 9666/04/02 |
| Perzisch | −621/10/11 | 9378/10/10 |
| Koptisch | −284/05/08 | 9716/02/21 |
| Ethiopisch | 5493/05/08 | 9992/02/21 |
| Indiaas (Saka) | −78/10/11 | 9921/10/10 |

> **Waarom deze drie beginnen bij 01/03:** de Japanse, Minguo- en boeddhistische kalenders gebruikten de Juliaanse kalender vóór de Gregoriaanse hervorming in 1582. De extra schrikkeljaren van de Juliaanse kalender liepen op tot een verschuiving van +12 dagen, en de hervorming van 1582 verwijderde 10 dagen, waardoor een netto verschuiving van +2 dagen bij het tijdperk overbleef. Zo komen kalenderdata 01/01–02 overeen met Gregoriaans 12/30–31 v.C. (afgekapt op het AD-tijdperk), en is **01/03** de eerste dag die overeenkomt met Gregoriaans 0001/01/01.

> **Opmerking:** islamitische kalendervarianten (tabellarisch, burgerlijk, Umalqura) implementeren **verplaatsingsbewerkingen** voor jaar/maand (`moveYear`/`moveMonth`) via de gedeelde superklasse `DateMoveAnyMonthsProvider` (hetzelfde 12-maandsmechanisme dat Indiaas en Perzisch gebruiken), en zowel de maanden- als de jarenpanelen via het gedeelde paneelskelet.

### Gedrag van parser en formaatinvoer

Het parsen van datums en de formaatinvoercomponenten behandelen bereikgrenzen anders dan de kiezer:

| Laag | Bereikvalidatie |
|-------|-----------------|
| `DateParseUtils.parseValue` | Geen semantische validatie. Accepteert elke cijferwaarde (bijv. maand `"61"` wordt geaccepteerd). Valideert alleen de stringstructuur (overeenkomende scheidingstekens, overgebleven tekens). |
| `DateParseUtils.fromParsed` / `toParsed` | Kapt het jaar af op `[0, 9999]`, andere onderdelen op `[0, 99]`. Valideert niet dat maand ≤ 12 of dag ≤ 31 is. |
| `HxFormatInput` (datum/tijd) | Alleen structurele validatie: aantal cijfers per veld (jaar=4, overige=2) en posities van scheidingstekens. Er is **geen bereikvalidatie** — `2024/13/40` wordt geaccepteerd en doorgegeven. |
| Negatieve getallen | Niet ondersteund. `-` wordt behandeld als datumscheidingsteken, nooit als teken. |

### Terugval naar FormatInput

Wanneer het weergaveformaat geen volledige datum bevat (alle `y`/`m`/`d` aanwezig — bijv. een alleen-tijd- of jaar-maandformaat), kan er geen kalenderpopup worden getoond. In plaats van een fout te gooien, degradeert de kiezer naar een gewone `HxFormatInput`. Dit is een indicatie van een zachte foutconfiguratie, geen functionele alleen-tijdmodus.

Het terugvalpatroon hangt af van de vorm van `displayFormat`:

- Een string die met `@d` begint, wordt ongewijzigd als invoerpatroon gebruikt.
- Een dayjs-string of een functie wordt opnieuw opgebouwd uit de gedetecteerde onderdelen, beperkt tot `availableParts` indien meegegeven; anders wordt de algemene standaard (`y/m/dTh:n:s`) gebruikt.

De terugval wordt ook geactiveerd bij inconsistente tijdonderdelen (`hasSecond && !hasMinute && !hasHour`, of `hasMinute && !hasHour`). Gebruik een weergaveformaat met volledige datum (of stel `availableParts` expliciet in voor de dayjs-/functievormen) om de kalenderpopup te krijgen.

## Kalendersystemen

De datum-tijdkiezer ondersteunt meerdere kalendersystemen via de prop `calendarLocale`. Schakel eerst de provider in (`Date*Utils.enable()`); uitschakelen verwijdert de koppeling.

- **Gregoriaans** (standaard) — `calendarLocale="gregory"` of weggelaten
- **Japans keizerlijk** — `calendarLocale="ja-JP"` (op tijdperk gebaseerd: Reiwa, Heisei, Showa, enz.). Het invoerveld toont de numerieke Gregoriaanse `y/m/d` voor een `@d`-patroon; tijdperktekst verschijnt in de popupheader en in de uitvoer van `formatted()`. Gebruik een weergaveformaatfunctie als de invoer het tijdperk moet tonen.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Boeddhistisch (B.E.)** — `calendarLocale="th"` (Thailand)
- **Chinees** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (niet `zh-TW`)
- **Koreaans** — `calendarLocale="ko-KR"` / `ko` (de provider accepteert de locale maar gebruikt de Gregoriaanse kalender)
- **Koptisch** — `calendarLocale="ar-EG"` (Egypte, Anno Martyrum)
- **Ethiopisch** — `calendarLocale="am-ET"` of `"ti-ET"` (Ethiopië/Eritrea, Incarnation Era)
- **Hebreeuws** — `calendarLocale="he-IL"` (Israël)
- **Islamitisch (tabellarisch)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islamitisch (burgerlijk)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islamitisch (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Perzisch** — `calendarLocale="fa-IR"` (Iran; maanden- en jarenpanelen tonen Perzische maanden met BC/10k-grenzetekens)
- **Indiaas (Saka)** — `calendarLocale="hi-IN"` (India; maanden- en jarenpanelen tonen Saka-maanden met BC/10k-grenzetekens)

Zie [Datumlokalisatie-hulpmiddelen](/components/utilities#date-localization) voor de volledige kalenderkoppeling.

### Gregoriaanse locale-gewoonten

Locales die naar de Gregoriaanse kalender verwijzen, volgen nog steeds hun eigen taalgewoonten voor de weekkop, weekdagnamen en datumvolgorde van de popup. De weekstart volgt de ICU-weekgegevens (`Intl.Locale.getWeekInfo`):

| Locale | Schrift | Weekstart | Opmerkingen |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamees) | Latijns | Maandag (Thứ 2) | Weekdagkoppen gebruiken smalle labels |
| `ms-MY` (Maleis) | Latijns | Maandag (Isnin) | |
| `id-ID` (Indonesisch) | Latijns | Zondag (Minggu) | |
| `lo-LA` (Lao) | Lao | Zondag | Laos gebruikt officieel de boeddhistische kalender (ພ.ສ.), maar de boeddhistische provider dekt alleen `th-*`, dus `lo-LA` valt terug op Gregoriaans |
| `my-MM` (Birmaans) | Myanmar | Zondag (တနင်္ဂနွေ) | Myanmar gebruikt officieel de Birmaanse kalender, maar geen provider dekt deze, dus `my-MM` valt terug op Gregoriaans |
| `mn-MN` (Mongools) | Cyrillisch | Maandag (Даваа) | |
| `de-DE` (Duits) | Latijns | Maandag (Montag) | Dagen met punt-achtervoegsel (10. Juni) |
| `nl-NL` (Nederlands) | Latijns | Maandag (maandag) | Maandnamen in kleine letters |
| `fr-FR` (Frans) | Latijns | Maandag (lundi) | Smalle weekdaglabels (L, M, M, J, V, S, D) |
| `ru-RU` (Russisch) | Cyrillisch | Maandag (понедельник) | Genitiefmaanden; jaar gemarkeerd met "г." |
| `es-ES` (Spaans) | Latijns | Maandag (lunes) | "de"-verbindingswoord (10 de junio de 2025) |
| `pt-BR` (Braziliaans-Portugees) | Latijns | Zondag (domingo) | Maandnamen in kleine letters |
| `it-IT` (Italiaans) | Latijns | Maandag (lunedì) | Maandnamen in kleine letters |
| `tr-TR` (Turks) | Latijns | Maandag (Pazartesi) | Datum-eerst-volgorde met weekdag achteraan (10 Haziran 2025 Salı) |
| `pl-PL` (Pools) | Latijns | Maandag (poniedziałek) | Genitiefmaanden; smalle weekdaglabels (p, w, ś, c, p, s, n) |
| `uk-UA` (Oekraïens) | Cyrillisch | Maandag (понеділок) | Genitiefmaanden; jaar gemarkeerd met "р." |
| `en-US` (Engels, VS) | Latijns | Zondag | Maand-eerst-datumvolgorde (June 10, 2025) |
| `en-GB` (Engels, GB) | Latijns | Maandag | Dag-eerst-datumvolgorde (10 June 2025) |

### Kalenderpanelen

De maanden- en jarenpanelen van de popup zijn gebouwd op een gedeeld walk-and-re-anchor-skelet (`DateLocaleNotGregorianHelper`); Gregoriaanse en Juliaanse kalenders (Japans, Minguo, boeddhistisch) voegen de afhandeling van de korte maand 1582/10 toe via `DateLocaleGregorianAndJulianHelper`.

- **Japans** — volledige jaren- en maandenpanelen; maanden zijn op tijdperk gebaseerd, dus een maand toont het tijdperk van zijn eerste dag wanneer dat verschilt van dat van de vorige maand (januari toont altijd het tijdperk van het jaar) plus de extra tijdperknamen die binnen de maand voorkomen — bijv. 1989/01 (Shōwa→Heisei op de 7e) en 1926/12 (Taishō→Shōwa op de 25e). Het jarenpaneel werkt op het opeenvolgende jaar (= Gregoriaans jaar, met correcties voor de grens vóór de hervorming) en draagt het tijdperk vooruit over jaren; de enige jaren met drie tijdperken zijn 1387 (元中/至徳/嘉慶) en 749 (天平/天平感宝/天平勝宝), beide overlappende Nanboku-chō-tijdperken, expliciet afgehandeld. De enige maand met drie tijdperken is 1387/8; de korte maand 1582/10 (21 dagen, dagen 5-14 overgeslagen) wordt afgehandeld via de gedeelde Gregorian-and-Julian-helper.
- **Minguo / boeddhistisch** — volledige jaren- en maandenpanelen, inclusief de tijdperkgrens (Minguo −1 ↔ 1), de kruising van de hervorming van 1582 en de kalendergrenzen.
- **Indiaas (Saka)** — volledige jaren- en maandenpanelen; de Saka-grenzen [−78, 9921] laten aan beide uiteinden gedeeltelijke jaren, dus maanden 1-9 van −78 zijn gemarkeerd als `bc` en maanden 11-12 van 9921 als `y10k`.
- **Perzisch** — volledige jaren- en maandenpanelen; de Perzische grenzen [−621, 9378] laten aan beide uiteinden gedeeltelijke jaren, dus maanden 1-9 van −621 zijn gemarkeerd als `bc` en maanden 11-12 van 9378 als `y10k`.
- **Islamitisch (tabellarisch / burgerlijk / Umalqura)** — volledige jaren- en maandenpanelen; de islamitische grenzen [−640, 9666] laten aan beide uiteinden gedeeltelijke jaren, dus maanden 1-4 van −640 zijn gemarkeerd als `bc` en maanden 5-12 van 9666 als `y10k`. Het jarenpaneel doorloopt 353 dagen per kalenderjaar (islamitische jaren hebben 354/355 dagen) en stapt terug naar Muharram 1 via de landingsmaand; aan de ondergrens verankert de eerste cel op −640/1/1 (Gregoriaans 1 v.C. 8/17), vóór de eerste representeerbare dagen van de kalender — dit is verwacht, net als het Perzische anker −621/1/1.
- **Koptisch / Ethiopisch** — volledige jaren- en maandenpanelen; het maandenpaneel toont **13 maandcellen** (12 × 30-dagenmaanden plus de schrikkelmaand van 5/6 dagen). De Koptische grenzen [−284, 9716] laten aan beide uiteinden gedeeltelijke jaren, dus maanden 1-4 van −284 zijn gemarkeerd als `bc` en maanden 3-13 van 9716 als `y10k`; de Ethiopische grenzen (B.I. 5493–5500, A.I. 1–9992) markeren op dezelfde manier maanden 1-4 van 5493 als `bc` en maanden 3-13 van 9992 als `y10k`.
- **Hebreeuws** — volledige jaren- en maandenpanelen; de Hebreeuwse grenzen [3761, 13760] laten aan beide uiteinden gedeeltelijke jaren, dus maanden 1-3 van 3761 zijn gemarkeerd als `bc` en maanden 3-12 van 13760 als `y10k`. Maanden zijn genummerd in de burgerlijke volgorde beginnend bij Tishrei; in een schrikkeljaar wordt Adar gesplitst in Adar I / Adar II en voegt het raster een 13e maand toe (Elul). Het jarenpaneel doorloopt 353 dagen per kalenderjaar en corrigeert het jaar iteratief (Hebreeuwse jaren hebben 353/354/355 dagen, schrikkeljaren 383/384/385), met stappen van 355 dagen per jaar met een overgeslagen schrikkelmaand.

Elke cel in het jarenpaneel bevat de **eerste dag van zijn kalenderjaar** in ICU-semantiek; aan de kalenderranden kan de celldatum buiten het Gregoriaanse bereik [0001, 9999] vallen (bijv. Minguo −1911/1/1 en Saka −78/1/1 verankeren in 1 v.C.) — dit is verwacht. Door op een cel te klikken wordt de jaarofficiënt van de cel op de statusdatum toegepast en de celldatum wordt nooit direct gebruikt.

### Tijdperkweergave en detectie van maanden met meerdere tijdperken

Bij gebruik van de **Japanse kalender** (`ja-JP`) kan één kalendermaand twee tijdperken overspannen. Dit gebeurt wanneer een Japanse tijdperkovertgang binnen een Gregoriaanse maand valt, bijv. 1912/07 (Meiji→Taishō op de 30e), 1989/01 (Shōwa→Heisei op de 8e), 2019/05 (Heisei→Reiwa op de 1e), of de overgang `至徳`/`嘉慶` in augustus 1387.

De methoden `yearHeaderLabel`, `monthHeaderLabel` en `eraOfDays` op `HxDateTimePickerStateRef` delegeren naar `DateLocaleUtils`, dat niet-Gregoriaanse aanroepen doorstuurt naar de bijbehorende `DateLocaleNotGregorianProvider`-plugin (bijv. `DateJapaneseUtils` voor Japans). De `eraOfDays`-implementatie van de plugin:

1. Controleert met `DateLocaleFormatUtils.formatDateInNumeric()` of de eerste en laatste dag van de getoonde maand tot verschillende tijdperken behoren.
2. Als ze verschillen, voert een **binair zoeken** uit over de dagen van de maand om de exacte grensdag te vinden waar het tijdperk overgaat.
3. Het binaire zoeken werkt door herhaaldelijk het tijdperk van de middeldag te controleren:
   - Als het midden nog in het eerste tijdperk valt, zoek in de rechterhelft.
   - Als het midden in het nieuwe tijdperk valt, neem het op als kandidaatgrens en zoek in de linkerhelft.
4. Zodra de grens is gevonden, wordt de grensdag gemarkeerd met het nieuwe tijdperklabel in een `Map<Date, string>`.

Er bestaat een speciaal hardgecodeerd geval voor de overgang `至徳`/`嘉慶` in augustus 1387, waarbij de tijdperkdetectie van de Intl-API dubbelzinnige resultaten oplevert.

## Limieten en exports

- Er zijn geen `min` / `max`-datumprops en geen `step`-props voor tijd. De enige grenzen zijn het vaste Gregoriaanse bereik 0001–9999; tijdvelden accepteren elk geheel getal dat is toegestaan door `@iu23z` / `@iu59z` / `@iu59z`.
- Het jarenpaneel toont 25 jaar per pagina.
- De popupbreedte wordt **niet** geforceerd gelijk aan de trigger (`sameWidthAtMinimum: false`).
- Geëxporteerde helpers: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` en de popup-proptypen. (De popup-statustypen zijn intern en worden niet opnieuw geëxporteerd uit de package-barrel.)

## Interne status-ref

`useHxDateTimePickerPopupStateRef` is de kernhook voor statusbeheer van de datum-tijdkiezerpopup. Deze biedt het volgende:

| Methode | Beschrijving |
|--------|-------------|
| `modelValue()` | Waarde uit het model ophalen (of `null`/`undefined` wanneer leeg) |
| `stateValue()` | Interne statuswaarde ophalen (vervuld; kan na navigatie afwijken van het model) |
| `formatted()` | Opgemaakte labels ophalen (tijdperk, jaar, maand, dag, weekdagen) |
| `yearHeaderLabel(era, year)` | Jaarlabel voor de kop ophalen |
| `monthHeaderLabel(era, year, month)` | Maandlabel voor de kop ophalen |
| `eraOfDays(days)` | Tijdperklabels per dag ophalen (voor weergave van maanden met meerdere tijdperken) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Kalendernavigatiegrenzen controleren tegen de getoonde maand |
| `currentDatePanel()` | Huidig paneel ophalen (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Datumpaneel wisselen |
| `gregorian()` | Controleren of de Gregoriaanse modus actief is |
| `language()` | Huidige taalcode ophalen |
| `weekdays()` | Weekdaglabels voor het raster berekenen |
| `days(weekdays)` | Dagcellen voor het kalenderraster berekenen |
| `months()` | Maandcellen voor het maandenpaneel berekenen |
| `years()` | Jaarcellen voor het jarenpaneel berekenen |
| `changeYear(yearOffset, applyToModel)` | Navigeren met een jaarofficiënt |
| `changeMonth(monthOffset, applyToModel)` | Navigeren met een maandofficiënt |
| `changeDayTo(year, month, day, applyToModel, force)` | Een specifieke dag selecteren; `force` bevestigt ook in de synchronisatiemodus `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Tijdvelden instellen |
| `syncValueImmediate()` | Of `valueSyncMode` gelijk is aan `'immediate'` |
| `syncToModel()` | Huidige status naar het model wegschrijven |
| `clearModelValue()` | Modelwaarde wissen |
| `clearState()` | Alle gecachte status wissen; de volgende toegang leest opnieuw uit het model |

## Intern eventsysteem

De kiezer gebruikt `EventEmitter` voor communicatie tussen trigger en popup:

| Event | Beschrijving |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Waarde geselecteerd in het paneel |
| `EvtHxDateTimePicker_ValueClear` | Waarde gewist |
| `EvtHxDateTimePicker_ClosePopup` | Sluiten van de popup aangevraagd |
| `EvtHxDateTimePicker_GetPicker` | DOM-node van de kiezer ophalen |
| `EvtHxDateTimePicker_SwitchDatePanel` | Wisselen tussen de panelen dagen / maanden / jaren |
| `EvtHxDateTimePicker_DaySelected` | Een dagcel is geselecteerd |
| `EvtHxDateTimePicker_MonthSelected` | Een maandcel is geselecteerd |
| `EvtHxDateTimePicker_MonthMoved` | Maandnavigatie aangevraagd |
| `EvtHxDateTimePicker_YearSelected` | Een jaarcel is geselecteerd |
| `EvtHxDateTimePicker_YearMoved` | Jaarnavigatie aangevraagd |
| `EvtHxDateTimePicker_ArrowKey` | Pijltjestoets ingedrukt |
| `EvtHxDateTimePicker_SelectHovered` | Momenteel gehoverde cel selecteren |
| `EvtHxDateTimePicker_HoverChange` | Hovermarkering verplaatst |

## Tijdinvoerrij

Wanneer het patroon een tijddeel heeft, toont de popup een tijdinvoerrij tussen het dagenpaneel en de footer: integer-invoervelden voor de tijdvelden in het weergaveformaat (`h` uur, `n` minuut, `s` seconde — bijv. `:h`, `:hn` of `:hns`; uur/minuut/seconde gebruiken `@iu23z` / `@iu59z` / `@iu59z`), verbonden door statische dubbele punten en gestyled als één besturingselement, plus drie tijdsnelkoppelingen: **Start** (`00:00:00`), **Middag** (`12:00:00`) en **Einde** (`23:59:59`).

- Het typen van het tweede cijfer van een veld verplaatst de focus automatisch naar het volgende veld
- Cijfers buiten het bereik (bijv. `66` voor minuut) worden afgewezen door de integer-kit en verplaatsen de focus nooit
- Een geleegd veld toont `00` bij blur
- Snelkoppelingsknoppen vullen alleen de velden die in het weergaveformaat aanwezig zijn; afwezige velden behouden hun modelwaarde

## Waardesynchronisatie

Standaard (`valueSyncMode: 'default'`) zijn de popupbewerkingen een **concept**: een dag kiezen, door jaren/maanden navigeren, de vandaag-knop en tijdbewerkingen werken alleen de paneelstatus bij.

- Met een tijddeel bevestigt alleen de knop **OK** de volledige paneelwaarde en sluit de popup; op een dag klikken werkt het concept bij.
- Zonder tijddeel bevestigt op een dag klikken onmiddellijk en sluit de popup.
- Met `valueSyncMode: 'immediate'` wordt elke bewerking direct naar het model gesynchroniseerd en wordt de OK-knop niet getoond.

De knop **Wissen** maakt het model leeg en sluit de popup — wissen is een terminale actie, dus het concept kan daarna niet meer worden bevestigd.

## Toetsenbordnavigatie

De popup is volledig met het toetsenbord te bedienen. Terwijl deze open is, verplaatst de echte focus naar de popupcontainer en is de huidige cel van het raster een visuele markering (hetzelfde patroon als de select-opties); pijltjes verplaatsen de markering en Enter/spatie selecteert de gemarkeerde cel. Hover met de muis stuurt dezelfde markering aan, zodat het element onder de muis en het toetsenborddoel altijd synchroon blijven.

- **Enter** — Popup openen (wanneer `enterToOpenPopup` is ingesteld); terwijl open: de gemarkeerde rastercel selecteren
- **Space** — Popup openen (wanneer `spaceToOpenPopup` is ingesteld, standaard); terwijl open: de gemarkeerde rastercel selecteren
- **Arrow Up / Down** op de trigger — De popup direct openen
- **Delete / Backspace (Mac)** op de trigger — De waarde wissen wanneer `clearable` is ingesteld
- **Paneelwisseling** — De koplabels van maand/jaar wisselen het rasterpaneel; een maand selecteren (Enter/spatie/klik) keert terug naar het dagenpaneel, een jaar selecteren naar het maandenpaneel, waarbij de markering opnieuw op de statuscel van het nieuwe paneel wordt gezet
- **Escape** — Popup sluiten, focus keert terug naar de invoer
- **Pijltjestoetsen** — De markering in het dagen-/maanden-/jarenraster verplaatsen (links/rechts ±1 cel, omhoog/omlaag ±1 rij; de eerste kolom links springt naar de vorige rij, de laatste kolom rechts naar de volgende rij; BC/y10k-cellen worden overgeslagen; de 12e maand omlaag gaat naar de 13e maand)
- **Eerste rij omhoog** — Verlaat het raster naar het maand/jaar-koplabel; **laatste rij omlaag** — naar het eerste tijdinvoerveld (wanneer een tijddeel bestaat) of de Vandaag-knop
- **Tab / Shift+Tab** — Door de paneelblokken (kop → raster → tijdrij → footer) en daarbinnen bewegen; de Tab aan het eind van de footer verlaat de popup vanzelf (hetzelfde als het selectfilter), de Shift+Tab aan het begin van de kop keert terug naar de invoer
- **Tijdinvoervelden** — Cijfers typen (automatisch doorgaan door de minuut-/secondevelden wanneer het formaat die bevat, anders naar de snelknop voor begin van de dag); bij cursor 0 gaat links naar het vorige veld, aan het einde gaat rechts naar het volgende veld of de snelknop

## Globale configuratie

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Beschikbare configuratieopties:

| Optie | Type | Standaard | Beschrijving |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Standaard waardeformaat |
| `clearable` | `boolean` | `false` | Wis-knop tonen |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Eerste dag van de week |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Weekenddagen |
| `forceGregorian` | `boolean` | `true` | Wanneer `true`, weggevallen `calendarLocale` forceert Gregoriaans en negeert de app-taal. Stel in op `false` om de kalender van de contexttaal te volgen |
| `enterToOpenPopup` | `boolean` | `false` | Popup openen met Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Popup openen met de spatiebalk |
| `zIndex` | `number` | — | Basis-z-index van de popup |
| `gapToEdge` | `number` | — | Ruimte van popup tot rand van de viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | i18n-sleutel voor de placeholder |
| `placeholder` | `boolean` | `true` | Placeholder tonen |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | i18n-sleutel van de "Vandaag"-knop |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | i18n-sleutel van de "Wissen"-knop |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | i18n-sleutel van de "Bevestigen"-knop |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Of bewerkingen onmiddellijk naar het model worden gesynchroniseerd |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Tijdsnelkoppelingslabels |

## Japanse kalender met meerdere tijdperken: detail van binair zoeken

De Japanse kalender kan tijdperkovertgangen midden in een maand hebben. Bij het weergeven van een maandweergave in de kalenderpopup met `calendarLocale="ja-JP"` delegeert de `eraOfDays`-methode van de status-ref naar `DateLocaleUtils.eraOfDays()`, dat doorstuurt naar `DateJapaneseUtils.eraOfDays()` — de Japanse implementatie van de `DateLocaleNotGregorianProvider`-plugin — om maanden met meerdere tijdperken te detecteren en de overgangsdag precies vast te stellen.

Het algoritme werkt als volgt:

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

Een hardgecodeerde overschrijving behandelt de overgang `至徳`/`嘉慶` in augustus 1387 (Juliaanse kalender), waarbij Intl.DateTimeFormat inconsistente tijdperklabels kan produceren.

## Native DOM-events

De triggerinvoer en popup geven de meeste standaard DOM-events door. Vaak gebruikt: `onFocus`, `onBlur`. Waardewijzigingen worden automatisch afgehandeld via `$model`/`$field`-binding.

## Uitgeschakelde status

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Kies een datum en wis deze vervolgens met de ×-knop.

## Meerdere kalendersystemen

De popup volgt `calendarLocale`; de provider van elke niet-Gregoriaanse kalender moet eerst worden ingeschakeld (`Date*Utils.enable()`). Open een willekeurige kiezer om de kalenderspecifieke kop, maandnamen en tijdperkafhandeling te zien. De numerieke invoer behoudt de Gregoriaanse `y/m/d`, tenzij `displayFormat` een functie is.

## Datum en tijd

Tijdonderdelen worden gedetecteerd uit `displayFormat`. De popups hieronder voegen uur-/minuut-/secondekolommen toe en de snelkoppelingen Start / Middag / Einde; de tweede kiezer stopt bij minuten.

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
