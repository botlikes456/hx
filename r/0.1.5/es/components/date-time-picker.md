# DateTimePicker

## Uso básico

Selector de fecha y hora con popup basado en calendario. Admite múltiples sistemas de calendario (gregoriano, japonés, Minguo, budista, etc.), i18n y navegación con teclado.

`HxWithCheckDateTimePicker` añade validación (consulta [WithCheck](/components/with-check)).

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

`calendarLocale` solo surte efecto cuando el proveedor correspondiente está habilitado (`DateJapaneseUtils.enable()` también registra el proveedor de movimiento). Sin un proveedor, el selector recurre silenciosamente al gregoriano.

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Cadena, patrón o función de formato de visualización (la función recibe un `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | detectado automáticamente | Qué partes de fecha/hora están disponibles (fecha, hora o ambas). La detección lee la cadena de formato; para una función `displayFormat` recurre al `datetimeValueFormat` global, así que pasa `availableParts` explícitamente para formatos de función avanzados |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Valor predeterminado cuando el modelo está vacío |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato del valor para el enlace del modelo (recurre al `datetimeValueFormat` global) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primer día de la semana |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Configuración de días de fin de semana |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Forzar una configuración regional específica o el calendario gregoriano |
| `enterToOpenPopup` | `boolean` | `false` | Abrir el popup con la tecla Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Abrir el popup con la barra espaciadora |
| `popupPosition` | `'top' \| 'bottom'` | — | Forzar el popup debajo / encima del activador en lugar de detectarlo automáticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Forzar la alineación horizontal con el activador; es lógico, por lo que se invierte en RTL |
| `clearable` | `boolean` | `false` | Mostrar botón de borrar |
| `placeholder` | `boolean` | `true` | Mostrar placeholder cuando está vacío |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Texto de placeholder |
| `calendarIcon` | `ReactNode` | — | Icono de calendario personalizado |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Etiqueta del botón de pie «Today»; selecciona hoy al inicio del día |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Etiqueta del botón «Clear» |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Etiqueta del botón «Confirm» (se muestra cuando `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Etiqueta del atajo de hora «Start» |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Etiqueta del atajo de hora «Noon» |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Etiqueta del atajo de hora «End» |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` mantiene las ediciones del popup como borrador, confirmadas al hacer clic en un día o OK; `'immediate'` sincroniza cada edición con el modelo de inmediato |
| `zIndex` | `number` | — | z-index del popup |
| `gapToEdge` | `number` | — | Separación mínima entre el popup y el borde del viewport |

El valor del modelo también puede ser una instancia de `Date`; se lee a través de sus getters de hora local. Un valor que no se puede analizar bajo `valueFormat` renderiza el placeholder, no la cadena sin procesar.

## Rango de fechas admitido

El selector de fecha y hora opera dentro de un rango de fechas gregorianas fijo de **0001/01/01** a **9999/12/31**. Este límite se aplica a todos los sistemas de calendario.

### Límites globales

| Límite | Fecha gregoriana | Comportamiento |
|----------|---------------|----------|
| Límite inferior | 0001/01/01 | La época d. C. El año 1 no tiene año anterior. Enero del año 1 no tiene mes anterior. No hay año 0 (1 a. C. → 1 d. C.). |
| Límite superior | 9999/12/31 | La fecha máxima representable. El año 9999 no tiene año siguiente. Diciembre del año 9999 no tiene mes siguiente. |

Cuando se alcanza cualquiera de los límites, los **botones de navegación de año anterior/siguiente y mes anterior/siguiente correspondientes se deshabilitan** en el encabezado del popup.

### Calendarios no gregorianos

Los calendarios no gregorianos mapean sus límites de navegación a la misma época gregoriana (0001/01/01) y límite superior (9999/12/31), expresados en sus propios términos de calendario. Cada calendario implementa umbrales precisos a nivel de día teniendo en cuenta ventanas de mes parciales en los límites:

| Calendario | Límite inferior (fecha de calendario) | Límite superior (fecha de calendario) |
|----------|---------------------------|---------------------------|
| Gregoriano | 0001/01/01 | 9999/12/31 |
| Japonés | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Budista | 544/01/03 | 10542/12/31 |
| Hebreo | 3761/04/18 | 13760/02/28 |
| Islámico (tabular) | −640/05/20 | 9666/03/30 |
| Islámico (civil) | −640/05/18 | 9666/04/02 |
| Islámico (Umalqura) | −640/05/18 | 9666/04/02 |
| Persa | −621/10/11 | 9378/10/10 |
| Copto | −284/05/08 | 9716/02/21 |
| Etíope | 5493/05/08 | 9992/02/21 |
| Indio (Saka) | −78/10/11 | 9921/10/10 |

> **Por qué estos tres empiezan en 01/03:** los calendarios japonés, Minguo y budista usaban el calendario juliano antes de la reforma gregoriana de 1582. Los años bisiestos extra del calendario juliano acumularon una deriva de +12 días, y la reforma de 1582 eliminó 10 días, dejando un desplazamiento neto de +2 días en la época. Por lo tanto, 01/01–02 del calendario se mapean a 12/30–31 a. C. gregoriano (limitado a la época d. C.), y **01/03** es el primer día que se mapea al gregoriano 0001/01/01.

> **Nota:** Las variantes del calendario islámico (tabular, civil, Umalqura) implementan **operaciones de movimiento** de año/mes (`moveYear`/`moveMonth`) mediante la superclase compartida `DateMoveAnyMonthsProvider` (el mismo mecanismo de 12 meses usado por el indio y el persa), y tanto los paneles de meses como los de años mediante el esqueleto de panel compartido.

### Comportamiento de análisis y entrada de formato

El análisis de fechas y los componentes de entrada de formato tratan los límites de rango de forma diferente que el selector:

| Capa | Validación de rango |
|-------|-----------------|
| `DateParseUtils.parseValue` | Sin validación semántica. Acepta cualquier valor de dígitos (p. ej., el mes `"61"` se acepta). Solo valida la estructura de la cadena (coincidencia de separadores, caracteres finales). |
| `DateParseUtils.fromParsed` / `toParsed` | Limita el año a `[0, 9999]`, otras partes a `[0, 99]`. No valida mes ≤ 12 ni día ≤ 31. |
| `HxFormatInput` (fecha/hora) | Solo validación estructural: recuento de dígitos por campo (año=4, otros=2) y posiciones de separadores. **No hay validación de rango**: `2024/13/40` se acepta y se escribe tal cual. |
| Números negativos | No admitidos. `-` se trata como separador de fecha, nunca como signo. |

### Recurso a Format-Input

Cuando el formato de visualización no incluye una fecha completa (todas las `y`/`m`/`d` presentes —p. ej. un formato solo de hora o año-mes), no se puede mostrar ningún popup de calendario. En lugar de lanzar un error, el selector se degrada a un `HxFormatInput` simple. Esto es un indicador suave de mala configuración más que un modo funcional solo de hora.

El patrón de recurso depende de la forma de `displayFormat`:

- Una cadena que empieza por `@d` se usa como patrón de entrada tal cual.
- Una cadena de dayjs o una función se reconstruye a partir de sus partes detectadas, restringida a `availableParts` cuando se proporciona; de lo contrario, se usa el valor predeterminado común (`y/m/dTh:n:s`).

El recurso también se activa para partes de hora inconsistentes (`hasSecond && !hasMinute && !hasHour`, o `hasMinute && !hasHour`). Usa un formato de visualización con fecha completa (o establece `availableParts` explícitamente para las formas de función/dayjs) para obtener el popup de calendario.

## Sistemas de calendario

El selector de fecha y hora admite múltiples sistemas de calendario mediante la prop `calendarLocale`. Habilita primero el proveedor (`Date*Utils.enable()`); deshabilitarlo elimina la asignación.

- **Gregoriano** (predeterminado) — `calendarLocale="gregory"` u omitido
- **Japonés imperial** — `calendarLocale="ja-JP"` (basado en eras: Reiwa, Heisei, Showa, etc.). El cuadro de entrada muestra el `y/m/d` gregoriano numérico para un patrón `@d`; el texto de la era aparece en el encabezado del popup y en la salida de `formatted()`. Usa una función de formato de visualización si la entrada debe mostrar la era.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwán)
- **Budista (B.E.)** — `calendarLocale="th"` (Tailandia)
- **Chino** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (no `zh-TW`)
- **Coreano** — `calendarLocale="ko-KR"` / `ko` (el proveedor acepta la configuración regional pero usa el calendario gregoriano)
- **Copto** — `calendarLocale="ar-EG"` (Egipto, Anno Martyrum)
- **Etíope** — `calendarLocale="am-ET"` o `"ti-ET"` (Etiopía/Eritrea, Era de la Encarnación)
- **Hebreo** — `calendarLocale="he-IL"` (Israel)
- **Islámico (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islámico (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islámico (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persa** — `calendarLocale="fa-IR"` (Irán; los paneles de meses y años muestran meses persas con marcadores de límite BC/10k)
- **Indio (Saka)** — `calendarLocale="hi-IN"` (India; los paneles de meses y años muestran meses Saka con marcadores de límite BC/10k)

Consulta las [utilidades de localización de fechas](/components/utilities#date-localization) para la asignación completa de calendarios.

### Hábitos regionales gregorianos

Las configuraciones regionales que se resuelven al calendario gregoriano siguen sus propios hábitos de idioma para el encabezado de semana, los nombres de días y el orden de fechas del popup. El inicio de semana sigue los datos de semana de ICU (`Intl.Locale.getWeekInfo`):

| Configuración regional | Escritura | Inicio de semana | Notas |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamita) | Latino | Lunes (Thứ 2) | Los encabezados de día de la semana usan etiquetas cortas |
| `ms-MY` (Malayo) | Latino | Lunes (Isnin) | |
| `id-ID` (Indonesio) | Latino | Domingo (Minggu) | |
| `lo-LA` (Lao) | Lao | Domingo | Laos usa oficialmente el calendario budista (ພ.ສ.), pero el proveedor budista solo cubre `th-*`, así que `lo-LA` se resuelve a gregoriano |
| `my-MM` (Birmano) | Myanmar | Domingo (တနင်္ဂနွေ) | Myanmar usa oficialmente el calendario birmano, pero ningún proveedor lo cubre, así que `my-MM` se resuelve a gregoriano |
| `mn-MN` (Mongol) | Cirílico | Lunes (Даваа) | |
| `de-DE` (Alemán) | Latino | Lunes (Montag) | Días ordinales con punto (10. Juni) |
| `nl-NL` (Neerlandés) | Latino | Lunes (maandag) | Nombres de meses en minúscula |
| `fr-FR` (Francés) | Latino | Lunes (lundi) | Etiquetas de día de la semana cortas (L, M, M, J, V, S, D) |
| `ru-RU` (Ruso) | Cirílico | Lunes (понедельник) | Meses en genitivo; año marcado con «г.» |
| `es-ES` (Español) | Latino | Lunes (lunes) | Conector «de» (10 de junio de 2025) |
| `pt-BR` (Portugués de Brasil) | Latino | Domingo (domingo) | Nombres de meses en minúscula |
| `it-IT` (Italiano) | Latino | Lunes (lunedì) | Nombres de meses en minúscula |
| `tr-TR` (Turco) | Latino | Lunes (Pazartesi) | Orden fecha-primero con día de la semana al final (10 Haziran 2025 Salı) |
| `pl-PL` (Polaco) | Latino | Lunes (poniedziałek) | Meses en genitivo; etiquetas de día de la semana cortas (p, w, ś, c, p, s, n) |
| `uk-UA` (Ucraniano) | Cirílico | Lunes (понеділок) | Meses en genitivo; año marcado con «р.» |
| `en-US` (Inglés, EE. UU.) | Latino | Domingo | Orden mes-primero (June 10, 2025) |
| `en-GB` (Inglés, GB) | Latino | Lunes | Orden día-primero (10 June 2025) |

### Paneles de calendario

Los paneles de meses y años del popup se construyen sobre un esqueleto compartido
de recorrido y reanclaje (`DateLocaleNotGregorianHelper`); los calendarios gregorianos y julianos (japonés, Minguo, budista) añaden el manejo del mes corto de 1582/10 mediante
`DateLocaleGregorianAndJulianHelper`.

- **Japonés** — paneles completos de años y meses; los meses se basan en eras, por lo que un
  mes muestra la era de su primer día cuando difiere de la del mes anterior (enero siempre muestra la era del año) más los nombres de era adicionales que aparecen dentro del mes — por ejemplo, 1989/01 (Shōwa→Heisei el día 7) y 1926/12 (Taishō→Shōwa el día 25). El panel de años trabaja con
  el año secuencial (= año gregoriano, con correcciones de límite previas a la reforma) y propaga la era hacia adelante entre años; los únicos
  años con tres eras son 1387 (元中/至徳/嘉慶) y 749
  (天平/天平感宝/天平勝宝), ambos solapamientos de eras Nanboku-chō, manejados
  explícitamente. El único mes con tres eras es 1387/8; el mes corto de 1582/10 (21 días, se omiten los días 5-14) se maneja mediante el ayudante compartido
  gregoriano-y-juliano.
- **Minguo / Budista** — paneles completos de años y meses, incluido el límite de era (Minguo −1 ↔ 1), el cruce de la reforma de 1582 y los límites del calendario.
- **Indio (Saka)** — paneles completos de años y meses; los límites Saka [−78, 9921] dejan años parciales en ambos extremos, por lo que los meses 1-9 de −78 se marcan
  `bc` y los meses 11-12 de 9921 se marcan `y10k`.
- **Persa** — paneles completos de años y meses; los límites persas [−621, 9378] dejan años parciales en ambos extremos, por lo que los meses 1-9 de −621 se marcan `bc` y los meses 11-12 de 9378 se marcan `y10k`.
- **Islámico (tabular / civil / Umalqura)** — paneles completos de años y meses; los límites islámicos [−640, 9666] dejan años parciales en ambos extremos, por lo que los meses
  1-4 de −640 se marcan `bc` y los meses 5-12 de 9666 se marcan `y10k`. El
  panel de años avanza 353 días por año de calendario (los años islámicos tienen 354/355
  días) y retrocede a Muharram 1 mediante el mes de aterrizaje; en el límite inferior
  su primera celda se ancla en −640/1/1 (gregoriano 1 a. C. 8/17), antes de
  los primeros días representables del calendario — esperado, como el ancla persa −621/1/1.
- **Copto / Etíope** — paneles completos de años y meses; el panel de meses muestra
  **13 celdas de mes** (12 meses de 30 días más el mes intercalar de 5/6 días).
  Los límites coptos [−284, 9716] dejan años parciales en ambos extremos, por lo que los meses
  1-4 de −284 se marcan `bc` y los meses 3-13 de 9716 se marcan `y10k`; los
  límites etíopes (B.I. 5493–5500, A.I. 1–9992) marcan de forma similar los meses 1-4 de
  5493 como `bc` y los meses 3-13 de 9992 como `y10k`.

- **Hebreo** — paneles completos de años y meses; los límites hebreos [3761, 13760]
  dejan años parciales en ambos extremos, por lo que los meses 1-3 de 3761 se marcan `bc`
  y los meses 3-12 de 13760 se marcan `y10k`. Los meses se numeran en la
  secuencia civil que empieza en Tishrei; en un año bisiesto Adar se divide en
  Adar I / Adar II y la cuadrícula añade un 13.º mes (Elul). El
  panel de años avanza 353 días por año de calendario y corrige el año de forma iterativa
  (los años hebreos tienen 353/354/355 días, los bisiestos 383/384/385), avanzando
  355 días por año con un salto de mes bisiesto.

Cada celda del panel de años contiene el **primer día de su año de calendario** en semántica de ICU;
en los bordes del calendario la fecha de la celda puede caer fuera del rango gregoriano
[0001, 9999] (p. ej., Minguo −1911/1/1 y Saka −78/1/1 se anclan en 1 a. C.) —
esto es esperado. Hacer clic en una celda aplica el desplazamiento de año de la celda a la fecha de estado
y nunca usa la fecha de la celda directamente.

### Visualización de eras y detección de meses con múltiples eras

Al usar el **calendario japonés** (`ja-JP`), un solo mes de calendario puede abarcar dos eras. Esto ocurre cuando una transición de era japonesa cae dentro de un mes gregoriano, p. ej. 1912/07 (Meiji→Taishō el día 30), 1989/01 (Shōwa→Heisei el día 8), 2019/05 (Heisei→Reiwa el día 1), o la transición `至徳`/`嘉慶` en agosto de 1387.

Los métodos `yearHeaderLabel`, `monthHeaderLabel` y `eraOfDays` en `HxDateTimePickerStateRef` delegan en `DateLocaleUtils`, que enruta las llamadas no gregorianas al plugin `DateLocaleNotGregorianProvider` correspondiente (p. ej., `DateJapaneseUtils` para el japonés). La implementación `eraOfDays` del plugin:

1. Comprueba si el primer y el último día del mes mostrado pertenecen a eras diferentes usando `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Si difieren, realiza una **búsqueda binaria** sobre los días del mes para encontrar el día exacto de frontera donde cambia la era.
3. La búsqueda binaria funciona comprobando repetidamente la era del día medio:
   - Si el punto medio sigue en la primera era, busca en la mitad derecha.
   - Si el punto medio está en la nueva era, lo registra como candidato a frontera y busca en la mitad izquierda.
4. Una vez encontrado, el día de frontera se marca con la nueva etiqueta de era en un `Map<Date, string>`.

Existe un caso codificado de forma especial para la transición `至徳`/`嘉慶` en agosto de 1387, donde la detección de era de la API Intl produce resultados ambiguos.

## Límites y exportaciones

- No hay props de fecha `min` / `max` ni props de `step` de hora. Los únicos límites son el rango gregoriano fijo 0001–9999; los campos de hora aceptan cualquier entero permitido por `@iu23z` / `@iu59z` / `@iu59z`.
- El panel de años muestra 25 años por página.
- El ancho del popup **no** se fuerza a igualar el activador (`sameWidthAtMinimum: false`).
- Ayudantes exportados: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` y los tipos de props del popup. (Los tipos de estado del popup son internos y no se reexportan desde el barrel del paquete.)

## Ref de estado interno

`useHxDateTimePickerPopupStateRef` es el hook central de gestión de estado para el popup del selector de fecha y hora. Expone lo siguiente:

| Método | Descripción |
|--------|-------------|
| `modelValue()` | Obtener el valor del modelo (o `null`/`undefined` cuando está vacío) |
| `stateValue()` | Obtener el valor de estado interno (cumplido; puede diferir del modelo después de navegar) |
| `formatted()` | Obtener etiquetas formateadas (era, año, mes, día, días de la semana) |
| `yearHeaderLabel(era, year)` | Obtener etiqueta de año para el encabezado |
| `monthHeaderLabel(era, year, month)` | Obtener etiqueta de mes para el encabezado |
| `eraOfDays(days)` | Obtener etiquetas de era por día (para visualización de meses con múltiples eras) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Comprobar los límites de navegación del calendario contra el mes mostrado |
| `currentDatePanel()` | Obtener el panel actual (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Cambiar el panel de fecha |
| `gregorian()` | Comprobar si el modo gregoriano está activo |
| `language()` | Obtener el código de idioma actual |
| `weekdays()` | Calcular etiquetas de día de la semana para la cuadrícula |
| `days(weekdays)` | Calcular celdas de día para la cuadrícula del calendario |
| `months()` | Calcular celdas de mes para el panel de meses |
| `years()` | Calcular celdas de año para el panel de años |
| `changeYear(yearOffset, applyToModel)` | Navegar por desplazamiento de año |
| `changeMonth(monthOffset, applyToModel)` | Navegar por desplazamiento de mes |
| `changeDayTo(year, month, day, applyToModel, force)` | Seleccionar un día específico; `force` confirma incluso en modo de sincronización `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Establecer los campos de hora |
| `syncValueImmediate()` | Si `valueSyncMode` es `'immediate'` |
| `syncToModel()` | Confirmar el estado actual en el modelo |
| `clearModelValue()` | Borrar el valor del modelo |
| `clearState()` | Borrar todo el estado en caché; el siguiente acceso vuelve a leer del modelo |

## Sistema de eventos interno

El selector usa `EventEmitter` para la comunicación activador-popup:

| Evento | Descripción |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Valor seleccionado en el panel |
| `EvtHxDateTimePicker_ValueClear` | Valor borrado |
| `EvtHxDateTimePicker_ClosePopup` | Cierre de popup solicitado |
| `EvtHxDateTimePicker_GetPicker` | Obtener el nodo DOM del selector |
| `EvtHxDateTimePicker_SwitchDatePanel` | Cambiar entre los paneles de días / meses / años |
| `EvtHxDateTimePicker_DaySelected` | Se seleccionó una celda de día |
| `EvtHxDateTimePicker_MonthSelected` | Se seleccionó una celda de mes |
| `EvtHxDateTimePicker_MonthMoved` | Navegación de mes solicitada |
| `EvtHxDateTimePicker_YearSelected` | Se seleccionó una celda de año |
| `EvtHxDateTimePicker_YearMoved` | Navegación de año solicitada |
| `EvtHxDateTimePicker_ArrowKey` | Tecla de flecha pulsada |
| `EvtHxDateTimePicker_SelectHovered` | Seleccionar la celda actualmente resaltada |
| `EvtHxDateTimePicker_HoverChange` | El resaltado hover se movió |

## Fila de entrada de hora

Cuando el patrón tiene una parte de hora, el popup muestra una fila de entrada de hora entre el panel de días y el pie: entradas de entero para los campos de hora incluidos en el formato de visualización (`h` hora, `n` minuto, `s` segundo — p. ej. `:h`, `:hn` o `:hns`; hora/minuto/segundo usan `@iu23z` / `@iu59z` / `@iu59z`), unidas por dos puntos estáticos y estilizadas como un solo control, más tres atajos de hora: **Start** (`00:00:00`), **Noon** (`12:00:00`) y **End** (`23:59:59`).

- Escribir el segundo dígito de un campo avanza automáticamente el foco al siguiente campo
- Los dígitos fuera de rango (p. ej. `66` para minuto) son rechazados por el kit de enteros y nunca avanzan
- Un campo vaciado muestra `00` al perder el foco
- Los botones de atajo rellenan solo los campos presentes en el formato de visualización; los campos ausentes conservan su valor del modelo

## Sincronización de valores

Por defecto (`valueSyncMode: 'default'`) las ediciones del popup son un **borrador**: elegir un día, navegar por años/meses, el botón de hoy y las ediciones de hora solo actualizan el estado del panel.

- Con una parte de hora, solo el botón **OK** confirma todo el valor del panel y cierra el popup; hacer clic en un día actualiza el borrador.
- Sin una parte de hora, hacer clic en un día confirma inmediatamente y cierra el popup.
- Con `valueSyncMode: 'immediate'`, cada edición se sincroniza con el modelo de inmediato, y no se muestra el botón OK.

El botón **Clear** vacía el modelo y cierra el popup: borrar es una acción terminal, por lo que el borrador no se puede confirmar después.

## Navegación con teclado

El popup es totalmente operable con teclado. Mientras está abierto, el foco real se mueve al contenedor del popup y la celda actual de la cuadrícula es un resaltado visual (mismo patrón que las opciones de select); las flechas mueven el resaltado, y Enter/Espacio seleccionan la celda resaltada. El hover del ratón impulsa el mismo resaltado, por lo que el elemento bajo el ratón y el objetivo del teclado siempre permanecen sincronizados.

- **Enter** — Abrir el popup (cuando `enterToOpenPopup` está activado); mientras está abierto, seleccionar la celda resaltada de la cuadrícula
- **Space** — Abrir el popup (cuando `spaceToOpenPopup` está activado, predeterminado); mientras está abierto, seleccionar la celda resaltada de la cuadrícula
- **Arrow Up / Down** en el activador — Abrir el popup directamente
- **Delete / Backspace (Mac)** en el activador — Borrar el valor cuando `clearable`
- **Cambio de panel** — Las etiquetas de encabezado de mes/año cambian el panel de la cuadrícula; seleccionar un mes (Enter/Espacio/clic) vuelve al panel de días, seleccionar un año al panel de meses, con el resaltado re-apuntado a la celda de estado del nuevo panel
- **Escape** — Cerrar el popup, el foco vuelve a la entrada
- **Teclas de flecha** — Mover el resaltado en la cuadrícula de días/meses/años (izquierda/derecha ±1 celda, arriba/abajo ±1 fila; la primera columna a la izquierda da la vuelta a la fila anterior, la última columna a la derecha a la siguiente fila; se omiten las celdas BC/y10k; el 12.º mes hacia abajo pasa al 13.º mes)
- **Primera fila arriba** — Salir de la cuadrícula a la etiqueta de mes/año del encabezado; **última fila abajo** — a la primera entrada de hora (cuando existe una parte de hora) o al botón Today
- **Tab / Shift+Tab** — Moverse por los bloques del panel (encabezado → cuadrícula → fila de hora → pie) y dentro de ellos; el Tab final del pie sale naturalmente del popup (igual que el filtro de select), el Shift+Tab inicial del encabezado vuelve a la entrada
- **Entradas de hora** — Escribe dígitos (avance automático por los campos de minuto/segundo cuando el formato los incluye, de lo contrario al botón rápido de inicio del día); en cursor 0, izquierda mueve al campo anterior, al final, derecha mueve al siguiente campo o botón rápido

## Configuración global

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Opciones de configuración disponibles:

| Opción | Tipo | Valor predeterminado | Descripción |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato de valor predeterminado |
| `clearable` | `boolean` | `false` | Mostrar botón de borrar |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primer día de la semana |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Días de fin de semana |
| `forceGregorian` | `boolean` | `true` | Cuando es `true`, omite `calendarLocale` para forzar el gregoriano e ignora el idioma de la aplicación. Establece `false` para seguir el calendario del idioma del contexto |
| `enterToOpenPopup` | `boolean` | `false` | Abrir el popup con Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Abrir el popup con Space |
| `zIndex` | `number` | — | Base de z-index del popup |
| `gapToEdge` | `number` | — | Separación del popup al borde del viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Clave i18n del placeholder |
| `placeholder` | `boolean` | `true` | Mostrar placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Clave i18n del botón «Today» |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Clave i18n del botón «Clear» |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Clave i18n del botón «Confirm» |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Si las ediciones se sincronizan con el modelo inmediatamente |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Etiquetas de atajos de hora |

## Calendario japonés con múltiples eras: detalle de búsqueda binaria

El calendario japonés puede tener transiciones de era a mitad de mes. Al mostrar una vista de mes en el popup del calendario con `calendarLocale="ja-JP"`, el método `eraOfDays` de la ref de estado delega en `DateLocaleUtils.eraOfDays()`, que enruta a `DateJapaneseUtils.eraOfDays()` —la implementación del plugin japonés `DateLocaleNotGregorianProvider`— para detectar meses con múltiples eras y localizar el día de transición.

El algoritmo funciona así:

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

Una sobrescritura codificada de forma especial maneja la transición `至徳`/`嘉慶` en agosto de 1387 (calendario juliano), donde Intl.DateTimeFormat puede producir etiquetas de era inconsistentes.

## Eventos DOM nativos

La entrada activadora y el popup reenvían la mayoría de los eventos DOM estándar. De uso común: `onFocus`, `onBlur`. Los cambios de valor se gestionan automáticamente mediante el enlace `$model`/`$field`.


## Estado deshabilitado

## Con validación

La validación se ejecuta al cambiar. Elige una fecha y luego bórrala con el botón ×.

## Varios sistemas de calendario

El popup sigue a `calendarLocale`; el proveedor de cada calendario no gregoriano debe habilitarse primero (`Date*Utils.enable()`). Abre cualquier selector para ver el encabezado específico del calendario, los nombres de meses y el manejo de eras. La entrada numérica conserva el `y/m/d` gregoriano a menos que `displayFormat` sea una función.

## Fecha y hora

Las partes de hora se detectan a partir de `displayFormat`. Los popups siguientes añaden columnas de hora / minuto / segundo y los atajos Start / Noon / End; el segundo selector se detiene en los minutos.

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
