# Tabs

## Utilizzo base

Contenuto a schede con navigazione nell'intestazione e cambio del corpo. Ogni scheda è definita come oggetto nell'array `content`.

L'indicatore della scheda attiva e lo scorrimento dell'intestazione usano offset logici. In direzione RTL le schede sono disposte da destra a sinistra, l'indicatore parte dal bordo inline-start (destra) e il menu a discesa delle schede in overflow si attacca al bordo inline-end (sinistra).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo, passato a tutti i corpi delle schede |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso di campo del modello annidato |
| `content` | `HxTab[]` | **obbligatorio** | Array di definizioni di schede |
| `border` | `boolean` | `false` | Mostra un bordo attorno alla striscia di intestazione e all'area di contenuto; quando attivo, l'indicatore scorrevole di scheda attiva è nascosto |
| `borderRadius` | `HxTabsBorderRadius` | — | Raggio del bordo |
| `contentPaddingX` | `HxTabsPaddingX` | — | Padding orizzontale del corpo. Il fallback di 12px si applica solo quando né `padding-x` né `padding-y` sono impostati |
| `contentPaddingT` | `HxTabsPaddingT` | — | Padding superiore del corpo |
| `contentPaddingB` | `HxTabsPaddingB` | — | Padding inferiore del corpo |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Display CSS per il contenuto del corpo della scheda |
| `restoreScroll` | `boolean` | `true` | Ripristina la posizione di scorrimento tornando a una scheda precedentemente visualizzata |

## Definizione HxTab

Ogni elemento in `content`:

| Prop | Tipo | Obbligatorio | Descrizione |
|------|------|----------|-------------|
| `mark` | `string` | no | Identificatore univoco usato per la navigazione programmatica e come valore `data-hx-tab-mark` |
| `header` | `ReactNode` | no | Contenuto renderizzato nell'intestazione della scheda |
| `body` | `ReactNode` | no | Contenuto renderizzato quando questa scheda è attiva |
| `defaultActive` | `boolean` | no | Scheda attiva iniziale; altrimenti è attiva la prima scheda |
| `$visible` | `VisiblePropValue<T>` | no | Booleano, funzione valutata al mount / ri-render del padre o monitor `{on, handle}`. Le schede nascoste vengono comunque renderizzate con `data-hx-visible="no"`; i loro corpi restano montati (i corpi inattivi hanno `display: none`), quindi lo stato della scheda è conservato. Le schede nascoste non entrano mai nel menu a discesa di overflow e non possono essere attivate, anche tramite `active()`. Quando la scheda attiva diventa nascosta, l'attivazione avanza automaticamente alla scheda disponibile più vicina |
| `$disabled` | `DisabledPropValue<T>` | no | Booleano, funzione valutata al mount / ri-render del padre o monitor `{on, handle}` — non può essere selezionata; una scheda attiva che diventa disabilitata avanza automaticamente allo stesso modo |

## Sotto-componenti

Gli interni `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **non** sono esportati dal barrel del pacchetto.

- **`HxTabsHeader`** — Riga di intestazioni delle schede, inclusi l'indicatore scorrevole della scheda attiva e il selettore "more" di overflow
- **`HxTabsBody`** — Contenitore di tutti i corpi delle schede
- **`HxTabHeader`** — Intestazione della singola scheda (click o tastiera per cambiare)
- **`HxTabBody`** — Corpo della singola scheda; i corpi inattivi restano montati e vengono nascosti con `display: none`

## Navigazione da tastiera

- **Invio / Spazio** — Attiva l'intestazione della scheda focalizzata
- **Tab** — Sposta il focus nella riga di intestazione / nel contenuto della scheda attiva usando il normale ordine del browser

Non c'è navigazione con freccia sinistra / destra a livello di gruppo. Ogni intestazione è un proprio tab stop.

## Hook

- `useHxTabs()` — contesto del contenitore guidato da eventi: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, ciascuno con listener `on…` / `off…`
- `useHxTabHeader()` — contesto dell'intestazione della scheda guidato da eventi: `checkActive`, `active`, solo registrazione dei listener
- `useHxTabBody()` — contesto del corpo della scheda guidato da eventi: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — consente a un componente dentro una scheda di attivare da solo una scheda

Questi hook sono esportati dal barrel del pacchetto. Da fuori di un sottoalbero tabs, raggiungili tramite la gerarchia: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (vedi [Hooks](/components/hooks#usehxhierarchy)).

## Eventi DOM nativi

Tutti gli eventi vengono inoltrati. Nella pratica, il cambio di scheda è gestito internamente tramite click sulle intestazioni e navigazione da tastiera. `onClick` sulle intestazioni delle schede è disponibile ma di solito non necessario — reagisci tramite binding `$model` o il contesto condiviso.

## Configurazione globale

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Scheda disabilitata

## Senza bordo

`border` è disattivato per impostazione predefinita: si vede l'indicatore scorrevole attivo e nessuna cornice viene disegnata attorno a intestazione o corpo.

## Schede in overflow

Quando l'intestazione esaurisce lo spazio, le schede rimanenti si comprimono in un menu a discesa "more" fissato al bordo inline end (il bordo sinistro in RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
