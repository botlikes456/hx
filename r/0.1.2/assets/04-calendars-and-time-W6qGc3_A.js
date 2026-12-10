import{t as e}from"./index-DRm5a2n4.js";var t=e(),n=void 0,r=`## Systèmes de calendrier multiples

Le popup suit \`calendarLocale\` ; le provider de chaque calendrier non grégorien doit d'abord être activé (\`Date*Utils.enable()\`). Ouvrir n'importe quel sélecteur pour voir l'en-tête, les noms de mois et la gestion des ères propres au calendrier. Le champ numérique conserve le \`y/m/d\` grégorien sauf si \`displayFormat\` est une fonction.

<Demo id="calendars"/>

## Date et heure

Les parties temporelles sont détectées à partir de \`displayFormat\`. Les popups ci-dessous ajoutent des colonnes heure / minute / seconde et les raccourcis Début / Midi / Fin ; le second sélecteur s'arrête aux minutes.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`systèmes-de-calendrier-multiples`,children:`Systèmes de calendrier multiples`}),`
`,(0,t.jsxs)(n.p,{children:[`Le popup suit `,(0,t.jsx)(n.code,{children:`calendarLocale`}),` ; le provider de chaque calendrier non grégorien doit d'abord être activé (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Ouvrir n'importe quel sélecteur pour voir l'en-tête, les noms de mois et la gestion des ères propres au calendrier. Le champ numérique conserve le `,(0,t.jsx)(n.code,{children:`y/m/d`}),` grégorien sauf si `,(0,t.jsx)(n.code,{children:`displayFormat`}),` est une fonction.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`date-et-heure`,children:`Date et heure`}),`
`,(0,t.jsxs)(n.p,{children:[`Les parties temporelles sont détectées à partir de `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Les popups ci-dessous ajoutent des colonnes heure / minute / seconde et les raccourcis Début / Midi / Fin ; le second sélecteur s'arrête aux minutes.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};