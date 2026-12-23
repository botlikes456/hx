# Conceptos comunes

Patrones compartidos que se aplican a todos los componentes Hx: configuración global, contextos, convención de estilos, reenvío de eventos nativos y tipos de opciones compartidos.

---

## Configuración global

Cada grupo de componentes expone una función `configHx*()`. Los valores predeterminados se leen en tiempo de renderizado (no se capturan en cierres), por lo que la configuración se aplica globalmente e inmediatamente.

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

Para un único punto de entrada, `HxSettings.setup(settings)` acepta un objeto indexado por nombre de grupo (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) y llama a las funciones `configHx*` correspondientes.

### Formatos de modelo

`configHxRoot()` también establece patrones de formato globales para la visualización de valores del modelo:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Contextos y tema

| Exportación | Propósito |
|--------|---------|
| `HxRoot` / `useHxContext` | Raíz de la aplicación; proporciona soporte de interposición de `$model`, tema, idioma, superposición, tooltip, jerarquía, el registro de chequeos `checks` y los indicadores de restablecimiento global; renderiza `data-hx-root` con un `data-hx-root-handle` único |
| `HxThemeProvider` / `useHxTheme` | Control del tema: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. El cambio escribe `data-hx-theme` en los nodos raíz/portal y no vuelve a renderizar los hijos |
| `HxLanguageProvider` / `useHxLanguage` | Control del idioma (consulta [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` para plantillas de superposición (consulta [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Registro de instancia por plantilla y finalización de ocultación |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` y `hide` por instancia; desde cualquier contexto mediante `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Envuelve un contexto de componente en la cadena de ancestros (refleja el árbol React); con `useHxHierarchy` / `useHxHierarchyBound` y los buscadores del DOM (consulta [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portal y ciclo de vida del tooltip (consulta [Tooltip](/components/tooltip)) |

`HxRoot` ya anida los proveedores de tema, idioma, superposición y tooltip; renderiza los proveedores individuales solo cuando construyas fuera de él.

## Tooltip (accesorio)

Los tooltips son un accesorio, no un componente independiente. Cualquier componente que acepte props comunes puede adjuntar uno mediante la prop compartida `tooltip`; `usePropsToDomExpose` conecta `onMouseEnter` / `onMouseLeave` (solo hover, no foco). Para control total, los componentes usan el contexto de tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Consulta [Tooltip](/components/tooltip) para las 12 posiciones, la API de contexto y los valores predeterminados de `configHxTooltip`.

---

## Convención de estilos

Los componentes usan atributos `data-*` para la estilización: sin CSS-in-JS. Todos los tokens de diseño viven en `src/styles/variables/`, divididos por categoría y agregados por `variables/index.css`. Los estilos de los componentes se organizan como reglas compartidas en `src/styles/common/` más módulos por componente en `src/styles/components/<name>/`; cada módulo establece las variables de ranura de estilización (`--hx-*-this` / `--hx-*-this-default`) que consumen las reglas compartidas, de modo que un padre o consumidor anula un único aspecto de un componente estableciendo una ranura en lugar de reestilizar sus internos.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Valores como `HxColor`, `HxSize`, `HxDirection`, etc. son uniones de literales de cadena que se mapean directamente a propiedades personalizadas de CSS.

### Capa de cascada

Cada hoja de estilos se importa en la capa de cascada `hx`: `src/styles/index.css` importa cada archivo con `layer(hx)`, y el `hx-components.css` compilado se envía como un único bloque `@layer hx { ... }`. Por lo tanto, los estilos de aplicación sin capa siempre ganan a los estilos hx, independientemente de la especificidad del selector: anular una regla de componente no necesita ni `!important` ni un selector más fuerte.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Los tokens de diseño siguen la misma regla: declarar un token en CSS sin capa anula el valor predeterminado de hx. Los tokens de fuente de los componentes (`--hx-button-font-family`, `--hx-input-font-family`, ...) toman `--hx-font-family` por defecto, y cada declaración `font-family` consume su token como toda la pila de fuentes, así que incluye una familia genérica (como `system-ui`) en el valor del token al anularlo.

### Restablecimiento global

La biblioteca solo restablece lo que posee. `box-sizing: border-box` y `div { position: relative }` están con ámbito en los árboles `[data-hx-root]` y `[data-hx-portal-root]`, por lo que la página anfitriona conserva su propio modelo de caja.

El restablecimiento de `html` y `body` se controla mediante el atributo `data-hx-reset-styles`:

| Elemento | Atributo | Controlado por |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Prop `resetHtmlStyles` de `HxRoot` |
| `<body>` | `data-hx-reset-styles` | Prop `resetBodyStyles` de `HxRoot` |

Ambos toman `true` por defecto. Exclúyelo por proveedor o globalmente:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Reenvío de eventos DOM nativos

Todos los componentes reenvían eventos DOM nativos al elemento HTML subyacente. Los eventos no consumidos internamente se pasan. Categorías de eventos admitidas por tipo de elemento:

| Elemento | Eventos |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Todos los anteriores + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Igual que `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Todos los eventos estándar de puntero/foco de SVG |

---

## Parálisis temporal

Un nombre de atributo deliberadamente extraño que bloquea un control durante una operación corta:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Solo `HxSelect` lo respeta actualmente. Mientras el atributo está presente, la
entrada de select ignora la activación con puntero, la activación con teclado y el botón
de borrar, por lo que el desplegable no se puede abrir. No es un estado `disabled` visual:
el control conserva su aspecto y su foco, y solo protege los puntos de
entrada: un popup ya abierto queda fuera de su alcance.

`HxPagination` establece el atributo en ambos selects mientras una solicitud de página o
tamaño de página está en curso, para que un select no pueda iniciar una segunda solicitud. Úsalo
solo cuando un control deba bloquearse sin cambiar su estado `$disabled`;
la deshabilitación normal debería seguir usando `$disabled`.

---

## Opciones de select

El sistema de opciones (`HxSelectOptions`) es compartido por `HxSelect`, `HxMSelect`, `HxMCheckbox` y `HxMRadio`.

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

No hay campo `disabled` ni firma de índice abierta.

### HxSelectOptions (tipo unión)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

La forma de función recibe el modelo y el contexto, **no** una cadena de búsqueda. Una vez cargadas las opciones, el filtrado es del lado del cliente sobre las etiquetas; cambiar el filtro no vuelve a consultar.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Props relacionadas compartidas por estos consumidores: `optionsDependsOn` (actualizar cuando cambian las rutas indicadas) y `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, `'clear'` por defecto).

