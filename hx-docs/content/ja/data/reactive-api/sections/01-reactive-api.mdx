# リアクティブ API リファレンス

## `reactive(target, options?)`

リアクティブなルートオブジェクトを作成します。ネストされた任意の変更に対して変更イベントを発行するプロキシを返します。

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

ルートはオブジェクトである必要があります。配列を渡すと `Error('Root cannot be an array.')` がスローされます。配列はネストされたプロパティとしてサポートされます（`reactive({ items: [] })`）。

### オプション

`ReactiveOptions` は現在空で、将来の拡張のために予約されています。変更を購読するには `ERO.on(state, '*', listener)` を使用してください。`onChanged` コールバックオプションはありません。

---

## `ERO` — ExposedReactiveObject

`ERO` は公開 API を提供するシングルトンの静的クラスです。すべてのメソッドは静的です。

```
import { ERO } from '@hxbl/data';
```

---

## パス記法

値のパスとイベントパターンは同じドット/ブラケット形式を共有します:

| 記法 | 例 | 使用箇所 | 意味 |
|----------|---------|---------|---------|
| ドットパス | `user.address.city` | すべて | ネストされたプロパティアクセス |
| 配列インデックス | `items.[0].name` | すべて | 1 つの配列要素。ネストされた配列ではチェーンする |
| 相対パス | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | 指定されたオブジェクトからの相対パス |
| ドット相対 | `./city`, `../name`, `../../age` | 同上 | `./` はオブジェクトから下り、`../` は親に移動する |
| 絶対 | `/user.name` | 同上 | ルートから。先頭の `/` だけが特別で、セグメントは引き続き `.` を使う |
| グローバルワイルドカード | `*` | `on`, `off`, `emit` | すべての変更 |
| サブツリーワイルドカード | `user.*` | 同上 | `user` の任意の子孫（`user` 自体を除く） |
| 中央のワイルドカード | `items.*.name` | 同上 | `items` の任意の単一セグメント上の `name` |
| 先頭のワイルドカード | `*.name` | 同上 | 任意のルートプロパティ上の `name` |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

ワイルドカードは `ERO.on` / `off` / `emit` のためのパターンのみであり、`get`、`set`、`getValue`、`setValue`、`pathOf` は `*` をリテラルのセグメント名として扱います。`.` と `*` は予約されているため、`.` を含む、または `*` に等しいプロパティ名はパス記法を通じて参照できません。

---

### `ERO.on(obj, path, listener)`

パスでの変更を購読します。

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

別のセグメントが続く `*` セグメントは、正確に 1 つのセグメント（配列のインデックスを含む）にマッチします（例: `items.*.name`）。末尾の `*` はサブツリー全体にマッチします（例: `user.*`）。`.` と `*` は予約文字であるため、`.` を含む、または `*` に等しいプロパティ名はリテラルのパスセグメントとして参照できません。

コールバックは完全な `ValueChangedEvent` を受け取ります。

---

### `ERO.off(obj, path, listener)`

購読を解除します。

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

パスは `ERO.on()` に渡したものと正確に一致する必要があります。

---

### `ERO.emit(obj, key, oldValue, newValue)`

オブジェクトを変更せずに変更イベントを手動で発行します。

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

配列要素の場合は、素のインデックス文字列（`'[2]'` ではなく `'2'`）を渡します。内部的に `[2]` として包まれます。

カスタムの変更パターンや外部状態の同期に便利です。

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

`ERO.emit` が発行する変更イベントを、発行せずに構築します。

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

リスナーは実行されず、オブジェクトも変更されません。`oldValue` / `newValue` は与えられた値で、オブジェクトから読み取られたものではありません。

---

### `ERO.isReactiveRoot(obj)`

`ReactiveRoot` の型ガードです。

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

任意のリアクティブオブジェクト（ルートまたはネスト）の型ガードです。

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

任意のネストされた子孫からルートのリアクティブオブジェクトを取得します。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

親を取得します。obj がルートの場合は `undefined` を返します。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

ルートからこのオブジェクトへの絶対パスです。

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

親からこのオブジェクトへのパスセグメントです。

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

絶対パスを解決します。相対的な移動をサポートします。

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

値を取得します。プレーンオブジェクトとリアクティブオブジェクトの両方で動作します。リアクティブオブジェクトでは相対/絶対パスをサポートします。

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

値を設定します。リアクティブオブジェクトではイベントを発行します。中間のパスを自動的に作成します。

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

相対パスを使う場合:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

イベントを発行せずに設定します。基底のプレーンオブジェクトに直接作用します。`mode` のデフォルトは `mute-all` です:

- `mute-all`（デフォルト）: 変更イベントをまったく発行しない
- `mute-leaf`: リーフのみサイレント。中間のパス作成では発行される
- `loud`: すべての変更イベントを発行する。`ERO.setValue` と同じ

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

アンラップします。プロキシのないプレーンな JavaScript オブジェクトを返します。

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

任意のアクセスでエラーをログ出力するスタブのリアクティブオブジェクトを作成します。テストやプレースホルダーの状態に便利です。

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

`pathOf` と同様ですが、null/undefined 入力に対して `undefined` を返します（スローしません）。

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` と `ERO.loosePathOf()` はファサードでも利用できます。`loosePathOf` は入力が欠けている場合にスローする代わりに `undefined` を返します。

---

## エラーとリスナーの例外

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` はリアクティブでないターゲットに対してスローします: `Cannot expose a null or undefined value.`、`Cannot expose a non-object value.`、または `Cannot expose a non-reactive object value.`
- ディスパッチ中に例外をスローするリスナーは捕捉され、`console.error` で報告されます。後続のリスナーは引き続き実行されます。
- `set` / `setValue` は、最後のパスセグメントが `null` または `undefined` を受け取った場合にオブジェクトのプロパティを削除します。配列のインデックスの場合は、代わりにスロットが `null` に設定されます。
- 同じ値への書き込み、存在しないキーの削除、`length` を現在の値に設定することはサイレントです（イベントなし）。
- リアクティブオブジェクトを別のリアクティブオブジェクトに代入すると、アンラップされたターゲットが保存されます。`reactive(existingReactive)` はまずアンラップします。リアクティブ配列の `indexOf` / `lastIndexOf` / `includes` は、検索する値を自動的にアンラップします。
