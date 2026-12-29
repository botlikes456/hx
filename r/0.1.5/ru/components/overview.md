# @hxbl/components

HX — это лёгкая библиотека React-компонентов, ориентированная на дизайн-систему и предназначенная для корпоративных приложений, вместе с реактивным слоем данных, на котором она построена. В этом разделе описана `@hxbl/components`; слой данных находится в [`@hxbl/data`](/data/overview).

## Пакеты

| Пакет | Описание |
|---|---|
| [`@hxbl/data`](/data/overview) | Реактивная модель данных на основе Proxy с событиями изменений по путям и без зависимостей времени выполнения |
| [`@hxbl/components`](/components/overview) | Библиотека React-компонентов: элементы форм, разметка, overlay, таблица, вкладки, загрузка файлов и выбор даты и времени с несколькими календарями |
| [`@hxbl/page`](/page/overview) | Читаемый древовидный DSL страниц для построения страниц HX из обычных данных |

## Быстрый старт

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Встроенные подписи (кнопки диалогов, сообщения загрузки, плейсхолдеры) — это ключи i18n. Библиотека не устанавливает языковой пакет по умолчанию: установите его перед отрисовкой, например `StdHxLanguages.install('en', HxI18NDefaults)`. См. [I18n](/components/i18n).

## Указатель компонентов

| Компонент | Страница | Описание |
|-----------|------|-------------|
| **Формы** | | |
| Button | [→](/components/button) | Триггер действия с системой цветов и вариантов |
| Input | [→](/components/input) | Текстовое поле ввода с префиксом/суффиксом |
| FormatInput | [→](/components/format-input) | Поле ввода форматированных чисел/даты/времени |
| Textarea | [→](/components/textarea) | Многострочный текст с автоматическим увеличением |
| Checkbox | [→](/components/checkbox) | Одиночный флажок с парой значений |
| Radio | [→](/components/radio) | Одиночная радиокнопка с возможностью снятия выбора |
| MCheckbox | [→](/components/mcheckbox) | Группа флажков |
| MRadio | [→](/components/mradio) | Группа радиокнопок |
| Select | [→](/components/select) | Выпадающий список с фильтрацией/сортировкой/очисткой |
| MSelect | [→](/components/mselect) | Выпадающий список множественного выбора с удаляемыми бейджами |
| DateTimePicker | [→](/components/date-time-picker) | Выбор даты и времени со всплывающим календарём и поддержкой нескольких календарей |
| Upload | [→](/components/upload) | Загрузка файлов с отслеживанием прогресса |
| Table | [→](/components/table) | Таблица данных с сортировкой, фильтрацией и выбором |
| WithLabel | [→](/components/with-label) | HOC строки подписи для любого компонента |
| **Разметка** | | |
| Box | [→](/components/box) | Контейнер с рамкой и внутренними отступами |
| Flex | [→](/components/flex) | Flexbox с направлением, выравниванием и промежутками |
| Grid | [→](/components/grid) | CSS Grid с 12/15/16 колонками |
| Separator | [→](/components/separator) | Горизонтальный/вертикальный разделитель |
| PenetrableBasic | [→](/components/penetrable-basic) | Семантические HTML-обёртки (HxDiv, HxH1, ...) |
| **Отображение** | | |
| Badge | [→](/components/badge) | Индикатор/тег состояния |
| Label | [→](/components/label) | Стилизованный текст с состояниями наведения/активности |
| Options Label | [→](/components/options-label) | Преобразование связанных значений в подписи опций |
| Callout | [→](/components/callout) | Встроенное предупреждающее сообщение |
| Icons | [→](/components/icons) | 62 компонента SVG-иконок |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Система модальных окон/панелей/уведомлений на основе порталов |
| Alert | [→](/components/alert) | Модальный диалог предупреждения |
| Toast | [→](/components/toast) | Неблокирующее уведомление |
| Popup | [→](/components/popup) | Всплывающее overlay, привязанное к элементу |
| Actions | [→](/components/actions) | Выпадающее меню действий |
| **Структура** | | |
| Tabs | [→](/components/tabs) | Контент с вкладками и навигацией в заголовке |
| Panel | [→](/components/panel) | Сворачиваемая панель с заголовком |
| Pagination | [→](/components/pagination) | Постраничная навигация с выбором размера страницы |
| ButtonBar | [→](/components/button-bar) | Горизонтальное группирование кнопок |
| **Валидация** | | |
| WithCheck | [→](/components/with-check) | HOC валидации и готовые варианты |
| **Общее** | | |
| Common | [→](/components/common) | Глобальная конфигурация, соглашения стилизации, проброс событий |
| Design | [→](/components/design) | Философия дизайна кода компонентов и её преимущества |
| Styling | [→](/components/styling) | Токены, слоты и CSS на основе атрибутов данных |
| Theming | [→](/components/theming) | Переключение тем и пользовательские палитры |
| I18n | [→](/components/i18n) | Система интернационализации и встроенные ключи |
| Data Attributes | [→](/components/data-attributes) | Все атрибуты `data-hx-*` для каждого компонента |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, общие внутренние хуки |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, локализация дат, ... |
| Tooltip | [→](/components/tooltip) | Общий проп `tooltip` и контекст подсказок |

## Архитектура

- **Реактивная привязка** — шаблон `$model` + `$field` через `ERO.getValue()`/`ERO.setValue()`. `$model` автоматически передаётся дочерним элементам.
- **Токены дизайна** — стилизация через атрибуты `data-*` (`data-hx-button`, `data-hx-color`). Без CSS-in-JS.
- **Глобальная конфигурация** — каждая группа компонентов предоставляет `configHx*()` для значений по умолчанию, которые читаются во время отрисовки.
- **Событийность** — всплывающие окна, overlay, вкладки и загрузка используют внутренний `EventEmitter` для взаимодействия между компонентами.

## Лицензия

Некоммерческое использование лицензируется на условиях MIT. Коммерческое использование требует бесплатной регистрации и сертификации. Каждый коммерческий проект должен регистрироваться отдельно. См. [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Для регистрации можно:

- **WeChat (быстрее)**: найдите аккаунт `bradwoo8621` и укажите "request for HXBL" в заявке в друзья.
- **GitHub issue**: создайте issue по адресу [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Issues проверяются время от времени, поэтому маршрут через WeChat обычно быстрее.

Контакт по коммерческому лицензированию: [bradwoo8621](https://github.com/bradwoo8621).
