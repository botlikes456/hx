# Et si les données étaient l'état, les pages un DSL, et toute la stack pensée pour l'IA ?

*Plus de copies useState. Plus de synchronisation useEffect. Plus de plomberie useRef. Juste des modèles réactifs, une liaison automatique, un DSL de page — et un vocabulaire que les agents IA savent lire.*

*Également publié sur [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Les bibliothèques de composants React sont déjà nombreuses. Certaines sont magnifiquement conçues, d'autres comptent des centaines de composants, d'autres encore fournissent toutes les primitives d'accessibilité imaginables. En ajouter une nouvelle demande une meilleure raison que « celles qui existent ne correspondaient pas à nos goûts ».

La réponse de HX à cette question : **les données sont l'état, et une page est un DSL.** Elle n'existe que pour une raison — **la plupart des bibliothèques de composants React laissent la partie difficile à l'application.**

Elles vous donnent un bouton, un champ, un tableau et une boîte de dialogue. Ensuite, l'application doit décider où vivent les données, comment un champ de formulaire y parvient, comment un message de validation atteint le champ, comment un bouton désactivé sait que le formulaire est invalide, comment un tableau et un formulaire restent synchronisés, et comment éviter que tout cela ne devienne un tas de hooks `useState`, `onChange` et `useEffect`. Ce code de colle est là où les applications React d'entreprise passent leur temps — et où vivent la plupart de leurs bugs.

HX prend position sur cette question au lieu de la laisser ouverte. Ce n'est pas qu'un ensemble de widgets ; c'est une petite stack de quatre idées liées :

1. **Modèle réactif** — une couche de données indépendante du framework, avec des événements de changement adressés par chemin.
2. **Liaison automatique** — les composants lisent et écrivent le modèle via `$model` et `$field`.
3. **React sans état** — l'état métier vit dans le modèle, pas dans les composants.
4. **DSLiliser** — une page entière peut être décrite comme un arbre de données lisible.

Ces quatre idées sont la raison d'être de la bibliothèque. Tout le reste en découle — y compris la couche orientée IA : comme une page est un arbre de données doté d'un vocabulaire livré et testé, un humain ou un agent peut le générer et le valider selon le même contrat. Elles changent aussi la répartition du travail en entreprise : un designer ou un analyste métier peut décrire une page dans le même arbre qu'un programmeur approfondit ensuite sur place, sans réécriture.

## Le problème du code de colle

Voici le formulaire React typique — le schéma que chaque développeur React a écrit une centaine de fois :

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Ça commence petit. Puis on ajoute une bibliothèque de formulaires pour la validation, un store partagé pour synchroniser deux panneaux, un état dérivé ou un `useEffect` pour désactiver un bouton lorsqu'un champ est vide, une copie des lignes pour le tableau, et une action de réinitialisation qui doit se souvenir de chaque champ. Chaque copie de l'état est un endroit de plus où la valeur peut dériver.

Rien de tout cela n'est une critique de React. Le modèle des composants contrôlés est simple et prévisible. Mais cela signifie que chaque bibliothèque de composants construite par-dessus doit renvoyer le même problème de câblage à l'application.

HX le résout dans la couche de données.

## 01 — Modèle réactif

`@hxbl/data` est un modèle réactif basé sur un proxy, avec des **événements de changement adressés par chemin**. Vous créez un objet simple, l'enveloppez avec `reactive()`, puis le modifiez comme du JavaScript ordinaire :

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

L'événement porte le chemin (`customer.name` ou `items.[0].quantity`), l'ancienne et la nouvelle valeur. Les jokers fonctionnent aussi : `customer.*` surveille tout un sous-arbre, `*` surveille tout. Les tableaux sont réactifs également, donc `push`, `splice`, `sort` et leurs amis émettent des changements.

Aucun état React n'intervient à ce niveau. Le modèle est un store mutable que l'on peut lire de manière synchrone depuis n'importe où — un gestionnaire d'événement, une fonction de validation, un service, un test — sans demander sa valeur courante à React.

## 02 — Liaison automatique

Les composants se lient directement à ce modèle :

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Pas de paire `value` / `onChange` à écrire. La saisie dans le champ écrit à travers le proxy, et chaque composant abonné à ce chemin se met à jour — qu'il se trouve à côté du champ, dans un autre onglet, dans une cellule de tableau ou dans une barre d'outils qui en dépend. Aucun contexte partagé, bus d'événements ou nouveau rendu du parent n'est nécessaire ; la synchronisation entre composants découle du système d'événements du modèle.

`$model` **s'hérite aussi dans l'arbre**. Définissez-le une fois sur un conteneur et les descendants n'ont plus besoin que de `$field` :

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Les états réactifs font partie de la même histoire de liaison. `$visible`, `$disabled` et `$readonly` acceptent un booléen, une fonction, ou un moniteur `{on, handle}` qui se réévalue lorsque le chemin surveillé change. Un bouton peut dépendre du fait que `customer.name` soit non vide ; un champ peut devenir en lecture seule lorsque `order.locked` bascule. La validation se déclare avec `$check` et s'exécute via le même modèle réactif.

Le résultat est un modèle, un style de liaison, et aucune couche de câblage entre les deux.

## 03 — React sans état

C'est l'idée que les gens comprennent généralement mal, il vaut donc la peine d'être précis : **les données sont l'état.**

« React sans état » ne signifie pas qu'une application React n'a aucun état. Cela signifie que **l'état métier ne vit pas dans l'état des composants**. Le modèle en est propriétaire. Les composants sont de petits moteurs de rendu qui s'abonnent aux chemins qu'ils affichent et écrivent dans ceux qu'ils modifient. Un `useState` React est réservé aux préoccupations purement visuelles, comme un popup ouvert ou une ligne survolée.

Cela a des conséquences pratiques :

- Un formulaire ne détient pas de copie de l'enregistrement en cours d'édition.
- Un tableau ne détient pas de copie des lignes qu'il affiche.
- Une barre d'outils n'a pas besoin de props transmises sur quatre niveaux juste pour savoir si le formulaire est valide.
- La réinitialisation est une mutation du modèle, pas un tour dans l'état local de chaque composant.

La bibliothèque utilise toujours React normalement : ce sont des composants React 18/19 ordinaires, rendus par React, avec des hooks et des contextes là où l'implémentation en a besoin. La différence réside dans l'emplacement de la source de vérité. Le modèle de rendu de React est inchangé ; les composants s'abonnent explicitement aux chemins et ne se mettent à jour que lorsque les chemins qui les concernent changent.

Cela rend aussi la logique facile à tester. Vous pouvez modifier le modèle, appeler un validateur et vérifier le résultat sans monter d'arbre de composants.

## 04 — DSLiliser

Si les données sont l'état, la question suivante est naturelle : pourquoi la page elle-même devrait-elle être du JSX câblé à la main ?

HX livre un second paquet, `@hxbl/page`, qui décrit une page comme un **arbre lisible de données simples**. Une page ressemble à la page :

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Les mêmes noms que vous connaissez déjà dans la bibliothèque de composants — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — fonctionnent au niveau de l'arbre. Les constructeurs renvoient des objets simples et ne rendent jamais rien eux-mêmes. Le runtime valide l'arbre et le rend via les mêmes vrais composants `@hxbl/components`.

« DSLiliser » est le verbe que nous employons pour cela : transformer une page en une description lisible et sérialisable. C'est toujours du TypeScript, toujours vérifié par le compilateur, toujours React sous le capot — mais la couche de composition est faite de données.

Pourquoi est-ce important ?

- **La page se lit comme le résultat.** Mise en page, champs, tableaux et actions sont visibles dans un seul arbre indenté au lieu d'être éparpillés dans des fichiers de composants.
- **La page entière partage un modèle.** Liaison, validation, états réactifs et actions héritent de la racine.
- **Elle est inspectable en tant que données.** Comme l'arbre est constitué d'objets simples, les outils peuvent le parcourir, le valider ou le générer.
- **Elle est conçue pour être lue par des outils.** Comme l'arbre est de simples données, il peut être inspecté, validé, sérialisé ou généré — y compris par un agent IA. La section suivante explique comment.

Nous ne prétendons pas que chaque application doit écrire ses pages sous forme d'arbres. `@hxbl/components` reste une bibliothèque de composants React normale, et le DSL dispose d'une échappatoire (`hxc` / `rc`) pour n'importe quel composant React ou balise native. Mais pour les pages d'entreprise riches en formulaires et en tableaux, décrire la page comme des données retire une couche de colle supplémentaire.

## Du designer ou de l'analyste métier à la production, sans réécriture

L'une des passations les plus coûteuses dans une équipe logicielle d'entreprise se produit entre les personnes qui comprennent la page métier et celles qui l'implémentent.

Un analyste métier ou un designer sait ce que doit contenir l'écran de commande : quels champs vont ensemble, lesquels sont en lecture seule après soumission, comment le tableau se place sous le formulaire, quelle action ouvre une boîte de confirmation, quel message de validation apparaît lorsque le nom du client est trop court. Ils l'expriment dans un ticket, une maquette Figma, un tableur ou une réunion. Un développeur le traduit ensuite en React : arbre de composants, état, gestionnaires, validation, superpositions. Les exigences changent, la maquette change, le ticket est mis à jour — et l'implémentation React est traduite à nouveau. Chaque étape de traduction perd des détails, et les personnes qui se soucient des règles métier ne peuvent pas lire le code où ces règles vivent.

HX change le médium de cette passation.

Parce qu'une page est un arbre simple de nœuds documentés, un designer ou un analyste métier peut la décrire directement — à la main, en éditant un artefact JSON de conception, ou avec un assistant IA lisant le vocabulaire livré. Ils travaillent avec les mêmes concepts que l'implémentation utilise : `flex.vertical`, `grid.c12`, `input` avec `$label`, `table` avec ses définitions de colonnes, un `button` dont `$events` ouvre une boîte de dialogue. Le résultat n'est pas une maquette à réécrire plus tard. C'est une description de page lisible qui exprime déjà la structure, les libellés, la mise en page et l'intention d'interaction.

Le programmeur reprend ensuite le même arbre et l'approfondit sur place :

- lier un `$model` racine et ajouter les chemins `$field` ;
- ajouter la validation `$check`, les règles `$visible` / `$disabled` / `$readonly` et les moniteurs `$change` ;
- attacher de vrais gestionnaires d'événements via `$events` et l'API `context` (`overlay`, `checks`, `language`, `theme`) ;
- remplacer les options d'exemple par des sources dynamiques, brancher la pagination, relier superpositions et toasts ;
- ajouter des échappatoires `hxc` / `rc` lorsqu'un composant React personnalisé est nécessaire.

Rien n'est jeté entre les deux étapes. Le diff entre « la description de l'analyste » et « la page de production » est la logique métier elle-même — liaisons, validation, gestionnaires, données — et non une réécriture d'un artefact visuel vers un autre modèle de programmation. Un designer peut toujours lire l'arbre une fois le programmeur terminé. Un analyste peut vérifier si la règle demandée se trouve bien là où il l'entendait. Quand les exigences changent, la modification a lieu à un seul endroit lisible, et `validatePage(tree)` signale les erreurs structurelles avec les chemins de nœuds exacts avant même que quiconque ouvre un navigateur.

Cette division du travail ne vise pas à remplacer designers ou développeurs. Les designers possèdent toujours la conception visuelle, les nuances d'interaction et les design systems ; les développeurs possèdent toujours l'architecture, le flux de données, les performances et la qualité de production. Ce qui disparaît, c'est la couche de traduction avec pertes entre « ce que la page signifie » et « ce qu'est la page ». L'arbre de page est les deux. C'est ce qui manquait à beaucoup d'équipes d'entreprise : une description de l'écran partagée et exécutable qui survit à la passation du langage métier au code de production.

## Conçu pour l'IA

Beaucoup de bibliothèques ajoutent aujourd'hui un « support IA » sous forme de fine enveloppe : un prompt, une page de documentation, peut-être un serveur MCP. HX traite les agents IA comme un consommateur de premier ordre de la même architecture, car les quatre idées ci-dessus produisent déjà quelque chose que les agents manipulent avec une aisance inhabituelle : **un vocabulaire fini et un arbre de données que l'on peut valider avant de le rendre.**

La couche orientée IA est livrée dans `@hxbl/page` sous la forme d'un seul actif JSON, exporté à `@hxbl/page/ai/vocabulary.json`. Ce n'est pas de la prose de documentation générée après coup ; c'est le contrat que les tests vérifient. Il contient :

- **`nodes`** — chaque nœud de page et ses fabriques, champs, types, valeurs par défaut, règles de validation et règles de contenu exacts.
- **`guide`** — comment lire l'arbre : forme des nœuds, groupes DOM, propagation de `$model`, modèles de superposition et références.
- **`patterns`** — des recettes par tâche (« quand il vous faut X, combinez les nœuds ainsi »), y compris le flux de bout en bout d'une demande utilisateur à une page vérifiée : cadrer le public, poser des questions de clarification avec des valeurs par défaut, écrire d'abord un JSON de conception structuré, dériver le modèle ERO et l'arbre de page, couvrir les états chargement/vide/erreur et l'accessibilité, puis vérifier visuellement le rendu dans un navigateur.
- **`reference`** — le matériel de référence exact : tokens, métriques d'espacement, règles de grille, sémantique des champs, règles du modèle de données, i18n, thèmes, comportement du runtime et API natives de l'hôte.
- **`page_examples`** — des exemples complets associant un JSON de conception structuré au DSL de page validé pour des pages de liste, de détail/édition, de création et de tableau de bord.
- **`skill_materialization`** — des conseils pour transformer les patterns et les entrées de référence en skills du projet hôte.

À côté, le paquet livre une liste de contrôle `AGENTS.md` qui dit à un agent de lire le vocabulaire d'abord, énumère les pièges les plus faciles à manquer (`gridColumnSpan` uniquement sur les enfants directs d'une grille, objets moniteurs pour `$visible`/`$disabled` pilotés par le modèle, règles de `valueFormat` date/heure, `hxc` contre `rc`, etc.), et explique comment vérifier une page.

