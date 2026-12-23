import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Encabezados de varias filas

Los encabezados se fusionan a través de \`rows\` / \`cols\`; las celdas en filas de encabezado posteriores declaran su \`row\` inicial. La cuadrícula las fusiona en títulos de columna agrupados.

<Demo id="multiheader"/>

## Filas anidadas

Añadir una celda \`{nested: true}\` convierte cada fila de datos en una fila expandible. Con \`rowIndex\` activado, el operador +/− comparte la columna de índice de fila.

<Demo id="nested"/>

## Filas de grupo

Una función \`columns\` puede añadir celdas de grupo bajo filas específicas: las celdas estándar siguen la cuadrícula de columnas, las celdas \`fullLine\` ocupan todo el ancho.

<Demo id="groups"/>

## Paginación

\`pagination\` conecta un paginador de pie en la tabla. El corte ocurre en el cuerpo de la tabla; \`renderPrepare\` devuelve las filas completas (filtradas) y corrige los totales en el objeto de criterios en su lugar.

<Demo id="pagination"/>

## Botones integrados del pie

\`buttons\` opta por las acciones predefinidas del pie: se renderizan como una barra de botones y actúan directamente sobre el modelo enlazado: \`addInlineRow\` (añade una fila, opcionalmente desde una fábrica), \`removeSelectedRows\` (la cola de eliminación llenada por las casillas de fila), \`removeRenderedRows\` (la página actual) y \`removeAllRows\`. \`custom\` inserta contenido extra a su lado.

<Demo id="add-remove"/>

## Desplazamiento horizontal

Con columnas iniciales fijas, la cuadrícula se desplaza horizontalmente mientras las primeras columnas permanecen fijadas. Una celda de grupo de línea completa toma el ancho del viewport de desplazamiento y permanece fijada al borde de inicio en línea, de modo que la etiqueta sigue visible mientras el contenido se desplaza por debajo.

<Demo id="horizontal-scroll"/>

`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`encabezados-de-varias-filas`,children:`Encabezados de varias filas`}),`
`,(0,t.jsxs)(n.p,{children:[`Los encabezados se fusionan a través de `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; las celdas en filas de encabezado posteriores declaran su `,(0,t.jsx)(n.code,{children:`row`}),` inicial. La cuadrícula las fusiona en títulos de columna agrupados.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`filas-anidadas`,children:`Filas anidadas`}),`
`,(0,t.jsxs)(n.p,{children:[`Añadir una celda `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` convierte cada fila de datos en una fila expandible. Con `,(0,t.jsx)(n.code,{children:`rowIndex`}),` activado, el operador +/− comparte la columna de índice de fila.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`filas-de-grupo`,children:`Filas de grupo`}),`
`,(0,t.jsxs)(n.p,{children:[`Una función `,(0,t.jsx)(n.code,{children:`columns`}),` puede añadir celdas de grupo bajo filas específicas: las celdas estándar siguen la cuadrícula de columnas, las celdas `,(0,t.jsx)(n.code,{children:`fullLine`}),` ocupan todo el ancho.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`paginación`,children:`Paginación`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` conecta un paginador de pie en la tabla. El corte ocurre en el cuerpo de la tabla; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` devuelve las filas completas (filtradas) y corrige los totales en el objeto de criterios en su lugar.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`botones-integrados-del-pie`,children:`Botones integrados del pie`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` opta por las acciones predefinidas del pie: se renderizan como una barra de botones y actúan directamente sobre el modelo enlazado: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (añade una fila, opcionalmente desde una fábrica), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (la cola de eliminación llenada por las casillas de fila), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (la página actual) y `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` inserta contenido extra a su lado.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`desplazamiento-horizontal`,children:`Desplazamiento horizontal`}),`
`,(0,t.jsx)(n.p,{children:`Con columnas iniciales fijas, la cuadrícula se desplaza horizontalmente mientras las primeras columnas permanecen fijadas. Una celda de grupo de línea completa toma el ancho del viewport de desplazamiento y permanece fijada al borde de inicio en línea, de modo que la etiqueta sigue visible mientras el contenido se desplaza por debajo.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};