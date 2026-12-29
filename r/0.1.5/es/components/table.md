# Table

## Uso básico

Tabla de datos con soporte de encabezado de varias filas, fusión de celdas, filas anidadas, filas de grupo y una columna opcional de índice de fila. Renderiza `<div>` con una disposición de cuadrícula CSS.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Celdas de encabezado; deben formar una matriz completa (ver abajo) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Celdas de columna, o una función que las devuelve por fila de datos |
| `fixedStartColumns` | `number` | — | Número de columnas iniciales fijas (sticky) en el borde de inicio en línea al desplazarse horizontalmente; `0` se trata como desactivado |
| `fixedEndColumns` | `number` | — | Número de columnas finales fijas (sticky) en el borde de fin en línea al desplazarse horizontalmente; `0` se trata como desactivado |
| `rowIndex` | `boolean` | `false` | Mostrar una columna de índice de fila |
| `rowIndexMinWidth` | `number` | `40` | Ancho mínimo en px de la columna de índice de fila |
| `rowIndexMaxWidth` | `number` | `48` | Ancho máximo en px de la columna de índice de fila; se ignora cuando es menor que `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Mostrar borde |
| `borderRadius` | `HxBorderRadius` | `'md'` | Radio de borde |
| `columnGridLines` | `boolean` | `false` | Mostrar líneas de cuadrícula de columna entre columnas |
| `rowGridLines` | `boolean` | `false` | Mostrar líneas de cuadrícula de fila entre filas de datos (consulta [Grid Lines](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Mostrar fondo alterno en las filas |
| `scrollHeight` | `number` | — | Altura máxima del encabezado y el cuerpo en px; aparece una barra de desplazamiento vertical cuando el contenido la excede, y el encabezado permanece sticky arriba al desplazarse |
| `renderAsForm` | `boolean` | `false` | Aceptar un objeto como única fila para simular el renderizado de formulario; a menudo se usa con `ignoreHeaders`. Un objeto se renderiza como una fila, un array se renderiza como filas estándar con el hover de fila desactivado, y null/undefined se trata como array (la fila de no-datos se muestra cuando está vacío) |
| `nestedRow` | `boolean` | `false` | Si la tabla puede contener celdas anidadas; debe establecerse en `true` cuando una función `columns` devuelve celdas que contienen una celda anidada (los arrays `columns` estáticos se detectan automáticamente) |
| `nestedRowOperatorWidth` | `number` | `32` | Ancho en px de la columna del operador expandir/contraer cuando no comparte la columna de índice de fila |
| `nestedRowHover` | `boolean` | `false` | Si la fila anidada obtiene su propio resaltado hover. Cuando es `true` (con `nestedRowIndependentHover`): pasar el ratón sobre la celda anidada la resalta junto con la celda del operador; cuando es `true` (sin independencia): la celda anidada se une al resaltado estándar de la fila; cuando es `false`: pasar el ratón sobre la celda anidada resalta las celdas estándar en su lugar |
| `nestedRowIndependentHover` | `boolean` | `true` | Si el hover de la fila anidada funciona independientemente de las celdas estándar (en ambas direcciones); las celdas de grupo siempre tienen hover independiente |
| `ignoreHeaders` | `boolean` | `false` | Omitir el renderizado del encabezado (la primera fila de la cuadrícula es una fila de cuerpo) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Texto o clave i18n para la fila de no-datos |
| `pagination` | `HxTablePaginationProps<PT>` | — | Renderizar una barra de paginación en el pie ([ver abajo](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Botones de acción del pie y contenido personalizado ([ver abajo](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Diseño del pie: `'page-end'` pone la paginación al final y los botones al inicio, `'page-start'` los intercambia |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Si la cola de eliminación conserva filas seleccionadas en otras páginas; `false` conserva solo las filas de la página actual en la cola |
| `sortColumns` | `HxTableSortColumns` | — | Columnas ordenables y sus direcciones iniciales ([ver abajo](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Columnas de filtro y sus valores iniciales ([ver abajo](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Modo de disparo del filtro fuzzy: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([ver abajo](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Texto o clave i18n para el placeholder de la entrada fuzzy ([ver abajo](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index del popup de ordenación |
| `sortPopupGapToEdge` | `number` | — | Separación mínima entre el popup de ordenación y el borde del viewport |
| `filterPopupZIndex` | `number` | — | z-index del popup de filtro |
| `filterPopupGapToEdge` | `number` | — | Separación mínima entre el popup de filtro y el borde del viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Manejador de cambio para el criterio de paginación/ordenación/filtrado — el gancho de obtención, opcional — resolve acepta el cambio, reject lo revierte ([ver abajo](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Deriva las filas a renderizar del modelo y los criterios actuales ([ver abajo](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Obligatorio.** Modelo reactivo (se propaga automáticamente a los hijos) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Obligatorio.** Ruta del campo del modelo |

## HxTableHeaderCell

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `title` | `ReactNode` | Título del encabezado |
| `width` | `string \| number` | Ancho de pista de columna. Un número produce `minmax(<n>px, auto)` (un mínimo, por lo que la columna puede crecer); una cadena que contiene una llamada a función CSS (`minmax()`, `fit-content()`, `calc()`, …), termina con `fr`, o contiene `auto` se usa como pista tal cual; otras cadenas se convierten en el mínimo de una pista `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Relleno inline para la celda |
| `row` | `number` | Número de fila (base 1); obligatorio para celdas que no están en la primera fila |
| `col` | `number` | Número de columna (base 1); por defecto el orden de declaración |
| `rows` | `number` | Número de filas que abarca la celda; solo obligatorio cuando >= 2 |
| `cols` | `number` | Número de columnas que abarca la celda; solo obligatorio cuando >= 2 |

