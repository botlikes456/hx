# 핵심 개념

## 반응형 객체

**반응형 객체**는 `Proxy`로 감싼 JavaScript 객체입니다. 모든 속성 읽기/쓰기가 가로채지고 추적되어 자동 변경 감지가 가능합니다.

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### 루트와 중첩

- **ReactiveRoot** — `reactive()`로 만든 최상위 객체. 이벤트 트리거, 변경 리스너 등 전체 API를 갖습니다.
- **ReactiveObject** — 중첩된 객체 또는 배열. 연산을 루트에 위임합니다.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### 프록시 정체성

루트 객체는 안정적인 참조이지만, **중첩 객체나 배열을 읽을 때마다 새 프록시 래퍼가 반환됩니다**.

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

따라서 객체와 배열 값은 읽기 간에 참조 동등이 성립하지 않습니다. 기본 값만 `===`로 동등 비교됩니다. 중첩 객체나 배열의 참조 정체성에 의존하지 마세요. `===` 비교도, `WeakMap` 키도, 중첩 프록시를 저장한 뒤 나중에 같은 래퍼가 반환되리라 기대하는 것도 안 됩니다. 중첩 값의 정체성은 객체 참조가 아니라 **경로 문자열**(`user.address.city`, `items.[0]`)입니다.

두 중첩 값이 같은 **객체**인지 판단하려면 둘 다 풀어 비교하세요. 원시 대상(raw target)의 참조는 안정적입니다.

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf`도 "같은 객체" 질문에 답할 수 있습니다. 단, **두 값이 같은 루트에서 왔을 때**입니다. 하나의 루트에서 경로는 정확히 하나의 값에 대응합니다. 루트가 다르면 동일한 경로는 의미가 없습니다. `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)`는 전혀 다른 두 객체에 대해서도 `true`입니다. 루트 간 비교를 하려면 루트도 함께 비교하세요(루트 자체는 안정적인 참조입니다).

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

안정적인 원시 참조가 필요한 이유는 바로 다음 절의 `revoke`가 필요한 이유와 같습니다. 참조 동등 객체가 필요할 때마다(`WeakMap` 키, 메모이제이션 캐시, 중복 제거, 반응형이 아닌 코드에 데이터 전달) 사용하세요. 트레이드오프는 풀린 객체가 이벤트 시스템에서 분리된다는 점입니다. 그래서 그것에 쓰면 더 이상 이벤트가 발생하지 않습니다. `revoke`는 비교와 반응형 세계 밖으로의 탈출에 쓰는 것이지, 계속 추적하고 싶은 데이터를 변경하는 데 쓰는 것이 아닙니다.

### 철회

반응형 객체를 일반 JavaScript로 풉니다.

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## 변경 이벤트

저장된 값을 실제로 바꾸는 모든 수정은 전체 컨텍스트를 담은 `ValueChangedEvent`를 발생시킵니다. 같은 값 쓰기, 없는 키 삭제, 배열 `length`를 현재 값으로 설정하는 것은 조용히 넘어갑니다.

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### 경로 매칭 규칙

네 가지 리스닝 모드:

| 패턴 | 매칭 대상 |
|------|-----------|
| `*` | 반응형 트리 전체의 모든 것 |
| `path.*` | `path`의 모든 자손 (`path` 자체의 교체는 제외) |
| `a.*.b` | `a`의 임의의 단일 세그먼트에 대한 `b` |
| `path` | 정확히 일치하는 경우만 |

`*` 세그먼트는 뒤에 다른 세그먼트가 있으면 정확히 하나의 세그먼트(배열 인덱스 포함)와 일치하고, 마지막 세그먼트이면 전체 서브트리와 일치합니다. 재귀 `**` 패턴은 없습니다.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`items.*.name` 중간의 `*`는 임의의 배열 요소와 일치하므로 `items.[0].name`, `items.[1].name` 등에 대해 발생합니다. 끝의 `items.*`는 전체 서브트리를 뜻하지만 `items.*.name`은 한 세그먼트에 `name`을 더한 것을 뜻합니다.

`.`와 `*`는 예약 문자입니다. `.`을 포함한 속성 이름은 여러 경로 세그먼트로 분할되고, `*`이라는 이름의 속성은 와일드카드로 취급되므로 둘 다 경로 표기법으로는 리터럴 속성으로 주소를 지정할 수 없습니다.

리터럴로 `*`이라는 이름을 가진 속성도 여전히 이벤트를 발생시킵니다. 그 변경은 와일드카드 리스너에게 한 번 전달됩니다(디스패치가 정확한 세그먼트 분기와 와일드카드 분기를 중복 제거합니다).

### 배열 변경

배열 변경(`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`)은 자동으로 감지됩니다.

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

변경 메서드는 `pathToRoot`가 `items`인 배열 수준 이벤트를 한 번 발생시킵니다. `oldValue`는 변경 시점에 뜬 얕은 사본이며, 제자리 변경 전에 배열이 어떤 모습이었는지 포착하는 유일한 방법입니다. 반면 `newValue`는 **현재 배열에 대한 라이브 참조**입니다. 지금 읽을 수 있는 값이므로 이후 변경이 반영됩니다. 과거 상태를 보존해야 하면 `event.newValue`를 직접 스냅샷하세요(예: `slice()`). 중복 `length` 이벤트는 억제됩니다. `items.*` 같은 끝의 와일드카드는 자식 세그먼트를 요구하므로 이런 배열 수준 이벤트를 받지 **못합니다**. 대신 `items`를 구독하세요. 직접 인덱스 할당은 `items.[index]`에서 발생합니다. `items.length = n`을 설정하면 같은 `oldValue` 사본 / `newValue` 라이브 참조 계약으로 배열 수준 이벤트가 한 번 발생합니다.

## ValueChangedEvent 자세히

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## 무음 모드

변경 이벤트 발생 여부를 제어합니다.

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| 모드 | 동작 |
|------|------|
| `loud` | 모든 이벤트가 정상 발생. `setValueSilent`의 기본값이 `mute-all`이므로 명시적으로 전달해야 함 |
| `mute-all` | 작업 전체에서 어떤 이벤트도 발생하지 않음 |
| `mute-leaf` | 최종 쓰기만 무음; 중간 경로 생성은 여전히 이벤트 발생 |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
