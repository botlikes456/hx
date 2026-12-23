# 유틸리티

`@hxbl/components`에서 내보내는 유틸리티 함수와 컨텍스트 프로바이더입니다.

---

## 콘텐츠 빌드

액션/그룹 정의에서 액션 메뉴 콘텐츠를 구성합니다.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## 데이터 / 속성 유틸리티

| 내보내기 | 용도 |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | 하위 `$model`을 해석하며 슬롯이 `null` / `undefined`일 때 조용히 `{}`를 구체화합니다(객체 슬롯만) |
| `HxDataPropToAttrValueComputer` | props를 `data-hx-*` 속성에 매핑하는 컴포넌트별 레지스트리 |
| `HxCommonDataPropToAttrValueComputerKey` | 공유 컴퓨터의 레지스트리 키 (`'HxCommon'`) |
| `HxDataAttributesUtils` | 데이터 속성 계산/정규화 헬퍼 |
| `HxConsole` / `HxConsoleDelegate` | 라이브러리가 사용하는 콘솔 래퍼; 사용자 지정 델리게이트 지원 |

## 입력 유틸리티

입력 이벤트 핸들러용 팩토리 함수입니다.

```ts
import {
  createHxInputFocusHandler,
  createHxInputKeyDownHandler,
  createHxInputCompositionStartHandler,
  createHxInputCompositionEndHandler,
  createHxInputBlurHandler,
} from '@hxbl/components';
```

---

## 반복 이벤트 가드

`DOMUtils`는 이전 핸들러가 아직 실행 중인 동안 구성된 태그/이벤트 쌍의 반복 이벤트를 무시합니다. 기본 구성은 `button`의 `click`을 가드하여 폼을 두 번 제출하는 패턴 등을 다룹니다.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

가드된 이벤트 처리 방식:

- 핸들러가 실행되기 전에 임시 `data-hx-aemt-<event>` 속성이 요소에 기록됩니다. 해당 속성이 이미 있으면 반복 이벤트가 무시되고 핸들러가 호출되지 않습니다.
- 동기 핸들러는 반환 즉시 가드를 해제합니다. Promise를 반환하는 핸들러는 promise가 정착할 때까지 가드를 유지합니다. 핸들러 자체의 Promise만 추적되며, 다른 곳에서 시작된 비동기 작업(예: 모델 리스너 내부)은 포함되지 않습니다.
- 10초 후에도 정착하지 않은 promise는 `HxConsole`을 통해 오류를 로그합니다. 해당 보고를 옵트아웃하려면 요소에 `data-hx-aemt-suppress-error-report=""`를 추가하세요. 가드는 promise가 정착할 때까지 여전히 유지됩니다.
- 동기 throw는 일반 의미론을 유지하며, 구성되지 않은 이벤트는 변경 없이 전달됩니다.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)`는 사용자 지정 핸들러에 같은 검사를 노출합니다. 리스너 안에서 동기적으로 호출하고 핸들러가 끝나면 반환된 가드 속성을 제거하세요.

---

## 페이지네이션 유틸리티

모델(또는 `$field`가 생략되면 `$model` 루트)에서 페이지네이션 데이터를 읽고 정규화합니다. `writePaginationData`는 `HxTable`이 사용하는 다시 쓰기 대응물입니다. 저수준 `computePaginationData`는 모듈 전용입니다.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read`는 선택적 prop 수준 매퍼 `($model, value, context) => Partial<HxPaginationData>`입니다. 모든 숫자 필드는 `Number`로 강제 변환됩니다. `pageNumber`는 `1`, `pageSize`는 `allowedPageSizes[0]`, `totalPages`는 `1`이 기본값입니다.

---