No hay campos `tipTitle` / `tipContent`; incrusta un tooltip en el nodo `title` si es necesario. `minWidth` y `maxWidth` se declaran en el tipo pero **no se aplican** en la disposición: solo `width` controla el dimensionamiento.

El encabezado debe formar una matriz. Los huecos se rellenan automáticamente con celdas auxiliares vacías; las celdas superpuestas se ignoran registrando un error en la consola.

## HxTableColumnCell

Cada elemento de `columns` (o devuelto por la función `columns`) describe una celda de cuerpo por fila de datos: `content` (renderizado con el modelo de fila interpuesto), `indent` para relleno inline, y los mismos campos de fusión que la celda de encabezado: `row`, `col`, `rows`, `cols`. El número de columnas debe coincidir con `headerColumnCount`; las celdas fusionadas deben permanecer dentro de la matriz del encabezado.

## Filas anidadas y filas de grupo

Cuando `columns` es una función, las celdas devueltas pueden añadir filas extra debajo de una fila de datos específica. Esto es invisible para un array `columns` estático: las celdas de grupo suelen aplicarse solo a algunas filas, no a todas.

### Celda anidada

Añadir un elemento con `nested: true` (tipo `HxTableNestedCell`) al final del array devuelto añade una fila anidada expandible bajo cada fila de datos. La celda anidada abarca todas las columnas excepto la primera (la celda del operador expandir/contraer):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- El operador expandir/contraer (+/−) comparte la columna de índice de fila cuando `rowIndex` está activado; de lo contrario, se inserta una columna de operador de `nestedRowOperatorWidth` px como primera columna.
- Cuando el operador comparte la columna de índice de fila, pasar el ratón sobre él intercambia el número de fila por el icono del operador; el número de fila se muestra en otro caso.
- La fila anidada se contrae a altura cero; expandirla hace crecer la fila. Cuando una tabla con celdas anidadas no tiene columna `rowIndex`, `nestedRow` debe establecerse en `true` (con `rowIndex` activado o con un array `columns` estático, se detecta automáticamente).

### Celdas de grupo

Añadir un array más al final de las celdas devueltas añade una fila de grupo debajo de la fila estándar. El array contiene celdas de grupo estándar (`HxTableColumnCell` simples, siguiendo la cuadrícula de columnas de la tabla, incluida la columna de índice de fila / operador) y, opcionalmente, celdas de grupo de línea completa:

- **Celda de grupo estándar** — una `HxTableColumnCell` simple; colocada en la cuadrícula de columnas como una fila ordinaria, admite fusión `cols` / `rows` y `content`.
- **Celda de grupo de línea completa** — declarada con `fullLine: true` (tipo `HxTableGroupFullLineCell`); ocupa todas las columnas automáticamente, ignora `col` / `cols`, y siempre es sticky al borde de inicio en línea (su ancho se establece al ancho completo de la tabla para que permanezca intacta al desplazarse horizontalmente).
- Cuando una celda de grupo abarca varias filas (`rows >= 2` o varias celdas de línea completa apiladas), las celdas que empiezan en una fila distinta a la primera deben establecer `row` (base 1, **reiniciándose en 1 dentro de las celdas de grupo**, independientemente de cuántas filas ocupen las celdas estándar).
- Las celdas estándar y las de línea completa se pueden mezclar: las celdas estándar dan forma a la primera línea del grupo, y cada celda de línea completa ocupa después una línea completa siguiente.
- Las celdas de grupo se añaden después de la celda anidada (cuando ambas existen), y una fila de grupo se aplica solo a la fila de datos que la produjo.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Desplazamiento vertical

