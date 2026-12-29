# フォームオプションとピッカー

このページでは、オプションベースのコントロール、日時ピッカー、アップロードについて説明します。フォーム入力と同様に、これらは `$field` を介してリアクティブモデルにバインドされ（`$model` は継承可能）、後述する with-check と with-label のフィールドをサポートし、コンポーネントが許す範囲で DOM グループと `$tooltip` を受け付けます。

## 共通のオプションソース

`mCheckbox`、`mRadio`、`select`、`mSelect`、`optionsLabel` は 1 つのオプションモデルを共有します。

オプションは `{value, label, selectedLabel?, $visible?, $disabled?}` です。`label` と `selectedLabel` はページコンテンツ（文字列、ページノード、React ノード）を受け付けます。

`options` は必須で、以下を受け付けます。

- オプションの静的配列、または
- 同期/async プロバイダー関数 `(model, context) => options | Promise<options>`。

プロバイダーはモデルと HX コンテキストを受け取るため、バインドされたモデルを読み取れます。モデルのパスが変化したときに動的なオプションを再読み込みするには `optionsDependsOn`（パスまたはパスの配列）を使用します。`onOptionsChange` はオプションが変化したときの動作を制御します。`'none'`、`'clear'`（デフォルト）、またはマッピング関数 `(options) => option | undefined` のいずれかです。

読み込み中/空のテキストフィールドはページコンテンツを受け付け、デフォルトでは HX の i18n キーを使用します。`optionsOnLoadKey`（`~HxCommon.SelectOptionsOnLoad`）と `noOptionsKey`（`~HxCommon.SelectNoOptions`）です。

## `mCheckbox`

コンストラクター: `mCheckbox(options)`。`options` と `$field` は必須です。

複数オプションのチェックボックスグループです。バインドされたモデルの値は、選択された値の配列です。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `options` | option source | 必須 | 静的配列またはプロバイダー関数。 |
| `$field` | string | 必須 | 選択された配列にバインドされるモデルパス。 |
| `optionsDependsOn` | string \| string[] | — | 動的なオプションを再読み込みするパス。 |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | オプションが変化したときの動作。 |
| `toModel` / `fromModel` | function | — | コントロールの値配列と保存されたモデル値の間の変換。 |
| `maxChecked` | `number` | — | チェックできるオプションの最大数。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | グループのレイアウト方向。 |
| `lanes` | `number` | — | レイアウトのレーン数。 |
| `gapX`、`gapY` | `HxGap` | — | オプション間の間隔。 |
| `enterToSwitchValue` | `boolean` | — | Enter でオプションを切り替えるかどうか。 |
| `spaceToSwitchValue` | `boolean` | — | Space でオプションを切り替えるかどうか。 |
| `optionsOnLoadKey`、`noOptionsKey` | page content | i18n defaults | 読み込み中/空のテキスト。 |
| `$check` fields | with-check fields | — | バリデーションラッパーとメッセージ。 |
| `$label` fields | with-label fields | — | ラベル行。 |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

[MCheckbox](/components/mcheckbox) を参照してください。

## `mRadio`

コンストラクター: `mRadio(options)`。`options` と `$field` は必須です。

複数オプションのラジオボタングループです。バインドされたモデルの値は、選択されたオプションの値です。

`mCheckbox` と同じオプションソースのフィールドを受け付けます（`options`、`optionsDependsOn`、`onOptionsChange`、`direction`（デフォルトは `'dir-y'`）、`lanes`、`gapX`、`gapY`、`enterToSwitchValue`、`spaceToSwitchValue`、`optionsOnLoadKey`、`noOptionsKey`、`$check` fields、`$label` fields）。`mRadio` は `toModel`/`fromModel` と `maxChecked` を受け付けません。

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

[MRadio](/components/mradio) を参照してください。

## `select`

コンストラクター: `select(options)`。`options` と `$field` は必須です。

静的、同期、または async のオプション、フィルタリング、ソート、ポップアップの位置決め、キーボード操作、オプションのバリデーション/ラベルラッパーを備えた単一選択ドロップダウンです。

共通オプション: `options`、`optionsDependsOn`、`onOptionsChange`（デフォルトは `'clear'`）、`clearable`、`filter`、`sort`、`selectedLabel`、`downIcon`、`placeholder`（デフォルトは `true`）、`placeholderKey`（`~HxCommon.SelectPlaceholder`）、`filterPlaceholderKey`（`~HxCommon.SelectFilterPlaceholder`）、`optionsOnLoadKey`、`noOptionsKey`、`showSelectedOnPopupOpen`（デフォルトは `true`）、`filterWhenOptionExceed`（デフォルトは `8`）、`minPopupWidth`、`maxPopupHeight`（デフォルトは `258`）、`zIndex`、`gapToEdge`、`sameWidthAtMinimum`（デフォルトは `true`）、`enterToOpenPopup`（デフォルトは `false`）、`spaceToOpenPopup`（デフォルトは `true`）、`popupPosition`（`top`/`bottom`）、`popupAlignTo`（`left`/`right`）、`$check` fields、`$label` fields。

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

[Select](/components/select) を参照してください。

## `mSelect`

コンストラクター: `mSelect(options)`。`options` と `$field` は必須です。

