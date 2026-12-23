# Pagination

## Базовое использование

Элемент постраничной навигации с необязательным выбором размера страницы.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Обязательно.** Реактивная модель; внутренняя нормализованная копия управляет отрисовкой, а изменения записываются обратно в неё (или через `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели для `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Доступные варианты размера страницы. Текущий `pageSize` добавляется, а список сортируется |
| `showPageSize` | `boolean` | `false` | Имеет значение только при единственном размере: выводит размер как текст только для чтения. При нескольких размерах селектор отображается всегда |
| `gapX` | `HxGap` | `'xs'` | Горизонтальный промежуток между элементами управления |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Сопоставить нестандартную структуру модели с данными пагинации |
| `write` | `($model, data, context) => void` | — | Пользовательская запись обратно (заменяет запись в модель по умолчанию) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Текст или ключ i18n после номера страницы, например `/` в `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Текст или ключ i18n после числа размера страницы, например `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Текст или ключ i18n перед общим числом элементов, например `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Текст или ключ i18n после общего числа элементов, например `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Текст или ключ i18n между общим числом и размером страницы, например `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Показывать вращающийся индикатор поверх элемента управления, пока выполняется колбэк изменения (позиция `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Асинхронный колбэк при смене страницы; изменение откатывается при отклонении |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Асинхронный колбэк при смене размера страницы; изменение откатывается при отклонении |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Вызывается один раз после применения и записи изменения номера страницы/размера; ошибки логируются и никогда не откатывают изменение |

## Примечания об отрисовке

Кнопка предыдущей страницы отключена на странице 1; кнопка следующей страницы не отрисовывается на последней странице. Общее число элементов отрисовывается в формате разделителей тысяч `nf0`.

## Колбэки изменений

`onPageNumberChange` / `onPageSizeChange` получают **обычный снимок** внутренних данных пагинации как `data`. Изменение `totalPages` / `totalItems` в снимке внутри колбэка — поддерживаемый способ отразить результаты сервера: изменённые поля автоматически записываются обратно в `$model`, а элемент управления перерисовывается. Колбэк размера страницы также может сбросить `pageNumber` (например, вернуться на страницу 1 после изменения размера); изменение самого поля, вызвавшего изменение, не имеет эффекта. Когда возвращённый промис отклоняется, поле-триггер откатывается к предыдущему значению как во внутренней модели, так и в `$model`.

Пока колбэк выполняется, элемент управления блокирует дальнейшее взаимодействие полноразмерным overlay (включая клики мышью). Проп `loading` только управляет видимостью вращающегося индикатора в этот период — блокировка взаимодействия действует во всех режимах. Ввод с клавиатуры в уже открытом всплывающем окне overlay не охватывает.

`onPageChanged` вызывается после того, как `onPageNumberChange` / `onPageSizeChange` завершились и (возможно изменённый) снимок записан обратно в `$model`, один раз на успешное взаимодействие. В отличие от двух других колбэков, его отклонение ничего не откатывает — изменение остаётся применённым, а ошибка логируется в консоль. Используйте его для последующих действий, которые не должны отменять изменение, например для обновления тела таблицы, привязанной к той же модели пагинации (`HxTable` подключает обновление своего тела через этот колбэк).

## Условная отрисовка

- Кнопки предыдущей/следующей страницы и выпадающий список номеров страниц отрисовываются только при `totalPages > 1`.
- Селектор размера страницы отрисовывается, когда объединённый список размеров содержит более одного элемента. При ровно одном элементе `showPageSize` показывает текст размера только для чтения.
- Подпись-запятая после общего числа отрисовывается только при наличии элемента размера страницы.

## Внутренняя модель (`HxPaginationData`)

| Поле | Тип | Описание |
|-------|------|-------------|
| `pageSize` | `number` | Элементов на страницу |
| `pageNumber` | `number` | Текущая страница (начиная с 1) |
| `totalPages` | `number` | Общее число страниц |
| `totalItems` | `number` | Общее число элементов |

> **Не прикрепляйте слушатели `ERO.on` к полям данных пагинации.** Компонент синхронизирует своё внутреннее состояние страницы и модель в несколько шагов при каждом изменении, поэтому слушатели полей получат несколько событий за одно взаимодействие и увидят промежуточные значения. Реагируйте на изменения пагинации через `onPageNumberChange` / `onPageSizeChange` — они срабатывают один раз за взаимодействие, после записи в модель, а их отклонение приводит к откату к предыдущему значению.

## Утилита

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Глобальная конфигурация

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Селектор размера страницы

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