Establecer `scrollHeight` limita la altura del contenido de la tabla (encabezado y cuerpo) en px; cuando el contenido la excede, aparece una barra de desplazamiento vertical. El encabezado permanece visible al desplazarse: las celdas de encabezado se adhieren a la parte superior del contenedor de desplazamiento (las celdas de cada fila de encabezado conservan su propio desplazamiento sticky, lo que admite encabezados de varias filas). Las columnas también pueden desbordarse horizontalmente cuando su ancho total excede el ancho de la tabla; el encabezado se desplaza horizontalmente junto con ellas. Cuando `rowIndex` está activado, la columna de índice de fila se adhiere al borde de inicio en línea al desplazarse horizontalmente (su celda de encabezado se superpone a las otras celdas de encabezado sticky arriba, que se apilan por encima de las celdas de cuerpo normales). `fixedStartColumns` / `fixedEndColumns` mantienen las primeras/últimas N columnas fijadas en los bordes de inicio/fin en línea de la misma forma (medidas por columna de cuadrícula, por lo que funcionan con encabezados de varias filas y celdas fusionadas); el límite de la última columna fija se dibuja con el color de borde más fuerte `--hx-border-color-fix` para destacar de las líneas de cuadrícula normales. La fila de no-datos abarca todas las columnas y también se adhiere al borde de inicio en línea, manteniendo intacta su área de hover al desplazarse.

### Columnas fijas

`fixedStartColumns` y `fixedEndColumns` cuentan columnas de cuadrícula, incluida la columna de índice de fila. El ejemplo fija las columnas de índice de fila e ID al inicio y Score al final; desplaza la tabla lateralmente para verlas permanecer en su sitio.

## Líneas de cuadrícula

`columnGridLines` y `rowGridLines` dibujan bordes finos en los bordes internos de la cuadrícula:

- **Líneas de cuadrícula de columna** — se ejecutan entre columnas; el borde exterior de la última columna no conserva ninguna línea.
- **Líneas de cuadrícula de fila** (`rowGridLines`) — se ejecutan entre filas de datos. No se dibuja ninguna línea en el borde inferior de la última fila de datos: ese límite ya es el borde inferior propio de la tabla, y una línea de cuadrícula de fila ahí lo duplicaría.
- Una celda que no alcanza el final de bloque de su plantilla de fila (una celda fusionada verticalmente abarca más filas de cuadrícula que sus vecinas) siempre renderiza su propio borde inferior. Este es el límite propio de la celda, no una línea de cuadrícula, por lo que ningún ajuste lo conmuta; permanece visible incluso dentro de la última fila de datos porque su parte inferior es el interior de un span vertical, no el borde inferior de la tabla.

## Paginación, ordenación y filtrado

La paginación, la ordenación y el filtrado forman una única **tubería de criterios**: las props los declaran y dos funciones los impulsan.

