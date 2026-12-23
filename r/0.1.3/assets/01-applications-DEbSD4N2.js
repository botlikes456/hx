import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Aplicaciones recomendadas

## Buen encaje

HX está orientado a aplicaciones donde los formularios y los datos son el producto:

- **Herramientas internas empresariales y consolas de administración** — pantallas CRUD, flujos de aprobación, configuración de back-office.
- **Aplicaciones con muchos formularios** — formularios largos, conjuntos de campos dinámicos y asistentes de varios pasos donde muchos controles leen y escriben un único modelo.
- **Espacios de trabajo densos en datos** — tablas, filtros, paneles de detalle y editores sobre los mismos objetos; el enlace evita copiar filas entre componentes.
- **Coordinación entre componentes** — un selector en un panel que actualiza un resumen en otro, o una tabla que se actualiza desde el modelo de un formulario, sin elevar el estado a un padre común.
- **Paquetes sensibles a las dependencias** — aplicaciones que no pueden permitirse un tiempo de ejecución de CSS-in-JS o una biblioteca de formularios sobre React.

## Encaje más débil

- **Páginas estáticas diminutas** donde unos pocos inputs controlados son más simples que adoptar una capa de datos.
- **Arquitecturas comprometidas con el estado de React como única fuente de verdad** (por ejemplo, un store Redux inmutable con requisitos de viaje en el tiempo). HX todavía puede renderizar tales datos, pero mantener un modelo reactivo como segunda fuente de verdad anula el propósito.

`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`aplicaciones-recomendadas`,children:`Aplicaciones recomendadas`}),`
`,(0,t.jsx)(n.h2,{id:`buen-encaje`,children:`Buen encaje`}),`
`,(0,t.jsx)(n.p,{children:`HX está orientado a aplicaciones donde los formularios y los datos son el producto:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Herramientas internas empresariales y consolas de administración`}),` — pantallas CRUD, flujos de aprobación, configuración de back-office.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Aplicaciones con muchos formularios`}),` — formularios largos, conjuntos de campos dinámicos y asistentes de varios pasos donde muchos controles leen y escriben un único modelo.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Espacios de trabajo densos en datos`}),` — tablas, filtros, paneles de detalle y editores sobre los mismos objetos; el enlace evita copiar filas entre componentes.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Coordinación entre componentes`}),` — un selector en un panel que actualiza un resumen en otro, o una tabla que se actualiza desde el modelo de un formulario, sin elevar el estado a un padre común.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Paquetes sensibles a las dependencias`}),` — aplicaciones que no pueden permitirse un tiempo de ejecución de CSS-in-JS o una biblioteca de formularios sobre React.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`encaje-más-débil`,children:`Encaje más débil`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Páginas estáticas diminutas`}),` donde unos pocos inputs controlados son más simples que adoptar una capa de datos.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Arquitecturas comprometidas con el estado de React como única fuente de verdad`}),` (por ejemplo, un store Redux inmutable con requisitos de viaje en el tiempo). HX todavía puede renderizar tales datos, pero mantener un modelo reactivo como segunda fuente de verdad anula el propósito.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};