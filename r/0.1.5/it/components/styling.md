# Sistema di stile

Gli stili hx sono proprietà personalizzate CSS semplici, organizzate come token, slot per elemento e stati guidati da attributi data. Non c'è CSS-in-JS, nessuna generazione di stili a runtime e nessuna API di nomi di classe: la superficie di stile pubblica di un componente sono i suoi **attributi data** più le **proprietà personalizzate che leggono**.

Questa pagina spiega il meccanismo. Per i valori di colore e i file dei temi vedi [Tematizzazione](/components/theming).

---

## Cascade e ambito

Ogni foglio di stile della libreria viene importato dentro un cascade layer:

```css
@layer hx;
```

All'interno del layer, `src/styles/` è diviso in quattro parti:

| Parte | Ruolo |
|------|------|
| `variables/` | Token di design dichiarati su `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Regole di slot per elemento condivise da ogni componente (colore, sfondo, bordo, padding, margin, gap, width, height, transition, visibility) |
| `components/<name>/` | Moduli per componente (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Reset con ambito per le due radici, più un reset opzionale della pagina abilitato da `data-hx-reset-styles` |

Poiché la libreria vive in `@layer hx`, qualsiasi regola applicativa **non stratificata** batte qualsiasi regola hx senza trucchi di specificità o `!important`. Se la tua app usa anche layer, dichiarali dopo `hx` per ottenere lo stesso risultato.

Nulla fuori da `div[data-hx-root]` e `div[data-hx-portal-root]` viene stilizzato dalla libreria, e i portali sono tematizzati insieme alla radice.

---

## Token

Tutte le decisioni di design sono token. Sono proprietà personalizzate semplici dichiarate sulle due radici, quindi ereditano ovunque e possono essere lette o sovrascritte da qualsiasi antenato.

| Gruppo | Esempi |
|-------|----------|
| Colori del tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Superfici | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Testo | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordi e raggio | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Spaziatura | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Dimensioni | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Tipografia | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Movimento | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

I token derivati seguono automaticamente i propri input: `--hx-border-color-hover` è definito come `var(--hx-border-color-hover-primary)`, e i colori dei bordi disabled/readonly sono miscelati da `--hx-border-color` e `--hx-text-color-disabled` a runtime.

---

## Slot: `--hx-*-this` e `--hx-*-this-default`

Ogni elemento che partecipa a uno slot di stile deriva lo slot da tre livelli, controllati in questo ordine:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — l'**override del consumatore**. Impostalo sull'elemento (inline o tramite una classe) per sovrascrivere un elemento senza toccare il CSS del componente.
2. `--hx-color-this-default` — il **predefinito del componente**. Impostato dalle regole del componente stesso; è ciò che rende blu un bottone `primary`.
3. Il fallback — `revert` per il colore (eredita), `transparent` per lo sfondo, `0` per la spaziatura e così via.

Lo stesso pattern esiste per sfondo (`--hx-bg-color-this`), colore del bordo (`--hx-border-color-this`), padding, margin, gap, width, height, raggio del bordo, larghezza del bordo, transition e display. Gli interni simili a icone usano slot di dimensione.

Due conseguenze da ricordare:

- Una variante di componente è solo una regola che assegna un `-this-default`; sovrascrivere `-this` sull'elemento vince indipendentemente dalla variante.
- Lo stato disabilitato usa la propria coppia, `--hx-color-disabled-this` / `-default`, così disabilitare un elemento non perde mai i colori abilitati.

---

## Gli stati derivano dagli attributi data

Le prop vengono compilate in attributi `data-hx-*` da un `HxDataPropToAttrValueComputer` per componente. Il CSS non legge mai nomi di classe; si basa sugli attributi:

| Attributo | Scritto da | Consumato come |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | prop `color` / `variant` | Mappa `--hx-color-polychrome-this` sui token di ruolo corrispondenti |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | prop di spaziatura | Assegna i valori di slot per quell'elemento |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Sostituisce i valori di slot disabled/readonly |
| `data-hx-visible` | `$visible` | Nasconde senza smontare |
| `data-hx-focus` | gestione del focus | Regole dell'anello di focus |
| `data-hx-theme` | contesto del tema | Seleziona il blocco di token del file del tema |

Il contratto degli attributi è unidirezionale: la libreria li imposta e il CSS dell'applicazione può corrispondervi. Non rinominarli nel codice dell'app.

Gli stati interattivi sono guidati da attributi o pseudo-classi: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. I moduli di stato per componente vivono accanto a `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Override: tre livelli

Scegli il livello più ristretto che fa il lavoro.

**1. Livello token (globale o sottoalbero).** Le proprietà personalizzate ereditano, quindi un wrapper ri-tinge tutto ciò che contiene:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Livello slot (un elemento).** Sovrascrivi direttamente lo slot `-this` quando deve cambiare un solo elemento:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Livello regola (struttura).** Per cose che i token non coprono, scrivi CSS non stratificato che corrisponda agli attributi data:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Preferisci i primi due: token e slot sopravvivono ai cambiamenti del markup interno, i selettori a livello di regola potrebbero non farlo.

---

## Valori predefiniti globali tramite `configHx*`

I valori predefiniti dei componenti sono configurabili anche senza CSS. Ogni componente esporta una funzione `configHx<Name>`; i valori predefiniti di layout/stile vengono applicati al computer degli attributi:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Usalo per convenzioni a livello di progetto e token/slot per i valori visivi.

---

## RTL e proprietà logiche

Tutte le regole di spaziatura e posizionamento usano proprietà logiche (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Lo stesso foglio di stile guida LTR e RTL; la direzione di scrittura proviene dal documento (`dir`) e il portale la eredita. I file dei temi e le regole dei componenti non hardcodano mai sinistra/destra.

---

## Aggancio del tema

Un tema è un blocco di override di token condizionato da `data-hx-theme`. Poiché gli slot leggono i token in modo pigro, cambiare l'attributo ri-tinge ogni componente senza ri-renderizzare React. Vedi [Tematizzazione](/components/theming) per i temi integrati, lo scheletro di un tema personalizzato e `HxThemeContext`.

---

## Trappole comuni

- Non usare `!important`; il cascade layer dà già la precedenza alle tue regole non stratificate.
- Non affidarti alla struttura DOM interna (classi, profondità di annidamento); punta invece agli attributi data.
- Le prop scorciatoia `paddingY` / `marginY` sono ombreggiate dove un componente dichiara i propri valori predefiniti superiore/inferiore — per `HxBox` usa `paddingT` più `paddingB`.
- I file di token dei temi sovrascrivono solo valori; se un componente hardcoda un valore letterale fuori da `variables/`, il tema non può raggiungerlo. Segnala invece questi leak anziché rattopparli per tema.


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