- `pagination` / `sortColumns` / `filterColumns` — declaran la barra de pie, las columnas ordenables y las columnas de filtro, junto con sus criterios iniciales (valores de paginación leídos del modelo de paginación, direcciones de ordenación del `defaultMethod` de cada columna, valores de filtro del `defaultValue` de cada columna).
- `fuzzyFilter` — modo de disparo del filtro fuzzy: `'none'` no renderiza entrada fuzzy; `'enter'` confirma solo con Enter; `'enter+blur'` también confirma al perder el foco cuando el texto cambió (de modo que el texto visible siempre coincide con los criterios aplicados al salir del campo); `'change'` confirma con debounce mientras se escribe (amigable en el cliente, derrochador en el servidor). Las pulsaciones de Enter son seguras para IME (el Enter que confirma una composición no confirma) y tienen debounce, por lo que pulsaciones rápidas se contraen en un solo cambio. Los debounces de `'change'` y de Enter se ejecutan a 200 ms; la confirmación al perder el foco de `'enter+blur'` se dispara inmediatamente, y solo cuando el texto difiere del último valor confirmado.
- `fuzzyPlaceholderKey` — texto o clave i18n mostrado en la entrada fuzzy; también configurable mediante `configHxTable`. El valor predeterminado (`~HxCommon.TableFuzzyPlaceholder`) termina con «enter to search»: cuando el modo `fuzzyFilter` no confirma con Enter (`'change'`), ajusta el texto mediante `configHxTable` o esta prop; se prefiere mantener un texto global sobre anulaciones por tabla.
- `onCriteriaChanged` — el manejador de cambio, disparado por cada cambio de criterios. Opcional: la barra de paginación se renderiza a partir de la declaración `pagination` y la barra de herramientas a partir de las declaraciones `sortColumns` / `filterColumns` / `fuzzyFilter`, independientemente de este manejador. Sin él no se obtiene nada: los cambios de criterios permanecen locales (corte del lado del cliente y `renderPrepare`); proporciónalo para tablas del lado del servidor.
- `renderPrepare` — deriva las filas a renderizar del modelo y los criterios actuales.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` siembran la tubería en el primer renderizado; cambiarlos en un renderizado posterior está admitido. La tabla reconcilia los criterios aplicados: las entradas cuyas definiciones permanecen se conservan, las entradas cuyas definiciones desaparecieron (o cuyo tipo de filtro cambió) se eliminan, fuzzy/paginación se descartan cuando desaparecen sus declaraciones, y la paginación se siembra cuando aparece. Cuando los criterios aplicados cambiaron realmente, se dispara un cambio de criterios `'props-change'` a través de `onCriteriaChanged` y la barra de herramientas y el cuerpo se repintan. Aun así, mantén las declaraciones estáticas cuando sea posible: cada cambio cuesta una obtención de datos cuando se proporciona un manejador, y los objetos recreados en línea disparan la reconciliación (barata) en cada re-renderizado del host.

### La tubería de criterios

Cada cambio (tamaño de página, número de página, ordenación, filtro, fuzzy o cambio de props de declaración) produce una instantánea de criterios `HxTableDataCriteria`: la parte cambiada más todo lo acumulado hasta ahora:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

La instantánea se pasa a `onCriteriaChanged($model, data, context)`:

- **La instantánea es mutable**: los ajustes hechos en el manejador (p. ej. recalcular `totalPages` tras una obtención) se conservan en los criterios aplicados.
- **Resolve** para aceptar: los criterios se actualizan y el cuerpo de la tabla se vuelve a renderizar con ellos.
- **Reject** para abortar: la interacción se revierte y los criterios anteriores permanecen.

Al renderizar, el cuerpo ejecuta `renderPrepare($model, data, context)` con los criterios actuales y luego corta las filas devueltas según los valores del modelo de paginación: un número de página fuera de rango recurre a la última página (25 elementos, página 5, tamaño 10 → los últimos 5 elementos).

Cambiar la página —por número de página o tamaño de página— también restaura la posición de desplazamiento del contenido arriba y al inicio en línea. Los cambios de filtro, ordenación y fuzzy mantienen la posición actual: sus conjuntos de resultados suelen cambiar en su sitio, y el navegador solo limita la posición cuando el nuevo contenido ya no abarca tanto.

### onCriteriaChanged

El manejador de cambio, disparado por **cada** cambio de criterios — tamaño de página, número de página, ordenación, filtro, fuzzy y cambios de props de declaración (`type: 'props-change'`). Resolve acepta el cambio; reject aborta y lo revierte (una obtención fallida conserva la página anterior). La instantánea es mutable, y después del siguiente renderizado del cuerpo la tabla compara la paginación de los criterios con el modelo de paginación y escribe silenciosamente las diferencias de vuelta, de modo que las correcciones que hagas en `data.pagination` (totales, número de página corregido) terminan en la barra de pie sin trabajo adicional.

Cómo escribirlo depende de dónde vivan los datos:

- **Del lado del servidor** (el modelo contiene una página): obtén las nuevas filas en el modelo, luego corrige los totales en la instantánea —y el número de página cuando la página solicitada los excede.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Del lado del cliente** (el modelo contiene todo): normalmente basta con resolver: los cambios de ordenación, filtro, fuzzy y número de página nunca cambian el conjunto de datos, y los cambios de tamaño de página se corrigen automáticamente mientras `totalItems` siga siendo igual a la longitud de todo el conjunto de datos (consulta la advertencia bajo `renderPrepare`). El trabajo real vive en `renderPrepare` (abajo).
- **Híbrido** (filas obtenidas del servidor, fuzzy/filtro/ordenación aplicados localmente a la página actual): resuelve y deja que `renderPrepare` haga el trabajo local.

Notas: como el modelo contiene solo una página, el corte del lado del servidor limita `pageNumber` a `1`, por lo que la columna de índice de fila se reinicia en `1` en cada página: solo el modo del lado del cliente la continúa entre páginas. Un manejador que nunca corrige los totales deja la barra de paginación en sus valores anteriores.

### Concurrencia

Solo hay una solicitud de cambio de criterios en curso a la vez. La instantánea de criterios se lee de los criterios aplicados cuando comienza el cambio y se escribe de vuelta después de que se resuelve `onCriteriaChanged`, y las respuestas remotas pueden llegar en un orden diferente al que se enviaron. Un segundo cambio que llega mientras el primero sigue ejecutándose se **rechaza inmediatamente** por tanto: su devolución de llamada recibe `false` con un error, los criterios aplicados no se tocan y el cuerpo no se repinta.

Rechazar en lugar de encolar: una cola seguiría terminando en «la primera solicitud tiene éxito, la segunda falla», y no hay estado final defendible al que recurrir: el objetivo de la segunda solicitud nunca se aplicó, mientras que el control que lo inició ya lo muestra.

Qué hace cada origen cuando se rechaza:

- **Paginación** — `HxPagination` revierte el número de página / tamaño de página al valor que tenía antes de la interacción, de modo que el valor mostrado siempre coincide con los criterios aplicados. Mientras su propio cambio está en curso, también cubre la barra con una superposición de carga (`pointer-events: auto`) y establece `data-hx-temporary-paralysis` en los selects de número de página y tamaño de página, por lo que un segundo cambio no se puede iniciar desde la IU de todos modos.
- **Ordenación / filtro** — el popup permanece abierto y no se aplica nada; el estado de edición local permanece, por lo que el usuario puede confirmar de nuevo más tarde. Borrar la ordenación/filtro se comporta igual.
- **Fuzzy** — consulta [la divergencia fuzzy](#the-fuzzy-divergence).

Un cambio de props de declaración (`type: 'props-change'`) deliberadamente no está bloqueado por esta protección: es un cambio mayor, y bloquearlo dejaría la tabla con criterios obsoletos. Puede solaparse con una solicitud de usuario iniciada en la misma ventana; eso se acepta.

### La superposición de rechazo

Cada cambio rechazado muestra la superposición `HxTableCriteriaChangeRequestRejected`, exportada desde `@hxbl/components`. Mostrar una superposición cuyo id no tiene plantilla es una operación nula silenciosa, por lo que no cuesta nada hasta que la aplicación opta por ella:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Se muestra una superposición por operación rechazada: un clic en la confirmación de un popup, o una confirmación fuzzy con debounce por ventana de 200 ms.
- El `$model` de la superposición lleva `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), por lo que la plantilla puede variar su mensaje por origen.
- Establece un retraso de descarte: sin uno, las operaciones rechazadas acumulan toasts que el usuario debe descartar a mano.

