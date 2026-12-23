# DateTimePicker

## 기본 사용법

달력 기반 팝업이 있는 날짜 및 시간 피커입니다. 여러 달력 시스템(그레고리력, 일본력, 민국력, 불력 등), i18n, 키보드 탐색을 지원합니다.

`HxWithCheckDateTimePicker`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

`calendarLocale`은 일치하는 프로바이더가 활성화된 경우에만 효과가 있습니다(`DateJapaneseUtils.enable()`은 이동 프로바이더도 등록합니다). 프로바이더가 없으면 피커는 조용히 그레고리력으로 폴백합니다.

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | 표시 형식 문자열, 패턴 또는 함수(함수는 `UTCDate`를 받음) |
| `availableParts` | `HxDateTimeRelatedFormat` | 자동 감지 | 사용 가능한 날짜/시간 부분(날짜, 시간 또는 둘 다). 감지는 형식 문자열을 읽으며, 함수 `displayFormat`의 경우 전역 `datetimeValueFormat`으로 폴백하므로 고급 함수 형식에는 `availableParts`를 명시적으로 전달하세요 |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | 모델이 비어 있을 때의 기본값 |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 모델 바인딩용 값 형식 (전역 `datetimeValueFormat`으로 폴백) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 주의 첫 번째 요일 |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | 주말 요일 구성 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 특정 로케일 또는 그레고리력 강제 |
| `enterToOpenPopup` | `boolean` | `false` | Enter 키로 팝업 열기 |
| `spaceToOpenPopup` | `boolean` | `true` | Space 키로 팝업 열기 |
| `popupPosition` | `'top' \| 'bottom'` | — | 자동 감지 대신 팝업을 트리거 아래 / 위로 강제 |
| `popupAlignTo` | `'left' \| 'right'` | — | 트리거와의 가로 정렬을 강제; 논리적이므로 RTL에서 미러링됨 |
| `clearable` | `boolean` | `false` | 지우기 버튼 표시 |
| `placeholder` | `boolean` | `true` | 비어 있을 때 자리 표시자 표시 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | 자리 표시자 텍스트 |
| `calendarIcon` | `ReactNode` | — | 사용자 지정 달력 아이콘 |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | "Today" 푸터 버튼 레이블; 하루의 시작으로 오늘을 선택 |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | "Clear" 버튼 레이블 |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | "Confirm" 버튼 레이블 (`valueSyncMode !== 'immediate'`일 때 표시) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | "Start" 시간 단축 레이블 |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | "Noon" 시간 단축 레이블 |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | "End" 시간 단축 레이블 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'`는 팝업 편집을 초안으로 유지하고 요일 클릭 또는 OK로 커밋; `'immediate'`는 모든 편집을 즉시 모델에 동기화 |
| `zIndex` | `number` | — | 팝업 z-index |
| `gapToEdge` | `number` | — | 팝업과 뷰포트 가장자리 사이의 최소 간격 |

모델 값은 `Date` 인스턴스일 수도 있으며 로컬 시간 게터를 통해 읽힙니다. `valueFormat`으로 파싱할 수 없는 값은 원시 문자열이 아닌 자리 표시자를 렌더링합니다.

## 지원되는 날짜 범위

날짜-시간 피커는 **0001/01/01**부터 **9999/12/31**까지의 고정된 그레고리력 날짜 범위 내에서 작동합니다. 이 경계는 모든 달력 시스템에 적용됩니다.

### 전역 경계

| 경계 | 그레고리력 날짜 | 동작 |
|----------|---------------|----------|
| 하한 | 0001/01/01 | 서기 기원. 1년에는 이전 해가 없습니다. 1년 1월에는 이전 달이 없습니다. 연도 0은 없습니다(1 BC → 1 AD). |
| 상한 | 9999/12/31 | 표현 가능한 최대 날짜. 9999년에는 다음 해가 없습니다. 9999년 12월에는 다음 달이 없습니다. |

어느 경계에 도달하면 팝업 헤더에서 해당 **이전/다음 해 및 이전/다음 달 탐색 버튼이 비활성화됩니다**.

