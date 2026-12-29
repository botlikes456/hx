# Concetti comuni

Pattern condivisi che si applicano a tutti i componenti Hx: configurazione globale, contesti, convenzioni di stile, inoltro degli eventi nativi e tipi di opzioni condivisi.

---

## Configurazione globale

Ogni gruppo di componenti espone una funzione `configHx*()`. I valori predefiniti vengono letti al momento del render (non catturati in closure), quindi la configurazione si applica globalmente e immediatamente.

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

Per un unico punto di ingresso, `HxSettings.setup(settings)` accetta un oggetto con chiavi per nome di gruppo (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) e chiama le corrispondenti funzioni `configHx*`.

### Formati del modello

`configHxRoot()` imposta anche i pattern di formato globali per la visualizzazione dei valori del modello:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contesti e tema

| Export | Scopo |
|--------|---------|
| `HxRoot` / `useHxContext` | Radice dell'app; fornisce supporto all'interposizione di `$model`, tema, lingua, overlay, tooltip, gerarchia, il registro dei controlli `checks` e i flag globali di reset; renderizza `data-hx-root` con un `data-hx-root-handle` univoco |
| `HxThemeProvider` / `useHxTheme` | Controllo del tema: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Il cambio scrive `data-hx-theme` sui nodi radice/portale e non ri-renderizza i figli |
| `HxLanguageProvider` / `useHxLanguage` | Controllo della lingua (vedi [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` per i modelli di overlay (vedi [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Registrazione di istanze per modello e completamento di hide |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` e `hide` per istanza; da qualsiasi contesto tramite `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Avvolge un contesto di componente nella catena degli antenati (rispecchia l'albero React); con `useHxHierarchy` / `useHxHierarchyBound` e i finder DOM (vedi [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portale e ciclo di vita del tooltip (vedi [Tooltip](/components/tooltip)) |

`HxRoot` annida già i provider di tema, lingua, overlay e tooltip; renderizza i provider individuali solo quando costruisci fuori da esso.

## Tooltip (accessorio)

I tooltip sono un accessorio, non un componente autonomo. Qualsiasi componente che accetta prop comuni può collegarne uno tramite la prop condivisa `tooltip`; `usePropsToDomExpose` collega `onMouseEnter` / `onMouseLeave` (solo hover, non focus). Per il controllo completo, i componenti usano il contesto del tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Vedi [Tooltip](/components/tooltip) per le 12 posizioni, l'API del contesto e i valori predefiniti di `configHxTooltip`.

---

## Convenzione di stile

I componenti usano attributi `data-*` per lo stile — niente CSS-in-JS. Tutti i token di design vivono in `src/styles/variables/`, divisi per categoria e aggregati da `variables/index.css`. Gli stili dei componenti sono organizzati come regole condivise in `src/styles/common/` più moduli per componente in `src/styles/components/<name>/`; ogni modulo imposta le variabili di slot di stile (`--hx-*-this` / `--hx-*-this-default`) consumate dalle regole condivise, così un genitore o consumatore sovrascrive un singolo aspetto di un componente impostando uno slot anziché ri-stilizzare i suoi interni.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Valori come `HxColor`, `HxSize`, `HxDirection` ecc. sono unioni di stringhe letterali che mappano direttamente su proprietà personalizzate CSS.

### Cascade layer

Ogni foglio di stile viene importato nel cascade layer `hx`: `src/styles/index.css` importa ogni file con `layer(hx)` e il file compilato `hx-components.css` viene fornito come singolo blocco `@layer hx { ... }`. Gli stili dell'applicazione non stratificati battono quindi sempre gli stili hx, indipendentemente dalla specificità del selettore — sovrascrivere una regola di un componente non richiede né `!important` né un selettore più forte.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

I token di design seguono la stessa regola: dichiarare un token in CSS non stratificato sovrascrive il valore predefinito di hx. I token dei font dei componenti (`--hx-button-font-family`, `--hx-input-font-family`, ...) usano come predefinito `--hx-font-family`, e ogni dichiarazione `font-family` consuma il proprio token come intero font stack, quindi includi una famiglia generica (come `system-ui`) nel valore del token quando lo sovrascrivi.

### Reset globale

La libreria azzera solo ciò che possiede. `box-sizing: border-box` e `div { position: relative }` sono limitati agli alberi `[data-hx-root]` e `[data-hx-portal-root]`, quindi la pagina host mantiene il proprio box model.

Il reset di `html` e `body` è guidato dall'attributo `data-hx-reset-styles`:

| Elemento | Attributo | Attivato da |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Prop di `HxRoot` `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | Prop di `HxRoot` `resetBodyStyles` |

Entrambi usano `true` per impostazione predefinita. Disattiva per provider o globalmente:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Inoltro degli eventi DOM nativi

Tutti i componenti inoltrano gli eventi DOM nativi all'elemento HTML sottostante. Gli eventi non consumati internamente passano avanti. Categorie di eventi supportate per tipo di elemento:

| Elemento | Eventi |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Tutti i precedenti + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Come `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Tutti gli eventi standard SVG di puntatore/focus |

---

## Paralisi temporanea

Un nome di attributo volutamente strano che blocca un controllo per una breve operazione:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Solo `HxSelect` attualmente lo rispetta. Finché l'attributo è presente,
l'input della select ignora l'attivazione da puntatore, l'attivazione da tastiera e il bottone
di cancellazione, quindi il menu a discesa non può essere aperto. Non è uno stato visivo `disabled` —
il controllo mantiene il proprio aspetto e focus — e protegge solo i punti di ingresso:
un popup già aperto è fuori dalla sua portata.

`HxPagination` imposta l'attributo su entrambe le sue select mentre una richiesta di pagina o di
dimensione di pagina è in corso, così una select non può avviare una seconda richiesta. Usalo
solo quando un controllo deve essere bloccato senza cambiare il suo stato `$disabled`;
la disabilitazione regolare dovrebbe comunque usare `$disabled`.

---

## Opzioni della select

Il sistema di opzioni (`HxSelectOptions`) è condiviso da `HxSelect`, `HxMSelect`, `HxMCheckbox` e `HxMRadio`.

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

Non esiste un campo `disabled` né una firma di indice aperta.

### HxSelectOptions (tipo unione)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

La forma a funzione riceve il modello e il contesto, **non** una stringa di ricerca. Una volta caricate le opzioni, il filtraggio è lato client sulle etichette; cambiare il filtro non esegue nuove query.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Prop correlate condivise da questi consumatori: `optionsDependsOn` (aggiorna quando i percorsi indicati cambiano) e `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, predefinito `'clear'`).
