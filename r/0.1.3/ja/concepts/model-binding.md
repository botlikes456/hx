# モデルバインディング

モデルは [`@hxbl/data`](/data/overview) から提供され、コンポーネントは `$model` と `$field` の 2 つの props を通じてモデルにバインドします。このページでは、モデルとは何か、そしてすべてのコンポーネントが共有するバインディングのルールを説明します。

## リアクティブモデルとは

`reactive()` はプレーンオブジェクトを `Proxy` で包みます。読み取りと書き込みはインターセプトされ、ネストされたオブジェクトはアクセス時に包まれ、すべての変更は変更前の値、変更後の値、ルートからのパスを持つイベントを発行します:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

ルートオブジェクトはオブジェクトである必要があります。配列はルートではなくネストされたプロパティとしてサポートされます。パスはドット記法（`user.name`、`items.[0].name`）でツリーを指定し、値へのアクセス（`ERO.getValue` / `ERO.setValue`）と購読（`ERO.on`）の両方を駆動します。データレイヤーの API 全体については [`@hxbl/data` の概要](/data/overview) を参照してください。

## コンポーネントがリアクティブデータを使う方法

### `$model` / `$field` パターン

フォームに対応するすべてのコンポーネントは次を受け付けます:

- `$model` — リアクティブオブジェクト（`HxObject<T>`）。
- `$field` — そのオブジェクトへのパス（`ModelPath<T> | HxDataPath`）。

コンポーネントは `ERO.getValue(model, field)` で読み取り、`ERO.setValue(model, field, value)` で書き込みます。変更イベントを発行すべきでない書き込み（たとえば入力のデバウンス）の場合は `ERO.setValueSilent()` を使います。

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### モデルの自動伝播

`$model` は `DOMUtils.interposeToChildren()` を通じて子孫に伝播します。コンテナーで一度宣言すれば、その子は `$field` だけでバインドできます:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

祖先が `$model` を提供していない場合、バインドされた子は `undefined` を受け取り、フィールドを読み取るときにスローします。これは意図的な動作です。`$field` があるのにモデルがないコントロールには表示も書き込みもできる値がないため、空の入力欄を表示するのではなく、設定ミスが即座に表面化します。解決結果が `null` になる `$field` は別で、そのスロットにコンテナーが `{}` を実体化するため、子はバインドされたままでいます。

### フィールドパスの形式

`$field` は `@hxbl/data` と同じ記法を使い、コンポーネントの `$model` に対して解決されます:

| 形式 | 例 | 意味 |
|------|---------|---------|
| ドットパス | `user.name` | `$model` からの相対パス |
| ドット相対 | `./name`, `../name` | `$model` を起点に下る / 上に戻る |
| 絶対 | `/user.name` | リアクティブルートから。セグメントは引き続き `.` を使う |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

3 つはすべて同じフィールドにバインドします。ワイルドカード（`*`）はイベントパターン専用であり、`$field` では受け付けられません。

### リアクティブ状態 props

`$visible`、`$disabled`、`$readonly` は次の 3 つの形式を受け付けます:

- `boolean` — 定数。
- `(model) => boolean` — マウント時と、その関数の同一性が変わったときに評価されます。モデルの変更時には再評価されないため、親のレンダリングの存続期間中に静的であり続ける値に適しています。
- `{on, handle, default}` — モニター。`on` はモデルのパスまたはパスの配列で、そのいずれかが変更されると `handle(event, model, context)` が実行され、`default` が初期値を提供します。`$visible` のデフォルトは `true`、`$disabled` と `$readonly` のデフォルトは `false` です。

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

初期値は `default` から得られます。`handle` はそれを導出するために実行されるわけではありません。モニターのハンドラーはモデルを読み取り専用として扱わなければなりません。

### 細粒度の購読

コンポーネントは、実際に使用するパスを `ERO.on` で購読します。`useDataMonitor` は上記の状態 props を、宣言されたパスへの購読に変換し、`visible` / `disabled` / `readonly` が実際に変化したとき、または `$change` ハンドラーが再描画を要求したときにのみ `forceUpdate()` を呼び出します。値のバインディングは `$field` のパスを直接購読します。たとえば `HxLabel` は、外部からのモデルの書き込みでテキストが更新されるよう、バインドされたパスにリスナーを登録します。

したがって、変更はそのパスにバインドされたコンポーネントを起こすだけで、React ツリー全体を起こすわけではありません。これが、大きなモデルを多くのコンポーネントで共有しても、すべてのキーストロークがツリー全体の再レンダリングにならない理由です。その代償は、モデルが React の状態ではないことです。コンポーネントが購読していない限り、React は直接の変更に気付きません。
