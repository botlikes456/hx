# Tematizzazione

Tutti i colori nei componenti hx sono proprietà personalizzate CSS dichiarate su `div[data-hx-root]` e `div[data-hx-portal-root]`. Un tema è semplicemente un insieme di valori per quelle proprietà, attivato dall'attributo `data-hx-theme` sugli elementi radice. Non c'è CSS-in-JS né calcolo di stili a runtime — cambiare tema scrive un attributo e tutto segue.

> **I temi inclusi sono esempi, non una dichiarazione di design.** Le palette `dark` e `fresh` esistono per dimostrare che il sistema di token funziona end-to-end. I token sono il prodotto; tratta ogni colore fornito come un segnaposto e ridisegna secondo i tuoi gusti — una palette personalizzata completa è un file CSS.

---

## Temi integrati

| Codice | Palette | Note |
|------|---------|-------|
| `light` | Base | Il predefinito; nessun file di tema necessario, i token vivono in `styles/variables/` |
| `dark` | "Graphite" | Superfici grafite, accenti peso 400, inchiostro scuro su riempimenti d'accento |
| `fresh` | "Mint" | Primario verde acqua, neutri verde-grigio, superfici quasi bianche |
| `system` | — | Segue `prefers-color-scheme`, risolvendo in `light` o `dark` |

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

`switchTo` accetta qualsiasi stringa, quindi un codice di tema personalizzato funziona allo stesso modo. Il cambio aggiorna l'attributo `data-hx-theme` su **ogni** `div[data-hx-root]` e `div[data-hx-portal-root]` del documento — inclusi i portali — senza ri-renderizzare nulla. La scelta persiste in `localStorage` (chiave `HX-THEME`) e si sincronizza tra le schede del browser.

Il valore predefinito può essere impostato globalmente:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Dentro l'albero React, `useHxTheme()` espone gli stessi metodi.

---

## Temi personalizzati

Un file di tema è un semplice file CSS condizionato dall'attributo. Copia `styles/variables/theme-dark.css` come scheletro e sostituisci i valori:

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

Importalo ovunque dopo gli stili dei componenti e cambia: `HxThemeContext.switchTo('my-brand')`.

Sovrascrivi solo i token foglia che vuoi cambiare — i token derivati seguono automaticamente. Ad esempio `--hx-border-color-hover` deriva da `--hx-border-color-hover-primary`, e i colori dei bordi disabled/readonly sono miscelati da `--hx-border-color` + `--hx-text-color-disabled` a runtime.

Se le tue superfici sono scure, alza `--hx-opacity-muted` (il predefinito chiaro è `0.5`; il tema scuro fornisce `0.75`). L'opacità si mescola verso qualunque superficie ci sia dietro, quindi gli elementi attenuati a riposo (le icone di cancellazione in select / datetime-picker) diventano illeggibili su superfici scure a meno che non vengano alzati.

### Override di sottoalbero

I token sono proprietà personalizzate ereditate, quindi puoi ri-skin una regione senza un tema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Ogni elemento hx dentro `aside.cool-region` li eredita. Nota che `--hx-bg-color` dipinge anche la tela della radice stessa, quindi sovrascriverlo sulla radice ri-tinge l'intera superficie.

---

## Riferimento dei token

| Gruppo | Token |
|-------|--------|
| Colori del tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Superfici | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Testo | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordi | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` derivano) |
| Opacità | `--hx-opacity-muted` |
| Sfondo | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Ombra | `--hx-color-box-shadow` (`--hx-box-shadow` deriva) |

I token di contrasto sono per ruolo di colore, non un unico valore globale — ad esempio warn fornisce inchiostro scuro perché il bianco fallisce sull'ambra. Scegli il contrasto di ogni ruolo per il rispettivo riempimento.

---

## Attributi data

| Attributo | Impostato su | Valore |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Codice del tema risolto (`"light"`, `"dark"` o un codice personalizzato) |

Usalo per il tuo CSS condizionato dal tema:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Esempi dal vivo

Componenti hx reali in esecuzione in questa pagina, riprogettati interamente dal tema attivo. Passa tra i temi integrati e osserva ogni colore adeguarsi — è la stessa API `HxThemeContext.switchTo()` descritta sopra, guidata dalla demo stessa.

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