### 비 그레고리력 달력

비 그레고리력 달력은 탐색 경계를 동일한 그레고리력 기원(0001/01/01)과 상한(9999/12/31)에 자체 달력 기준으로 매핑합니다. 각 달력은 경계의 부분 월 창을 고려한 정밀한 일 단위 임계값을 구현합니다:

| 달력 | 하한(달력 날짜) | 상한(달력 날짜) |
|----------|---------------------------|---------------------------|
| 그레고리력 | 0001/01/01 | 9999/12/31 |
| 일본력 | 1/01/03 | 9999/12/31 |
| 민국력 | −1911/01/03 | 8088/12/31 |
| 불력 | 544/01/03 | 10542/12/31 |
| 히브리력 | 3761/04/18 | 13760/02/28 |
| 이슬람력(표 형식) | −640/05/20 | 9666/03/30 |
| 이슬람력(민간) | −640/05/18 | 9666/04/02 |
| 이슬람력(움알쿠라) | −640/05/18 | 9666/04/02 |
| 페르시아력 | −621/10/11 | 9378/10/10 |
| 콥트력 | −284/05/08 | 9716/02/21 |
| 에티오피아력 | 5493/05/08 | 9992/02/21 |
| 인도력(사카) | −78/10/11 | 9921/10/10 |

> **이 세 달력이 01/03에서 시작하는 이유:** 일본력, 민국력, 불력은 1582년 그레고리력 개혁 이전에 율리우스력을 사용했습니다. 율리우스력의 추가 윤년이 +12일의 편차를 누적했고 1582년 개혁이 10일을 제거하여 기원 시점에 순 +2일 오프셋이 남았습니다. 따라서 달력 01/01–02는 그레고리력 기원전 12/30–31(서기 기원으로 클램프)에 매핑되며, **01/03**이 그레고리력 0001/01/01에 매핑되는 첫째 날입니다.

> **참고:** 이슬람력 변형(표 형식, 민간, 움알쿠라)은 공유 `DateMoveAnyMonthsProvider` 슈퍼클래스(인도력과 페르시아력이 사용하는 동일한 12개월 메커니즘)를 통해 년/월 **이동 작업**(`moveYear`/`moveMonth`)을 구현하며, 공유 패널 골격을 통해 월 및 년 패널을 모두 구현합니다.

### 파싱 및 형식 입력 동작

날짜 파싱 및 형식 입력 컴포넌트는 범위 경계를 피커와 다르게 처리합니다:

| 레이어 | 범위 검증 |
|-------|-----------------|
| `DateParseUtils.parseValue` | 의미론적 검증 없음. 임의의 숫자 값을 허용(예: 월 `"61"` 허용). 문자열 구조만 검증(구분자 일치, 후행 문자). |
| `DateParseUtils.fromParsed` / `toParsed` | 연도를 `[0, 9999]`, 다른 부분을 `[0, 99]`로 클램프. 월 ≤ 12 또는 일 ≤ 31을 검증하지 않음. |
| `HxFormatInput` (datetime) | 구조 검증만: 필드별 자릿수(연도=4, 나머지=2)와 구분자 위치. **범위 검증은 없습니다** — `2024/13/40`도 허용되어 기록됩니다. |
| 음수 | 지원되지 않음. `-`는 부호가 아닌 날짜 구분자로 취급됩니다. |

### FormatInput으로의 폴백

표시 형식에 전체 날짜가 포함되지 않으면(`y`/`m`/`d`가 모두 존재 — 예: 시간 전용 또는 연-월 형식) 달력 팝업을 표시할 수 없습니다. 예외를 던지는 대신 피커는 일반 `HxFormatInput`으로 저하됩니다. 이는 기능적 시간 전용 모드가 아니라 소프트 구성 오류 표시입니다.

폴백 패턴은 `displayFormat` 형식에 따라 다릅니다:

- `@d`로 시작하는 문자열은 입력 패턴으로 그대로 사용됩니다.
- dayjs 문자열 또는 함수는 감지된 부분에서 재구성되며, 제공된 경우 `availableParts`로 제한됩니다. 그렇지 않으면 공통 기본값(`y/m/dTh:n:s`)이 사용됩니다.

폴백은 일관되지 않은 시간 부분(`hasSecond && !hasMinute && !hasHour`, 또는 `hasMinute && !hasHour`)에서도 트리거됩니다. 달력 팝업을 얻으려면 전체 날짜 표시 형식을 사용하세요(또는 dayjs/함수 형식의 경우 `availableParts`를 명시적으로 설정하세요).

## 달력 시스템

날짜-시간 피커는 `calendarLocale` prop을 통해 여러 달력 시스템을 지원합니다. 먼저 프로바이더를 활성화하세요(`Date*Utils.enable()`). 비활성화하면 매핑이 제거됩니다.

- **그레고리력**(기본값) — `calendarLocale="gregory"` 또는 생략
- **일본 황력** — `calendarLocale="ja-JP"` (연호 기반: 레이와, 헤이세이, 쇼와 등). 입력 상자는 `@d` 패턴에 대해 숫자 그레고리력 `y/m/d`를 표시하며, 연호 텍스트는 팝업 헤더와 `formatted()` 출력에 나타납니다. 입력에 연호를 표시해야 하면 표시 형식 함수를 사용하세요.
- **민국력(ROC)** — `calendarLocale="zh-TW"` (대만)
- **불력(B.E.)** — `calendarLocale="th"` (태국)
- **중국력** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (`zh-TW` 아님)
- **한국력** — `calendarLocale="ko-KR"` / `ko` (프로바이더는 로케일을 받지만 그레고리력을 사용)
- **콥트력** — `calendarLocale="ar-EG"` (이집트, 순교자 기원)
- **에티오피아력** — `calendarLocale="am-ET"` 또는 `"ti-ET"` (에티오피아/에리트레아, 성육신 기원)
- **히브리력** — `calendarLocale="he-IL"` (이스라엘)
- **이슬람력(표 형식)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **이슬람력(민간)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **이슬람력(움알쿠라)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **페르시아력** — `calendarLocale="fa-IR"` (이란; 월 및 년 패널은 BC/10k 경계 마커와 함께 페르시아 월을 표시)
- **인도력(사카)** — `calendarLocale="hi-IN"` (인도; 월 및 년 패널은 BC/10k 경계 마커와 함께 사카 월을 표시)