Pourquoi cela fonctionne-t-il mieux que de donner à un agent une grande bibliothèque de composants en espérant que ça passe ?

1. **La grammaire est fermée et explicite.** Un agent n'a pas à deviner si une prop est `paddingY` ou `paddingT`, si une valeur est un token ou un nombre de pixels, ou quels attributs `data-hx-*` sont gérés par la bibliothèque. Le vocabulaire liste les champs acceptés et les valeurs valides pour chaque nœud.
2. **Les pages sont sérialisables.** Comme une page est un arbre d'objets simples, un agent peut produire un JSON de conception structuré, puis le transformer en arbre de page, le valider et expliquer ses choix. La forme à l'écran reste la forme dans les données.
3. **Les erreurs sont structurées, pas des exceptions.** `validatePage(tree)` renvoie un collecteur dont `.result()` produit `{valid, errors}` ; `renderPage` / `renderRoot` affichent une liste numérotée `Path=..., Message=...` lorsqu'un arbre est invalide, au lieu de laisser l'agent devant un écran vide ou une trace de pile. La validation est activée par défaut hors production et peut être basculée explicitement.
4. **Le runtime renvoie les agents vers la source de vérité.** Chaque validation ou rendu journalise un message d'orientation réservé au développement, pointant vers le vocabulaire et le guide de l'agent (configurable via `configHxPageAiGuidance`), afin qu'un agent puisse découvrir le contrat à partir d'une page en échec au lieu de chercher sur Internet.
5. **Le vocabulaire est testé, pas aspirationnel.** `test/ai-spec.test.ts` vérifie que les tables de champs, les champs partagés et les groupes DOM restent synchronisés avec les nœuds du runtime, et que chaque pattern est bien formé. Le critère d'acceptation est explicite : un agent doit pouvoir utiliser correctement chaque nœud, découvrir les capacités natives, disposer les pages sans essais-erreurs, et suivre le flux de livraison à partir de `vocabulary.json` seul.

