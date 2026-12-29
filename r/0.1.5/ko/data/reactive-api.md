# Reactive API 레퍼런스

## `reactive(target, options?)`

반응형 루트 객체를 만듭니다. 중첩 변경 시 변경 이벤트를 발생시키는 프록시를 반환합니다.

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

루트는 객체여야 합니다. 배열을 전달하면 `Error('Root cannot be an array.')`를 던집니다. 배열은 중첩 속성으로 지원됩니다(`reactive({ items: [] })`).

### 옵션

`ReactiveOptions`는 현재 비어 있으며 향후 확장용으로 예약되어 있습니다. 변경을 구독하려면 `ERO.on(state, '*', listener)`를 사용하세요. `onChanged` 콜백 옵션은 없습니다.

---

## `ERO` — ExposedReactiveObject

`ERO`는 공개 API를 제공하는 싱글턴 정적 클래스입니다. 모든 메서드는 정적입니다.

```
import { ERO } from '@hxbl/data';
```

---

## 경로 표기법

값 경로와 이벤트 패턴은 같은 점/대괄호 형식을 공유합니다.

| 표기법 | 예시 | 사용처 | 의미 |
|--------|------|--------|------|
| 점 경로 | `user.address.city` | 전체 | 중첩 속성 접근 |
| 배열 인덱스 | `items.[0].name` | 전체 | 배열 요소 하나; 중첩 배열은 연결 |
| 상대 경로 | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | 주어진 객체 기준 상대 경로 |
| 점 상대 경로 | `./city`, `../name`, `../../age` | 동일 | `./`는 객체에서 내려가고, `../`는 부모로 이동 |
| 절대 경로 | `/user.name` | 동일 | 루트 기준; 앞의 `/`만 특별하며 세그먼트는 여전히 `.` 사용 |
| 전역 와일드카드 | `*` | `on`, `off`, `emit` | 모든 변경 |
| 서브트리 와일드카드 | `user.*` | 동일 | `user`의 모든 자손 (`user` 자체는 제외) |
| 중간 와일드카드 | `items.*.name` | 동일 | `items`의 임의의 단일 세그먼트에 대한 `name` |
| 선행 와일드카드 | `*.name` | 동일 | 임의의 루트 속성에 대한 `name` |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

와일드카드는 `ERO.on` / `off` / `emit` 전용 패턴입니다. `get`, `set`, `getValue`, `setValue`, `pathOf`는 `*`을 리터럴 세그먼트 이름으로 취급합니다. `.`과 `*`은 예약 문자이므로 `.`을 포함하거나 `*`과 같은 속성 이름은 경로 표기법으로 주소를 지정할 수 없습니다.

---

### `ERO.on(obj, path, listener)`

경로의 변경을 구독합니다.

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

뒤에 다른 세그먼트가 오는 `*` 세그먼트는 정확히 하나의 세그먼트(배열 인덱스 포함)와 일치합니다(예: `items.*.name`). 끝의 `*`는 전체 서브트리와 일치합니다(예: `user.*`). `.`과 `*`은 예약 문자이므로 `.`을 포함하거나 `*`과 같은 속성 이름은 리터럴 경로 세그먼트로 주소를 지정할 수 없습니다.

콜백은 전체 `ValueChangedEvent`를 받습니다.

---

### `ERO.off(obj, path, listener)`

구독을 해제합니다.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

경로는 `ERO.on()`에 전달한 것과 정확히 일치해야 합니다.

---

### `ERO.emit(obj, key, oldValue, newValue)`

객체를 수정하지 않고 변경 이벤트를 수동으로 발생시킵니다.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

배열 요소에는 인덱스 문자열을 그대로 전달하세요(`'[2]'`가 아니라 `'2'`). 내부적으로 `[2]`로 감싸집니다.

사용자 정의 변경 패턴이나 외부 상태 동기화에 유용합니다.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

`ERO.emit`이 발생시킬 변경 이벤트를 발생시키지 않고 구성합니다.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

리스너는 실행되지 않으며 객체도 수정되지 않습니다. `oldValue` / `newValue`는 객체에서 읽은 값이 아니라 주어진 값입니다.

---

### `ERO.isReactiveRoot(obj)`

`ReactiveRoot`용 타입 가드.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

임의의 반응형 객체(루트 또는 중첩)용 타입 가드.

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

임의의 중첩 자손에서 루트 반응형 객체를 가져옵니다.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

부모를 가져옵니다. obj가 루트이면 `undefined`를 반환합니다.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

루트에서 이 객체까지의 절대 경로.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

부모에서 이 객체까지의 경로 세그먼트.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

절대 경로를 해석합니다. 상대 탐색을 지원합니다.

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

값을 가져옵니다. 일반 객체와 반응형 객체 모두 동작합니다. 반응형 객체에서는 상대/절대 경로를 지원합니다.

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

값을 설정합니다. 반응형 객체에서는 이벤트를 발생시킵니다. 중간 경로를 자동으로 생성합니다.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

상대 경로 사용:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

이벤트 없이 설정합니다. 기저의 일반 객체에 직접 동작합니다. `mode`의 기본값은 `mute-all`입니다.

- `mute-all` (기본값): 변경 이벤트 없음
- `mute-leaf`: 리프만 무음; 중간 경로 생성은 이벤트 발생
- `loud`: `ERO.setValue`와 같이 모든 변경 이벤트 발생

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

풉니다. 프록시가 없는 일반 JavaScript 객체를 반환합니다.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

모든 접근에 오류를 기록하는 스텁 반응형 객체를 만듭니다. 테스트나 플레이스홀더 상태에 유용합니다.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

`pathOf`와 같지만 null/undefined 입력에 대해 예외 없이 `undefined`를 반환합니다.

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()`와 `ERO.loosePathOf()`는 파사드에서도 사용할 수 있습니다. `loosePathOf`는 입력이 없을 때 예외를 던지는 대신 `undefined`를 반환합니다.

---

## 오류와 리스너 예외

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent`는 반응형이 아닌 대상에 대해 예외를 던집니다: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.`, `Cannot expose a non-reactive object value.`
- 디스패치 중 예외를 던지는 리스너는 잡혀서 `console.error`로 보고되며, 이후 리스너는 계속 실행됩니다.
- `set` / `setValue`는 최종 경로 세그먼트가 `null` 또는 `undefined`를 받으면 객체 속성을 삭제합니다. 배열 인덱스의 경우 슬롯을 `null`로 설정합니다.
- 같은 값 쓰기, 없는 키 삭제, `length`를 현재 값으로 설정하는 것은 조용합니다(이벤트 없음).
- 반응형 객체를 다른 반응형 객체에 할당하면 감싸지 않은 대상이 저장됩니다. `reactive(existingReactive)`는 먼저 풉니다. 반응형 배열의 `indexOf` / `lastIndexOf` / `includes`는 검색 값을 자동으로 풉니다.