### La divergencia fuzzy

Fuzzy es el único origen cuya intención no se puede revertir, porque la intención vive en el campo de entrada y pertenece a la escritura del usuario. El campo mantiene dos valores: el texto y `lastCommittedValue`, el texto cuyo commit se intentó. El commit avanza `lastCommittedValue` **antes** de llamar a `fuzzyChange`, así que avanza incluso cuando el cambio no se aplica.

Eso deja dos formas de llegar al mismo estado en pantalla: el campo muestra el texto X mientras los criterios fuzzy aplicados siguen teniendo un valor anterior:

- **Rechazado por la protección** — la solicitud nunca llega a `onCriteriaChanged`.
- **Enviado y fallido** — la solicitud salió y falló; el cuerpo mantiene los datos del texto fuzzy anterior.

Ambas se autocorrigen en el siguiente commit fuzzy exitoso: editar el texto (el modo `'change'` confirma en el siguiente debounce) o pulsar Enter de nuevo. Ten en cuenta que `'enter+blur'` **no** reintenta al perder el foco después de un commit rechazado o fallido: el manejador de blur se salta cuando el texto es igual a `lastCommittedValue`, que ya avanzó. Se requiere editar el texto o pulsar Enter.

La divergencia es independiente de la concurrencia: cualquier solicitud fuzzy fallida deja el mismo estado, así que es una propiedad del disparador fuzzy, no de la protección en curso.

### renderPrepare

Deriva las filas que renderiza el cuerpo aplicando filtro, ordenación y paginación. Se ejecuta en **cada renderizado del cuerpo** y recibe el objeto de criterios **en vivo** —no una copia—, lo que hace que funcione el contrato de paginación de abajo. Las palabras y los criterios fuzzy llegan **analizados**: arrays `and` / `or` de términos, no el texto tecleado, por lo que `renderPrepare` implementa la semántica de coincidencia por sí mismo (el popup de filtro los vuelve a serializar a texto solo para mostrarlos). La tabla además corta las filas devueltas según los valores del modelo de paginación; un número de página fuera de rango recurre a la última página (25 elementos, página 5, tamaño 10 → los últimos 5 elementos).

- **Del lado del servidor**: normalmente sin definir: el modelo ya contiene las filas a mostrar; establécelo solo para procesamiento extra por renderizado sobre las filas obtenidas.
- **Del lado del cliente**: aplica filtro y ordenación sobre todo el conjunto de datos en memoria, devuelve las filas coincidentes y corrige la paginación filtrada (el contrato de abajo).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Híbrido**: fuzzy/filtro/ordenación se aplican solo a la página actual; devuelve las filas procesadas y deja `criteria.pagination` sin tocar.

