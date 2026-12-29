# @hxbl/data

TypeScript 向けの、プロキシベースのリアクティブデータ管理。依存関係ゼロ、ツリーシェイキング可能、完全な型安全性。

## 主な機能

- **ネストされたリアクティビティ** — オブジェクトと配列は自動的にプロキシで包まれる
- **パスベースの変更追跡** — ドット記法のパスで任意の深さの変更を購読できる
- **ワイルドカード購読** — すべての変更（`*`）、ブランチのサブツリー（`user.*`）、任意の単一セグメント（`items.*.name`）にマッチ
- **階層のナビゲーション** — リアクティブツリーを上に/下にたどる: 親、ルート、パスの解決
- **取り消し（Revocation）** — リアクティブオブジェクトをプレーンな JavaScript に戻す
- **型付きパスユーティリティ** — 完全な型推論を備えた安全なディープ `get`/`set`

## インストール

```bash
pnpm add @hxbl/data
```

## クイックスタート

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## API マップ

| カテゴリ | API | 説明 |
|----------|-----|-------------|
| 作成 | `reactive()` | リアクティブなルートオブジェクトを作成する（配列はルートではなくネストする必要がある） |
| 購読 | `ERO.on()` | 変更を購読する |
| | `ERO.off()` | 購読を解除する |
| | `ERO.emit()` | 変更イベントを手動で発行する |
| | `ERO.changeEventOf()` | 発行せずに変更イベントを構築する |
| 検査 | `ERO.isReactiveRoot()` | オブジェクトがリアクティブなルートかどうかを確認する |
| | `ERO.isReactiveObject()` | オブジェクトがリアクティブかどうかを確認する |
| ナビゲーション | `ERO.rootOf()` | 任意のネストされたオブジェクトからルートを取得する |
| | `ERO.parentOf()` | 親を取得する |
| | `ERO.pathOf()` | 任意のノードとの間でパスを解決する |
| | `ERO.pathToRoot()` | ルートからの絶対パスを取得する |
| | `ERO.pathToParent()` | 親からのパスセグメントを取得する |
| | `ERO.loosePathOf()` | `pathOf` と同様だが、null 入力に対して `undefined` を返す |
| 値のアクセス | `ERO.getValue()` | パスの値を取得する（プレーンまたはリアクティブ） |
| | `ERO.setValue()` | パスに値を設定する（イベントを発行する） |
| | `ERO.setValueSilent()` | イベントなしで値を設定する |
| 取り消し | `ERO.revoke()` | リアクティブ → プレーンオブジェクトに変換する |
| ユーティリティ | `ERO.fake()` | スタブのリアクティブオブジェクトを作成する |
| | `get()` / `set()` | 低レベルのパス走査 |
| | `parsePath()` | `"a.b.[0].c"` をセグメントに分解する |
| | `EventEmitter` | 単独の pub/sub |
