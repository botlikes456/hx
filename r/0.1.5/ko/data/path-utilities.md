# 경로 유틸리티

`@hxbl/data`는 독립형 경로 함수(`get`, `set`, `parsePath`)와 타입 안전한 깊은 객체 접근을 위한 강력한 TypeScript 타입 수준 유틸리티를 제공합니다.

## `parsePath(path)`

점으로 구분된 경로 문자열을 세그먼트로 분할합니다.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

값을 깊이 읽습니다. 세그먼트가 없으면 `undefined`를 반환합니다.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

타입 안전합니다. 반환 타입은 경로에서 추론됩니다.

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

값을 깊이 씁니다. 중간 객체/배열을 자동으로 생성합니다. 제자리에서 변경합니다.

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

배열 동작:
- 인덱스가 범위를 벗어나면 → 배열이 `null` 채움 값으로 확장됨
- 다음 세그먼트가 `[N]`이면 → 중간 배열 생성
- 다음 세그먼트가 속성이면 → 중간 객체 생성

null 의미론:
- 최종 세그먼트가 객체 속성이고 값이 `null` / `undefined`이면 → 그 속성이 **삭제됨**
- 최종 세그먼트가 배열 인덱스이고 값이 `null` / `undefined`이면 → 슬롯이 `null`로 설정됨

## 타입 수준 타입

### `ModelPath<T>`

타입 `T`에 대해 유효한 모든 경로 문자열의 유니온. 중첩 객체와 배열을 처리합니다.

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

배열 타입은 `[number]` 경로를 생성합니다.
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

특정 경로의 값 타입을 가져옵니다. 잘못된 경로에는 `never`를 반환합니다.

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

`PathValue`와 같지만 `P`가 `ModelPath<T>`로 제한되어 타입 수준에서 유효한 경로만 허용합니다.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

항상 `'.'`입니다. 조건부 타입 내부에서 사용됩니다.

## 함수와 함께 타입 사용하기

타입 수준 타입은 런타임 함수와 통합됩니다.

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## 엣지 케이스

### null 중간 처리

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### 비배열 인덱스 접근

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### set으로 삭제

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
