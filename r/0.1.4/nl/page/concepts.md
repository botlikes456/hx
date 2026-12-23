# Concepten

De pagina-DSL is de declaratieve vorm van de HX React-componenten: elke node rendert precies één HX-component, dus een paginaboom is logisch identiek aan het schrijven van dezelfde componenten in React/JSX. Deze pagina legt de conventies uit die elke node deelt.

## Een pagina is een gewone databoom

Constructors geven gewone objecten terug met een `$nodeType`-discriminator. Containerchildren leven in `$children`, altijd achteraan. Geen enkele constructor rendert iets; renderen gebeurt alleen in `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

De discriminator heeft voorvoegsel `$` zodat deze nooit kan botsen met een componentprop of een DOM-attribuut. Componentprops zoals `color`, `variant` en `$disabled` staan op het hoogste niveau van de node.

Containernodes zijn `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` en `drawer`. Andere containerachtige nodes (`tabs`, tabelcellen) dragen geneste paginainhoud in hun velden. Contentslots accepteren strings, getallen, React-elementen, arrays en geneste paginanodes waar het veldtype `PageContentOrReactNode` is.

## Calling-conventies van constructors

Elke constructor neemt eerst parent-opties en als laatste children; elk deel mag worden weggelaten waar de component zonder dat deel zin heeft:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Fabrieken met een content-first-argument volgen hetzelfde idee voor hun label of bericht:

| Oproep | Eerste argument | Opmerkingen |
| --- | --- | --- |
| `button(text, options?)` | labeltekst of inhoud | `text` is vereist. |
| `label(text?, options?)` | labeltekst of inhoud | Laat `text` weg wanneer gebonden via `$model`/`$field`; `label(options)` is ook geldig. |
| `badge(text?, options?)` | badgetekst of inhoud | Laat `text` weg wanneer gebonden via `$model`/`$field`; `badge(options)` is ook geldig. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | labeltekst of inhoud van het besturingselement | Laat de tekst weg wanneer het besturingselement geen label heeft; `checkbox(options)` is ook geldig. |
| `basic(tag, options?, children?)` | semantische tag | `tag` is een van de `HxBasicTag`-waarden of `fragment`. |
| `icon(name, options?)` | vooraf ingestelde pictogramnaam | Gebruikt een van de 62 ingebouwde pictogramnamen. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | alleen opties | Formaatvarianten nemen eerst het patroon: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | alleen opties | `callout.<kind>({message, ...})` levert de vooraf ingestelde soort. |
| `page.flex.*` / `page.grid.*` | opties en/of children | Markeert de gebouwde node als de paginaroot. |

## Props en de vier groepen

Componentprops worden afgevlakt op het hoogste niveau van een node. Vier groepen blijven apart omdat het DOM-zorgen of pagina-niveau-compositie zijn in plaats van componentprops:

- `$attrs` — doorgegeven DOM-attributen van het gerenderde element.
- `$style` — inline CSS (`CSSProperties`).
- `$events` — DOM-eventhandlers met de signatuur `(event, model, context)`.
- `$tooltip` — tekst, paginainhoud of `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` accepteert een object of een array van attribuutnamen:

- De objectvorm koppelt HTML-attributen aan gewone waarden. `data-*`-attributen accepteren daarnaast een `(model, context) => value`-functie, opnieuw berekend uit het model bij elke wijziging. Voor `data-*`-waarden rendert `true` als lege attribuutwaarde, weglaten `false`/`null`/`undefined` het attribuut, en andere waarden worden naar string omgezet.
- De arrayvorm is een shorthand wanneer elk attribuut een leeg-string-vlag is, bijvoorbeeld `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Binnen de objectvorm somt `emptyValued` attributen op die als lege string worden geschreven, zodat vlaggen en gewaardeerde attributen in één object kunnen worden gemengd:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Expliciete eigenschappen hebben voorrang boven dezelfde naam in `emptyValued`. De beschikbare attribuutnamen hangen af van het gerenderde element; de sectie `bases` van het vocabulaire somt ze per elementtype op.