La liaison fonctionne dans le même sens. `$model` et `$field` sont des chaînes portant des chemins dans un objet simple (`order.customer`, `items.[0].quantity`), de sorte qu'un agent peut lire et écrire le même modèle avec des opérations JSON ordinaires, et chaque composant lié à un chemin se met à jour tout seul. Le vocabulaire partagé entre `@hxbl/components`, `@hxbl/data` et `@hxbl/page` signifie qu'un agent apprend les règles une fois et les applique aussi bien aux champs, aux tableaux, aux sélecteurs, aux conteneurs de mise en page qu'aux superpositions.

Cela ne signifie pas que les pages HX sont « générées par IA » ni qu'un agent remplace le développeur. Cela signifie que la bibliothèque expose un contrat lisible par machine, une validation déterministe et un petit ensemble de primitives composables plutôt que de cacher les comportements derrière des conventions implicites de composants. C'est utile aussi pour les humains qui découvrent une base de code inconnue — le même vocabulaire qui permet à un agent de construire une page correctement est ce qui rend l'arbre de page lisible pour un nouveau collègue.

## Styliser sans se battre

L'état React n'est pas le seul endroit où les bibliothèques de composants créent des frictions. Le style est l'autre.

HX n'utilise pas de CSS-in-JS. Les composants rendent du DOM simple et exposent leur surface de style via des attributs `data-hx-*` :

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

