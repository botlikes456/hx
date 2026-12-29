# Sistema de estilos

Los estilos de hx son propiedades personalizadas de CSS simples, organizadas como tokens, ranuras por elemento y estados dirigidos por atributos de datos. No hay CSS-in-JS, ni generación de estilos en tiempo de ejecución, ni API de nombres de clase: la superficie pública de estilos de un componente son sus **atributos de datos** más las **propiedades personalizadas que leen**.

Esta página explica la maquinaria. Para los valores de color y los archivos de tema, consulta [Theming](/components/theming).

---

## Cascada y ámbito

Cada hoja de estilos de la biblioteca se importa dentro de una capa de cascada:

```css
@layer hx;
```

Dentro de la capa, `src/styles/` se divide en cuatro partes:

| Parte | Rol |
|------|------|
| `variables/` | Tokens de diseño declarados en `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Reglas de ranura por elemento compartidas por todos los componentes (color, fondo, borde, relleno, margen, separación, ancho, alto, transición, visibilidad) |
| `components/<name>/` | Módulos por componente (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Restablecimiento con ámbito para las dos raíces, más un restablecimiento de página opcional activado por `data-hx-reset-styles` |

Como la biblioteca vive en `@layer hx`, cualquier regla de aplicación **sin capa** gana a cualquier regla de hx sin trucos de especificidad ni `!important`. Si tu aplicación también usa capas, decláralas después de `hx` para obtener el mismo resultado.

Nada fuera de `div[data-hx-root]` y `div[data-hx-portal-root]` se estiliza mediante la biblioteca, y los portales se tematizan junto con la raíz.

---

## Tokens

Todas las decisiones de diseño son tokens. Son propiedades personalizadas simples declaradas en las dos raíces, por lo que se heredan en todas partes y se pueden leer o anular desde cualquier ancestro.

| Grupo | Ejemplos |
|-------|----------|
| Colores del tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Superficies | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Texto | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordes y radio | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Espaciado | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Tamaño | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Tipografía | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Movimiento | `--hx-transition-*`, `--hx-animation-*` |
| Superposición | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Los tokens derivados siguen automáticamente a sus entradas: `--hx-border-color-hover` se define como `var(--hx-border-color-hover-primary)`, y los colores de borde deshabilitado/solo lectura se mezclan a partir de `--hx-border-color` y `--hx-text-color-disabled` en tiempo de ejecución.

---

## Ranuras: `--hx-*-this` y `--hx-*-this-default`

Cada elemento que participa en una ranura de estilización deriva la ranura de tres niveles, comprobados en este orden:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — la **anulación del consumidor**. Establécelo en el elemento (en línea o mediante una clase) para anular un elemento sin tocar el CSS del componente.
2. `--hx-color-this-default` — el **valor predeterminado del componente**. Establecido por las propias reglas del componente; esto es lo que hace azul a un botón `primary`.
3. El respaldo: `revert` para el color (heredar), `transparent` para el fondo, `0` para el espaciado, etc.

El mismo patrón existe para el fondo (`--hx-bg-color-this`), el color de borde (`--hx-border-color-this`), el relleno, el margen, la separación, el ancho, el alto, el radio de borde, el ancho de borde, la transición y la visualización. Los internos con aspecto de icono usan ranuras de tamaño.

Dos consecuencias que conviene recordar:

- Una variante de componente es solo una regla que asigna un `-this-default`; anular `-this` en el elemento gana independientemente de la variante.
- El estado deshabilitado usa su propio par, `--hx-color-disabled-this` / `-default`, por lo que deshabilitar un elemento nunca pierde los colores habilitados.

---

## Los estados provienen de atributos de datos

Las props se compilan a atributos `data-hx-*` mediante un `HxDataPropToAttrValueComputer` por componente. El CSS nunca lee nombres de clase; se basa en atributos:

| Atributo | Escrito por | Consumido como |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | props `color` / `variant` | Mapea `--hx-color-polychrome-this` a los tokens de rol correspondientes |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | props de espaciado | Asigna los valores de ranura para ese elemento |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Intercambia los valores de ranura deshabilitado/solo lectura |
| `data-hx-visible` | `$visible` | Oculta sin desmontar |
| `data-hx-focus` | gestión del foco | Reglas del anillo de foco |
| `data-hx-theme` | contexto del tema | Selecciona el bloque de tokens del archivo de tema |

El contrato de atributos es unidireccional: la biblioteca los establece y el CSS de la aplicación puede coincidir con ellos. No los renombres en el código de la aplicación.

Los estados interactivos se impulsan por atributos o pseudoclases: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Los módulos de estado por componente viven junto a `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Anulación: tres niveles

Elige el nivel más específico que haga el trabajo.

**1. Nivel de token (global o subárbol).** Las propiedades personalizadas se heredan, por lo que un contenedor vuelve a teñir todo lo que contiene:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Nivel de ranura (un elemento).** Anula la ranura `-this` directamente cuando solo deba cambiar un elemento:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Nivel de regla (estructura).** Para cosas que los tokens no cubren, escribe CSS sin capa que coincida con los atributos de datos:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Prefiere los dos primeros: los tokens y las ranuras sobreviven a cambios en el marcado interno, los selectores de nivel de regla pueden no hacerlo.

---

## Valores predeterminados globales mediante `configHx*`

Los valores predeterminados de los componentes también se pueden configurar sin CSS. Cada componente exporta una función `configHx<Name>`; los valores predeterminados de maquetación/estilo se aplican al ordenador de atributos:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Úsalo para convenciones de todo el proyecto, y tokens/ranuras para valores visuales.

---

## RTL y propiedades lógicas

Todas las reglas de espaciado y posicionamiento usan propiedades lógicas (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). La misma hoja de estilos sirve para LTR y RTL; la dirección de escritura proviene del documento (`dir`) y el portal la hereda. Los archivos de tema y las reglas de los componentes nunca fijan izquierda/derecha.

---

## Integración con temas

Un tema es un bloque de anulaciones de tokens condicionado por `data-hx-theme`. Como las ranuras leen los tokens de forma perezosa, cambiar el atributo vuelve a teñir cada componente sin volver a renderizar React. Consulta [Theming](/components/theming) para los temas integrados, el esqueleto de tema personalizado y `HxThemeContext`.

---

## Errores comunes

- No uses `!important`; la capa de cascada ya da prioridad a tus reglas sin capa.
- No dependas de la estructura DOM interna (clases, profundidad de anidamiento); apunta a los atributos de datos.
- Las props de atajo `paddingY` / `marginY` quedan eclipsadas donde un componente declara sus propios valores predeterminados superior/inferior; para `HxBox`, usa `paddingT` más `paddingB`.
- Los archivos de tokens de tema solo anulan valores; si un componente fija un literal fuera de `variables/`, el tema no puede alcanzarlo. Informa de esas fugas en lugar de parchearlas por tema.



#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
