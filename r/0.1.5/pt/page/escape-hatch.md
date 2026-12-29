# Mecanismos de escape

A maioria dos componentes HX tem um nó de página dedicado. Dois mecanismos de escape cobrem o restante: `hxc` para componentes HX que seguem as convenções de props do HX e `rc` para componentes React padrão ou tags nativas.

## `hxc`

Construtor: `hxc(component, options?, children?)`.

Renderiza um componente React HX com props compartilhadas de página. `component` é obrigatório (um tipo de componente ou nome de tag). As opções são divididas automaticamente:

- Campos HX compartilhados armazenados no nó: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` e `$tooltip`.
- Toda outra opção permanece em `props` e é passada ao componente sem alteração.

O componente recebe props no estilo HX: `$model`/`$field`, estado reativo, tokens de layout comuns HX, grupos DOM e o tooltip renderizado. `$children` são renderizados como conteúdo de página e passados como filhos React. Quando `$model` é omitido, contêineres de layout HX pais podem fornecê-lo por sua propagação normal de modelo. O `hxc` em si não é uma fronteira de propagação, mas também não adiciona propagação por conta própria.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Use `hxc` apenas para componentes HX que não têm um construtor semântico. `hxc` valida campos compartilhados, presença do componente, formato de `props` e grupos DOM. Um construtor semântico como `input(...)` é sempre preferível: ele documenta o nó, seleciona o invólucro correto e expõe as props específicas do componente no nível superior.

## `rc`

Construtor: `rc(component, props?, children?)`.

O mecanismo de escape avançado para um componente React padrão ou tag nativa sem tratamento de props HX. `props` são repassadas como estão; os filhos são renderizados como conteúdo de página e passados como filhos posicionais. `component` é obrigatório (um tipo de componente, componente `forwardRef`/`memo` ou nome de tag).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` não resolve props HX, `$model`/`$field`, `$attrs`, `$style`, `$events` ou `$tooltip`; ele apenas passa `props` e filhos renderizados. Use `hxc` para componentes HX, e prefira um construtor semântico para componentes HX que tenham um.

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
