import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Ширина столбцов

Каждый столбец задаёт \`width\`, а таблица не задаёт вовсе: ширина таблицы равна сумме ширин столбцов (48 + 90 + 140 + 160 + 80 = 518), и таблица не растягивается на контейнер.

<Demo id="advanced"/>

## Фиксированная ширина таблицы

Те же столбцы, но сама таблица задаёт \`width: 700px\`. Заданные ширины становятся минимальными: оставшиеся 180px делятся поровну между четырьмя столбцами данных (по +45 каждый), а столбец с индексом строки остаётся ограниченным 48px.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`ширина-столбцов`,children:`Ширина столбцов`}),`
`,(0,t.jsxs)(n.p,{children:[`Каждый столбец задаёт `,(0,t.jsx)(n.code,{children:`width`}),`, а таблица не задаёт вовсе: ширина таблицы равна сумме ширин столбцов (48 + 90 + 140 + 160 + 80 = 518), и таблица не растягивается на контейнер.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`фиксированная-ширина-таблицы`,children:`Фиксированная ширина таблицы`}),`
`,(0,t.jsxs)(n.p,{children:[`Те же столбцы, но сама таблица задаёт `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Заданные ширины становятся минимальными: оставшиеся 180px делятся поровну между четырьмя столбцами данных (по +45 каждый), а столбец с индексом строки остаётся ограниченным 48px.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};