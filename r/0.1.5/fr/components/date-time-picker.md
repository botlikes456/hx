# DateTimePicker

## Utilisation de base

Sélecteur de date et d'heure avec popup calendaire. Prend en charge plusieurs systèmes de calendrier (grégorien, japonais, minguo, bouddhique, etc.), l'i18n et la navigation au clavier.

`HxWithCheckDateTimePicker` ajoute la validation (voir [WithCheck](/components/with-check)).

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

`calendarLocale` ne prend effet que lorsque le provider correspondant est activé (`DateJapaneseUtils.enable()` enregistre aussi le provider de déplacement). Sans provider, le sélecteur se rabat silencieusement sur le grégorien.

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Chaîne, motif ou fonction de format d'affichage (la fonction reçoit un `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | détecté automatiquement | Quelles parties de date/heure sont disponibles (date, heure ou les deux). La détection lit la chaîne de format ; pour une `displayFormat` fonction, elle se rabat sur le `datetimeValueFormat` global, donc passer `availableParts` explicitement pour les formats fonction avancés |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Valeur par défaut lorsque le modèle est vide |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format de valeur pour la liaison au modèle (se rabat sur le `datetimeValueFormat` global) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Premier jour de la semaine |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Configuration des jours de week-end |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Force une locale ou un calendrier grégorien spécifique |
| `enterToOpenPopup` | `boolean` | `false` | Ouvre le popup avec la touche Entrée |
| `spaceToOpenPopup` | `boolean` | `true` | Ouvre le popup avec la touche Espace |
| `popupPosition` | `'top' \| 'bottom'` | — | Force le popup en dessous / au-dessus du déclencheur au lieu de le détecter automatiquement |
| `popupAlignTo` | `'left' \| 'right'` | — | Force l'alignement horizontal avec le déclencheur ; logique, donc s'inverse en RTL |
| `clearable` | `boolean` | `false` | Affiche le bouton d'effacement |
| `placeholder` | `boolean` | `true` | Affiche le placeholder lorsque vide |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Texte du placeholder |
| `calendarIcon` | `ReactNode` | — | Icône de calendrier personnalisée |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Libellé du bouton « Aujourd'hui » du pied de page ; sélectionne le jour courant en début de journée |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Libellé du bouton « Effacer » |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Libellé du bouton « Confirmer » (affiché quand `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Libellé du raccourci temporel « Début » |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Libellé du raccourci temporel « Midi » |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Libellé du raccourci temporel « Fin » |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` conserve les modifications du popup comme brouillon, validé en cliquant sur un jour ou sur OK ; `'immediate'` synchronise chaque modification avec le modèle immédiatement |
| `zIndex` | `number` | — | z-index du popup |
| `gapToEdge` | `number` | — | Écart minimal entre le popup et le bord de la fenêtre |

La valeur du modèle peut aussi être une instance `Date` ; elle est lue via ses getters d'heure locale. Une valeur impossible à analyser selon `valueFormat` affiche le placeholder, et non la chaîne brute.

## Plage de dates prise en charge

Le sélecteur de date et d'heure fonctionne dans une plage grégorienne fixe du **0001/01/01** au **9999/12/31**. Cette limite s'applique à tous les systèmes de calendrier.

### Bornes globales

| Borne | Date grégorienne | Comportement |
|----------|---------------|----------|
| Borne inférieure | 0001/01/01 | L'époque apr. J.-C. L'an 1 n'a pas d'année précédente. Janvier de l'an 1 n'a pas de mois précédent. Il n'existe pas d'an 0 (1 av. J.-C. → 1 apr. J.-C.). |
| Borne supérieure | 9999/12/31 | La date maximale représentable. L'an 9999 n'a pas d'année suivante. Décembre de l'an 9999 n'a pas de mois suivant. |

Lorsque l'une des bornes est atteinte, les **boutons de navigation vers l'année précédente/suivante et le mois précédent/suivant correspondants sont désactivés** dans l'en-tête du popup.

### Calendriers non grégoriens

Les calendriers non grégoriens projettent leurs bornes de navigation sur la même époque grégorienne (0001/01/01) et la même limite supérieure (9999/12/31), exprimées dans leurs propres termes calendaires. Chaque calendrier implémente des seuils précis au niveau du jour, en tenant compte des fenêtres de mois partiels aux bornes :

