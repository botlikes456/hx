# Textarea

## 基本的な使い方

複数行のテキスト入力。`<textarea>` をレンダリングします。

`HxWithCheckTextarea` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `selectAll` | `boolean` | `true` | フォーカス時にすべてのテキストを選択 |
| `autoRows` | `boolean \| number` | — | コンテンツに合わせて自動拡張。`true` は上限なしで拡張します; 数値はその行数で高さを上限とし、`rows` より大きい場合にのみ有効になります（それ以外は自動拡張オフ）。`true` モードでも CSS の `max-height` は適用されます |
| `rows` | `number` | `5` | 初期の表示行数。インスタンスごとにはクランプされません; グローバルデフォルトは少なくとも `1` にクランプされます |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | ユーザーによるリサイズ動作; `dir-x` は水平、`dir-y` は垂直 |
| `placeholder` | `ReactNode` | — | ボックス内にレンダリングされるプレースホルダーのオーバーレイで、ネイティブの `placeholder` 属性ではありません。無効および読み取り専用状態でも、値が空の間は表示されます |
| `charLimit` | `number` | — | テキストエリアの横に `<count> / <limit>` カウンターを表示します。表示のみで、入力は切り捨てられません。無効または読み取り専用のときは非表示です |
| `$domBox` | HTML attributes | — | ラッパー `<div>` の追加属性 |
| `emitChangeOnBlur` | `boolean` | `false` | モデルは各変更時にサイレントに書き込まれます; change イベントはフォーカスが外れたときまたは Enter で発火します |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur` が `false` のとき、change イベントを発行するまでの遅延。負の値は 0 にクランプされます |

`name` は省略時にモデルパスがデフォルトになります。

## ネイティブ DOM イベント

**よく使用される**: `onFocus`、`onBlur`、`onKeyDown`（例: Ctrl+Enter で送信）。

**利用可能だが通常は不要**: `onChange`、`onInput` — 値の変更は `$model`/`$field` リアクティブバインディングで処理されます。

**必要に応じて利用可能**: `onBeforeInput`、`onKeyUp`、`onKeyPress`、`onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onCompositionStart`、`onCompositionEnd`、`onCompositionUpdate`（IME イベントは内部で処理）、`onTouchStart`、`onTouchEnd`、`onPointerDown`、`onPointerUp`。

**除外されるネイティブ属性**: `disabled`（`$disabled` を使用）、`value`、`placeholder`（コンポーネントの `placeholder` prop を使用）、`readOnly`（`$readonly` を使用）、`rows`（コンポーネントの `rows` prop を使用）、`cols`、`wrap`、`children`、`minLength`、`maxLength`、`required`、`color`。

その他の標準 `<textarea>` 属性（`autoFocus`、`spellCheck` など）はすべて転送されます。

## グローバル設定

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## 自動拡張

## バリデーション付き

バリデーションは変更時に実行されます。10 文字未満になるまでテキストを削除してください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