## 업로드 유틸리티

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage`는 매직 바이트에서 형식을 감지합니다. 갤러리 업로드는 JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF를 허용합니다.

---

## Accept 검사

accept 문자열 또는 배열을 쉼표로 연결된 `accept` 속성 값으로 정규화합니다. 빈 결과에는 `undefined`를 반환합니다. 검증 함수가 아닙니다.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

파일 유형 검증 자체는 업로드 컴포넌트가 브라우저 `accept` 값과 매직 바이트에 대해 수행합니다. `useAcceptCheck`는 갤러리 모드 구성 오류에 대해서만 경고합니다.

---

## SVG 아이콘 기본값

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## 문자열 / 숫자 / 파일 / 포맷 / 환경

| 내보내기 | 용도 |
|--------|---------|
| `StringUtils` | 문자열 헬퍼(대소문자, 트리밍, 빈 검사, …) |
| `StringChange` | format-input 편집에 사용되는 문자 차이 헬퍼 세트 |
| `NumberUtils` | 로케일 인식 숫자 포맷/파싱 헬퍼 |
| `FileUtils.sizeToStr(size)` | 바이트 수에서 `[value, unit]` |
| `HxFmt` / `HxFormatSettings` | 레이블 및 날짜/값 표시에 사용되는 공유 포매터 |
| `AnyUtils` | 작은 범용 헬퍼 |
| `DeviceCheck` | 브라우저/기기 기능 검사 |
| `BodyScrollLock` | `body-scroll-lock` 기반; 오버레이에서 사용 |

## 컨텍스트 프로바이더

컴포넌트 간 통신을 위해 `EventEmitter`를 사용하는 내부 프로바이더:

| 프로바이더 | 컨텍스트 API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + `on…` / `off…` 리스너 |
| `HxTabHeaderProvider` | 리스너 등록: `checkActive`, `active` + `on…` / `off…` 리스너 |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + `on…` / `off…` 리스너 |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + `on…` / `off…` 리스너 |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + `on…` / `off…` 리스너 |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

이 프로바이더들은 상태 컨테이너가 아니라 이벤트 기반입니다. `select-options`, `tabs`, `panel`, `overlay` 프로바이더 모듈은 패키지 진입점(barrel)에서 다시 내보냅니다. 업로드 및 오버레이 내부 프로바이더는 내부용으로 유지됩니다. `HxOverlayInternalProvider`는 존재하지 않으며 실제 컴포넌트는 `HxOverlayInternalContextProvider`입니다.

---

## 패턴 키트 (FormatInput)

`HxFormatInput`이 사용하는 내장 패턴 키트 구현과 레지스트리:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

추상 기본 클래스(`AbstractHxFormatInputPatternKit`)는 패키지 진입점(barrel)에서 **내보내지 않으므로** 현재 외부 키트는 이를 확장하여 작성할 수 없습니다. `HxFormatInputPatternKitsInner.register(builder)`를 통해 등록하세요. 인식되지 않는 패턴은 조용히 일반 `HxInput`으로 저하되고 콘솔 오류를 로그합니다.

---

## 날짜 로컬라이제이션

`DateLocaleFormatUtils`는 `Intl.DateTimeFormat.formatToParts()`를 사용하여 개별 날짜/시간 부분에 대한 로케일 인식 포맷팅을 제공합니다. 모든 포맷팅은 **UTC 기반**입니다 — 날짜는 `UTCDate`(JS `Date` 위의 시간대 없는 래퍼)로 전달되므로 호스트 시간대가 출력에 영향을 미치지 않습니다.

```ts
import { DateLocaleFormatUtils, UTCDate } from '@hxbl/components';

const date = UTCDate.of(2025, 6, 6); // 2025-07-06

// Locale-aware part formatting
DateLocaleFormatUtils.formatYear(date, 'ja-JP', false);  // "7年" (era is a separate part)
DateLocaleFormatUtils.formatYear(date, 'ja-JP', true);   // "2025" (forced Gregorian, digits only)
DateLocaleFormatUtils.formatMonth(date, 'zh-CN', false); // "7月"
DateLocaleFormatUtils.formatDay(date, 'en-US', true);    // "6"
DateLocaleFormatUtils.formatWeekday(date, 'zh-CN', true); // "日" (weekday prefix omitted)
DateLocaleFormatUtils.formatEra(date, 'ja-JP', false);   // "令和"
```

### 플러그인 아키텍처

비 그레고리력 달력(일본력, 민국력, 불력, 한국력, 콥트력, 에티오피아력, 히브리력, 이슬람력 ×3, 페르시아력, 인도력, 중국력)은 `DateLocaleNotGregorianProvider` 인터페이스를 구현하는 플러그인 시스템을 통해 관리됩니다. 각 플러그인은 자체 `accept()`, `calendar()`, `supportedLanguages()`, 선택적 `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` 메서드를 선언합니다. 달력 탐색에는 추가로 `DateMoveNotGregorianProvider`(`moveYear` / `moveMonth` / 경계 훅)를 구현하는 이동 프로바이더가 필요하며 `DateMoveUtils.enableNotGregorianMoveProvider()`로 등록합니다.

로케일별 달력 지원 활성화:

```ts
import {
  DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils,
  DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils,
  DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils,
  DatePersianUtils
} from '@hxbl/components';

DateCopticUtils.enable();           // ar-EG → coptic (Anno Martyrum)
DateEthiopicUtils.enable();         // am-ET / ti-ET → ethiopic (Incarnation Era)
DateJapaneseUtils.enable();         // ja / ja-JP → japanese
DateMinguoUtils.enable();           // zh-TW / zh-Hant-TW → roc (Minguo)
DateKoreanUtils.enable();           // ko / ko-KR / ko-KP → Gregorian (no special calendar)
DateBuddhistUtils.enable();         // th / th-TH → buddhist
DateHebrewUtils.enable();           // he / he-IL → hebrew
DateIslamicUtils.enable();          // ar-DZ / ar-MA / ar-TN → islamic
DateIslamicCivilUtils.enable();     // ar-AE / ar-IQ / ar-SY / ... → islamic-civil
DateIslamicUmalquraUtils.enable();  // ar-SA / ar-OM / ar-YE / ... → islamic-umalqura
DateIndianUtils.enable();           // hi / hi-IN / en-IN → indian
DatePersianUtils.enable();          // fa / fa-IR / ckb-IR / ... → persian
DateChineseUtils.enable();          // zh-CN → chinese

