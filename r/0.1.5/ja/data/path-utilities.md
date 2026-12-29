# パスユーティリティ

`@hxbl/data` は単独のパス関数（`get`、`set`、`parsePath`）と、型安全なディープオブジェクトアクセスのための強力な TypeScript の型レベルユーティリティを提供します。

## `parsePath(path)`

ドットで区切られたパス文字列をセグメントに分割します。

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

値を深く読み取ります。いずれかのセグメントが存在しない場合は `undefined` を返します。

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

型安全です。戻り値の型はパスから推論されます:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

値を深く書き込みます。中間のオブジェクト/配列を自動的に作成します。インプレースで変更します。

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

配列の動作:
- インデックスが範囲外 → 配列は `null` で埋めて拡張される
- 次のセグメントが `[N]` → 中間として配列を作成する
- 次のセグメントがプロパティ → 中間としてオブジェクトを作成する

null の扱い:
- 最後のセグメントがオブジェクトのプロパティで、値が `null` / `undefined` → プロパティは**削除**される
- 最後のセグメントが配列のインデックスで、値が `null` / `undefined` → スロットは `null` に設定される

## 型レベルの型

### `ModelPath<T>`

型 `T` に対するすべての有効なパス文字列のユニオン。ネストされたオブジェクトと配列を扱います。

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

配列型は `[number]` のパスを生成します:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

特定のパスにおける値の型を取得します。無効なパスに対しては `never` を返します。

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

`PathValue` と同様ですが、`P` が `ModelPath<T>` に制約されます。型レベルで有効なパスのみが許されます。

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

常に `'.'` です。条件型によって内部的に使用されます。

## 型と関数の併用

型レベルの型はランタイムの関数と組み合わせて使えます:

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

## エッジケース

### null の中間値の扱い

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### 非配列へのインデックスアクセス

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### set による削除

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
