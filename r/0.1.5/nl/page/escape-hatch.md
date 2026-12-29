# Ontsnappingsmogelijkheden

De meeste HX-componenten hebben een toegewijde paginanode. Twee ontsnappingsmogelijkheden dekken de rest: `hxc` voor HX-componenten die de HX-propconventies volgen, en `rc` voor standaard React-componenten of native tags.

## `hxc`

Constructor: `hxc(component, options?, children?)`.

Rendert een HX React-component met gedeelde paginaprops. `component` is vereist (een componenttype of tagnaam). Opties worden automatisch gesplitst:

- Gedeelde HX-velden opgeslagen op de node: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` en `$tooltip`.
- Elke andere optie blijft in `props` en wordt ongewijzigd aan de component doorgegeven.

De component ontvangt HX-stijlprops: `$model`/`$field`, reactieve status, gedeelde HX-layouttokens, DOM-groepen en de gerenderde tooltip. `$children` worden gerenderd als paginainhoud en doorgegeven als React-children. Wanneer `$model` is weggelaten, kunnen parent-HX-layoutcontainers het leveren via hun normale modeldoorgifte. `hxc` is zelf geen doorgiftegrens, maar voegt ook niet zelf doorgifte toe.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Gebruik `hxc` alleen voor HX-componenten zonder semantische constructor. `hxc` valideert gedeelde velden, aanwezigheid van de component, de vorm van `props` en DOM-groepen. Een semantische constructor zoals `input(...)` verdient altijd de voorkeur: die documenteert de node, selecteert de juiste wrapper en stelt de componentspecifieke props op het hoogste niveau bloot.

## `rc`

Constructor: `rc(component, props?, children?)`.

De geavanceerde ontsnappingsmogelijkheid voor een standaard React-component of native tag zonder HX-props. `props` worden ongewijzigd doorgegeven; children worden gerenderd als paginainhoud en doorgegeven als positionele children. `component` is vereist (een componenttype, `forwardRef`/`memo`-component of tagnaam).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` lost HX-props, `$model`/`$field`, `$attrs`, `$style`, `$events` of `$tooltip` niet op; het geeft alleen `props` en gerenderde children door. Gebruik `hxc` voor HX-componenten, en geef de voorkeur aan een semantische constructor voor HX-componenten die er een hebben.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
