# 폼 옵션과 피커

이 페이지는 옵션 기반 컨트롤, 날짜/시간 피커, 업로드를 다룹니다. 폼 입력과 마찬가지로 `$field`를 통해 반응형 모델에 바인딩되고(`$model` 상속 가능), 아래에 언급된 with-check 및 with-label 필드를 지원하며, 해당 컴포넌트가 허용하는 범위에서 DOM 그룹과 `$tooltip`을 받습니다.

## 공유 옵션 소스

`mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`은 하나의 옵션 모델을 공유합니다.

옵션은 `{value, label, selectedLabel?, $visible?, $disabled?}`입니다. `label`과 `selectedLabel`은 페이지 콘텐츠(문자열, 페이지 노드, React 노드)를 받습니다.

`options`는 필수이며 다음을 받습니다.

- 옵션의 정적 배열; 또는
- 동기/비동기 provider 함수 `(model, context) => options | Promise<options>`.

provider는 모델과 HX 컨텍스트를 받으므로 바인딩된 모델을 읽을 수 있습니다. `optionsDependsOn`(경로 또는 경로 배열)을 사용해 모델 경로가 바뀔 때 동적 옵션을 다시 불러오세요. `onOptionsChange`는 옵션이 바뀔 때의 동작을 제어합니다: `'none'`, `'clear'`(기본값), 또는 매핑 함수 `(options) => option | undefined`.

로딩/빈 텍스트 필드는 페이지 콘텐츠를 받으며 기본값은 HX i18n 키입니다: `optionsOnLoadKey`(`~HxCommon.SelectOptionsOnLoad`), `noOptionsKey`(`~HxCommon.SelectNoOptions`).

## `mCheckbox`

생성자: `mCheckbox(options)`. `options`와 `$field`는 필수입니다.

다중 옵션 체크박스 그룹. 바인딩된 모델 값은 선택된 값의 배열입니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `options` | 옵션 소스 | required | 정적 배열 또는 provider 함수. |
| `$field` | string | required | 선택된 배열에 바인딩된 모델 경로. |
| `optionsDependsOn` | string \| string[] | — | 동적 옵션을 다시 불러오는 경로. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | 옵션이 바뀔 때의 동작. |
| `toModel` / `fromModel` | function | — | 컨트롤 값 배열과 저장 모델 값 간 변환. |
| `maxChecked` | `number` | — | 체크할 수 있는 최대 옵션 수. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 그룹의 레이아웃 방향. |
| `lanes` | `number` | — | 레이아웃의 레인 수. |
| `gapX`, `gapY` | `HxGap` | — | 옵션 간 간격. |
| `enterToSwitchValue` | `boolean` | — | Enter가 옵션을 토글하는지 여부. |
| `spaceToSwitchValue` | `boolean` | — | Space가 옵션을 토글하는지 여부. |
| `optionsOnLoadKey`, `noOptionsKey` | 페이지 콘텐츠 | i18n 기본값 | 로딩/빈 텍스트. |
| `$check` 필드 | with-check 필드 | — | 검증 래퍼와 메시지. |
| `$label` 필드 | with-label 필드 | — | 레이블 행. |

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

[MCheckbox](/components/mcheckbox)를 참고하세요.

## `mRadio`

생성자: `mRadio(options)`. `options`와 `$field`는 필수입니다.

다중 옵션 라디오 그룹. 바인딩된 모델 값은 선택된 옵션 값입니다.

`mCheckbox`와 같은 옵션 소스 필드를 받습니다(`options`, `optionsDependsOn`, `onOptionsChange`, 기본값 `'dir-y'`인 `direction`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, `$check` 필드, `$label` 필드). `mRadio`는 `toModel`/`fromModel`이나 `maxChecked`를 받지 않습니다.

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

[MRadio](/components/mradio)를 참고하세요.

## `select`

생성자: `select(options)`. `options`와 `$field`는 필수입니다.

정적, 동기 또는 비동기 옵션, 필터링, 정렬, 팝업 위치 지정, 키보드 지원, 선택적 검증/레이블 래퍼가 있는 단일 선택 드롭다운.

