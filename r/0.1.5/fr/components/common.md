# Concepts communs

Modèles partagés qui s'appliquent à tous les composants Hx : configuration globale, contextes, convention de styles, transfert des événements natifs et types d'options partagés.

---

## Configuration globale

Chaque groupe de composants expose une fonction `configHx*()`. Les valeurs par défaut sont lues au moment du rendu (et non capturées dans des fermetures), de sorte que la configuration s'applique globalement et immédiatement.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Pour un point d'entrée unique, `HxSettings.setup(settings)` accepte un objet indexé par nom de groupe (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) et appelle les fonctions `configHx*` correspondantes.

### Formats de modèle

`configHxRoot()` définit aussi les modèles de format globaux pour l'affichage des valeurs de modèle :

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contextes et thème

| Export | Rôle |
|--------|---------|
| `HxRoot` / `useHxContext` | Racine de l'application ; fournit la prise en charge de l'interposition `$model`, le thème, la langue, la superposition, l'infobulle, la hiérarchie, le registre de vérifications `checks` et les indicateurs de réinitialisation globale ; rend `data-hx-root` avec un `data-hx-root-handle` unique |
| `HxThemeProvider` / `useHxTheme` | Contrôle du thème : `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Le changement écrit `data-hx-theme` sur les nœuds racine/portail et ne re-rend pas les enfants |
| `HxLanguageProvider` / `useHxLanguage` | Contrôle de la langue (voir [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` pour les gabarits de superposition (voir [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Enregistrement des instances par gabarit et achèvement du masquage |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` et `hide` par instance ; depuis n'importe quel contexte via `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Enveloppe un contexte de composant dans la chaîne des ancêtres (reflète l'arbre React) ; avec `useHxHierarchy` / `useHxHierarchyBound` et les chercheurs DOM (voir [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portail et cycle de vie de l'infobulle (voir [Tooltip](/components/tooltip)) |

`HxRoot` imbrique déjà les fournisseurs de thème, de langue, de superposition et d'infobulle ; rendre les fournisseurs individuels uniquement lors d'une construction en dehors de celui-ci.

## Infobulle (accessoire)

Les infobulles sont un accessoire, et non un composant autonome. Tout composant acceptant les props communes peut en attacher une via la prop partagée `tooltip` ; `usePropsToDomExpose` câble `onMouseEnter` / `onMouseLeave` (survol uniquement, pas le focus). Pour un contrôle total, les composants utilisent le contexte d'infobulle (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Voir [Tooltip](/components/tooltip) pour les 12 positions, l'API de contexte et les valeurs par défaut de `configHxTooltip`.

---

## Convention de styles

Les composants utilisent des attributs `data-*` pour les styles — pas de CSS-in-JS. Tous les tokens de design résident dans `src/styles/variables/`, répartis par catégorie et agrégés par `variables/index.css`. Les styles des composants sont organisés en règles partagées dans `src/styles/common/` plus des modules par composant dans `src/styles/components/<name>/` ; chaque module définit les variables de slot de styles (`--hx-*-this` / `--hx-*-this-default`) que les règles partagées consomment, de sorte qu'un parent ou un consommateur surcharge un aspect d'un composant en définissant un seul slot plutôt qu'en restylant ses internes.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Des valeurs comme `HxColor`, `HxSize`, `HxDirection`, etc. sont des unions de littéraux de chaîne qui correspondent directement aux propriétés personnalisées CSS.

### Couche de cascade

Chaque feuille de styles est importée dans la couche de cascade `hx` : `src/styles/index.css` importe chaque fichier avec `layer(hx)`, et le fichier construit `hx-components.css` est livré sous la forme d'un unique bloc `@layer hx { ... }`. Les styles d'application non calqués l'emportent donc toujours sur les styles hx, quelle que soit la spécificité du sélecteur — surcharger une règle de composant ne nécessite ni `!important` ni un sélecteur plus fort.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Les tokens de design suivent la même règle : déclarer un token dans du CSS non calqué surcharge la valeur par défaut hx. Les tokens de police des composants (`--hx-button-font-family`, `--hx-input-font-family`, ...) prennent `--hx-font-family` par défaut, et chaque déclaration `font-family` consomme son token comme pile de polices complète, il faut donc inclure une famille générique (comme `system-ui`) dans la valeur du token lors de sa surcharge.

### Réinitialisation globale

La bibliothèque ne réinitialise que ce qu'elle possède. `box-sizing: border-box` et `div { position: relative }` sont limités aux arbres `[data-hx-root]` et `[data-hx-portal-root]`, de sorte que la page hôte conserve son propre modèle de boîte.

La réinitialisation de `html` et `body` est pilotée par l'attribut `data-hx-reset-styles` :

| Élément | Attribut | Activé par |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | prop `resetHtmlStyles` de `HxRoot` |
| `<body>` | `data-hx-reset-styles` | prop `resetBodyStyles` de `HxRoot` |

Les deux valent `true` par défaut. Désactiver par fournisseur ou globalement :

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Transfert des événements DOM natifs

Tous les composants transfèrent les événements DOM natifs à l'élément HTML sous-jacent. Les événements non consommés en interne sont transmis. Catégories d'événements prises en charge par type d'élément :

| Élément | Événements |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Tous ceux ci-dessus + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Identiques à `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Tous les événements standard de pointeur/focus SVG |

---

## Paralysie temporaire

Un nom d'attribut volontairement étrange qui verrouille un contrôle pour une opération courte :

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Seul `HxSelect` le respecte actuellement. Tant que l'attribut est présent, le champ de saisie du sélecteur ignore l'activation par pointeur, l'activation au clavier et le bouton d'effacement, de sorte que le menu déroulant ne peut pas être ouvert. Ce n'est pas un état `disabled` visuel — le contrôle conserve son apparence et son focus — et il ne protège que les points d'entrée : un popup déjà ouvert est hors de sa portée.

`HxPagination` définit l'attribut sur ses deux sélecteurs pendant qu'une requête de page ou de taille de page est en cours, afin qu'un sélecteur ne puisse pas lancer une seconde requête. Ne l'utiliser que lorsqu'un contrôle doit être verrouillé sans changer son état `$disabled` ; la désactivation habituelle doit toujours utiliser `$disabled`.

---

## Options de sélecteur

Le système d'options (`HxSelectOptions`) est partagé par `HxSelect`, `HxMSelect`, `HxMCheckbox` et `HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Il n'y a pas de champ `disabled` ni de signature d'index ouverte.

### HxSelectOptions (type union)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

La forme fonction reçoit le modèle et le contexte, et **non** une chaîne de recherche. Une fois les options chargées, le filtrage s'effectue côté client sur les libellés ; changer le filtre ne relance pas la requête.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Props associées partagées par ces consommateurs : `optionsDependsOn` (rafraîchir lorsque le ou les chemins donnés changent) et `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, `'clear'` par défaut).
