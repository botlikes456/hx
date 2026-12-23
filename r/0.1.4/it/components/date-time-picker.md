# DateTimePicker

## Utilizzo base

Selettore di data e ora con popup basato su calendario. Supporta più sistemi di calendario (gregoriano, giapponese, Minguo, buddhista, ecc.), i18n e navigazione da tastiera.

`HxWithCheckDateTimePicker` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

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

`calendarLocale` ha effetto solo quando il provider corrispondente è abilitato (`DateJapaneseUtils.enable()` registra anche il provider di spostamento). Senza un provider il selettore ripiega silenziosamente sul gregoriano.

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Stringa di formato di visualizzazione, pattern o funzione (la funzione riceve una `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | rilevato automaticamente | Quali parti data-ora sono disponibili (data, ora o entrambe). Il rilevamento legge la stringa di formato; per una `displayFormat` a funzione ripiega sul `datetimeValueFormat` globale, quindi passa `availableParts` esplicitamente per formati a funzione avanzati |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Valore predefinito quando il modello è vuoto |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato del valore per il binding al modello (ripiega sul `datetimeValueFormat` globale) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primo giorno della settimana |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Configurazione dei giorni del weekend |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Forza una locale specifica o il calendario gregoriano |
| `enterToOpenPopup` | `boolean` | `false` | Apre il popup con il tasto Invio |
| `spaceToOpenPopup` | `boolean` | `true` | Apre il popup con il tasto Spazio |
| `popupPosition` | `'top' \| 'bottom'` | — | Forza il popup sotto / sopra il trigger invece del rilevamento automatico |
| `popupAlignTo` | `'left' \| 'right'` | — | Forza l'allineamento orizzontale con il trigger; logico, quindi si rispecchia in RTL |
| `clearable` | `boolean` | `false` | Mostra il bottone di cancellazione |
| `placeholder` | `boolean` | `true` | Mostra il segnaposto quando è vuoto |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Testo del segnaposto |
| `calendarIcon` | `ReactNode` | — | Icona calendario personalizzata |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Etichetta del bottone "Today" nel piè di pagina; seleziona oggi all'inizio della giornata |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Etichetta del bottone "Clear" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Etichetta del bottone "Confirm" (mostrato quando `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Etichetta della scorciatoia oraria "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Etichetta della scorciatoia oraria "Noon" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Etichetta della scorciatoia oraria "End" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` mantiene le modifiche del popup come bozza, confermata cliccando un giorno o OK; `'immediate'` sincronizza subito ogni modifica con il modello |
| `zIndex` | `number` | — | z-index del popup |
| `gapToEdge` | `number` | — | Spazio minimo tra il popup e il bordo della viewport |

Il valore del modello può anche essere un'istanza `Date`; viene letto tramite i suoi getter di ora locale. Un valore che non può essere analizzato secondo `valueFormat` renderizza il segnaposto, non la stringa grezza.

## Intervallo di date supportato

Il selettore data-ora opera in un intervallo di date gregoriane fisso da **0001/01/01** a **9999/12/31**. Questo limite si applica a tutti i sistemi di calendario.

### Limiti globali

| Confine | Data gregoriana | Comportamento |
|----------|---------------|----------|
| Limite inferiore | 0001/01/01 | L'epoca AD. L'anno 1 non ha anno precedente. Gennaio dell'anno 1 non ha mese precedente. Non esiste l'anno 0 (1 a.C. → 1 d.C.). |
| Limite superiore | 9999/12/31 | La data massima rappresentabile. L'anno 9999 non ha anno successivo. Dicembre dell'anno 9999 non ha mese successivo. |

Quando si raggiunge uno dei due confini, i corrispondenti **bottoni di navigazione anno precedente/successivo e mese precedente/successivo sono disabilitati** nell'intestazione del popup.

### Calendari non gregoriani

I calendari non gregoriani mappano i propri limiti di navigazione sulla stessa epoca gregoriana (0001/01/01) e limite superiore (9999/12/31), espressi nei propri termini di calendario. Ogni calendario implementa soglie precise a livello di giorno che tengono conto di finestre di mesi parziali ai confini:

| Calendario | Limite inferiore (data di calendario) | Limite superiore (data di calendario) |
|----------|---------------------------|---------------------------|
| Gregoriano | 0001/01/01 | 9999/12/31 |
| Giapponese | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddhista | 544/01/03 | 10542/12/31 |
| Ebraico | 3761/04/18 | 13760/02/28 |
| Islamico (tabulare) | −640/05/20 | 9666/03/30 |
| Islamico (civile) | −640/05/18 | 9666/04/02 |
| Islamico (Umalqura) | −640/05/18 | 9666/04/02 |
| Persiano | −621/10/11 | 9378/10/10 |
| Copto | −284/05/08 | 9716/02/21 |
| Etiope | 5493/05/08 | 9992/02/21 |
| Indiano (Saka) | −78/10/11 | 9921/10/10 |

> **Perché questi tre iniziano il 01/03:** i calendari giapponese, Minguo e buddhista usavano il calendario giuliano prima della riforma gregoriana del 1582. Gli anni bisestili extra del calendario giuliano accumularono una deriva di +12 giorni, e la riforma del 1582 rimosse 10 giorni, lasciando uno scostamento netto di +2 giorni all'epoca. Così il calendario 01/01–02 mappa sul gregoriano 12/30–31 a.C. (limitato all'epoca AD), e il **01/03** è il primo giorno che mappa sul gregoriano 0001/01/01.