공통 옵션: `options`, `optionsDependsOn`, `onOptionsChange`(기본값 `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder`(기본값 `true`), `placeholderKey`(`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey`(`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen`(기본값 `true`), `filterWhenOptionExceed`(기본값 `8`), `minPopupWidth`, `maxPopupHeight`(기본값 `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum`(기본값 `true`), `enterToOpenPopup`(기본값 `false`), `spaceToOpenPopup`(기본값 `true`), `popupPosition`(`top`/`bottom`), `popupAlignTo`(`left`/`right`), `$check` 필드, `$label` 필드.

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

[Select](/components/select)를 참고하세요.

## `mSelect`

생성자: `mSelect(options)`. `options`와 `$field`는 필수입니다.

다중 선택 드롭다운. 모델 값은 배열입니다(`toModel`/`fromModel`으로 변환 가능). `select` 옵션을 공유하고 다음을 추가합니다.

- `compact` — 선택된 값의 압축 표시.
- `toModel` / `fromModel` — 값 배열과 저장 모델 값 간 변환.
- `selectedLabel` — 사용자 정의 선택 레이블 렌더러.
- `clearable`의 기본값은 `true`입니다(`select`의 기본값은 `false`).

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

[MSelect](/components/mselect)를 참고하세요.

## 날짜 및 시간 피커

생성자: `datetime(options)`, `date(options)`, `time(options)`. `$field`는 필수이며 `$model`은 상속될 수 있습니다.

세 가지 모두 형식 입력과 캘린더/시간 팝업을 가진 `HxDateTimePicker`(또는 with-check / with-label 조합)를 렌더링합니다. 표시 형식은 종류별로 기본값이 있습니다.

| 노드 | 기본 `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

`displayFormat`/`availableParts`가 전체 날짜나 유효한 시간 시퀀스를 포함하지 않으면 피커는 `HxFormatInput`으로 저하됩니다. `valueFormat`이 설정되지 않는 한 모델 값 형식은 구성된 날짜시간/날짜/시간 루트 기본값을 따릅니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `displayFormat` | 형식 문자열 또는 함수 | 종류별 기본값 | Hx 표시 패턴(`@d...`), dayjs 형식 문자열, 또는 ReactNode를 반환하는 함수. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | `displayFormat`이 형식 문자열 또는 함수일 때 사용 가능한 날짜/시간 부분. |
| `defaultValue` | 기본 부분 | — | 모델 값이 없을 때와 부분 값을 완성할 때 사용. |
| `valueFormat` | `HxDateTimeRelatedFormat` | 구성된 기본값 | 모델 값 형식. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 한 주의 첫 요일. |
| `weekendDays` | 주말 요일 목록 | `'default'` | 주말로 강조할 요일. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 캘린더 로케일; `'gregory'`는 그레고리력 강제. |
| `enterToOpenPopup` | `boolean` | `false` | Enter가 팝업을 여는지 여부. |
| `spaceToOpenPopup` | `boolean` | `true` | Space가 팝업을 여는지 여부. |
| `popupPosition` | `'top' \| 'bottom'` | — | 팝업 위치. |
| `popupAlignTo` | `'left' \| 'right'` | — | 팝업 정렬. |
| `clearable` | `boolean` | `false` | 값을 지울 수 있는지 여부. |
| `placeholder` | `boolean` | `true` | 비어 있을 때 플레이스홀더 텍스트 표시. |
| `placeholderKey` | 페이지 콘텐츠 | `~HxCommon.DtpPlaceholder` | 플레이스홀더 콘텐츠. |
| `calendarIcon` | 페이지 콘텐츠 | — | 사용자 정의 캘린더 아이콘. |
| `zIndex`, `gapToEdge` | `number` | — | 팝업 레이어와 가장자리 간격. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | 페이지 콘텐츠 | i18n 기본값 | 팝업 작업 버튼 콘텐츠. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 값 변경이 모델에 즉시 동기화되는지 확인 시 동기화되는지. |
| `$check` 필드 | with-check 필드 | — | 검증 래퍼와 메시지. |
| `$label` 필드 | with-label 필드 | — | 레이블 행. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

[DateTimePicker](/components/date-time-picker)를 참고하세요.

## `upload`

생성자: `upload(options)`. `upload`, `download`, `$field`는 필수입니다.

모델은 `HxUploadFile` 값의 배열을 저장합니다. `read`/`write`는 모델 저장을 변환하고, `upload`/`download`/`preview`/`thumbnail`은 IO를 구현합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `upload` | function | required | 파일을 업로드하고 업로드 파일 항목을 반환. |
| `download` | function | required | 저장된 파일 다운로드. |
| `$field` | string | required | 파일 배열에 바인딩된 모델 경로. |
| `color` | `HxUploadColor` | `'primary'` | 색상 체계. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | 버튼, 드래그 앤 드롭 또는 갤러리 표시. |
| `maxFileCount` | `number` | — | 최대 파일 수. |
| `maxFileSize` | `number` | — | 최대 파일 크기. |
| `accept` | `string \| string[]` | — | 허용 MIME 타입/확장자. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 네이티브 캡처 힌트. |
| `read` / `write` | function | — | 모델 저장 변환. |
| `preview` / `thumbnail` | function | — | 파일 미리보기 / 썸네일 provider. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | 페이지 콘텐츠 | i18n 기본값 | 업로드 버튼/영역 텍스트. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | with-check 필드 | — | 검증; upload는 `$check`와 `$checkMsg`를 지원하지만 `$checkBox`는 **지원하지 않습니다**. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label 필드 | — | 레이블 행. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

[Upload](/components/upload)를 참고하세요.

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
