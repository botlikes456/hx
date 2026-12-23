# Vie di fuga

La maggior parte dei componenti HX ha un nodo di pagina dedicato. Due vie di fuga coprono il resto: `hxc` per i componenti HX che seguono le convenzioni delle prop HX e `rc` per componenti React standard o tag nativi.

## `hxc`

Costruttore: `hxc(component, options?, children?)`.

Renderizza un componente React HX con le prop condivise della pagina. `component` è obbligatorio (un tipo di componente o nome di tag). Le opzioni vengono divise automaticamente:

- Campi HX condivisi memorizzati sul nodo: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` e `$tooltip`.
- Ogni altra opzione resta in `props` e viene passata al componente invariata.

Il componente riceve prop in stile HX: `$model`/`$field`, stato reattivo, token di layout comuni HX, gruppi DOM e il tooltip renderizzato. I `$children` vengono renderizzati come contenuto di pagina e passati come figli React. Quando `$model` è omesso, i contenitori di layout HX genitori possono fornirlo tramite la loro normale propagazione del modello. `hxc` stesso non è un confine di propagazione, ma non ne aggiunge nemmeno uno proprio.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Usa `hxc` solo per componenti HX che non hanno un costruttore semantico. `hxc` valida i campi condivisi, la presenza del componente, la forma di `props` e i gruppi DOM. Un costruttore semantico come `input(...)` è sempre preferibile: documenta il nodo, seleziona il wrapper corretto ed espone le prop specifiche del componente al livello superiore.

## `rc`

Costruttore: `rc(component, props?, children?)`.

La via di fuga avanzata per un componente React standard o un tag nativo senza gestione delle prop HX. `props` vengono passate così come sono; i figli vengono renderizzati come contenuto di pagina e passati come figli posizionali. `component` è obbligatorio (un tipo di componente, un componente `forwardRef`/`memo` o un nome di tag).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` non risolve le prop HX, `$model`/`$field`, `$attrs`, `$style`, `$events` o `$tooltip`; passa solo `props` e i figli renderizzati. Usa `hxc` per i componenti HX e preferisci un costruttore semantico per i componenti HX che ne hanno uno.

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