> **Nota:** le varianti del calendario islamico (tabulare, civile, Umalqura) implementano **operazioni di spostamento** di anno/mese (`moveYear`/`moveMonth`) tramite la superclasse condivisa `DateMoveAnyMonthsProvider` (lo stesso meccanismo a 12 mesi usato da indiano e persiano), e i pannelli di mesi e anni tramite lo scheletro condiviso dei pannelli.

### Comportamento di parsing e format-input

Il parsing delle date e i componenti format-input trattano i confini di intervallo diversamente dal selettore:

| Livello | Validazione dell'intervallo |
|-------|-----------------|
| `DateParseUtils.parseValue` | Nessuna validazione semantica. Accetta qualsiasi valore di cifre (ad esempio il mese `"61"` è accettato). Valida solo la struttura della stringa (corrispondenza dei separatori, caratteri finali). |
| `DateParseUtils.fromParsed` / `toParsed` | Limita l'anno a `[0, 9999]`, le altre parti a `[0, 99]`. Non valida mese ≤ 12 o giorno ≤ 31. |
| `HxFormatInput` (datetime) | Solo validazione strutturale: numero di cifre per campo (anno=4, altri=2) e posizioni dei separatori. **Non c'è validazione dell'intervallo** — `2024/13/40` viene accettato e scritto così com'è. |
| Numeri negativi | Non supportati. `-` è trattato come separatore di data, mai come segno. |

### Ripiego su Format-Input

Quando il formato di visualizzazione non include una data completa (`y`/`m`/`d` tutti presenti —
ad esempio un formato di solo orario o anno-mese), non può essere mostrato alcun popup di calendario. Invece
di generare un errore, il selettore degrada a un semplice `HxFormatInput`. Questo è un indicatore
lieve di configurazione errata, non una modalità funzionale di solo orario.

Il pattern di ripiego dipende dalla forma di `displayFormat`:

- Una stringa che inizia con `@d` viene usata così com'è come pattern dell'input.
- Una stringa dayjs o una funzione viene ricostruita dalle parti rilevate, limitata a `availableParts` quando fornito; altrimenti viene usato il valore predefinito comune (`y/m/dTh:n:s`).

Il ripiego viene attivato anche per parti orarie incoerenti (`hasSecond && !hasMinute && !hasHour`, o `hasMinute && !hasHour`). Usa un formato di visualizzazione con data completa (o imposta esplicitamente `availableParts` per le forme dayjs/funzione) per ottenere il popup calendario.

## Sistemi di calendario

Il selettore data-ora supporta più sistemi di calendario tramite la prop `calendarLocale`. Abilita prima il provider (`Date*Utils.enable()`); disabilitarlo rimuove la mappatura.

