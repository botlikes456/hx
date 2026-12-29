# 고급 패턴

## 깊은 객체 감시

전체 상태 트리를 모니터링합니다.

```ts
const state = reactive({ user: { name: 'John', profile: { avatar: 'a.jpg' } } });

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] ${event.oldValue} → ${event.newValue}`);
});

// Every single change anywhere triggers the listener
state.user.name = 'Jane';
state.user.profile.avatar = 'b.jpg';
```

## 계산 / 파생 값

`ERO.on`을 외부 파생 상태 동기화기와 결합합니다.

```ts
const state = reactive({ firstName: 'John', lastName: 'Doe' });
let fullName = '';

function updateFullName() {
  fullName = `${state.firstName} ${state.lastName}`;
}

ERO.on(state, 'firstName', updateFullName);
ERO.on(state, 'lastName', updateFullName);
updateFullName(); // initial computation

state.firstName = 'Jane';
console.log(fullName); // 'Jane Doe'
```

## 폼 바인딩 패턴

`@hxbl/data`는 폼 상태 관리를 위해 설계되었습니다. `$model` 전파 패턴:

```ts
const form = reactive({
  username: '',
  email: '',
  preferences: {
    newsletter: true,
    theme: 'dark'
  }
});

// Bind a listener to sync UI
ERO.on(form, '*', (event) => {
  console.log(`Form field ${event.pathToRoot} changed`);
  // Trigger validation, auto-save, etc.
});

// Any form input setValue triggers the listener
ERO.setValue(form, 'username', 'alice');
ERO.setValue(form, 'preferences.theme', 'light');
```

## 무음으로 배치 갱신

`mute-all`을 사용해 이벤트 없이 여러 변경을 수행한 뒤 수동으로 한 번 발생시킵니다.

```ts
const state = reactive({ a: 1, b: 2, c: 3 });

// Batch silent updates
ERO.setValueSilent(state, 'a', 10, 'mute-all');
ERO.setValueSilent(state, 'b', 20, 'mute-all');
ERO.setValueSilent(state, 'c', 30, 'mute-all');

// Manually notify once
ERO.emit(state, '*', { a: 1, b: 2, c: 3 }, { a: 10, b: 20, c: 30 });
```

## 실행 취소 / 다시 실행 스택

```ts
const state = reactive({ value: '' });
const history: string[] = [];
let historyIndex = -1;

ERO.on(state, 'value', (event) => {
  // Record in undo stack
  historyIndex++;
  history.splice(historyIndex);
  history.push(event.oldValue);
});

function undo() {
  if (historyIndex >= 0) {
    const previous = history[historyIndex--];
    ERO.setValueSilent(state, 'value', previous, 'mute-all');
    ERO.emit(state, 'value', state.value, previous);
  }
}

state.value = 'hello';
state.value = 'world';
undo(); // value → 'hello'
undo(); // value → ''
```

## 트리 순회

반응형 계층을 따라 이동합니다.

```ts
const state = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  items: [{ id: 1 }, { id: 2 }]
});

// Navigate from any nested node
const address = state.user.address;

ERO.rootOf(address)    // === state
ERO.parentOf(address)  // === state.user
ERO.pathOf(address)    // 'user.address'
ERO.pathOf(address, '../name')  // 'user.name'

// Generic tree walker
function walkParents(node: any) {
  let current = node;
  const chain: string[] = [];
  while (ERO.isReactiveObject(current)) {
    chain.push(ERO.pathToParent(current));
    const parent = ERO.parentOf(current);
    if (!parent) break;
    current = parent;
  }
  return chain.reverse();
}

walkParents(address); // ['', 'user', 'address'] — the root contributes an empty segment
```

## 조건부 리스닝

리스너를 동적으로 등록/해제합니다.

```ts
const state = reactive({ mode: 'view', data: 'hello' });

let dataListener: OnChangeEventHandle | null = null;

ERO.on(state, 'mode', (event) => {
  if (event.newValue === 'edit') {
    dataListener = (e) => console.log('Data changed in edit mode:', e.newValue);
    ERO.on(state, 'data', dataListener);
  } else {
    if (dataListener) {
      ERO.off(state, 'data', dataListener);
      dataListener = null;
    }
  }
});

state.mode = 'edit';   // listener registered
state.data = 'world';  // fires
state.mode = 'view';   // listener removed
state.data = 'final';  // does NOT fire
```

`OnChangeEventHandle`은 `@hxbl/data`에서 내보냅니다. 초기 `mode`는 대상 값과 달라야 합니다. 같은 값을 할당하면 이벤트가 발생하지 않습니다.

## React 통합 (프록시 벗어나기)

값을 React 상태로 전달할 때는 `ERO.revoke()`로 프록시를 제거합니다.

```ts
const reactiveState = reactive({ items: ['a', 'b', 'c'] });

// React state must be plain objects
setReactState(ERO.revoke(reactiveState));

// Or clone specific portions
const plainItems = ERO.revoke(reactiveState.items);
```

`revoke`는 복사본이 아니라 기저 객체를 **참조로** 반환합니다. 이후 프록시를 통해 한 쓰기는 React 상태가 들고 있는 객체를 여전히 변경합니다. 격리가 필요하면 복제하세요.

## 배열 패턴: 반응형 큐

```ts
function createQueue<T>() {
  const state = reactive({ items: [] as T[] });

  return {
    enqueue(item: T) {
      state.items.push(item); // triggers one 'items' event
    },
    dequeue(): T | undefined {
      const item = state.items.shift(); // triggers one 'items' event
      return item;
    },
    get items(): readonly T[] {
      return state.items;
    },
    onChange(listener: () => void) {
      ERO.on(state, 'items', listener);
    }
  };
}

const queue = createQueue<string>();
queue.onChange(() => console.log('Queue changed:', queue.items));
queue.enqueue('first');
queue.enqueue('second');
queue.dequeue();
```

## 실전 타입 안전 경로 유틸리티

```ts
import type { ModelPath, PathValue } from '@hxbl/data';

interface AppState {
  user: {
    name: string;
    email: string;
    role: 'admin' | 'user';
  };
  settings: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
  items: { id: number; label: string }[];
}

// Type-safe path builder
function pathOf<T>(p: ModelPath<T>): string {
  return p as string;
}

// Compile-time path checking
const namePath = pathOf<AppState>('user.name');      // OK
const themePath = pathOf<AppState>('settings.theme'); // OK
// const badPath = pathOf<AppState>('settings.bad');  // TYPE ERROR

// Type-safe getter
function typedGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path as string);
}

const state: AppState = {
  user: { name: 'John', email: 'j@ex.com', role: 'admin' },
  settings: { theme: 'dark', notifications: true },
  items: [{ id: 1, label: 'A' }]
};

const role = typedGet(state, 'user.role');     // typeof role = 'admin' | 'user' | undefined
const theme = typedGet(state, 'settings.theme'); // typeof theme = 'light' | 'dark' | undefined
```

## 테스트용 스텁 객체

`ERO.fake()`로 테스트용 모의 반응형 객체를 만듭니다.

```ts
const fakeState = ERO.fake<{ count: number; name: string }>();

// All operations log errors but don't crash
fakeState.count = 5;   // console.error: "Always returns true, when setter[count] called..."
console.log(fakeState.count); // undefined, console.error logged
```

반응형 형태의 객체가 필요하지만 실제 반응성은 신경 쓰지 않는 컴포넌트 테스트에 유용합니다.