DateCopticUtils.disable();          // Remove the Coptic plugin (each plugin also exposes disable())
```

콥트력은 두 연호에 걸칩니다: **Anno Martyrum**(AM, 그레고리력 284+)과 **Before Diocletian**. Before-Diocletian 날짜는 `eraAs()`에서 연호 레이블 `"ق.د"`를 반환하며 연도 자체는 추가 접두사 없이 포맷됩니다.

에티오피아력은 두 연호에 걸칩니다: **Anno Incarnationis**(A.I., 그레고리력 8+)와 **Before Incarnation**. `eraAs()`는 Before-Incarnation 날짜에 대해 암하라어로 `"ዓ.ዓ."`, 티그리냐어로 `"A.A."`를 반환하고(그 외에는 `''`) B.I. 연호는 연도 번호 5493–5500(그레고리력 1–8 CE)을 사용합니다.

페르시아력의 윤년 규칙은 ICU(persncal.cpp)를 따릅니다. 8개 윤년(나머지가 `{1, 5, 9, 13, 17, 22, 26, 30}`에 속하는 연도)의 기본 33년 주기이며, 페르시아력 1502–2987년에는 윤일 이동 테이블이 재정의합니다. 각 항목 X는 연도 X를 평년으로, 연도 X+1을 윤년으로 만들어 윤일을 1년 앞으로 이동합니다. 2988년 이상은 일반 mod-33 규칙으로 폴백합니다. 이동 프로바이더는 같은 규칙을 구현하므로 탐색과 포맷팅이 항상 런타임 Intl과 일치합니다.

**달력 해석** — 로케일 달력을 사용할 수 있으려면 플러그인을 먼저 `enable()`해야 합니다. 등록되지 않은 로케일은 조용히 그레고리력으로 폴백합니다. `gregorian`이 `false`일 때 `DateLocaleFormatUtils`는 활성화된 모든 플러그인의 `supportedLanguages()`로 채워지는 `CALENDAR_MAP`을 통해 로케일에서 달력을 해석합니다:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

단순 `fa`와 단순 `ps`는 페르시아 플러그인에서 허용되지 않습니다.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- 플러그인 관리: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (`zh-TW` 아님) → `chinese`, `ko` / `ko-KR` → 그레고리력 (한국 플러그인은 로케일을 받지만 그레고리력을 사용)

`HxDateTimeFormatCalendar`는 18개 ECMA-402 달력 값을 모두 지원합니다:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### 사용자 지정 달력 플러그인

사용자 지정 달력 지원을 추가하려면 `DateLocaleNotGregorianProvider` 인터페이스를 구현하세요:

```ts
import type { DateLocaleNotGregorianProvider } from '@hxbl/components';
import { DateLocaleFormatUtils } from '@hxbl/components';

const myPlugin: DateLocaleNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  calendar() { return 'dangi'; },
  supportedLanguages() { return ['my-LOCALE']; },
  eraAs(date, partsOf, lang) { /* custom era formatting */ },
  yearAs(date, partsOf, lang) { /* custom year formatting */ },
  yearHeaderLabel(value, era, year, lang) { /* custom year label */ },
  monthHeaderLabel(value, era, year, month, lang) { /* custom month label */ },
  eraOfDays(days, lang) { /* era markers per day */ },
};

DateLocaleFormatUtils.enableNotGregorianLocaleProvider(myPlugin);
DateLocaleFormatUtils.disableNotGregorianLocaleProvider(myPlugin);
```

달력 탐색에는 추가로 `DateMoveNotGregorianProvider`를 구현하는 이동 프로바이더를 등록하세요:

```ts
import { DateMoveUtils, type DateMoveNotGregorianProvider } from '@hxbl/components';

const myMovePlugin: DateMoveNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  moveYear(date, yearOffset, lang) { /* ... */ },
  moveMonth(date, monthOffset, lang) { /* ... */ },
  isPreviousYearAllowed(lang, firstDayOfCurrentMonthOfGregory) { /* ... */ },
  // isNextYearAllowed / isPreviousMonthAllowed / isNextMonthAllowed ...
};

DateMoveUtils.enableNotGregorianMoveProvider(myMovePlugin);
```

`DateLocaleFormatUtils.getWeekInfo()`는 CLDR 데이터에서 로케일 인식 주말 및 주 시작일을 읽습니다:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

`gregorian`이 `true`이면 모든 포맷팅이 그레고리력을 사용합니다. `gregorian`이 `false`이면 `CALENDAR_MAP`의 로케일별 달력을 사용하며, 매핑이 없으면 그레고리력으로 폴백합니다.