Des états comme survol, focus, actif, désactivé et coché sont aussi des attributs, si bien que le CSS réagit nativement à l'état — la même règle couvre le focus à la souris et au clavier.

Deux autres décisions rendent les surcharges ennuyeuses :

- **Propriétés personnalisées par slot.** Chaque valeur visuelle est une propriété personnalisée `--hx-*`. Restyler signifie généralement redéfinir un token ou un slot (`--hx-button-font-family`, `--hx-bg-color-this-default`) plutôt que de se battre contre une chaîne de spécificité.
- **Une seule couche de cascade.** Chaque feuille de style HX vit dans `@layer hx`. Le CSS d'application non stratifié gagne toujours, quelle que soit la spécificité — pas de `!important`, pas d'astuce `:where()`, pas de course aux armements au moment de la génération de code.

La bibliothèque ne réinitialise que ce qui lui appartient : `box-sizing` et `position: relative` sont limités à `[data-hx-root]` / `[data-hx-portal-root]`, et la réinitialisation de `html` / `body` est optionnelle. Intégrer HX dans une application existante ne peut pas modifier silencieusement le modèle de boîte de la page hôte.

Ces choix font partie de l'API. Si vous préférez les props `sx` et les objets de style à l'exécution, HX vous paraîtra opinionné et bas niveau. Si vous préférez un CSS prévisible lisible dans les devtools, vous serez soulagé.