| Calendrier | Borne inférieure (date calendaire) | Borne supérieure (date calendaire) |
|----------|---------------------------|---------------------------|
| Grégorien | 0001/01/01 | 9999/12/31 |
| Japonais | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Bouddhique | 544/01/03 | 10542/12/31 |
| Hébreu | 3761/04/18 | 13760/02/28 |
| Islamique (tabulaire) | −640/05/20 | 9666/03/30 |
| Islamique (civil) | −640/05/18 | 9666/04/02 |
| Islamique (Umalqura) | −640/05/18 | 9666/04/02 |
| Persan | −621/10/11 | 9378/10/10 |
| Copte | −284/05/08 | 9716/02/21 |
| Éthiopien | 5493/05/08 | 9992/02/21 |
| Indien (Saka) | −78/10/11 | 9921/10/10 |

> **Pourquoi ces trois calendriers commencent au 01/03 :** les calendriers japonais, minguo et bouddhique utilisaient le calendrier julien avant la réforme grégorienne de 1582. Les années bissextiles supplémentaires du calendrier julien ont accumulé un décalage de +12 jours, et la réforme de 1582 a retiré 10 jours, laissant un décalage net de +2 jours à l'époque. Ainsi les jours calendaires 01/01–02 correspondent aux 12/30–31 av. J.-C. grégoriens (ramenés à l'époque apr. J.-C.), et **01/03** est le premier jour qui correspond au 0001/01/01 grégorien.

> **Remarque :** les variantes du calendrier islamique (tabulaire, civil, Umalqura) implémentent les **opérations de déplacement** d'année/mois (`moveYear`/`moveMonth`) via la superclasse partagée `DateMoveAnyMonthsProvider` (le même mécanisme de 12 mois que l'indien et le persan), ainsi que les panneaux des mois et des années via le squelette de panneau partagé.

### Comportement d'analyse et de saisie de format

L'analyse des dates et les composants de saisie de format traitent les bornes de plage différemment du sélecteur :

| Couche | Validation de plage |
|-------|-----------------|
| `DateParseUtils.parseValue` | Aucune validation sémantique. Accepte toute valeur de chiffres (par exemple le mois `"61"` est accepté). Valide uniquement la structure de la chaîne (correspondance des séparateurs, caractères de fin). |
| `DateParseUtils.fromParsed` / `toParsed` | Borne l'année à `[0, 9999]`, les autres parties à `[0, 99]`. Ne valide pas mois ≤ 12 ni jour ≤ 31. |
| `HxFormatInput` (datetime) | Validation structurelle uniquement : nombre de chiffres par champ (année=4, autres=2) et positions des séparateurs. Il n'y a **aucune validation de plage** — `2024/13/40` est accepté et écrit tel quel. |
| Nombres négatifs | Non pris en charge. `-` est traité comme séparateur de date, jamais comme signe. |

### Repli vers la saisie de format

Lorsque le format d'affichage n'inclut pas une date complète (`y`/`m`/`d` tous présents — par exemple un format heure seule ou année-mois), aucun popup calendaire ne peut être affiché. Au lieu de lever une erreur, le sélecteur se dégrade en un simple `HxFormatInput`. Il s'agit d'un indicateur souple de mauvaise configuration plutôt que d'un mode fonctionnel heure seule.

Le motif de repli dépend de la forme de `displayFormat` :

- Une chaîne commençant par `@d` est utilisée telle quelle comme motif de saisie.
- Une chaîne dayjs ou une fonction est reconstruite à partir de ses parties détectées, restreintes à `availableParts` lorsqu'il est fourni ; sinon la valeur par défaut commune (`y/m/dTh:n:s`) est utilisée.

Le repli se déclenche aussi pour des parties temporelles incohérentes (`hasSecond && !hasMinute && !hasHour`, ou `hasMinute && !hasHour`). Utiliser un format d'affichage de date complète (ou définir `availableParts` explicitement pour les formes dayjs/fonction) pour obtenir le popup calendaire.

## Systèmes de calendrier

Le sélecteur de date et d'heure prend en charge plusieurs systèmes de calendrier via la prop `calendarLocale`. Activer d'abord le provider (`Date*Utils.enable()`) ; le désactiver supprime le mappage.

