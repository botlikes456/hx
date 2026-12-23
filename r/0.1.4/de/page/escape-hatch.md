# Escape Hatches

Die meisten HX-Komponenten haben einen eigenen Seitenknoten. Zwei Escape Hatches decken den Rest ab: `hxc` für HX-Komponenten, die den HX-Prop-Konventionen folgen, und `rc` für Standard-React-Komponenten oder native Tags.

## `hxc`

Konstruktor: `hxc(component, options?, children?)`.

Rendert eine HX-React-Komponente mit den gemeinsamen Props der Seite. `component` ist erforderlich (ein Komponententyp oder Tag-Name). Die Optionen werden automatisch aufgeteilt:

- Gemeinsame HX-Felder, die am Knoten gespeichert werden: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` und `$tooltip`.
- Jede andere Option bleibt in `props` und wird unverändert an die Komponente übergeben.

Die Komponente erhält HX-artige Props: `$model`/`$field`, reaktiven Zustand, gemeinsame HX-Layout-Tokens, DOM-Gruppen und den gerenderten Tooltip. `$children` werden als Seiteninhalt gerendert und als React-Children übergeben. Wenn `$model` weggelassen wird, können übergeordnete HX-Layout-Container es über ihre normale Modellweitergabe bereitstellen. `hxc` selbst ist keine Weitergabegrenze, fügt aber auch von sich aus keine Weitergabe hinzu.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Verwende `hxc` nur für HX-Komponenten, die keinen semantischen Konstruktor haben. `hxc` validiert gemeinsame Felder, das Vorhandensein der Komponente, die `props`-Form und DOM-Gruppen. Ein semantischer Konstruktor wie `input(...)` ist immer vorzuziehen: Er dokumentiert den Knoten, wählt den richtigen Wrapper und legt die komponentenspezifischen Props auf die oberste Ebene.

## `rc`

Konstruktor: `rc(component, props?, children?)`.

Der fortgeschrittene Escape Hatch für eine Standard-React-Komponente oder ein natives Tag ohne HX-Prop-Behandlung. `props` werden unverändert durchgereicht; Children werden als Seiteninhalt gerendert und als positionelle Children übergeben. `component` ist erforderlich (ein Komponententyp, eine `forwardRef`/`memo`-Komponente oder ein Tag-Name).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` löst keine HX-Props, `$model`/`$field`, `$attrs`, `$style`, `$events` oder `$tooltip` auf; es übergibt nur `props` und gerenderte Children. Verwende `hxc` für HX-Komponenten und ziehe für HX-Komponenten mit semantischem Konstruktor diesen vor.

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