전체 달력 매핑은 [Date Localization utilities](/components/utilities#date-localization)를 참고하세요.

### 그레고리력 로케일 관례

그레고리력으로 해석되는 로케일도 팝업의 주 헤더, 요일 이름, 날짜 순서에 자체 언어 관례를 따릅니다. 주 시작은 ICU 주 데이터(`Intl.Locale.getWeekInfo`)를 따릅니다:

| 로케일 | 문자 | 주 시작 | 참고 |
|--------|--------|-----------|-------|
| `vi-VN` (베트남어) | 라틴 | 월요일 (Thứ 2) | 요일 헤더에 좁은 레이블 사용 |
| `ms-MY` (말레이어) | 라틴 | 월요일 (Isnin) | |
| `id-ID` (인도네시아어) | 라틴 | 일요일 (Minggu) | |
| `lo-LA` (라오어) | 라오 | 일요일 | 라오스는 공식적으로 불력을 사용(ພ.ສ.)하지만 불력 프로바이더는 `th-*`만 다루므로 `lo-LA`는 그레고리력으로 해석됨 |
| `my-MM` (버마어) | 미얀마 | 일요일 (တနင်္ဂနွေ) | 미얀마는 공식적으로 버마력을 사용하지만 이를 다루는 프로바이더가 없으므로 `my-MM`은 그레고리력으로 해석됨 |
| `mn-MN` (몽골어) | 키릴 | 월요일 (Даваа) | |
| `de-DE` (독일어) | 라틴 | 월요일 (Montag) | 점이 있는 서수 날짜(10. Juni) |
| `nl-NL` (네덜란드어) | 라틴 | 월요일 (maandag) | 소문자 월 이름 |
| `fr-FR` (프랑스어) | 라틴 | 월요일 (lundi) | 좁은 요일 레이블(L, M, M, J, V, S, D) |
| `ru-RU` (러시아어) | 키릴 | 월요일 (понедельник) | 속격 월; 연도에 "г." 표시 |
| `es-ES` (스페인어) | 라틴 | 월요일 (lunes) | "de" 연결어(10 de junio de 2025) |
| `pt-BR` (브라질 포르투갈어) | 라틴 | 일요일 (domingo) | 소문자 월 이름 |
| `it-IT` (이탈리아어) | 라틴 | 월요일 (lunedì) | 소문자 월 이름 |
| `tr-TR` (터키어) | 라틴 | 월요일 (Pazartesi) | 뒤에 요일이 오는 날짜 우선 순서(10 Haziran 2025 Salı) |
| `pl-PL` (폴란드어) | 라틴 | 월요일 (poniedziałek) | 속격 월; 좁은 요일 레이블(p, w, ś, c, p, s, n) |
| `uk-UA` (우크라이나어) | 키릴 | 월요일 (понеділок) | 속격 월; 연도에 "р." 표시 |
| `en-US` (영어, 미국) | 라틴 | 일요일 | 월 우선 날짜 순서(June 10, 2025) |
| `en-GB` (영어, 영국) | 라틴 | 월요일 | 일 우선 날짜 순서(10 June 2025) |

### 달력 패널

팝업의 월 및 년 패널은 공유 walk-and-re-anchor 골격(`DateLocaleNotGregorianHelper`) 위에 구축됩니다. 그레고리력-율리우스력 달력(일본력, 민국력, 불력)은 `DateLocaleGregorianAndJulianHelper`를 통해 1582/10 단축 월 처리를 추가합니다.

- **일본력** — 전체 년 및 월 패널; 월은 연호 기반이므로 월은 이전 월과 다를 경우 첫날의 연호를 표시(1월은 항상 해당 연도의 연호를 표시)하고 월 안에 나타나는 추가 연호 이름을 함께 표시합니다 — 예: 1989/01(7일에 쇼와→헤이세이), 1926/12(25일에 다이쇼→쇼와). 년 패널은 순차 연도(= 그레고리력 연도, 개혁 전 경계 보정 포함)에서 작동하고 연호를 연도 간에 앞으로 전파합니다. 세 개의 연호가 있는 연도는 1387(元中/至徳/嘉慶)과 749(天平/天平感宝/天平勝宝)뿐이며, 둘 다 난보쿠초 연호 중첩으로 명시적으로 처리됩니다. 세 개의 연호가 있는 월은 1387/8뿐입니다. 1582/10 단축 월(21일, 5-14일 건너뜀)은 공유 그레고리력-율리우스력 헬퍼로 처리됩니다.
- **민국력 / 불력** — 전체 년 및 월 패널, 연호 경계(민국 −1 ↔ 1), 1582년 개혁 교차, 달력 클램프 포함.
- **인도력(사카)** — 전체 년 및 월 패널; 사카 달력 경계 [−78, 9921]은 양 끝에 부분 연도를 남기므로 −78의 1-9월은 `bc`, 9921의 11-12월은 `y10k`로 표시됩니다.
- **페르시아력** — 전체 년 및 월 패널; 페르시아력 경계 [−621, 9378]은 양 끝에 부분 연도를 남기므로 −621의 1-9월은 `bc`, 9378의 11-12월은 `y10k`로 표시됩니다.
- **이슬람력(표 형식 / 민간 / 움알쿠라)** — 전체 년 및 월 패널; 이슬람력 경계 [−640, 9666]은 양 끝에 부분 연도를 남기므로 −640의 1-4월은 `bc`, 9666의 5-12월은 `y10k`로 표시됩니다. 년 패널은 달력 연도당 353일을 걷고(이슬람력 연도는 354/355일) 착지 월을 통해 무하람 1일로 후퇴합니다. 하한 클램프에서 첫 셀은 −640/1/1(그레고리력 기원전 1년 8/17)에 고정되며, 이는 달력의 첫 표현 가능일 이전입니다 — 페르시아력의 −621/1/1 고정과 마찬가지로 예상된 동작입니다.
- **콥트력 / 에티오피아력** — 전체 년 및 월 패널; 월 패널은 **13개 월 셀**(12 × 30일 월 + 5/6일 삽입월)을 표시합니다. 콥트력 경계 [−284, 9716]은 양 끝에 부분 연도를 남기므로 −284의 1-4월은 `bc`, 9716의 3-13월은 `y10k`로 표시됩니다. 에티오피아력 경계(B.I. 5493–5500, A.I. 1–9992)도 마찬가지로 5493의 1-4월을 `bc`, 9992의 3-13월을 `y10k`로 표시합니다.

- **히브리력** — 전체 년 및 월 패널; 히브리력 경계 [3761, 13760]은 양 끝에 부분 연도를 남기므로 3761의 1-3월은 `bc`, 13760의 3-12월은 `y10k`로 표시됩니다. 월은 티슈레이에서 시작하는 민간 순서로 번호가 매겨지며, 윤년에는 아다르가 아다르 I / 아다르 II로 분할되고 그리드에 13번째 월(엘룰)이 추가됩니다. 년 패널은 달력 연도당 353일을 걷고 연도를 반복적으로 보정합니다(히브리력 연도는 353/354/355일, 윤년은 383/384/385일). 윤월 건너뛰기와 함께 연도당 355일씩 진행합니다.

각 년 패널 셀은 ICU 의미론에서 **해당 달력 연도의 첫째 날**을 담습니다. 달력 가장자리에서는 셀 날짜가 그레고리력 [0001, 9999] 범위 밖에 있을 수 있습니다(예: 민국력 −1911/1/1과 사카 −78/1/1은 기원전 1년에 고정) — 이는 예상된 동작입니다. 셀을 클릭하면 셀의 연도 오프셋을 상태 날짜에 적용하며 셀 날짜를 직접 사용하지 않습니다.

### 연호 표시 및 다중 연호 월 감지

**일본력**(`ja-JP`)을 사용할 때 하나의 달력 월이 두 연호에 걸칠 수 있습니다. 이는 일본 연호 전환이 그레고리력 월 안에 떨어질 때 발생합니다. 예: 1912/07(30일에 메이지→다이쇼), 1989/01(8일에 쇼와→헤이세이), 2019/05(1일에 헤이세이→레이와), 또는 1387년 8월의 `至徳`/`嘉慶` 전환.

`HxDateTimePickerStateRef`의 `yearHeaderLabel`, `monthHeaderLabel`, `eraOfDays` 메서드는 `DateLocaleUtils`에 위임하며, 이는 비 그레고리력 호출을 해당 `DateLocaleNotGregorianProvider` 플러그인(예: 일본력의 `DateJapaneseUtils`)으로 라우팅합니다. 플러그인의 `eraOfDays` 구현은 다음과 같습니다:

1. 표시된 월의 첫째 날과 마지막 날이 다른 연호에 속하는지 `DateLocaleFormatUtils.formatDateInNumeric()`으로 확인합니다.
2. 다르면 월의 날짜에 대해 **이진 검색**을 수행하여 연호가 전환되는 정확한 경계 일을 찾습니다.
3. 이진 검색은 중간 날짜의 연호를 반복적으로 확인하여 작동합니다:
   - 중간이 아직 첫 번째 연호에 있으면 오른쪽 절반을 검색합니다.
   - 중간이 새 연호에 있으면 후보 경계로 기록하고 왼쪽 절반을 검색합니다.
4. 찾으면 경계 일이 `Map<Date, string>`에서 새 연호 레이블로 표시됩니다.

1387년 8월의 `至徳`/`嘉慶` 전환에는 Intl API의 연호 감지가 모호한 결과를 내는 특수 하드코딩 사례가 있습니다.

## 제한 및 내보내기

- `min` / `max` 날짜 props와 시간 `step` props는 없습니다. 유일한 경계는 고정된 0001–9999 그레고리력 범위이며, 시간 필드는 `@iu23z` / `@iu59z` / `@iu59z`가 허용하는 임의의 정수를 받습니다.
- 년 패널은 페이지당 25년을 표시합니다.
- 팝업 너비는 트리거와 같도록 **강제되지 않습니다**(`sameWidthAtMinimum: false`).
- 내보내는 헬퍼: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils`, 팝업 prop 타입. (팝업 상태 타입은 내부용이며 패키지 진입점(barrel)에서 다시 내보내지 않습니다.)

## 내부 상태 Ref

`useHxDateTimePickerPopupStateRef`는 날짜-시간 피커 팝업의 핵심 상태 관리 훅입니다. 다음을 노출합니다:

| 메서드 | 설명 |
|--------|-------------|
| `modelValue()` | 모델에서 값 가져오기(비어 있으면 `null`/`undefined`) |
| `stateValue()` | 내부 상태 값 가져오기(채워짐; 탐색 후 모델과 다를 수 있음) |
| `formatted()` | 포맷된 레이블 가져오기(연호, 연, 월, 일, 요일) |
| `yearHeaderLabel(era, year)` | 헤더용 연 레이블 가져오기 |
| `monthHeaderLabel(era, year, month)` | 헤더용 월 레이블 가져오기 |
| `eraOfDays(days)` | 일별 연호 레이블 가져오기(다중 연호 월 표시용) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | 표시된 월에 대해 달력 탐색 경계 확인 |
| `currentDatePanel()` | 현재 패널 가져오기 (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | 날짜 패널 전환 |
| `gregorian()` | 그레고리력 모드 활성 여부 확인 |
| `language()` | 현재 언어 코드 가져오기 |
| `weekdays()` | 그리드용 요일 레이블 계산 |
| `days(weekdays)` | 달력 그리드용 일 셀 계산 |
| `months()` | 월 패널용 월 셀 계산 |
| `years()` | 년 패널용 연 셀 계산 |
| `changeYear(yearOffset, applyToModel)` | 연도 오프셋으로 탐색 |
| `changeMonth(monthOffset, applyToModel)` | 월 오프셋으로 탐색 |
| `changeDayTo(year, month, day, applyToModel, force)` | 특정 일 선택; `force`는 `'default'` 동기화 모드에서도 커밋 |
| `changeTimeTo(hour, minute, second, applyToModel)` | 시간 필드 설정 |
| `syncValueImmediate()` | `valueSyncMode`가 `'immediate'`인지 여부 |
| `syncToModel()` | 현재 상태를 모델에 커밋 |
| `clearModelValue()` | 모델 값 지우기 |
| `clearState()` | 모든 캐시된 상태 지우기; 다음 접근 시 모델에서 다시 읽음 |

## 내부 이벤트 시스템

피커는 트리거-팝업 통신을 위해 `EventEmitter`를 사용합니다:

| 이벤트 | 설명 |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | 패널에서 값 선택됨 |
| `EvtHxDateTimePicker_ValueClear` | 값 지워짐 |
| `EvtHxDateTimePicker_ClosePopup` | 팝업 닫기 요청됨 |
| `EvtHxDateTimePicker_GetPicker` | 피커 DOM 노드 가져오기 |
| `EvtHxDateTimePicker_SwitchDatePanel` | 일 / 월 / 년 패널 간 전환 |
| `EvtHxDateTimePicker_DaySelected` | 일 셀 선택됨 |
| `EvtHxDateTimePicker_MonthSelected` | 월 셀 선택됨 |
| `EvtHxDateTimePicker_MonthMoved` | 월 탐색 요청됨 |
| `EvtHxDateTimePicker_YearSelected` | 연 셀 선택됨 |
| `EvtHxDateTimePicker_YearMoved` | 연 탐색 요청됨 |
| `EvtHxDateTimePicker_ArrowKey` | 화살표 키 눌림 |
| `EvtHxDateTimePicker_SelectHovered` | 현재 호버된 셀 선택 |
| `EvtHxDateTimePicker_HoverChange` | 호버 하이라이트 이동됨 |

## 시간 입력 행

패턴에 시간 부분이 있으면 팝업은 일 패널과 푸터 사이에 시간 입력 행을 표시합니다. 표시 형식에 포함된 시간 필드(`h` 시, `n` 분, `s` 초 — 예: `:h`, `:hn`, `:hns`; 시/분/초는 `@iu23z` / `@iu59z` / `@iu59z` 사용)에 대한 정수 입력이 정적 콜론으로 연결되고 하나의 컨트롤로 스타일링됩니다. 또한 세 가지 시간 단축이 있습니다: **Start**(`00:00:00`), **Noon**(`12:00:00`), **End**(`23:59:59`).

- 필드의 두 번째 자리를 입력하면 자동으로 다음 필드로 포커스 이동
- 범위를 벗어난 자릿수(예: 분에 `66`)는 정수 키트에서 거부되며 절대 진행되지 않음
- 비워진 필드는 blur 시 `00` 표시
- 단축 버튼은 표시 형식에 있는 필드만 채움; 없는 필드는 모델 값 유지

## 값 동기화

기본값(`valueSyncMode: 'default'`)에서는 팝업 편집이 **초안**입니다. 일 선택, 년/월 탐색, 오늘 버튼, 시간 편집은 패널 상태만 업데이트합니다.

- 시간 부분이 있으면 **OK** 버튼만 전체 패널 값을 커밋하고 팝업을 닫습니다. 일을 클릭하면 초안이 업데이트됩니다.
- 시간 부분이 없으면 일을 클릭하면 즉시 커밋하고 팝업을 닫습니다.
- `valueSyncMode: 'immediate'`이면 모든 편집이 즉시 모델에 동기화되며 OK 버튼은 표시되지 않습니다.

**Clear** 버튼은 모델을 비우고 팝업을 닫습니다. 지우기는 종료 작업이므로 이후에 초안을 커밋할 수 없습니다.

## 키보드 탐색

팝업은 완전히 키보드로 조작할 수 있습니다. 열려 있는 동안 실제 포커스는 팝업 컨테이너로 이동하고 그리드의 현재 셀은 시각적 하이라이트입니다(select 옵션과 같은 패턴). 화살표는 하이라이트를 이동하고 Enter/Space는 하이라이트된 셀을 선택합니다. 마우스 호버도 같은 하이라이트를 구동하므로 마우스 아래 요소와 키보드 대상이 항상 동기화됩니다.

- **Enter** — 팝업 열기(`enterToOpenPopup`이 설정된 경우); 열린 동안 하이라이트된 그리드 셀 선택
- **Space** — 팝업 열기(`spaceToOpenPopup`이 설정된 경우, 기본값); 열린 동안 하이라이트된 그리드 셀 선택
- 트리거에서 **Arrow Up / Down** — 팝업 직접 열기
- 트리거에서 **Delete / Backspace (Mac)** — `clearable`일 때 값 지우기
- **패널 전환** — 월/년 헤더 레이블이 그리드 패널을 전환; 월 선택(Enter/Space/클릭)은 일 패널로, 연 선택은 월 패널로 돌아가며 하이라이트가 새 패널의 상태 셀로 다시 지정됨
- **Escape** — 팝업 닫기, 포커스는 입력으로 돌아감
- **화살표 키** — 일/월/년 그리드에서 하이라이트 이동(왼쪽/오른쪽 ±1셀, 위/아래 ±1행; 첫 번째 컬럼에서 왼쪽은 이전 행으로 감싸고 마지막 컬럼에서 오른쪽은 다음 행으로 감쌈; BC/y10k 셀은 건너뜀; 12번째 월에서 아래로 가면 13번째 월로 이동)
- **첫 행에서 위로** — 그리드를 떠나 헤더 월/년 레이블로; **마지막 행에서 아래로** — 시간 첫 입력(시간 부분이 있는 경우) 또는 오늘 버튼으로
- **Tab / Shift+Tab** — 패널 블록(헤더 → 그리드 → 시간 행 → 푸터) 및 그 내부를 이동; 푸터 끝 Tab은 팝업 밖으로 자연스럽게 흐름(select 필터와 동일), 헤더 시작 Shift+Tab은 입력으로 돌아감
- **시간 입력** — 숫자 입력(형식에 분/초 필드가 있으면 해당 필드로, 없으면 하루 시작 빠른 버튼으로 자동 진행); 커서 0에서 왼쪽은 이전 필드로, 끝에서 오른쪽은 다음 필드 또는 빠른 버튼으로 이동

## 전역 설정

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

사용 가능한 구성 옵션:

| 옵션 | Type | 기본값 | 설명 |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | 기본 값 형식 |
| `clearable` | `boolean` | `false` | 지우기 버튼 표시 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 주의 첫 번째 요일 |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | 주말 요일 |
| `forceGregorian` | `boolean` | `true` | `true`이면 `calendarLocale`을 생략할 때 그레고리력을 강제하고 앱 언어를 무시. `false`로 설정하면 컨텍스트 언어의 달력을 따름 |
| `enterToOpenPopup` | `boolean` | `false` | Enter로 팝업 열기 |
| `spaceToOpenPopup` | `boolean` | `true` | Space로 팝업 열기 |
| `zIndex` | `number` | — | 팝업 z-index 기준값 |
| `gapToEdge` | `number` | — | 뷰포트 가장자리까지의 팝업 간격 |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | 자리 표시자 i18n 키 |
| `placeholder` | `boolean` | `true` | 자리 표시자 표시 |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | "Today" 버튼 i18n 키 |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | "Clear" 버튼 i18n 키 |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | "Confirm" 버튼 i18n 키 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 편집이 모델에 즉시 동기화되는지 여부 |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | 시간 단축 레이블 |

## 다중 연호 일본력: 이진 검색 세부 사항

일본력은 월 중간에 연호 전환이 있을 수 있습니다. `calendarLocale="ja-JP"`로 달력 팝업에서 월 보기를 표시할 때 상태 ref의 `eraOfDays` 메서드는 `DateLocaleUtils.eraOfDays()`에 위임하며, 이는 일본 `DateLocaleNotGregorianProvider` 플러그인 구현인 `DateJapaneseUtils.eraOfDays()`로 라우팅되어 다중 연호 월을 감지하고 전환 일을 정확히 찾습니다.

알고리즘은 다음과 같이 작동합니다:

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

하드코딩된 재정의가 1387년 8월(율리우스력)의 `至徳`/`嘉慶` 전환을 처리하며, 여기서 Intl.DateTimeFormat이 일관되지 않은 연호 레이블을 생성할 수 있습니다.

## 네이티브 DOM 이벤트

트리거 입력과 팝업은 대부분의 표준 DOM 이벤트를 전달합니다. 자주 사용됨: `onFocus`, `onBlur`. 값 변경은 `$model`/`$field` 바인딩을 통해 자동으로 처리됩니다.

## 비활성 상태

## 검증 포함

검증은 변경 시 실행됩니다. 날짜를 선택한 다음 × 버튼으로 지우세요.

## 다중 달력 시스템

팝업은 `calendarLocale`을 따릅니다. 각 비 그레고리력 달력의 프로바이더를 먼저 활성화해야 합니다(`Date*Utils.enable()`). 아무 피커나 열어 달력별 헤더, 월 이름, 연호 처리를 확인하세요. 숫자 입력은 `displayFormat`이 함수가 아닌 한 그레고리력 `y/m/d`를 유지합니다.

## 날짜와 시간

시간 부분은 `displayFormat`에서 감지됩니다. 아래 팝업들은 시 / 분 / 초 컬럼과 Start / Noon / End 단축을 추가하며, 두 번째 피커는 분에서 멈춥니다.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```