## Ce qui est fourni

La stack livre actuellement trois paquets :

- **`@hxbl/data`** — le modèle réactif avec événements de changement adressés par chemin et sans dépendance d'exécution.
- **`@hxbl/components`** — des composants React : champs et champs formatés, cases à cocher et boutons radio, sélecteurs, sélecteur de date et heure multi-calendrier, boutons et barres d'action, primitives de mise en page, panneaux, onglets, tableaux et pagination, superpositions (dialogue, tiroir, alerte, toast, popup), téléversement, infobulles, hooks et utilitaires. Environ 35 composants, tous utilisant le même vocabulaire de props, les attributs `data-hx-*` et la couche de cascade.
- **`@hxbl/page`** — le DSL de page, la validation du runtime, les constructeurs de superpositions et de mise en page, ainsi que le vocabulaire IA.

Quelques fonctionnalités méritent une mention spéciale :

- **Sélecteur de date et heure multi-calendrier.** Au-delà du calendrier grégorien, le sélecteur prend en charge des fournisseurs de calendriers tels que l'ère japonaise, le calendrier bouddhiste, chinois, hébreu, éthiopien, islamique et perse, avec des en-têtes, des noms de mois et une gestion des ères par calendrier. Chaque fournisseur est activé explicitement, et la navigation clavier et pointeur partagent un même état de surbrillance afin que la souris n'ait jamais de chemin d'interaction qui manque au clavier.
- **Des tableaux liés au modèle.** Les tableaux de lignes, les définitions de colonnes et les cellules se lient via le même mécanisme `$field` que les champs. Modifier un champ dans un formulaire et l'afficher dans un autre panneau ou tableau ne demande aucun code de synchronisation.
- **Des tokens de design typés.** Les props utilisent des unions de tokens (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) qui correspondent 1:1 aux propriétés personnalisées CSS. Les valeurs en pixels ponctuelles passent par `style`, pas par l'API des tokens.
- **Des canaux d'événements limités au fournisseur.** Popups, sélecteurs, sélecteurs de date, téléversement et actions communiquent en interne via des émetteurs d'événements limités à un périmètre au lieu de remonter l'état jusqu'à un fournisseur racine.

