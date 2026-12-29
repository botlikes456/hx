# Thema's

Alle kleuren in hx-componenten zijn CSS-custom-properties gedeclareerd op `div[data-hx-root]` en `div[data-hx-portal-root]`. Een thema is gewoon een set waarden voor die properties, geactiveerd door het `data-hx-theme`-attribuut op de rootelementen. Er is geen CSS-in-JS en geen runtime-stijlberekening — een thema wisselen schrijft één attribuut en alles volgt.

> **De meegeleverde thema's zijn voorbeelden, geen ontwerpstatement.** De paletten `dark` en `fresh` bestaan om te bewijzen dat het tokensysteem end-to-end werkt. De tokens zijn het product; behandel elke meegeleverde kleur als placeholder en restyle naar je eigen smaak — een volledig aangepast palet is één CSS-bestand.

---

## Ingebouwde thema's

| Code | Palet | Opmerkingen |
|------|---------|-------|
| `light` | Basis | De standaard; geen themabestand nodig, tokens leven in `styles/variables/` |
| `dark` | "Graphite" | Graphite-oppervlakken, accenten met gewicht 400, donkere inkt op accentvullingen |
| `fresh` | "Mint" | Teal primair, groen-grijze neutralen, bijna-witte oppervlakken |
| `system` | — | Volgt `prefers-color-scheme` en resolveert naar `light` of `dark` |

### Wisselen

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` accepteert elke string, dus een aangepaste themacode werkt op dezelfde manier. Wisselen werkt het `data-hx-theme`-attribuut bij op **elke** `div[data-hx-root]` en `div[data-hx-portal-root]` in het document — inclusief portalen — zonder iets opnieuw te renderen. De keuze blijft bewaard in `localStorage` (sleutel `HX-THEME`) en synchroniseert tussen browsertabbladen.

De standaard kan globaal worden ingesteld:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Binnen de React-boom biedt `useHxTheme()` dezelfde methoden.

---

## Aangepaste thema's

Een themabestand is een gewoon CSS-bestand dat door het attribuut wordt gegate. Kopieer `styles/variables/theme-dark.css` als skelet en vervang waarden:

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

Importeer het overal na de componentstyles en wissel: `HxThemeContext.switchTo('my-brand')`.

Overschrijf alleen de bladtokens die je wilt wijzigen — afgeleide tokens volgen automatisch. Bijvoorbeeld: `--hx-border-color-hover` is afgeleid van `--hx-border-color-hover-primary`, en de uitgeschakelde/alleen-lezen randkleuren worden tijdens runtime gemengd uit `--hx-border-color` + `--hx-text-color-disabled`.

Als je oppervlakken donker zijn, verhoog `--hx-opacity-muted` (de lichte standaard is `0.5`; dark levert `0.75`). Opaciteit mengt naar het oppervlak erachter, dus verduisterde affordances in rust (de wis-pictogrammen in select / datetime-picker) worden onleesbaar op donkere oppervlakken tenzij verhoogd.

### Subtree-overschrijvingen

Tokens zijn overgeërfde custom properties, dus je kunt een regio opnieuw skinnen zonder thema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Elk hx-element binnen `aside.cool-region` neemt deze over. Let op: `--hx-bg-color` schildert ook het rootcanvas zelf, dus het overschrijven op de root hertint het hele oppervlak.

---

## Tokenreferentie

| Groep | Tokens |
|-------|--------|
| Themakleuren ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Oppervlakken | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Tekst | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Randen | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` zijn afgeleid) |
| Opaciteit | `--hx-opacity-muted` |
| Backdrop | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Schaduw | `--hx-color-box-shadow` (`--hx-box-shadow` is afgeleid) |

Contrasttokens gelden per kleurrol, niet als één globale waarde — bijv. warn levert donkere inkt omdat wit faalt op amber. Kies het contrast voor elke rol op basis van de eigen vulling.

---

## Data-attributen

| Attribuut | Ingesteld op | Waarde |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Opgeloste themacode (`"light"`, `"dark"`, of een aangepaste code) |

Gebruik het voor je eigen thema-gegate CSS:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Live voorbeelden

Echte hx-componenten die op deze pagina draaien, volledig gerestyled door het actieve thema. Wissel tussen de ingebouwde thema's en kijk hoe elke kleur volgt — dit is dezelfde `HxThemeContext.switchTo()`-API die hierboven is beschreven, aangestuurd door de demo zelf.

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