複数選択ドロップダウンです。モデルの値は配列です（または `toModel`/`fromModel` で変換されます）。`select` のオプションを共有し、以下を追加します。

- `compact` — 選択された値のコンパクトな表示。
- `toModel` / `fromModel` — 値の配列と保存されたモデル値の間の変換。
- `selectedLabel` — カスタムの選択済みラベルレンダラー。
- `clearable` のデフォルトは `true` です（`select` のデフォルトは `false`）。

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

[MSelect](/components/mselect) を参照してください。

## 日時ピッカー

コンストラクター: `datetime(options)`、`date(options)`、`time(options)`。`$field` は必須で、`$model` は継承できます。

3 つとも、書式入力とカレンダー/時刻ポップアップを備えた `HxDateTimePicker`（または with-check / with-label の構成）をレンダリングします。表示形式は種類ごとにデフォルトが決まっています。

| ノード | デフォルトの `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

`displayFormat`/`availableParts` が完全な日付や有効な時刻シーケンスをカバーしない場合、ピッカーは `HxFormatInput` に劣化します。モデルの値の形式は、`valueFormat` が設定されていない限り、設定された datetime/date/time のルートのデフォルトに従います。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `displayFormat` | 書式文字列または関数 | 種類ごとのデフォルト | Hx の表示パターン（`@d...`）、dayjs の書式文字列、または ReactNode を返す関数。 |
| `availableParts` | `HxDateTimeRelatedFormat` | — | `displayFormat` が書式文字列または関数の場合に利用可能な日時のパーツ。 |
| `defaultValue` | default parts | — | モデルの値が存在しない場合や、部分的な値を補完するために使用されます。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | 設定済みのデフォルト | モデルの値の形式。 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 週の最初の曜日。 |
| `weekendDays` | weekend day list | `'default'` | 週末として強調表示する曜日。 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | カレンダーのロケール。`'gregory'` はグレゴリオ暦を強制します。 |
| `enterToOpenPopup` | `boolean` | `false` | Enter でポップアップを開くかどうか。 |
| `spaceToOpenPopup` | `boolean` | `true` | Space でポップアップを開くかどうか。 |
| `popupPosition` | `'top' \| 'bottom'` | — | ポップアップの配置。 |
| `popupAlignTo` | `'left' \| 'right'` | — | ポップアップの揃え方。 |
| `clearable` | `boolean` | `false` | 値をクリアできるかどうか。 |
| `placeholder` | `boolean` | `true` | 空のときにプレースホルダーテキストを表示するかどうか。 |
| `placeholderKey` | page content | `~HxCommon.DtpPlaceholder` | プレースホルダーの内容。 |
| `calendarIcon` | page content | — | カスタムのカレンダーアイコン。 |
| `zIndex`、`gapToEdge` | `number` | — | ポップアップの重なり順と端からの間隔。 |
| `startOfDayKey`、`noonOfDayKey`、`endOfDayKey`、`todayKey`、`clearKey`、`confirmKey` | page content | i18n defaults | ポップアップの操作ボタンの内容。 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 値の変更を即座にモデルへ同期するか、確定時に同期するか。 |
| `$check` fields | with-check fields | — | バリデーションラッパーとメッセージ。 |
| `$label` fields | with-label fields | — | ラベル行。 |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

[DateTimePicker](/components/date-time-picker) を参照してください。

## `upload`

コンストラクター: `upload(options)`。`upload`、`download`、`$field` は必須です。

モデルは `HxUploadFile` 値の配列を保存します。`read`/`write` はモデルの保存形式を変換し、`upload`/`download`/`preview`/`thumbnail` が IO を実装します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `upload` | function | 必須 | ファイルをアップロードし、アップロードファイルのエントリを返す。 |
| `download` | function | 必須 | 保存されたファイルをダウンロードする。 |
| `$field` | string | 必須 | ファイルの配列にバインドされるモデルパス。 |
| `color` | `HxUploadColor` | `'primary'` | カラースキーム。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | ボタン、ドラッグ＆ドロップ、またはギャラリーの表示形式。 |
| `maxFileCount` | `number` | — | ファイルの最大数。 |
| `maxFileSize` | `number` | — | ファイルの最大サイズ。 |
| `accept` | `string \| string[]` | — | 受け付ける MIME タイプ/拡張子。 |
| `capture` | `boolean \| 'environment' \| 'user'` | — | ネイティブのキャプチャヒント。 |
| `read` / `write` | function | — | モデルの保存形式の変換。 |
| `preview` / `thumbnail` | function | — | ファイルのプレビュー/サムネイルのプロバイダー。 |
| `buttonUploadKey`、`galleryUploadKey`、`dndUploadKey`、`dndDescKey` | page content | i18n defaults | アップロードボタン/エリアのテキスト。 |
| `$check`、`alwaysKeepMessageDOM`、`$checkMsg` | with-check fields | — | バリデーション。upload は `$check` と `$checkMsg` をサポートしますが、`$checkBox` はサポート**しません**。 |
| `$label`、`$labelTooltip`、`$labelBox` | with-label fields | — | ラベル行。 |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

[Upload](/components/upload) を参照してください。

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