## Les compromis

HX n'est pas un remplaçant direct d'une bibliothèque de composants contrôlés, et ne cherche pas à l'être. L'adopter, c'est adopter ses opinions :

- **Le modèle est opinionné.** HX livre sa propre couche de données et son propre style de liaison. Si votre application possède déjà un conteneur d'état que vous adorez, HX ne s'y branche pas comme le ferait une bibliothèque de formulaires.
- **Le modèle vit hors du cycle de rendu de React.** Modifier le modèle ne déclenche pas à lui seul un nouveau rendu de l'arbre ; les composants s'abonnent explicitement aux chemins. C'est ce qui rend les mises à jour ciblées et la logique testable, mais c'est un modèle mental différent de `useState`.
- **Le CSS fait partie de l'API.** Restyler signifie écrire du CSS contre des attributs et des propriétés personnalisées documentés. Il n'y a pas de prop de style JavaScript pour se rabattre.
- **L'écosystème est jeune.** HX est en version 0.1.x. La surface de composants est substantielle, mais la communauté et les intégrations tierces se forment encore.
- **C'est une stack complète, pas un pack de widgets.** Les quatre idées sont plus utiles ensemble que séparément. Si vous n'avez besoin que d'un bouton, un écosystème plus vaste sera peut-être le meilleur choix.

La licence mérite aussi d'être lue avant d'adopter : l'utilisation non commerciale est sous licence MIT, tandis que l'utilisation commerciale nécessite un enregistrement et une certification gratuits par projet. L'enregistrement commercial est gratuit ; voir le fichier `LICENSE` du dépôt pour les termes exacts.

## Pour qui ?

HX est conçu pour les équipes qui écrivent des applications internes riches en données en React : gestion de commandes, formulaires de back-office, tableaux configurables, flux de travail multi-étapes, et pages combinant modèle, validation, actions et superpositions. C'est aussi une expérience sur ce à quoi ressemble une bibliothèque de composants lorsque la couche de données, le contrat de liaison et la description de page sont conçus ensemble au lieu d'être boulonnés dans trois bibliothèques séparées.

C'est aussi pour les équipes où designers, analystes métier et développeurs doivent travailler sur la même page d'entreprise : l'arbre de page est lisible par les trois, et le développeur peut approfondir ce que l'analyste ou le designer a décrit au lieu de repartir d'une capture d'écran.

Si vous avez déjà copié un enregistrement dans l'état React juste pour qu'un formulaire puisse le modifier, écrit un `useEffect` pour désactiver un bouton en fonction d'un champ, ou lutté contre `!important` pour restyler un composant tiers, HX vaut un coup d'œil.

## Liens

- **Site vitrine :** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentation :** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (composants) :** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL de page) :** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub :** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm :** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
