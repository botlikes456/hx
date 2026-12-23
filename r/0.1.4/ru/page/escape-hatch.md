# Обходные механизмы

У большинства компонентов HX есть собственный узел страницы. Оставшиеся случаи покрывают два обходных механизма: `hxc` для компонентов HX, следующих соглашениям пропсов HX, и `rc` для стандартных React-компонентов или нативных тегов.

## `hxc`

Конструктор: `hxc(component, options?, children?)`.

Отрисовывает React-компонент HX с общими пропсами страницы. `component` обязателен (тип компонента или имя тега). Опции разделяются автоматически:

- Общие поля HX, хранимые на узле: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` и `$tooltip`.
- Все остальные опции остаются в `props` и передаются компоненту без изменений.

Компонент получает пропсы в стиле HX: `$model`/`$field`, реактивное состояние, общие токены разметки HX, DOM-группы и отрисованную подсказку. `$children` отрисовываются как содержимое страницы и передаются как React children. Если `$model` опущен, родительские контейнеры разметки HX могут предоставить её через обычное распространение модели. Сам `hxc` не является границей распространения, но и не добавляет распространение сам по себе.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Используйте `hxc` только для компонентов HX, у которых нет семантического конструктора. `hxc` валидирует общие поля, наличие компонента, форму `props` и DOM-группы. Семантический конструктор, такой как `input(...)`, всегда предпочтительнее: он документирует узел, выбирает правильную обёртку и предоставляет пропсы компонента на верхнем уровне.

## `rc`

Конструктор: `rc(component, props?, children?)`.

Продвинутый обходной механизм для стандартного React-компонента или нативного тега без обработки пропсов HX. `props` передаются как есть; children отрисовываются как содержимое страницы и передаются как позиционные children. `component` обязателен (тип компонента, компонент `forwardRef`/`memo` или имя тега).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` не разрешает пропсы HX, `$model`/`$field`, `$attrs`, `$style`, `$events` или `$tooltip`; он только передаёт `props` и отрисованные children. Используйте `hxc` для компонентов HX, а для компонентов HX с семантическим конструктором предпочитайте его.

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