- **Grégorien** (par défaut) — `calendarLocale="gregory"` ou omis
- **Impérial japonais** — `calendarLocale="ja-JP"` (basé sur les ères : Reiwa, Heisei, Showa, etc.). Le champ de saisie affiche le `y/m/d` grégorien numérique pour un motif `@d` ; le texte d'ère apparaît dans l'en-tête du popup et dans la sortie `formatted()`. Utiliser une fonction de format d'affichage si la saisie doit montrer l'ère.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taïwan)
- **Bouddhique (B.E.)** — `calendarLocale="th"` (Thaïlande)
- **Chinois** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (pas `zh-TW`)
- **Coréen** — `calendarLocale="ko-KR"` / `ko` (le provider accepte la locale mais utilise le calendrier grégorien)
- **Copte** — `calendarLocale="ar-EG"` (Égypte, Anno Martyrum)
- **Éthiopien** — `calendarLocale="am-ET"` ou `"ti-ET"` (Éthiopie/Érythrée, ère de l'Incarnation)
- **Hébreu** — `calendarLocale="he-IL"` (Israël)
- **Islamique (tabulaire)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islamique (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islamique (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persan** — `calendarLocale="fa-IR"` (Iran ; les panneaux des mois et des années affichent les mois persans avec les marqueurs de borne av. J.-C./10k)
- **Indien (Saka)** — `calendarLocale="hi-IN"` (Inde ; les panneaux des mois et des années affichent les mois Saka avec les marqueurs de borne av. J.-C./10k)

Voir [Utilitaires de localisation des dates](/components/utilities#date-localization) pour le mappage complet des calendriers.

### Habitudes des locales grégoriennes

Les locales qui se résolvent sur le calendrier grégorien suivent néanmoins leurs propres habitudes linguistiques pour l'en-tête des semaines, les noms des jours et l'ordre des dates du popup. Le début de semaine suit les données hebdomadaires ICU (`Intl.Locale.getWeekInfo`) :

| Locale | Écriture | Début de semaine | Remarques |
|--------|--------|-----------|-------|
| `vi-VN` (vietnamien) | latin | lundi (Thứ 2) | Les en-têtes de jours utilisent des libellés étroits |
| `ms-MY` (malais) | latin | lundi (Isnin) | |
| `id-ID` (indonésien) | latin | dimanche (Minggu) | |
| `lo-LA` (lao) | lao | dimanche | Le Laos utilise officiellement le calendrier bouddhique (ພ.ສ.), mais le provider bouddhique ne couvre que `th-*`, donc `lo-LA` se résout sur le grégorien |
| `my-MM` (birman) | birman | dimanche (တနင်္ဂနွေ) | Le Myanmar utilise officiellement le calendrier birman, mais aucun provider ne le couvre, donc `my-MM` se résout sur le grégorien |
| `mn-MN` (mongol) | cyrillique | lundi (Даваа) | |
| `de-DE` (allemand) | latin | lundi (Montag) | Jours ordinaux avec point (10. Juni) |
| `nl-NL` (néerlandais) | latin | lundi (maandag) | Noms de mois en minuscules |
| `fr-FR` (français) | latin | lundi (lundi) | Libellés de jours étroits (L, M, M, J, V, S, D) |
| `ru-RU` (russe) | cyrillique | lundi (понедельник) | Mois au génitif ; année marquée par « г. » |
| `es-ES` (espagnol) | latin | lundi (lunes) | Connecteur « de » (10 de junio de 2025) |
| `pt-BR` (portugais brésilien) | latin | dimanche (domingo) | Noms de mois en minuscules |
| `it-IT` (italien) | latin | lundi (lunedì) | Noms de mois en minuscules |
| `tr-TR` (turc) | latin | lundi (Pazartesi) | Ordre date d'abord avec jour final (10 Haziran 2025 Salı) |
| `pl-PL` (polonais) | latin | lundi (poniedziałek) | Mois au génitif ; libellés de jours étroits (p, w, ś, c, p, s, n) |
| `uk-UA` (ukrainien) | cyrillique | lundi (понеділок) | Mois au génitif ; année marquée par « р. » |
| `en-US` (anglais, É.-U.) | latin | dimanche | Ordre mois d'abord (June 10, 2025) |
| `en-GB` (anglais, R.-U.) | latin | lundi | Ordre jour d'abord (10 June 2025) |

### Panneaux calendaires

Les panneaux des mois et des années du popup reposent sur un squelette partagé de parcours et de réancrage (`DateLocaleNotGregorianHelper`) ; les calendriers grégorien et julien (japonais, minguo, bouddhique) ajoutent la gestion du mois court de 1582/10 via `DateLocaleGregorianAndJulianHelper`.

- **Japonais** — panneaux complets des années et des mois ; les mois sont basés sur les ères, donc un mois affiche l'ère de son premier jour lorsqu'elle diffère de celle du mois précédent (janvier affiche toujours l'ère de l'année) ainsi que les noms d'ères supplémentaires apparaissant dans le mois — par exemple 1989/01 (Shōwa→Heisei le 7) et 1926/12 (Taishō→Shōwa le 25). Le panneau des années travaille sur l'année séquentielle (= année grégorienne, avec corrections de borne pré-réforme) et propage l'ère d'une année à l'autre ; les seules années à trois ères sont 1387 (元中/至徳/嘉慶) et 749 (天平/天平感宝/天平勝宝), toutes deux chevauchant des ères Nanboku-chō, traitées explicitement. Le seul mois à trois ères est 1387/8 ; le mois court de 1582/10 (21 jours, jours 5-14 sautés) est géré via le helper grégorien-et-julien partagé.
- **Minguo / bouddhique** — panneaux complets des années et des mois, y compris la borne d'ère (Minguo −1 ↔ 1), le franchissement de la réforme de 1582 et les limites du calendrier.
- **Indien (Saka)** — panneaux complets des années et des mois ; les bornes du calendrier Saka [−78, 9921] laissent des années partielles aux deux extrémités, donc les mois 1-9 de −78 sont marqués `bc` et les mois 11-12 de 9921 sont marqués `y10k`.
- **Persan** — panneaux complets des années et des mois ; les bornes persanes [−621, 9378] laissent des années partielles aux deux extrémités, donc les mois 1-9 de −621 sont marqués `bc` et les mois 11-12 de 9378 sont marqués `y10k`.
- **Islamique (tabulaire / civil / Umalqura)** — panneaux complets des années et des mois ; les bornes islamiques [−640, 9666] laissent des années partielles aux deux extrémités, donc les mois 1-4 de −640 sont marqués `bc` et les mois 5-12 de 9666 sont marqués `y10k`. Le panneau des années parcourt 353 jours par année calendaire (les années islamiques font 354/355 jours) et revient à Muharram 1 via le mois d'atterrissage ; à la borne inférieure, sa première cellule s'ancre à −640/1/1 (8/17 av. J.-C. grégorien), avant les premiers jours représentables du calendrier — attendu, comme l'ancrage persan −621/1/1.
- **Copte / éthiopien** — panneaux complets des années et des mois ; le panneau des mois affiche **13 cellules de mois** (12 mois de 30 jours plus le mois intercalaire de 5/6 jours). Les bornes coptes [−284, 9716] laissent des années partielles aux deux extrémités, donc les mois 1-4 de −284 sont marqués `bc` et les mois 3-13 de 9716 sont marqués `y10k` ; les bornes éthiopiennes (B.I. 5493–5500, A.I. 1–9992) marquent de même les mois 1-4 de 5493 `bc` et les mois 3-13 de 9992 `y10k`.

- **Hébreu** — panneaux complets des années et des mois ; les bornes hébraïques [3761, 13760] laissent des années partielles aux deux extrémités, donc les mois 1-3 de 3761 sont marqués `bc` et les mois 3-12 de 13760 sont marqués `y10k`. Les mois sont numérotés dans la séquence civile commençant à Tishrei ; lors d'une année bissextile, Adar est divisé en Adar I / Adar II et la grille ajoute un 13e mois (Elul). Le panneau des années parcourt 353 jours par année calendaire et corrige l'année de façon itérative (les années hébraïques font 353/354/355 jours, les années bissextiles 383/384/385), avançant de 355 jours par an avec un saut de mois bissextil.

Chaque cellule du panneau des années contient le **premier jour de son année calendaire** au sens ICU ; aux bords du calendrier, la date de la cellule peut sortir de la plage grégorienne [0001, 9999] (par exemple Minguo −1911/1/1 et Saka −78/1/1 s'ancrent en 1 av. J.-C.) — c'est attendu. Cliquer sur une cellule applique le décalage d'année de la cellule à la date d'état et n'utilise jamais directement la date de la cellule.

### Affichage des ères et détection des mois multi-ères

Avec le **calendrier japonais** (`ja-JP`), un même mois calendaire peut couvrir deux ères. Cela se produit lorsqu'une transition d'ère japonaise tombe dans un mois grégorien, par exemple 1912/07 (Meiji→Taishō le 30), 1989/01 (Shōwa→Heisei le 8), 2019/05 (Heisei→Reiwa le 1), ou la transition `至徳`/`嘉慶` en août 1387.

Les méthodes `yearHeaderLabel`, `monthHeaderLabel` et `eraOfDays` de `HxDateTimePickerStateRef` délèguent à `DateLocaleUtils`, qui achemine les appels non grégoriens vers le plugin `DateLocaleNotGregorianProvider` correspondant (par exemple `DateJapaneseUtils` pour le japonais). L'implémentation `eraOfDays` du plugin :

1. Vérifie si le premier et le dernier jour du mois affiché appartiennent à des ères différentes via `DateLocaleFormatUtils.formatDateInNumeric()`.
2. S'ils diffèrent, effectue une **recherche binaire** sur les jours du mois pour trouver le jour exact de transition d'ère.
3. La recherche binaire fonctionne en vérifiant de façon répétée l'ère du jour médian :
   - Si le point médian est encore dans la première ère, chercher dans la moitié droite.
   - Si le point médian est dans la nouvelle ère, l'enregistrer comme borne candidate et chercher dans la moitié gauche.
4. Une fois trouvé, le jour de transition est marqué avec le libellé de la nouvelle ère dans une `Map<Date, string>`.

Un cas spécial codé en dur couvre la transition `至徳`/`嘉慶` en août 1387, où la détection d'ère de l'API Intl produit des résultats ambigus.

## Limites et exports

- Il n'existe aucune prop de date `min` / `max` ni de prop `step` temporelle. Les seules bornes sont la plage grégorienne fixe 0001–9999 ; les champs temporels acceptent tout entier autorisé par `@iu23z` / `@iu59z` / `@iu59z`.
- Le panneau des années affiche 25 ans par page.
- La largeur du popup n'est **pas** forcée à celle du déclencheur (`sameWidthAtMinimum: false`).
- Helpers exportés : `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` et les types de props du popup. (Les types d'état du popup sont internes et ne sont pas réexportés par le barrel du paquet.)

## Référence d'état interne

`useHxDateTimePickerPopupStateRef` est le hook central de gestion d'état du popup du sélecteur de date et d'heure. Il expose :

| Méthode | Description |
|--------|-------------|
| `modelValue()` | Obtient la valeur depuis le modèle (ou `null`/`undefined` si vide) |
| `stateValue()` | Obtient la valeur d'état interne (résolue ; peut différer du modèle après navigation) |
| `formatted()` | Obtient les libellés formatés (ère, année, mois, jour, jours de semaine) |
| `yearHeaderLabel(era, year)` | Obtient le libellé d'année pour l'en-tête |
| `monthHeaderLabel(era, year, month)` | Obtient le libellé de mois pour l'en-tête |
| `eraOfDays(days)` | Obtient les libellés d'ère par jour (pour l'affichage des mois multi-ères) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Vérifie les bornes de navigation du calendrier par rapport au mois affiché |
| `currentDatePanel()` | Obtient le panneau courant (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Change de panneau de date |
| `gregorian()` | Vérifie si le mode grégorien est actif |
| `language()` | Obtient le code de langue courant |
| `weekdays()` | Calcule les libellés des jours de semaine pour la grille |
| `days(weekdays)` | Calcule les cellules de jour pour la grille calendaire |
| `months()` | Calcule les cellules de mois pour le panneau des mois |
| `years()` | Calcule les cellules d'année pour le panneau des années |
| `changeYear(yearOffset, applyToModel)` | Navigue par décalage d'année |
| `changeMonth(monthOffset, applyToModel)` | Navigue par décalage de mois |
| `changeDayTo(year, month, day, applyToModel, force)` | Sélectionne un jour précis ; `force` valide même en mode de synchronisation `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Définit les champs temporels |
| `syncValueImmediate()` | Indique si `valueSyncMode` vaut `'immediate'` |
| `syncToModel()` | Valide l'état courant dans le modèle |
| `clearModelValue()` | Efface la valeur du modèle |
| `clearState()` | Efface tout l'état en cache ; le prochain accès relit depuis le modèle |

## Système d'événements interne

Le sélecteur utilise `EventEmitter` pour la communication déclencheur-popup :

| Événement | Description |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Valeur sélectionnée dans le panneau |
| `EvtHxDateTimePicker_ValueClear` | Valeur effacée |
| `EvtHxDateTimePicker_ClosePopup` | Fermeture du popup demandée |
| `EvtHxDateTimePicker_GetPicker` | Obtient le nœud DOM du sélecteur |
| `EvtHxDateTimePicker_SwitchDatePanel` | Change entre les panneaux jours / mois / années |
| `EvtHxDateTimePicker_DaySelected` | Une cellule de jour a été sélectionnée |
| `EvtHxDateTimePicker_MonthSelected` | Une cellule de mois a été sélectionnée |
| `EvtHxDateTimePicker_MonthMoved` | Navigation par mois demandée |
| `EvtHxDateTimePicker_YearSelected` | Une cellule d'année a été sélectionnée |
| `EvtHxDateTimePicker_YearMoved` | Navigation par année demandée |
| `EvtHxDateTimePicker_ArrowKey` | Touche fléchée enfoncée |
| `EvtHxDateTimePicker_SelectHovered` | Sélectionne la cellule actuellement survolée |
| `EvtHxDateTimePicker_HoverChange` | Le surlignage de survol s'est déplacé |

## Ligne de saisie de l'heure

Lorsque le motif comporte une partie temporelle, le popup affiche une ligne de saisie de l'heure entre le panneau des jours et le pied de page : des champs de saisie entiers pour les champs temporels inclus dans le format d'affichage (`h` heure, `n` minute, `s` seconde — par exemple `:h`, `:hn` ou `:hns` ; heure/minute/seconde utilisent `@iu23z` / `@iu59z` / `@iu59z`), reliés par des deux-points statiques et stylés comme un seul contrôle, plus trois raccourcis temporels : **Début** (`00:00:00`), **Midi** (`12:00:00`) et **Fin** (`23:59:59`).

- Taper le second chiffre d'un champ avance automatiquement le focus vers le champ suivant
- Les chiffres hors plage (par exemple `66` pour les minutes) sont rejetés par le kit d'entiers et n'avancent jamais
- Un champ vidé affiche `00` à la perte de focus
- Les boutons de raccourci ne remplissent que les champs présents dans le format d'affichage ; les champs absents conservent leur valeur de modèle

## Synchronisation des valeurs

Par défaut (`valueSyncMode: 'default'`), les modifications du popup sont un **brouillon** : choisir un jour, naviguer dans les années/mois, le bouton aujourd'hui et les modifications d'heure ne mettent à jour que l'état du panneau.

- Avec une partie temporelle, seul le bouton **OK** valide toute la valeur du panneau et ferme le popup ; cliquer sur un jour met à jour le brouillon.
- Sans partie temporelle, cliquer sur un jour valide immédiatement et ferme le popup.
- Avec `valueSyncMode: 'immediate'`, chaque modification se synchronise immédiatement avec le modèle, et le bouton OK n'est pas affiché.

Le bouton **Effacer** vide le modèle et ferme le popup — l'effacement est une action terminale, donc le brouillon ne peut plus être validé ensuite.

## Navigation au clavier

Le popup est entièrement utilisable au clavier. Tant qu'il est ouvert, le vrai focus se déplace vers le conteneur du popup et la cellule courante de la grille est un surlignage visuel (même principe que les options du sélecteur) ; les flèches déplacent le surlignage, et Entrée/Espace sélectionnent la cellule surlignée. Le survol à la souris pilote le même surlignage, si bien que l'élément sous la souris et la cible clavier restent toujours synchronisés.

- **Entrée** — Ouvre le popup (quand `enterToOpenPopup` est défini) ; une fois ouvert, sélectionne la cellule de grille surlignée
- **Espace** — Ouvre le popup (quand `spaceToOpenPopup` est défini, valeur par défaut) ; une fois ouvert, sélectionne la cellule de grille surlignée
- **Flèche haut / bas** sur le déclencheur — Ouvre directement le popup
- **Suppr / Retour arrière (Mac)** sur le déclencheur — Efface la valeur quand `clearable`
- **Changement de panneau** — Les libellés d'en-tête mois/année changent le panneau de la grille ; sélectionner un mois (Entrée/Espace/clic) revient au panneau des jours, sélectionner une année au panneau des mois, le surlignage étant repointer vers la cellule d'état du nouveau panneau
- **Échap** — Ferme le popup, le focus revient au champ de saisie
- **Touches fléchées** — Déplacent le surlignage dans la grille jours/mois/années (±1 cellule à gauche/droite, ±1 ligne en haut/bas ; la première colonne à gauche passe à la ligne précédente, la dernière colonne à droite à la ligne suivante ; les cellules av. J.-C./y10k sont sautées ; le 12e mois vers le bas mène au 13e mois)
- **Première ligne vers le haut** — Quitte la grille vers le libellé mois/année de l'en-tête ; **dernière ligne vers le bas** — entre dans le premier champ de saisie temporel (lorsqu'une partie temporelle existe) ou le bouton Aujourd'hui
- **Tab / Maj+Tab** — Parcourent les blocs du panneau (en-tête → grille → ligne temporelle → pied de page) et leur intérieur ; le Tab en fin de pied de page sort naturellement du popup (comme le filtre du sélecteur), le Maj+Tab en début d'en-tête revient au champ de saisie
- **Champs temporels** — Taper des chiffres (avance automatique dans les champs minute/seconde lorsque le format les inclut, sinon vers le bouton rapide de début de journée) ; au curseur 0, la flèche gauche va au champ précédent, à la fin, la flèche droite va au champ suivant ou au bouton rapide

## Configuration globale

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Options de configuration disponibles :

| Option | Type | Par défaut | Description |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format de valeur par défaut |
| `clearable` | `boolean` | `false` | Affiche le bouton d'effacement |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Premier jour de la semaine |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Jours de week-end |
| `forceGregorian` | `boolean` | `true` | Quand `true`, omettre `calendarLocale` force le grégorien et ignore la langue de l'application. Mettre à `false` pour suivre le calendrier de la langue du contexte |
| `enterToOpenPopup` | `boolean` | `false` | Ouvre le popup avec Entrée |
| `spaceToOpenPopup` | `boolean` | `true` | Ouvre le popup avec Espace |
| `zIndex` | `number` | — | Base du z-index du popup |
| `gapToEdge` | `number` | — | Écart du popup au bord de la fenêtre |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Clé i18n du placeholder |
| `placeholder` | `boolean` | `true` | Affiche le placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Clé i18n du bouton « Aujourd'hui » |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Clé i18n du bouton « Effacer » |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Clé i18n du bouton « Confirmer » |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Indique si les modifications se synchronisent immédiatement avec le modèle |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Libellés des raccourcis temporels |

## Calendrier japonais multi-ères : détail de la recherche binaire

Le calendrier japonais peut comporter des transitions d'ère en milieu de mois. Lors de l'affichage d'une vue mensuelle dans le popup calendaire avec `calendarLocale="ja-JP"`, la méthode `eraOfDays` du ref d'état délègue à `DateLocaleUtils.eraOfDays()`, qui achemine vers `DateJapaneseUtils.eraOfDays()` — l'implémentation du plugin japonais `DateLocaleNotGregorianProvider` — pour détecter les mois multi-ères et localiser le jour de transition.

L'algorithme fonctionne comme suit :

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

Une surcharge codée en dur gère la transition `至徳`/`嘉慶` en août 1387 (calendrier julien), où `Intl.DateTimeFormat` peut produire des libellés d'ère incohérents.

## Événements DOM natifs

Le champ déclencheur et le popup transmettent la plupart des événements DOM standard. Couramment utilisés : `onFocus`, `onBlur`. Les changements de valeur sont gérés automatiquement via la liaison `$model`/`$field`.

## État désactivé

## Avec validation

La validation s'exécute au changement. Choisir une date, puis l'effacer avec le bouton ×.

## Systèmes de calendrier multiples

Le popup suit `calendarLocale` ; le provider de chaque calendrier non grégorien doit d'abord être activé (`Date*Utils.enable()`). Ouvrir n'importe quel sélecteur pour voir l'en-tête, les noms de mois et la gestion des ères propres au calendrier. Le champ numérique conserve le `y/m/d` grégorien sauf si `displayFormat` est une fonction.

## Date et heure

Les parties temporelles sont détectées à partir de `displayFormat`. Les popups ci-dessous ajoutent des colonnes heure / minute / seconde et les raccourcis Début / Midi / Fin ; le second sélecteur s'arrête aux minutes.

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