Voor aangepaste styling of het lokaliseren van componenten geef je de voorkeur aan `data-*`-attributen boven `className`. Componenten schrijven ook automatisch hun eigen `data-hx-*`-attributen (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, wrappermarkeringen, statusmarkeringen, ...). Geef die gegenereerde attributen niet door via `$attrs`.

### `$events`

Handlers ontvangen `(event, model, context)`:

- `event` is het React-synthetische event.
- `model` is het opgeloste reactieve model (expliciet of geërfd; `undefined` wanneer geen).
- `context` is de HX-context (`overlay`, `checks`, tooltip, hiërarchie, thema en taal).

De beschikbare `onXxx`-namen hangen af van het gerenderde element. `onClick`-handlers van button en label zijn beschermd door de herhaalde-eventbewaking (AEMT) van de component: terwijl een handler nog draait, wordt een tweede klik genegeerd; een promise-teruggevende handler houdt de bewaking vast tot deze resolved.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

De objectvorm accepteert precies `content`, `position`, `zIndex`, `showDelay` en `hideDelay`. `content` mag tekst, een paginanode of een React-node zijn. Pictogrammen en basiselementen accepteren alleen de DOM-groepen die hun component ondersteunt; zie hun secties voor details.

## Gedeelde Hx-props

Elke node somt alleen de gedeelde props op die zijn component daadwerkelijk accepteert. Ze zijn niet op elke node beschikbaar.