- **Gregoriano** (predefinito) — `calendarLocale="gregory"` o omesso
- **Imperiale giapponese** — `calendarLocale="ja-JP"` (basato su era: Reiwa, Heisei, Shōwa, ecc.). Il box dell'input mostra il gregoriano numerico `y/m/d` per un pattern `@d`; il testo dell'era appare nell'intestazione del popup e nell'output di `formatted()`. Usa una funzione di formato di visualizzazione se l'input deve mostrare l'era.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Buddhista (B.E.)** — `calendarLocale="th"` (Thailandia)
- **Cinese** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (non `zh-TW`)
- **Coreano** — `calendarLocale="ko-KR"` / `ko` (il provider accetta la locale ma usa il calendario gregoriano)
- **Copto** — `calendarLocale="ar-EG"` (Egitto, Anno Martyrum)
- **Etiope** — `calendarLocale="am-ET"` o `"ti-ET"` (Etiopia/Eritrea, Incarnation Era)
- **Ebraico** — `calendarLocale="he-IL"` (Israele)
- **Islamico (tabulare)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islamico (civile)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islamico (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persiano** — `calendarLocale="fa-IR"` (Iran; i pannelli mesi e anni mostrano i mesi persiani con marcatori di confine BC/10k)
- **Indiano (Saka)** — `calendarLocale="hi-IN"` (India; i pannelli mesi e anni mostrano i mesi Saka con marcatori di confine BC/10k)

Vedi [Utilità di localizzazione date](/components/utilities#date-localization) per la mappatura completa dei calendari.

### Abitudini delle locale gregoriane

Le locale che si risolvono nel calendario gregoriano seguono comunque le proprie abitudini linguistiche per l'intestazione della settimana, i nomi dei giorni feriali e l'ordine delle date nel popup. L'inizio della settimana segue i dati settimanali ICU (`Intl.Locale.getWeekInfo`):

| Locale | Scrittura | Inizio settimana | Note |
|--------|--------|-----------|-------|
| `vi-VN` (vietnamita) | Latino | Lunedì (Thứ 2) | Le intestazioni dei giorni usano etichette strette |
| `ms-MY` (malese) | Latino | Lunedì (Isnin) | |
| `id-ID` (indonesiano) | Latino | Domenica (Minggu) | |
| `lo-LA` (lao) | Lao | Domenica | Il Laos usa ufficialmente il calendario buddhista (ພ.ສ.), ma il provider buddhista copre solo `th-*`, quindi `lo-LA` si risolve nel gregoriano |
| `my-MM` (birmano) | Myanmar | Domenica (တနင်္ဂနွေ) | Il Myanmar usa ufficialmente il calendario birmano, ma nessun provider lo copre, quindi `my-MM` si risolve nel gregoriano |
| `mn-MN` (mongolo) | Cirillico | Lunedì (Даваа) | |
| `de-DE` (tedesco) | Latino | Lunedì (Montag) | Giorni ordinali con punto (10. Juni) |
| `nl-NL` (olandese) | Latino | Lunedì (maandag) | Nomi dei mesi minuscoli |
| `fr-FR` (francese) | Latino | Lunedì (lundi) | Etichette strette dei giorni (L, M, M, J, V, S, D) |
| `ru-RU` (russo) | Cirillico | Lunedì (понедельник) | Mesi al genitivo; anno segnato con "г." |
| `es-ES` (spagnolo) | Latino | Lunedì (lunes) | Connettivo "de" (10 de junio de 2025) |
| `pt-BR` (portoghese brasiliano) | Latino | Domenica (domingo) | Nomi dei mesi minuscoli |
| `it-IT` (italiano) | Latino | Lunedì (lunedì) | Nomi dei mesi minuscoli |
| `tr-TR` (turco) | Latino | Lunedì (Pazartesi) | Ordine data prima con giorno feriale finale (10 Haziran 2025 Salı) |
| `pl-PL` (polacco) | Latino | Lunedì (poniedziałek) | Mesi al genitivo; etichette strette dei giorni (p, w, ś, c, p, s, n) |
| `uk-UA` (ucraino) | Cirillico | Lunedì (понеділок) | Mesi al genitivo; anno segnato con "р." |
| `en-US` (inglese, US) | Latino | Domenica | Ordine mese prima (June 10, 2025) |
| `en-GB` (inglese, GB) | Latino | Lunedì | Ordine giorno prima (10 June 2025) |

### Pannelli del calendario

I pannelli mesi e anni del popup sono costruiti su uno scheletro condiviso
di attraversamento e riancoraggio (`DateLocaleNotGregorianHelper`); i calendari
gregoriano-giuliani (giapponese, Minguo, buddhista) aggiungono la gestione del
mese corto 1582/10 tramite `DateLocaleGregorianAndJulianHelper`.

- **Giapponese** — pannelli completi di anni e mesi; i mesi sono basati su era, quindi un
  mese mostra l'era del suo primo giorno quando differisce dal mese
  precedente (gennaio mostra sempre l'era dell'anno) più i nomi di era aggiuntivi
  che compaiono dentro il mese — ad esempio 1989/01 (Shōwa→Heisei il
  7) e 1926/12 (Taishō→Shōwa il 25). Il pannello anni lavora sull'anno
  sequenziale (= anno gregoriano, con correzioni del confine pre-riforma) e
  propaga l'era in avanti attraverso gli anni; gli unici
  anni con tre ere sono 1387 (元中/至徳/嘉慶) e 749
  (天平/天平感宝/天平勝宝), entrambi sovrapposizioni di ere Nanboku-chō, gestite
  esplicitamente. L'unico mese con tre ere è 1387/8; il mese corto 1582/10
  (21 giorni, giorni 5-14 saltati) è gestito tramite l'helper condiviso
  gregoriano-e-giuliano.
- **Minguo / buddhista** — pannelli completi di anni e mesi, incluso il confine
  di era (Minguo −1 ↔ 1), l'attraversamento della riforma del 1582 e i limiti del calendario.
- **Indiano (Saka)** — pannelli completi di anni e mesi; i limiti del calendario Saka
  [−78, 9921] lasciano anni parziali a entrambi gli estremi, quindi i mesi 1-9 di −78 sono marcati
  `bc` e i mesi 11-12 di 9921 sono marcati `y10k`.
- **Persiano** — pannelli completi di anni e mesi; i limiti persiani [−621, 9378]
  lasciano anni parziali a entrambi gli estremi, quindi i mesi 1-9 di −621 sono marcati `bc` e
  i mesi 11-12 di 9378 sono marcati `y10k`.
- **Islamico (tabulare / civile / Umalqura)** — pannelli completi di anni e mesi;
  i limiti islamici [−640, 9666] lasciano anni parziali a entrambi gli estremi, quindi i mesi
  1-4 di −640 sono marcati `bc` e i mesi 5-12 di 9666 sono marcati `y10k`. Il
  pannello anni avanza di 353 giorni per anno di calendario (gli anni islamici sono 354/355
  giorni) e rientra a Muharram 1 tramite il mese di atterraggio; al limite inferiore
  la sua prima cella si ancora a −640/1/1 (gregoriano 1 a.C. 8/17), prima
  dei primi giorni rappresentabili del calendario — atteso, come l'ancoraggio persiano −621/1/1.
- **Copto / etiope** — pannelli completi di anni e mesi; il pannello mesi mostra
  **13 celle di mese** (12 mesi da 30 giorni più il mese intercalare di 5/6 giorni).
  I limiti copti [−284, 9716] lasciano anni parziali a entrambi gli estremi, quindi i mesi
  1-4 di −284 sono marcati `bc` e i mesi 3-13 di 9716 sono marcati `y10k`; i limiti
  etiopi (B.I. 5493–5500, A.I. 1–9992) marcano similmente i mesi 1-4 di
  5493 `bc` e i mesi 3-13 di 9992 `y10k`.

- **Ebraico** — pannelli completi di anni e mesi; i limiti ebraici [3761, 13760]
  lasciano anni parziali a entrambi gli estremi, quindi i mesi 1-3 di 3761 sono marcati `bc`
  e i mesi 3-12 di 13760 sono marcati `y10k`. I mesi sono numerati nella
  sequenza civile che inizia da Tishrei; in un anno bisestile Adar è diviso in
  Adar I / Adar II e la griglia aggiunge un 13° mese (Elul). Il pannello anni
  avanza di 353 giorni per anno di calendario e corregge l'anno iterativamente
  (gli anni ebraici sono 353/354/355 giorni, gli anni bisestili 383/384/385), avanzando
  di 355 giorni per anno con un salto del mese bisestile.

Ogni cella del pannello anni contiene il **primo giorno del proprio anno di calendario** nella semantica
ICU; ai bordi del calendario la data della cella può cadere fuori dall'intervallo gregoriano
[0001, 9999] (ad esempio Minguo −1911/1/1 e Saka −78/1/1 si ancorano nel 1 a.C.) —
questo è atteso. Cliccare una cella applica lo scostamento dell'anno della cella alla data
di stato e non usa mai direttamente la data della cella.

### Visualizzazione delle ere e rilevamento di mesi multi-era

Quando si usa il **calendario giapponese** (`ja-JP`), un singolo mese di calendario può attraversare due ere. Ciò accade quando una transizione di era giapponese cade dentro un mese gregoriano, ad esempio 1912/07 (Meiji→Taishō il 30), 1989/01 (Shōwa→Heisei il 8), 2019/05 (Heisei→Reiwa il 1) o la transizione `至徳`/`嘉慶` nell'agosto 1387.

I metodi `yearHeaderLabel`, `monthHeaderLabel` e `eraOfDays` su `HxDateTimePickerStateRef` delegano a `DateLocaleUtils`, che instrada le chiamate non gregoriane al corrispondente plugin `DateLocaleNotGregorianProvider` (ad esempio `DateJapaneseUtils` per il giapponese). L'implementazione di `eraOfDays` del plugin:

1. Controlla se il primo e l'ultimo giorno del mese visualizzato appartengono a ere diverse usando `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Se differiscono, esegue una **ricerca binaria** sui giorni del mese per trovare il giorno esatto del confine in cui avviene la transizione di era.
3. La ricerca binaria funziona controllando ripetutamente l'era del giorno medio:
   - Se il punto medio è ancora nella prima era, cerca nella metà destra.
   - Se il punto medio è nella nuova era, lo registra come confine candidato e cerca nella metà sinistra.
4. Una volta trovato, il giorno di confine viene marcato con l'etichetta della nuova era in una `Map<Date, string>`.

Esiste un caso speciale hardcoded per la transizione `至徳`/`嘉慶` nell'agosto 1387, dove il rilevamento delle ere dell'API Intl produce risultati ambigui.

## Limiti ed export

- Non esistono prop `min` / `max` per le date né prop `step` per l'ora. Gli unici limiti sono l'intervallo gregoriano fisso 0001–9999; i campi orario accettano qualsiasi intero consentito da `@iu23z` / `@iu59z` / `@iu59z`.
- Il pannello anni mostra 25 anni per pagina.
- La larghezza del popup **non** è forzata a essere uguale al trigger (`sameWidthAtMinimum: false`).
- Helper esportati: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` e i tipi di prop del popup. (I tipi di stato del popup sono interni e non riesportati dal barrel del pacchetto.)

## State ref interno

`useHxDateTimePickerPopupStateRef` è l'hook principale di gestione dello stato per il popup del selettore data-ora. Espone quanto segue:

| Metodo | Descrizione |
|--------|-------------|
| `modelValue()` | Ottiene il valore dal modello (o `null`/`undefined` quando è vuoto) |
| `stateValue()` | Ottiene il valore di stato interno (completato; può differire dal modello dopo la navigazione) |
| `formatted()` | Ottiene le etichette formattate (era, anno, mese, giorno, giorni della settimana) |
| `yearHeaderLabel(era, year)` | Ottiene l'etichetta dell'anno per l'intestazione |
| `monthHeaderLabel(era, year, month)` | Ottiene l'etichetta del mese per l'intestazione |
| `eraOfDays(days)` | Ottiene le etichette di era per giorno (per la visualizzazione di mesi multi-era) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Controlla i limiti di navigazione del calendario rispetto al mese visualizzato |
| `currentDatePanel()` | Ottiene il pannello corrente (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Cambia il pannello della data |
| `gregorian()` | Verifica se è attiva la modalità gregoriana |
| `language()` | Ottiene il codice della lingua corrente |
| `weekdays()` | Calcola le etichette dei giorni della settimana per la griglia |
| `days(weekdays)` | Calcola le celle dei giorni per la griglia del calendario |
| `months()` | Calcola le celle dei mesi per il pannello mesi |
| `years()` | Calcola le celle degli anni per il pannello anni |
| `changeYear(yearOffset, applyToModel)` | Naviga per scostamento di anno |
| `changeMonth(monthOffset, applyToModel)` | Naviga per scostamento di mese |
| `changeDayTo(year, month, day, applyToModel, force)` | Seleziona un giorno specifico; `force` esegue il commit anche in modalità sync `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Imposta i campi orario |
| `syncValueImmediate()` | Se `valueSyncMode` è `'immediate'` |
| `syncToModel()` | Esegue il commit dello stato corrente nel modello |
| `clearModelValue()` | Cancella il valore del modello |
| `clearState()` | Cancella tutto lo stato in cache; il prossimo accesso rilegge dal modello |

## Sistema di eventi interno

Il selettore usa `EventEmitter` per la comunicazione trigger-popup:

| Evento | Descrizione |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Valore selezionato nel pannello |
| `EvtHxDateTimePicker_ValueClear` | Valore cancellato |
| `EvtHxDateTimePicker_ClosePopup` | Chiusura del popup richiesta |
| `EvtHxDateTimePicker_GetPicker` | Ottiene il nodo DOM del selettore |
| `EvtHxDateTimePicker_SwitchDatePanel` | Passa tra i pannelli giorni / mesi / anni |
| `EvtHxDateTimePicker_DaySelected` | Una cella di giorno è stata selezionata |
| `EvtHxDateTimePicker_MonthSelected` | Una cella di mese è stata selezionata |
| `EvtHxDateTimePicker_MonthMoved` | Navigazione di mese richiesta |
| `EvtHxDateTimePicker_YearSelected` | Una cella di anno è stata selezionata |
| `EvtHxDateTimePicker_YearMoved` | Navigazione di anno richiesta |
| `EvtHxDateTimePicker_ArrowKey` | Tasto freccia premuto |
| `EvtHxDateTimePicker_SelectHovered` | Seleziona la cella attualmente in hover |
| `EvtHxDateTimePicker_HoverChange` | Evidenziazione hover spostata |

## Riga di input orario

Quando il pattern ha una parte oraria, il popup mostra una riga di input orario tra il pannello giorni e il piè di pagina: input interi per i campi orari inclusi nel formato di visualizzazione (`h` ora, `n` minuto, `s` secondo — ad esempio `:h`, `:hn` o `:hns`; ora/minuto/secondo usano `@iu23z` / `@iu59z` / `@iu59z`), uniti da due punti statici e stilizzati come un unico controllo, più tre scorciatoie orarie: **Start** (`00:00:00`), **Noon** (`12:00:00`) e **End** (`23:59:59`).

- Digitare la seconda cifra di un campo porta automaticamente il focus al campo successivo
- Le cifre fuori intervallo (ad esempio `66` per i minuti) vengono rifiutate dal kit interi e non avanzano mai
- Un campo svuotato mostra `00` al blur
- I bottoni di scorciatoia riempiono solo i campi presenti nel formato di visualizzazione; i campi assenti mantengono il valore del modello

## Sincronizzazione dei valori

Per impostazione predefinita (`valueSyncMode: 'default'`) le modifiche del popup sono una **bozza**: scegliere un giorno, navigare anni/mesi, il bottone today e le modifiche orarie aggiornano solo lo stato del pannello.

- Con una parte oraria, solo il bottone **OK** esegue il commit dell'intero valore del pannello e chiude il popup; cliccare un giorno aggiorna la bozza.
- Senza una parte oraria, cliccare un giorno esegue il commit immediatamente e chiude il popup.
- Con `valueSyncMode: 'immediate'` ogni modifica si sincronizza subito con il modello e il bottone OK non viene mostrato.

Il bottone **Clear** svuota il modello e chiude il popup — la cancellazione è un'azione terminale, quindi la bozza non può essere confermata in seguito.

## Navigazione da tastiera

Il popup è completamente utilizzabile da tastiera. Mentre è aperto, il focus reale si sposta sul contenitore del popup e la cella corrente della griglia è un'evidenziazione visiva (stesso pattern delle opzioni della select); le frecce spostano l'evidenziazione e Invio/Spazio selezionano la cella evidenziata. L'hover del mouse guida la stessa evidenziazione, quindi l'elemento sotto il mouse e il target da tastiera restano sempre sincronizzati.

- **Invio** — Apre il popup (quando `enterToOpenPopup` è impostato); mentre è aperto, seleziona la cella evidenziata nella griglia
- **Spazio** — Apre il popup (quando `spaceToOpenPopup` è impostato, predefinito); mentre è aperto, seleziona la cella evidenziata nella griglia
- **Freccia su / giù** sul trigger — Apre direttamente il popup
- **Delete / Backspace (Mac)** sul trigger — Cancella il valore quando `clearable`
- **Cambio pannello** — Le etichette dell'intestazione mese/anno cambiano il pannello della griglia; selezionare un mese (Invio/Spazio/click) torna al pannello giorni, selezionare un anno al pannello mesi, con l'evidenziazione riposizionata sulla cella di stato del nuovo pannello
- **Esc** — Chiude il popup, il focus torna all'input
- **Tasti freccia** — Spostano l'evidenziazione nella griglia giorni/mesi/anni (sinistra/destra ±1 cella, su/giù ±1 riga; la prima colonna a sinistra va a capo alla riga precedente, l'ultima colonna a destra a quella successiva; le celle BC/y10k vengono saltate; il 12° mese in giù va al 13° mese)
- **Prima riga su** — Lascia la griglia per l'etichetta mese/anno dell'intestazione; **ultima riga giù** — entra nel primo input orario (quando esiste una parte oraria) o nel bottone Today
- **Tab / Shift+Tab** — Attraversano i blocchi del pannello (intestazione → griglia → riga orario → piè di pagina) e il loro interno; il Tab in coda al piè di pagina esce naturalmente dal popup (come il filtro della select), lo Shift+Tab in testa all'intestazione torna all'input
- **Input orari** — Digita cifre (avanzamento automatico attraverso i campi minuto/secondo quando il formato li include, altrimenti verso il bottone rapido start-of-day); al cursore 0, sinistra va al campo precedente, alla fine, destra va al campo successivo o al bottone rapido

## Configurazione globale

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Opzioni di configurazione disponibili:

| Opzione | Tipo | Predefinito | Descrizione |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato predefinito del valore |
| `clearable` | `boolean` | `false` | Mostra il bottone di cancellazione |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primo giorno della settimana |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Giorni del weekend |
| `forceGregorian` | `boolean` | `true` | Quando `true`, ometti `calendarLocale` per forzare il gregoriano e ignorare la lingua dell'app. Imposta a `false` per seguire il calendario della lingua del contesto |
| `enterToOpenPopup` | `boolean` | `false` | Apre il popup con Invio |
| `spaceToOpenPopup` | `boolean` | `true` | Apre il popup con Spazio |
| `zIndex` | `number` | — | z-index di base del popup |
| `gapToEdge` | `number` | — | Spazio del popup dal bordo della viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Chiave i18n del segnaposto |
| `placeholder` | `boolean` | `true` | Mostra il segnaposto |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Chiave i18n del bottone "Today" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Chiave i18n del bottone "Clear" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Chiave i18n del bottone "Confirm" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Se le modifiche si sincronizzano immediatamente con il modello |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Etichette delle scorciatoie orarie |

## Calendario giapponese multi-era: dettaglio della ricerca binaria

Il calendario giapponese può avere transizioni di era a metà mese. Quando si visualizza una vista mese nel popup del calendario con `calendarLocale="ja-JP"`, il metodo `eraOfDays` dello state ref delega a `DateLocaleUtils.eraOfDays()`, che instrada verso `DateJapaneseUtils.eraOfDays()` — l'implementazione del plugin `DateLocaleNotGregorianProvider` giapponese — per rilevare i mesi multi-era e individuare il giorno di transizione.

L'algoritmo funziona così:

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

Un override hardcoded gestisce la transizione `至徳`/`嘉慶` nell'agosto 1387 (calendario giuliano) dove Intl.DateTimeFormat può produrre etichette di era incoerenti.

## Eventi DOM nativi

L'input trigger e il popup inoltrano la maggior parte degli eventi DOM standard. Usati di frequente: `onFocus`, `onBlur`. I cambiamenti di valore sono gestiti automaticamente tramite il binding `$model`/`$field`.

## Stato disabilitato

## Con validazione

La validazione viene eseguita al cambiamento. Scegli una data, poi cancellala con il bottone ×.

## Sistemi di calendario multipli

Il popup segue `calendarLocale`; il provider di ogni calendario non gregoriano deve essere abilitato prima (`Date*Utils.enable()`). Apri un selettore qualsiasi per vedere l'intestazione, i nomi dei mesi e la gestione delle ere specifici del calendario. L'input numerico mantiene il formato gregoriano `y/m/d`, a meno che `displayFormat` non sia una funzione.

## Data e ora

Le parti temporali vengono rilevate da `displayFormat`. I popup seguenti aggiungono le colonne ora / minuto / secondo e le scorciatoie Start / Noon / End; il secondo selettore si ferma ai minuti.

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
