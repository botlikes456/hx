# Theming

Alle Farben in hx-Komponenten sind CSS-Custom-Properties, deklariert auf `div[data-hx-root]` und `div[data-hx-portal-root]`. Ein Theme ist einfach eine Menge von Werten für diese Eigenschaften, aktiviert durch das Attribut `data-hx-theme` an den Wurzelelementen. Es gibt kein CSS-in-JS und keine Stilberechnung zur Laufzeit — das Umschalten eines Themes schreibt ein Attribut, und alles folgt.

> **Die mitgelieferten Themes sind Beispiele, keine Design-Aussage.** Die Paletten `dark` und `fresh` existieren, um zu zeigen, dass das Token-System durchgängig funktioniert. Die Tokens sind das Produkt; behandle jede mitgelieferte Farbe als Platzhalter und passe die Optik an deinen Geschmack an — eine vollständige eigene Palette ist eine CSS-Datei.

---

## Eingebaute Themes

| Code | Palette | Hinweise |
|------|---------|-------|
| `light` | Basis | Der Standard; keine Theme-Datei nötig, die Tokens liegen in `styles/variables/` |
| `dark` | „Graphite“ | Graphit-Oberflächen, Akzente mit Gewicht 400, dunkle Tinte auf Akzentflächen |
| `fresh` | „Mint“ | Türkiser Primärton, grün-graue Neutrale, nahezu weiße Oberflächen |
| `system` | — | Folgt `prefers-color-scheme` und wird zu `light` oder `dark` aufgelöst |

### Umschalten

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` akzeptiert jede Zeichenfolge, daher funktioniert ein eigener Theme-Code genauso. Das Umschalten aktualisiert das Attribut `data-hx-theme` an **jedem** `div[data-hx-root]` und `div[data-hx-portal-root]` im Dokument — Portale eingeschlossen — ohne irgendetwas neu zu rendern. Die Auswahl wird im `localStorage` gespeichert (Schlüssel `HX-THEME`) und zwischen Browser-Tabs synchronisiert.

Der Standardwert kann global festgelegt werden:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Im React-Baum stellt `useHxTheme()` dieselben Methoden bereit.

---

## Eigene Themes

Eine Theme-Datei ist eine reine CSS-Datei, die durch das Attribut aktiviert wird. Kopiere `styles/variables/theme-dark.css` als Skelett und ersetze die Werte:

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

Importiere sie irgendwo nach den Komponenten-Stilen und schalte um: `HxThemeContext.switchTo('my-brand')`.

Überschreibe nur die Leaf-Tokens, die du ändern willst — abgeleitete Tokens folgen automatisch. Beispielsweise leitet sich `--hx-border-color-hover` von `--hx-border-color-hover-primary` ab, und die Rahmenfarben für deaktiviert/schreibgeschützt werden zur Laufzeit aus `--hx-border-color` + `--hx-text-color-disabled` gemischt.

Wenn deine Oberflächen dunkel sind, erhöhe `--hx-opacity-muted` (der helle Standard ist `0.5`; `dark` liefert `0.75`). Deckkraft mischt sich mit der dahinterliegenden Oberfläche, daher werden geschwächte Elemente im Ruhezustand (die Leeren-Symbole in Select / DateTimePicker) auf dunklen Oberflächen unleserlich, wenn sie nicht angehoben werden.

### Teilbaum-Überschreibungen

Tokens sind vererbte Custom Properties, sodass du eine Region ohne Theme neu gestalten kannst:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Jedes hx-Element innerhalb von `aside.cool-region` übernimmt diese Werte. Beachte, dass `--hx-bg-color` auch die Wurzelcanvas selbst färbt, sodass ein Überschreiben an der Wurzel die gesamte Oberfläche neu einfärbt.

---

## Token-Referenz

| Gruppe | Tokens |
|-------|--------|
| Themenfarben ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Oberflächen | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Text | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Rahmen | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` leiten sich ab) |
| Deckkraft | `--hx-opacity-muted` |
| Backdrop | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Schatten | `--hx-color-box-shadow` (`--hx-box-shadow` leitet sich ab) |

Kontrast-Tokens gelten pro Farbrolle, nicht als ein globaler Wert — `warn` liefert beispielsweise dunkle Tinte, weil Weiß auf Bernstein durchfällt. Wähle den Kontrast jeder Rolle für ihre eigene Fläche.

---

## Datenattribute

| Attribut | Gesetzt auf | Wert |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Aufgelöster Theme-Code (`"light"`, `"dark"` oder ein eigener Code) |

Verwende es für dein eigenes theme-gesteuertes CSS:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Live-Beispiele

Echte hx-Komponenten, die auf dieser Seite laufen und vollständig durch das aktive Theme neu gestaltet werden. Wechsle zwischen den eingebauten Themes und beobachte, wie jede Farbe folgt — dies ist dieselbe oben beschriebene `HxThemeContext.switchTo()`-API, angetrieben von der Demo selbst.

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
