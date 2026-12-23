# Темизация

Все цвета в компонентах hx — это пользовательские свойства CSS, объявленные на `div[data-hx-root]` и `div[data-hx-portal-root]`. Тема — это просто набор значений этих свойств, активируемый атрибутом `data-hx-theme` на корневых элементах. Здесь нет CSS-in-JS и вычисления стилей во время выполнения — переключение темы записывает один атрибут, и всё следует за ним.

> **Встроенные темы — это примеры, а не заявление о дизайне.** Палитры `dark` и `fresh` существуют, чтобы доказать, что система токенов работает от начала до конца. Токены — это продукт; считайте каждый поставляемый цвет заготовкой и перекрашивайте под свой вкус — полная пользовательская палитра — это один CSS-файл.

---

## Встроенные темы

| Код | Палитра | Примечания |
|------|---------|-------|
| `light` | Базовая | Значение по умолчанию; файл темы не нужен, токены находятся в `styles/variables/` |
| `dark` | «Graphite» | Графитовые поверхности, акценты насыщенности 400, тёмные чернила на заливках акцентов |
| `fresh` | «Mint» | Бирюзовый основной цвет, зелёно-серые нейтральные, почти белые поверхности |
| `system` | — | Следует `prefers-color-scheme`, разрешается в `light` или `dark` |

### Переключение

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` принимает любую строку, поэтому пользовательский код темы работает так же. Переключение обновляет атрибут `data-hx-theme` на **каждом** `div[data-hx-root]` и `div[data-hx-portal-root]` в документе — включая порталы — без повторной отрисовки чего-либо. Выбор сохраняется в `localStorage` (ключ `HX-THEME`) и синхронизируется между вкладками браузера.

Значение по умолчанию можно задать глобально:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

В дереве React `useHxTheme()` предоставляет те же методы.

---

## Пользовательские темы

Файл темы — это обычный CSS-файл, привязанный к атрибуту. Скопируйте `styles/variables/theme-dark.css` как каркас и замените значения:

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

Импортируйте его в любом месте после стилей компонентов и переключитесь: `HxThemeContext.switchTo('my-brand')`.

Переопределяйте только конечные токены, которые хотите изменить — производные токены следуют автоматически. Например, `--hx-border-color-hover` выводится из `--hx-border-color-hover-primary`, а цвета рамок disabled/readonly смешиваются из `--hx-border-color` + `--hx-text-color-disabled` во время выполнения.

Если ваши поверхности тёмные, увеличьте `--hx-opacity-muted` (светлое значение по умолчанию `0.5`; тёмная тема поставляет `0.75`). Непрозрачность смешивается с тем, что находится сзади, поэтому приглушённые в покое элементы (значки очистки в select / datetime-picker) становятся нечитаемыми на тёмных поверхностях, если её не поднять.

### Переопределения в поддереве

Токены — это наследуемые пользовательские свойства, поэтому можно перекрасить регион без темы:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Каждый элемент hx внутри `aside.cool-region` подхватывает эти значения. Учтите, что `--hx-bg-color` также закрашивает сам корневой холст, поэтому переопределение на корне меняет оттенок всей поверхности.

---

## Справочник токенов

| Группа | Токены |
|-------|--------|
| Цвета темы ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Поверхности | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Текст | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Рамки | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` выводятся) |
| Непрозрачность | `--hx-opacity-muted` |
| Фон | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Тень | `--hx-color-box-shadow` (`--hx-box-shadow` выводится) |

Токены контраста задаются для каждой цветовой роли, а не одним глобальным значением — например, warn поставляет тёмные чернила, потому что белый не проходит на янтарном. Выбирайте контраст каждой роли для её собственной заливки.

---

## Атрибуты данных

| Атрибут | Устанавливается на | Значение |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Разрешённый код темы (`"light"`, `"dark"` или пользовательский код) |

Используйте его для собственного CSS, зависящего от темы:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Живые примеры

Настоящие компоненты hx, работающие на этой странице и полностью перекрашенные активной темой. Переключайтесь между встроенными темами и наблюдайте, как следует каждый цвет — это тот же API `HxThemeContext.switchTo()`, описанный выше, которым управляет сам демонстрационный пример.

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
