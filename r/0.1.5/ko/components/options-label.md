# OptionsLabel

## 기본 사용법

바인딩된 값(단일 또는 배열)을 옵션 레이블로 해석하는 표시 컴포넌트입니다. `HxSelect`와 동일한 옵션 파이프라인(정적 배열 또는 동기/비동기 함수 옵션)을 사용합니다. `<span>`을 렌더링합니다.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

일치한 옵션은 `option.selectedLabel ?? option.label`을 렌더링합니다. 값 일치는 느슨한(`==`) 비교이므로 숫자 모델 값이 숫자 옵션 값과 일치합니다. 일치한 값은 `data-hx-options-label-value` 속성에도 반영됩니다.

## 상태 (`data-hx-options-label-state`)

| 상태 | 조건 | 콘텐츠 |
|-------|-----------|---------|
| `loading` | 옵션이 아직 해석되지 않음 | `optionsOnLoadKey` |
| `no-options` | 옵션이 빈 배열로 해석됨 | `noOptionsKey` |
| `no-value` | 바인딩된 값이 null/undefined | 비어 있음 |
| `option-found` | 단일 값이 일치하거나 배열의 모든 값이 일치함 | 일치한 레이블, 배열은 `,`로 연결 |
| `some-option-not-found` | 부분 일치가 있는 배열 | 일치한 레이블만, 누락된 값은 건너뜀 |
| `option-not-found` | 단일 값이 일치하지 않거나 배열에 일치 항목이 전혀 없음 | `optionNotFoundKey`(단일) / 비어 있음(배열) |

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 (필수) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 표시할 값의 경로 |
| `options` | `HxSelectOptions<T>` | — | 옵션 소스: 정적 배열, 동기 또는 비동기 함수 |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | 옵션 다시 로드를 트리거하는 모델 경로 |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | `optionsDependsOn`을 통해 옵션이 다시 로드될 때 값 조정. `'clear'`인 경우 다시 로드 시 값이 non-null이면 항상 `null`로 설정합니다(새 옵션에서 사라진 경우에만이 아님) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 로딩 상태 텍스트 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 빈 옵션 상태 텍스트 |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | 찾을 수 없음 상태 텍스트 |

## 전역 설정

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## 배열 값

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