El contrato de corrección de paginación: escribe los totales filtrados y un número de página válido en rango **mutando `criteria.pagination` en su lugar**, nunca reemplaces el objeto. Después de que `renderPrepare` retorna, la tabla compara la paginación de los criterios con el modelo de paginación y escribe silenciosamente de vuelta cualquier diferencia, y luego repinta la barra de pie; el `pageSize` de criterios se alinea primero con el valor actual del modelo de paginación, por lo que la escritura de vuelta nunca lo cambia; después de que un filtro reemplaza el conjunto de filas, la barra muestra la página y los totales corregidos sin trabajo adicional. Mantén la corrección idempotente (`renderPrepare` se ejecuta en cada renderizado): limita, nunca restablezcas: un `pageNumber = 1` incondicional se tragaría la navegación de páginas. Y una vez que los totales filtrados viven en el modelo de paginación, la corrección automática de tamaño de página ya no coincide (`totalItems` ya no es igual a la longitud de todo el conjunto de datos): el límite de arriba ya cubre esa ruta.

### Declaraciones de ordenación y filtrado

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identifica la columna en los criterios de ordenación; `defaultMethod` siembra la dirección inicial.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` selecciona el editor del popup y la forma del valor: `words` — texto libre donde los espacios separan alternativas y las comas las combinan con «y», los valores predeterminados se recortan y pasan a minúsculas con en blanco significando sin valor; `select` / `m-select` — elige de `options` (un `options` ausente degrada la columna a `words`), valores de opción única o múltiple; `range` — dos valores que definen un intervalo (`between` = dentro, `not-between` = fuera); los límites se recortan con en blanco significando sin valor, y una fila de rango con ambos límites en blanco se descarta al confirmar el popup de filtro. `defaultMethod` toma `match` por defecto (`between` para `range`); `defaultValue` siembra los criterios iniciales.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, `'none'` por defecto — modo de disparo del filtro fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, consulta la fila de props de arriba para la semántica). También se puede establecer globalmente mediante `configHxTable`. Cualquiera que sea el modo, el texto confirmado se analiza con la sintaxis de palabras (espacios = alternativas, comas = y) en `HxTableFuzzyCriteria` e impulsa la tubería de criterios como cualquier otra interacción.

### Barra de herramientas

La barra de herramientas se renderiza sobre el contenido cuando se declara al menos uno de `sortColumns` / `filterColumns` (arrays no vacíos) o `fuzzyFilter !== 'none'`; de lo contrario no se renderiza ninguna barra de herramientas. Tiene dos filas:

- **Fila de criterios** — la entrada fuzzy (cuando está habilitada), el botón de ordenación y el botón de filtro.
- **Fila de criterios aplicados** — se renderiza cuando hay criterios de ordenación o filtro activos: una insignia por columna de ordenación aplicada (con un icono asc/desc) y por filtro aplicado (etiqueta de método + valor), más un botón de borrar criterios. Borrar elimina los criterios de ordenación y filtro pero conserva el texto fuzzy; el tipo de criterios emitido depende de lo que estuviera presente (`'clear-sort-and-filter'`, `'sort-change'` o `'filter-change'`).

El popup de ordenación edita una lista ordenada de columnas: alternancia asc/desc por columna, mover arriba/abajo y borrar por fila, un select de añadir columna, y botones confirmar / cancelar / borrar. Confirmar aplica un `'sort-change'` y cierra el popup solo cuando el manejador se resuelve: un `onCriteriaChanged` rechazado deja el popup abierto con las ediciones en preparación. El popup de filtro refleja esto: un select de añadir columna, un desplegable de método restringido por el tipo de columna (`match` / `not-match` frente a `between` / `not-between`), un editor de valor por tipo (entrada de texto, `HxSelect` / `HxMSelect`, o dos entradas de límite de rango), filas de rango totalmente en blanco descartadas al confirmar, y confirmar / cancelar / borrar con el mismo comportamiento de cierre al resolverse.

### Claves i18n de la barra de herramientas y los popups

| Prop | Valor predeterminado | Propósito |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select de añadir columna del popup de ordenación, sin columnas restantes |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Etiqueta de añadir columna del popup de ordenación |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select del popup de ordenación, opciones vacías |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | claves `Apply` / `Discard` / `Clear` | Botones del pie del popup de ordenación |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Etiquetas de método words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Etiquetas de método range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select de añadir columna del popup de filtro, sin columnas restantes |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder de la entrada de valor words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Etiqueta de añadir columna del popup de filtro |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select del popup de filtro, opciones vacías |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | claves `Apply` / `Discard` / `Clear` | Botones del pie del popup de filtro |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Botón de borrar de la fila de criterios aplicados |

### Barra de pie

`footerLayout` coloca la barra de paginación y los botones de acción en lados opuestos del pie: `'page-end'` (predeterminado) pone la paginación al final y los botones al inicio, `'page-start'` los intercambia. El pie se renderiza solo después de que la disposición de la tabla se inicializa, junto con el encabezado y el cuerpo; cuando no hay ni paginación ni ningún botón de pie, el pie se oculta.

Las props de paginación se reenvían a `HxPagination` ([ver HxPagination](/components/pagination)), excepto `onPageNumberChange` / `onPageSizeChange` / `onPageChanged`: no se aceptan aquí y se enrutan mediante `onCriteriaChanged` en su lugar. `keepPageNumberWhenSizeChange` (`true` por defecto) controla el ajuste automático del número de página en un cambio de tamaño de página del lado del cliente: `true` mantiene la página actual (limitada a la última página cuando queda fuera de rango), `false` siempre vuelve a la página 1; el ajuste se aplica mientras `totalItems` siga siendo igual a la longitud de todo el conjunto de datos (consulta la advertencia bajo `renderPrepare`). En modo del lado del cliente, la columna de índice de fila continúa entre páginas; en modo del lado del servidor se reinicia en `1` por página. En modo del lado del cliente, `totalPages` / `totalItems` deben estar presentes en el modelo de paginación antes de renderizar.

`buttons` opta por las acciones integradas; cada una se renderiza solo cuando está habilitada (y dos o más se agrupan en una barra de botones):

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Añade una fila al modelo —un objeto vacío o el objeto devuelto por la fábrica— y la renderiza en su sitio |
| `removeSelectedRows` | `boolean` | Elimina las filas de la cola de eliminación |
| `removeRenderedRows` | `boolean` | Elimina las filas renderizadas actualmente (la página actual) |
| `removeAllRows` | `boolean` | Vacía el modelo |
| `custom` | `ReactNode` | Contenido extra renderizado junto a los botones integrados |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Clave i18n o nodo para la etiqueta de cada botón; los valores predeterminados globales viven en `HxTableDefaults` y `configHxTable` |

Las filas seleccionadas para eliminación viven en una cola de eliminación a nivel de tabla expuesta mediante `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` y `askRenderedRows(callback)`. `HxTableBodyRowContext` expone `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` y `remove()` para el contenido renderizado dentro de una fila. La cola se poda al conjunto de datos actual siempre que se consulta; `acrossPagesRemoveQueue` además decide si las filas seleccionadas en otras páginas permanecen en ella o solo las de la página actual.

Los controles de selección de fila y encabezado se proporcionan como componentes predefinidos, pensados para usarse directamente en `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — una casilla de verificación para una celda de fila que alterna la pertenencia de esa fila a la cola de eliminación; `HxTableRowSelectToCategory({name})` hace lo mismo para una categoría con nombre.
- `HxTableHeaderSelectToRemoveQueue` — una casilla de verificación de seleccionar todo para el encabezado de la columna de selección, que cubre las filas de la página actual; vuelve a derivar su estado cuando se seleccionan, añaden o eliminan filas o cambia la página. `HxTableHeaderSelectToCategory({name})` la refleja para una categoría.

