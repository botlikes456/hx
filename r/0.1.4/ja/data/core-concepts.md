# コア概念

## リアクティブオブジェクト

**リアクティブオブジェクト**とは、`Proxy` で包まれた JavaScript オブジェクトです。すべてのプロパティの読み取り/書き込みがインターセプトされて追跡され、変更の自動検出が可能になります。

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

### ルートとネスト

- **ReactiveRoot** — `reactive()` が作成するトップレベルのオブジェクト。イベントトリガー、変更リスナーなど完全な API を持ちます。
- **ReactiveObject** — 任意のネストされたオブジェクトまたは配列。操作をルートに委譲します。

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### プロキシの同一性

ルートオブジェクトは安定した参照ですが、**ネストされたオブジェクトや配列を読み取るたびに新しいプロキシラッパーが返されます**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

したがって、オブジェクトと配列の値は読み取りをまたいで参照等価になることはありません。`===` で等しいと比較できるのはプリミティブ値だけです。ネストされたオブジェクトや配列の参照同一性に依存してはいけません。`===` による比較、`WeakMap` のキー、ネストされたプロキシを保存して後から同じラッパーが返されると期待することを避けてください。ネストされた値の同一性は、オブジェクト参照ではなく**パス文字列**（`user.address.city`、`items.[0]`）です。

2 つのネストされた値が同じ**オブジェクト**かどうかを判断するには、両方をアンラップして比較します。生のターゲットの参照は**安定しています**:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` も「同じオブジェクト」かどうかを答えられますが、それは**両方の値が同じルートに由来する場合**に限ります。1 つのルート内では、パスは正確に 1 つの値に対応します。ルートをまたぐと、同じパスは意味を持ちません。`ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` は、まったく異なる 2 つのオブジェクトに対して `true` になります。ルートをまたいで比較するには、ルートも一緒に比較してください（ルート自体は安定した参照です）:

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

安定した生の参照は、`revoke` がなぜ、またどのようなときに必要なのか（次のセクション）の理由でもあります。参照等価なオブジェクトが必要なとき、つまり `WeakMap` のキー、メモ化キャッシュ、重複排除、非リアクティブなコードへのデータの受け渡しが必要なときに使います。トレードオフとして、アンラップされたオブジェクトはイベントシステムから切り離されるため、それへの書き込みはイベントを発行しなくなります。revoke は比較とリアクティブな世界から出るために使い、追跡を続けたいデータの変更には使わないでください。

### 取り消し（Revocation）

リアクティブオブジェクトをプレーンな JavaScript に戻します:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## 変更イベント

保存された値を実際に変更するすべての変更は、完全なコンテキストを持つ `ValueChangedEvent` を発行します。同じ値への書き込み、存在しないキーの削除、配列の `length` を現在の値に設定することはサイレントです:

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

### パスのマッチングルール

4 つの購読モード:

| パターン | マッチ対象 |
|---------|---------|
| `*` | リアクティブツリー全体のすべて |
| `path.*` | `path` の任意の子孫（ただし `path` 自体の置き換えを除く） |
| `a.*.b` | `a` の任意の単一セグメント上の `b` |
| `path` | 完全一致のみ |

`*` セグメントは、別のセグメントが続く場合は正確に 1 つのセグメント（配列のインデックスを含む）にマッチし、最後のセグメントである場合はサブツリー全体にマッチします。再帰的な `**` パターンはありません。

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`items.*.name` の中央の `*` は任意の配列要素にマッチするため、`items.[0].name`、`items.[1].name` などで発行されます。末尾の `items.*` はサブツリー全体を意味し、`items.*.name` は 1 つのセグメントと `name` を意味することに注意してください。

`.` と `*` は予約文字です。`.` を含むプロパティ名は複数のパスセグメントに分割され、`*` という名前のプロパティはワイルドカードとして扱われるため、どちらもパス記法を通じてリテラルのプロパティとして参照することはできません。

文字どおり `*` という名前のプロパティもイベントを発行します。その変更はワイルドカードリスナーに対して 1 回だけ配信されます（ディスパッチは完全一致セグメントの分岐とワイルドカードの分岐を重複排除します）。

### 配列の変更

配列の変更（`push`、`pop`、`shift`、`unshift`、`splice`、`sort`、`reverse`、`fill`、`copyWithin`）は自動的に検出されます:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

変更メソッドは、`pathToRoot` が `items` である 1 つの配列レベルのイベントを発行します。`oldValue` は変更時点で取得された浅いコピーであり、インプレース変更の前に配列がどのようだったかを捕捉する唯一の方法です。一方 `newValue` は**現在の配列へのライブ参照**で、今読み取るであろう値であり、後の変更が反映されます。過去の状態を保持する必要がある場合は、`event.newValue` を自分でスナップショットしてください（たとえば `slice()`）。重複した `length` イベントは抑制されます。`items.*` のような末尾のワイルドカードは子セグメントを必要とするため、これらの配列レベルのイベントを受け取りません。代わりに `items` を購読してください。インデックスの直接代入は `items.[index]` で発行されます。`items.length = n` を設定すると、同じ `oldValue` のコピー / `newValue` のライブ参照の契約で、1 つの配列レベルのイベントが発行されます。

## ValueChangedEvent の詳細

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

## サイレンスモード

変更イベントを発行するかどうかを制御します:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| モード | 動作 |
|------|----------|
| `loud` | すべてのイベントが通常どおり発行される。`setValueSilent` のデフォルトは `mute-all` なので、明示的に渡す |
| `mute-all` | 操作全体についてイベントが発行されない |
| `mute-leaf` | 最後の書き込みのみサイレント。中間のパス作成では引き続き発行される |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
