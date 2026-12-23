# Tematización

Todos los colores de los componentes hx son propiedades personalizadas de CSS declaradas en `div[data-hx-root]` y `div[data-hx-portal-root]`. Un tema es simplemente un conjunto de valores para esas propiedades, activado por el atributo `data-hx-theme` en los elementos raíz. No hay CSS-in-JS ni cálculo de estilos en tiempo de ejecución: cambiar un tema escribe un atributo y todo lo demás le sigue.

> **Los temas incluidos son ejemplos, no una declaración de diseño.** Las paletas `dark` y `fresh` existen para demostrar que el sistema de tokens funciona de extremo a extremo. Los tokens son el producto; trata cada color incluido como un marcador de posición y vuelve a estilizar a tu gusto: una paleta personalizada completa es un archivo CSS.

---

## Temas integrados

| Código | Paleta | Notas |
|------|---------|-------|
| `light` | Base | El predeterminado; no se necesita archivo de tema, los tokens viven en `styles/variables/` |
| `dark` | "Graphite" | Superficies de grafito, acentos de peso 400, tinta oscura sobre rellenos de acento |
| `fresh` | "Mint" | Primario verde azulado, neutros gris-verde, superficies casi blancas |
| `system` | — | Sigue `prefers-color-scheme`, resolviéndose a `light` o `dark` |

### Cambio

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` acepta cualquier cadena, por lo que un código de tema personalizado funciona de la misma manera. El cambio actualiza el atributo `data-hx-theme` en **cada** `div[data-hx-root]` y `div[data-hx-portal-root]` del documento —incluidos los portales— sin volver a renderizar nada. La elección persiste en `localStorage` (clave `HX-THEME`) y se sincroniza entre pestañas del navegador.

El valor predeterminado se puede establecer globalmente:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

En el árbol React, `useHxTheme()` expone los mismos métodos.

---

## Temas personalizados

Un archivo de tema es un archivo CSS simple condicionado por el atributo. Copia `styles/variables/theme-dark.css` como esqueleto y reemplaza los valores:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

Impórtalo en cualquier lugar después de los estilos de los componentes y cambia: `HxThemeContext.switchTo('my-brand')`.

Anula solo los tokens hoja que quieras cambiar: los tokens derivados se actualizan automáticamente. Por ejemplo, `--hx-border-color-hover` deriva de `--hx-border-color-hover-primary`, y los colores de borde deshabilitado/solo lectura se mezclan a partir de `--hx-border-color` + `--hx-text-color-disabled` en tiempo de ejecución.

Si tus superficies son oscuras, eleva `--hx-opacity-muted` (el valor predeterminado claro es `0.5`; el oscuro incluye `0.75`). La opacidad se mezcla con la superficie que haya detrás, por lo que los elementos atenuados en reposo (los iconos de borrar en select / datetime-picker) quedan ilegibles sobre superficies oscuras a menos que se eleven.

### Anulaciones de subárbol

Los tokens son propiedades personalizadas heredadas, por lo que puedes volver a estilizar una región sin un tema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Cada elemento hx dentro de `aside.cool-region` recoge estos valores. Ten en cuenta que `--hx-bg-color` también pinta el lienzo raíz en sí, así que anularlo en la raíz vuelve a teñir toda la superficie.

---

## Referencia de tokens

| Grupo | Tokens |
|-------|--------|
| Colores del tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Superficies | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Texto | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordes | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` derivan) |
| Opacidad | `--hx-opacity-muted` |
| Fondo de superposición | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Sombra | `--hx-color-box-shadow` (`--hx-box-shadow` deriva) |

Los tokens de contraste son por rol de color, no un valor global único: por ejemplo, warn incluye tinta oscura porque el blanco falla sobre ámbar. Elige el contraste de cada rol para su propio relleno.

---

## Atributos de datos

| Atributo | Establecido en | Valor |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Código de tema resuelto (`"light"`, `"dark"` o un código personalizado) |

Úsalo para tu propio CSS condicionado por tema:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```


## Ejemplos en vivo

Componentes hx reales ejecutándose en esta página, reestilizados por completo por el tema activo. Cambia entre los temas integrados y observa cómo cada color sigue el cambio: es la misma API `HxThemeContext.switchTo()` descrita arriba, impulsada por la propia demo.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