La selección se puede impulsar desde dos perspectivas, y cada una escucha el evento de la otra:

- **Perspectiva de filas** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` cambian filas concretas, normalmente una fila. Un control que actúa así (la casilla de fila) escucha los eventos renderizados, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspectiva de filas renderizadas** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` cambian todas las filas renderizadas actualmente. Un control que actúa así (la casilla de seleccionar todo del encabezado) escucha los eventos de fila, `onSelectToRemoveQueue` / `onSelectToCategory`.

Un cambio, por tanto, nunca vuelve al lado que lo inició: la selección masiva no emite los eventos de fila, y la selección de una sola fila no emite los eventos renderizados.

Las categorías con nombre se exponen mediante `HxTableContext` como `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` y `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` expone el mismo conjunto con ámbito de la fila actual.

## Hover de fila

Pasar el ratón sobre cualquier celda del cuerpo resalta toda la fila de datos a la que pertenece (una fila conserva su fondo hover incluso a través de celdas fusionadas verticalmente). La fila bajo el puntero también permanece resaltada al moverse entre sus propias celdas.

Cuando existen celdas anidadas o de grupo, la fila se divide en tres zonas de hover, cada una resaltable por separado:

- **Celdas estándar** (incluida la celda de índice de fila / operador) siempre se resaltan juntas como una fila.
- **Celdas de grupo** siempre tienen hover independiente: pasar el ratón sobre una celda de grupo resalta solo las celdas de grupo de esa fila, nunca las celdas estándar de arriba ni la celda anidada de abajo.
- **Celda anidada**: controlada por las dos props de hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover sobre la fila estándar | Hover sobre la celda anidada |
  |---|---|---|---|
  | `true` (predeterminado) | `true` | Solo celdas estándar | Celda anidada + celda del operador |
  | `true` (predeterminado) | `false` | Solo celdas estándar | Celdas estándar (igual que pasar el ratón sobre la fila estándar) |
  | `false` | `true` | Celdas estándar + celda anidada | Celdas estándar + celda anidada (una zona completa) |
  | `false` | `false` | Solo celdas estándar | Celdas estándar (igual que pasar el ratón sobre la fila estándar) |