| Prop | Vormen | Betekenis |
| --- | --- | --- |
| `$model` | `HxObject` | Reactief model dat de node leest en schrijft. Containers geven het door (of het submodel dat uit hun eigen `$field` is opgelost) aan directe children. |
| `$field` | padstring | Veldpad relatief aan de `$model` van de node; ondersteunt `a.b`, `a.b.[0]`, `./`, `../` en `/abs`. Het opgeloste pad wordt automatisch blootgesteld als `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | Of het element zichtbaar is (standaard `true`). Verborgen elementen krijgen `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | Of het element uitgeschakeld is (standaard `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | Alleen-lezen-status op input, format-input, textarea en datum-tijdkiezers. |
| `$change` | `{on, handle}` \| array van regels | Model-change-listener; retourneer `'repaint'` (of een array die het bevat) om een hertekening aan te vragen. |
| Sizes | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Grootte-tokens (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Paddingtokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Margeretokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Border | `border`, `borderRadius` | Randvlag en radiustoken. |
| Celplaatsing | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Celplaatsing binnen een flex- of grid-parent. Ze koppelen intern aan de stijlprops `fGrow` / `gCol` van de component. |

Toepasbaarheidsopmerkingen:

- `HxStdProps`-componenten voegen `$visible` + `$change` toe; `HxEditProps` voegt `$disabled` toe; alleen-lezen-velden voegen `$readonly` toe; enkelveldsformuliercomponenten voegen `$model`/`$field` toe met `$field` vereist.
- `HxCommonProps` voegt de grootte-, ruimte-, rand- en celplaatsingsprops toe; nodes mogen ook de DOM-groepen en `$tooltip` accepteren zoals vermeld in hun veldset.
- `$disabled` ontbreekt op `flex`, `grid`, `panel`, `tabs`, `table` en `pagination`. Overlaynodes nemen geen grootte-/ruimtetokens; ze leggen overlay-specifieke velden bloot.
- `basic`-elementen accepteren alleen `$model` en de DOM-groepen; `icon` accepteert alleen marges, `$style` en `data-hx-*`-`$attrs`.
- `$model`-doorgifte loopt door `flex`, `grid`, `box`, `panel`, `tabs` en `basic`. Een expliciete child-`$model` overschrijft de geërfde. Overlaysjablonen ontvangen het model dat aan `context.overlay.show(id, model)` is meegegeven.

### Reactieve statusvormen

De boolean-, functie- en monitorvorm werken op dezelfde manier voor `$visible`, `$disabled` en `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

De functievorm wordt geëvalueerd bij mount en wanneer de functie-identiteit verandert, maar wordt niet opnieuw geëvalueerd bij modelwijzigingen. Gebruik de monitorvorm voor modelgestuurde status. In een monitor is `on` een pad of array van paden relatief aan `$model`; `handle` geeft de nieuwe boolean terug; `default` levert de initiële waarde zonder `handle` aan te roepen. Een `undefined`-return wordt behandeld als `true` voor `$visible` en `false` voor `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` accepteert een regel of een array van regels. Het vereist `$model` om de paden op te lossen en erop te abonneren. Retourneer `null`, `undefined`, niets of een andere waarde voor geen hertekening.

## Modelbinding en overerving

Maak een model met `ERO.reactive` uit [`@hxbl/data`](/data/overview), bind de rootcontainer met `$model` en laat afstammelingen `$field` gebruiken:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Een container met `$field` lost dat pad op als submodel voordat het aan children wordt doorgegeven; geneste containers zetten de doorgifte voort. Afstammelingnodes kunnen daardoor `$model` weglaten en `$field` relatief aan het geërfd model gebruiken. Padnotatie ondersteunt puntpaden, array-indexen (`items.[0].name`), punt-relatief (`./name`), parent-relatief (`../name`) en absolute (`/customer.name`) vormen.

Wanneer een model is gebonden, krijgt het gerenderde element `data-hx-model-path` met het opgeloste pad, bijvoorbeeld `data-hx-model-path="customer.name"`. Het wordt weggelaten wanneer geen reactief model is gebonden.

## With-label- en with-check-wrappers

Formuliernodes die labels en validatie ondersteunen, accepteren de wrappervelden direct in plaats van extra layoutnodes te vereisen.

### With-label-velden

`$label`, `$labelTooltip` en `$labelBox` bestaan op label en badge en op de ondersteunde formuliervelden. Met `$label` of `$labelTooltip` rendert de node via `HxWithLabel`, wat een labelrij boven de component toevoegt. Zonder een van beide rendert de gewone component en wordt `$labelBox` genegeerd.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` is paginainhoud. `icon` selecteert `'required'` (standaard), `'info'`, `'question'`, of een willekeurige aangepaste paginainhoud/React-node.

### With-check-velden

`$check`, `alwaysKeepMessageDOM`, `$checkBox` en `$checkMsg` bestaan op formuliernodes met een with-check-wrapper; upload ondersteunt `$check` en `$checkMsg` maar niet `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` is één regel:

- `on` — pad(en) om te bewaken; standaard het `$field` van de node. Som elk veld op dat `handle` leest.
- `handle(event, model, context)` — retourneer `undefined` om te slagen, een string voor een foutbericht, of `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — beperkt welke handmatige `context.checks.check(...)`-dispatches de regel draaien; waardewijzigingen negeren het.
- `alwaysKeepMessageDOM` — render altijd het berichtelement om layoutverschuiving te voorkomen.

Voer meerdere controles van één veld uit binnen één `handle` en geef de eerste fout terug.

## Internationalisatie

Strings die aan componenten worden doorgegeven zijn i18n-sleutels wanneer ze met `~` beginnen, bijvoorbeeld `label('~Common.Save')`. Het `~`-voorvoegsel wordt opgelost via het geïnstalleerde HX-taalpakket; escape een letterlijke tilde met `\~`. Modelgebonden waarden kunnen voor vertaling kiezen met `valueUseI18N` op label, badge en button.

## Validatie en renderen

`validatePage(tree)` verzamelt elk probleem dat het vindt in plaats van te gooien. `renderRoot` en `renderPage` valideren eerst en geven een `<pre>`-foutelement terug met elk probleem wanneer de boom ongeldig is. Zie [Runtime en validatie](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
