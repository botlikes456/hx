import{t as e}from"./index-Bf52ejAv.js";var t=e(),n=void 0,r=`# Advanced Patterns

## Deep Object Watching

Monitor the entire state tree:

\`\`\`ts
const state = reactive({ user: { name: 'John', profile: { avatar: 'a.jpg' } } });

ERO.on(state, '*', (event) => {
  console.log(\`[\${event.pathToRoot}] \${event.oldValue} → \${event.newValue}\`);
});

// Every single change anywhere triggers the listener
state.user.name = 'Jane';
state.user.profile.avatar = 'b.jpg';
\`\`\`

## Computed / Derived Values

Combine \`ERO.on\` with external derived state synchronizers:

\`\`\`ts
const state = reactive({ firstName: 'John', lastName: 'Doe' });
let fullName = '';

function updateFullName() {
  fullName = \`\${state.firstName} \${state.lastName}\`;
}

ERO.on(state, 'firstName', updateFullName);
ERO.on(state, 'lastName', updateFullName);
updateFullName(); // initial computation

state.firstName = 'Jane';
console.log(fullName); // 'Jane Doe'
\`\`\`

## Form Binding Pattern

\`@hxbl/data\` is designed for form state management. The \`$model\` propagation pattern:

\`\`\`ts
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
  console.log(\`Form field \${event.pathToRoot} changed\`);
  // Trigger validation, auto-save, etc.
});

// Any form input setValue triggers the listener
ERO.setValue(form, 'username', 'alice');
ERO.setValue(form, 'preferences.theme', 'light');
\`\`\`

## Batch Updates with Silence

Use \`mute-all\` to make multiple changes without triggering events, then manually emit once:

\`\`\`ts
const state = reactive({ a: 1, b: 2, c: 3 });

// Batch silent updates
ERO.setValueSilent(state, 'a', 10, 'mute-all');
ERO.setValueSilent(state, 'b', 20, 'mute-all');
ERO.setValueSilent(state, 'c', 30, 'mute-all');

// Manually notify once
ERO.emit(state, '*', { a: 1, b: 2, c: 3 }, { a: 10, b: 20, c: 30 });
\`\`\`

## Undo / Redo Stack

\`\`\`ts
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
\`\`\`

## Tree Traversal

Walk the reactive hierarchy:

\`\`\`ts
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
\`\`\`

## Conditional Listening

Register/unregister listeners dynamically:

\`\`\`ts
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
\`\`\`

\`OnChangeEventHandle\` is exported from \`@hxbl/data\`. The initial \`mode\` must differ from the target value: assigning the same value fires no event.

## React Integration (Escaping Proxy)

When passing values to React state, use \`ERO.revoke()\` to strip proxies:

\`\`\`ts
const reactiveState = reactive({ items: ['a', 'b', 'c'] });

// React state must be plain objects
setReactState(ERO.revoke(reactiveState));

// Or clone specific portions
const plainItems = ERO.revoke(reactiveState.items);
\`\`\`

\`revoke\` returns the underlying object **by reference**, not a copy. Writes made through the proxy afterwards still mutate the object held by React state; clone it if you need isolation.

## Array Pattern: Reactive Queue

\`\`\`ts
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
\`\`\`

## Type-Safe Path Utilities in Practice

\`\`\`ts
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
\`\`\`

## Stub Objects for Testing

Use \`ERO.fake()\` to create mock reactive objects for testing:

\`\`\`ts
const fakeState = ERO.fake<{ count: number; name: string }>();

// All operations log errors but don't crash
fakeState.count = 5;   // console.error: "Always returns true, when setter[count] called..."
console.log(fakeState.count); // undefined, console.error logged
\`\`\`

This is useful for component tests where you need a reactive-shaped object but don't care about actual reactivity.
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`advanced-patterns`,children:`Advanced Patterns`}),`
`,(0,t.jsx)(n.h2,{id:`deep-object-watching`,children:`Deep Object Watching`}),`
`,(0,t.jsx)(n.p,{children:`Monitor the entire state tree:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ user: { name: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'John'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, profile: { avatar: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'a.jpg'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } } });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'*'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, (`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`[${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}] ${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} → ${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Every single change anywhere triggers the listener`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.user.name `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Jane'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.user.profile.avatar `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'b.jpg'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`computed--derived-values`,children:`Computed / Derived Values`}),`
`,(0,t.jsxs)(n.p,{children:[`Combine `,(0,t.jsx)(n.code,{children:`ERO.on`}),` with external derived state synchronizers:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ firstName: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'John'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, lastName: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Doe'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`let`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` fullName `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` updateFullName`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  fullName `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:" `${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`firstName`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} ${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`lastName`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'firstName'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, updateFullName);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'lastName'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, updateFullName);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`updateFullName`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// initial computation`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.firstName `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Jane'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(fullName); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'Jane Doe'`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`form-binding-pattern`,children:`Form Binding Pattern`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` is designed for form state management. The `,(0,t.jsx)(n.code,{children:`$model`}),` propagation pattern:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` form`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  username: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  email: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  preferences: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    newsletter: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    theme: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'dark'`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Bind a listener to sync UI`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(form, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'*'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, (`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`Form field ${"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} changed`"}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Trigger validation, auto-save, etc.`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Any form input setValue triggers the listener`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(form, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'username'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'alice'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(form, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'preferences.theme'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'light'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`batch-updates-with-silence`,children:`Batch Updates with Silence`}),`
`,(0,t.jsxs)(n.p,{children:[`Use `,(0,t.jsx)(n.code,{children:`mute-all`}),` to make multiple changes without triggering events, then manually emit once:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ a: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, b: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, c: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`3`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Batch silent updates`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValueSilent`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'a'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`10`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'mute-all'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValueSilent`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'b'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`20`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'mute-all'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValueSilent`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'c'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`30`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'mute-all'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Manually notify once`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`emit`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'*'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { a: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, b: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, c: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`3`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, { a: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`10`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, b: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`20`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, c: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`30`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`undo--redo-stack`,children:`Undo / Redo Stack`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ value: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` history`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [];`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`let`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` historyIndex `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` -`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'value'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, (`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Record in undo stack`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  historyIndex`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`++`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  history.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`splice`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(historyIndex);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  history.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(event.oldValue);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` undo`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (historyIndex `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`>=`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` previous`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` history[historyIndex`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`--`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setValueSilent`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'value'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, previous, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'mute-all'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`emit`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'value'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, state.value, previous);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.value `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'hello'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.value `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'world'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`undo`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// value → 'hello'`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`undo`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// value → ''`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`tree-traversal`,children:`Tree Traversal`}),`
`,(0,t.jsx)(n.p,{children:`Walk the reactive hierarchy:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  user: { name: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'John'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, address: { city: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'NY'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  items: [{ id: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, { id: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }]`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Navigate from any nested node`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` address`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` state.user.address;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`rootOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(address)    `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// === state`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`parentOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(address)  `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// === state.user`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pathOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(address)    `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'user.address'`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pathOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(address, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'../name'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)  `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'user.name'`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Generic tree walker`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` walkParents`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`node`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` any`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  let`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` current `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` node;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` chain`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [];`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  while`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isReactiveObject`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(current)) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    chain.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`pathToParent`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(current));`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` parent`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`parentOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(current);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`parent) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`break`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    current `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` parent;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` chain.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`reverse`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`walkParents`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(address); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// ['', 'user', 'address'] — the root contributes an empty segment`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`conditional-listening`,children:`Conditional Listening`}),`
`,(0,t.jsx)(n.p,{children:`Register/unregister listeners dynamically:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ mode: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'view'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'hello'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`let`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` dataListener`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` OnChangeEventHandle`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'mode'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, (`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (event.newValue `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'edit'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    dataListener`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`e`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Data changed in edit mode:'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, e.newValue);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'data'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, dataListener);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  } `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (dataListener) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`off`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'data'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, dataListener);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      dataListener `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.mode `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'edit'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;   `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// listener registered`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.data `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'world'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;  `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// fires`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.mode `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'view'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;   `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// listener removed`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`state.data `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'final'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;  `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// does NOT fire`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`OnChangeEventHandle`}),` is exported from `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),`. The initial `,(0,t.jsx)(n.code,{children:`mode`}),` must differ from the target value: assigning the same value fires no event.`]}),`
`,(0,t.jsx)(n.h2,{id:`react-integration-escaping-proxy`,children:`React Integration (Escaping Proxy)`}),`
`,(0,t.jsxs)(n.p,{children:[`When passing values to React state, use `,(0,t.jsx)(n.code,{children:`ERO.revoke()`}),` to strip proxies:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` reactiveState`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ items: [`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'a'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'b'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'c'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// React state must be plain objects`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setReactState`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`revoke`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(reactiveState));`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Or clone specific portions`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` plainItems`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`revoke`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(reactiveState.items);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`revoke`}),` returns the underlying object `,(0,t.jsx)(n.strong,{children:`by reference`}),`, not a copy. Writes made through the proxy afterwards still mutate the object held by React state; clone it if you need isolation.`]}),`
`,(0,t.jsx)(n.h2,{id:`array-pattern-reactive-queue`,children:`Array Pattern: Reactive Queue`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createQueue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>() {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ items: [] `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] });`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    enqueue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`item`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      state.items.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(item); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// triggers one 'items' event`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    dequeue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` T`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`      const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` item`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` state.items.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`shift`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// triggers one 'items' event`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` item;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`    get`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` items`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` state.items;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    onChange`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`listener`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, listener);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` queue`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createQueue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`queue.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`onChange`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Queue changed:'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, queue.items));`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`queue.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`enqueue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'first'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`queue.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`enqueue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'second'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`queue.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`dequeue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`type-safe-path-utilities-in-practice`,children:`Type-Safe Path Utilities in Practice`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ModelPath, PathValue } `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`interface`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppState`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`  user`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`    name`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`    email`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`    role`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'admin'`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'user'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`  settings`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`    theme`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'light'`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'dark'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`    notifications`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` boolean`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`  items`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` number`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`label`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }[];`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Type-safe path builder`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pathOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`p`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ModelPath`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>)`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` p `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Compile-time path checking`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` namePath`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pathOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AppState`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'user.name'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);      `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// OK`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` themePath`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pathOf`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AppState`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'settings.theme'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// OK`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// const badPath = pathOf<AppState>('settings.bad');  // TYPE ERROR`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Type-safe getter`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` typedGet`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`P`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` extends`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ModelPath`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`obj`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`path`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` P`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PathValue`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`P`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`> `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`|`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` get`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(obj, path `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` state`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppState`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  user: { name: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'John'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'j@ex.com'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, role: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'admin'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  settings: { theme: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'dark'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, notifications: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  items: [{ id: `}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'A'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }]`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` role`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` typedGet`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'user.role'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);     `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// typeof role = 'admin' | 'user' | undefined`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` theme`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:` typedGet`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(state, `}),(0,t.jsx)(n.span,{style:{color:`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'settings.theme'`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// typeof theme = 'light' | 'dark' | undefined`})]})]})})}),`
`,(0,t.jsx)(n.h2,{id:`stub-objects-for-testing`,children:`Stub Objects for Testing`}),`
`,(0,t.jsxs)(n.p,{children:[`Use `,(0,t.jsx)(n.code,{children:`ERO.fake()`}),` to create mock reactive objects for testing:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{backgroundColor:`#fff`,"--shiki-dark-bg":`#24292e`,color:`#24292e`,"--shiki-dark":`#e1e4e8`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` fakeState`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ERO`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`fake`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`count`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` number`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,t.jsx)(n.span,{style:{color:`#E36209`,"--shiki-dark":`#FFAB70`},children:`name`}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }>();`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// All operations log errors but don't crash`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`fakeState.count `}),(0,t.jsx)(n.span,{style:{color:`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{color:`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 5`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;   `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// console.error: "Always returns true, when setter[count] called..."`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,t.jsx)(n.span,{style:{color:`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{color:`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(fakeState.count); `}),(0,t.jsx)(n.span,{style:{color:`#6A737D`,"--shiki-dark":`#6A737D`},children:`// undefined, console.error logged`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`This is useful for component tests where you need a reactive-shaped object but don't care about actual reactivity.`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};