## Contextos de Table

La tabla participa en la cadena de contextos de jerarquía (consulta [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider`, y los `HxTableBodyRowProvider` / `HxTableBodyCellProvider` por fila / por celda registran `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` y `HxTableBodyCellContext`. La raíz de la tabla, el marcador de inicio del cuerpo y cada celda de cuerpo vinculan sus elementos DOM, de modo que las búsquedas del lado del DOM desde dentro de una celda resuelven los contextos de celda y tabla; los niveles de fila y cuerpo son alcanzables solo a través de la cadena React (ni una fila ni el cuerpo tienen un nodo DOM propio).

`HxTableBodyContext` posee el estado de expansión de filas anidadas, indexado por el objeto de fila sin procesar de `ERO.revoke`: los datos de fila proxy y sin procesar de la misma fila comparten una entrada. `useHxTableBody` expone `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; los contextos de fila y celda exponen `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` para que el contenido renderizado dentro de una celda consulte y alterne su fila — los operadores expandir/contraer de la columna de índice de fila delegan en los mismos métodos. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` resuelven los contextos desde un `HxContext`.

## Comportamiento adicional

- `fixedStartColumns` cuenta la columna de índice de fila como columna 1 de la cuadrícula.
- `renderAsForm` desactiva el hover de fila.
- `pagination` reenvía todas las `HxPaginationProps` excepto las tres devoluciones de llamada de cambio: `$model` (toma el modelo de la tabla por defecto), `$field`, `read`, `write`, `allowedPageSizes` (`[20]` por defecto), `showPageSize`, `loading` y las claves i18n.
- `configHxTable` también acepta `headerCellIndent` / `bodyCellIndent` (`'sm'` por defecto).
- El barrel exporta `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, todos los tipos de `table/types.ts` y la cadena de contextos — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, más los tipos de contexto y criterios que definen. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` y los demás componentes internos no se exportan.

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían mediante `HxHtmlElementProps`.

## Configuración global

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```


## Anchos de columna

Cada columna declara un `width` y la tabla no declara ninguno: la tabla es exactamente la suma de los anchos de columna (48 + 90 + 140 + 160 + 80 = 518) y no se estira hasta el contenedor.

## Ancho de tabla fijo

Las mismas columnas, pero la tabla misma declara `width: 700px`. Los anchos declarados se convierten en mínimos: los 180px restantes se reparten por igual entre las cuatro columnas de datos (cada una +45), mientras que la columna de índice de fila permanece limitada a 48.

## Encabezados de varias filas

Los encabezados se fusionan a través de `rows` / `cols`; las celdas en filas de encabezado posteriores declaran su `row` inicial. La cuadrícula las fusiona en títulos de columna agrupados.

## Filas anidadas

Añadir una celda `{nested: true}` convierte cada fila de datos en una fila expandible. Con `rowIndex` activado, el operador +/− comparte la columna de índice de fila.

## Filas de grupo

Una función `columns` puede añadir celdas de grupo bajo filas específicas: las celdas estándar siguen la cuadrícula de columnas, las celdas `fullLine` ocupan todo el ancho.

## Paginación

`pagination` conecta un paginador de pie en la tabla. El corte ocurre en el cuerpo de la tabla; `renderPrepare` devuelve las filas completas (filtradas) y corrige los totales en el objeto de criterios en su lugar.

## Botones integrados del pie

`buttons` opta por las acciones predefinidas del pie: se renderizan como una barra de botones y actúan directamente sobre el modelo enlazado: `addInlineRow` (añade una fila, opcionalmente desde una fábrica), `removeSelectedRows` (la cola de eliminación llenada por las casillas de fila), `removeRenderedRows` (la página actual) y `removeAllRows`. `custom` inserta contenido extra a su lado.

## Desplazamiento horizontal

Con columnas iniciales fijas, la cuadrícula se desplaza horizontalmente mientras las primeras columnas permanecen fijadas. Una celda de grupo de línea completa toma el ancho del viewport de desplazamiento y permanece fijada al borde de inicio en línea, de modo que la etiqueta sigue visible mientras el contenido se desplaza por debajo.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
