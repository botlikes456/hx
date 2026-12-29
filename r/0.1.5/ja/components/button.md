# Button

## 基本的な使い方

`<button type="button">` をレンダリングします。フォームやダイアログで主要なアクションを実行するトリガーです。

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | ボタンのラベル内容 |
| `color` | `HxColor` | `'primary'` | カラースキーム |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 見た目のスタイル |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`。テキストが `$field` 由来の場合、`valueUseI18N` が設定されていない限り無効にされます |
| `valueUseI18N` | `boolean` | `false` | `$field` が設定されているとき、モデルのフィールド値に i18n 翻訳を適用します。`text` を使用する場合は効果がありません |
| `$model` | `HxObject<T>` | — | 値/disabled バインディング用のリアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 設定すると、ボタンのテキストはこのモデルフィールドから読み取られ、`text` は無視されます; `valueUseI18N` が設定されていない限り `uppercase` は無効にされます |
| `$visible` | `VisiblePropValue<T>` | `true` | `$disabled` と同じ 3 つの形式 |
| `$disabled` | `DisabledPropValue<T>` | — | 真偽値、マウント時 / 親の再レンダリング時に評価される関数、またはモデル駆動の状態用の `{on, handle}` モニター |
| `$change` | `ChangePropValue<T>` | — | 監視対象のパスが変化したときに `(event, model, context)` で呼び出されるリスナー |

## ネイティブ DOM イベント

`onClick` は Button の主要なイベントです。その他の標準 `<button>` イベントもすべて転送されますが、必要になることはほとんどありません。

`onClick` は繰り返しイベント（AEMT）メカニズムによって保護されています。ハンドラーの実行中は、同じボタンへの 2 回目の `click` は無視されます。同期ハンドラーは戻るとガードを解放し、promise を返すハンドラーはその promise が解決するまでガードを保持します。ガードのルールについては [ユーティリティ](/components/utilities#repeated-event-guard) を参照してください。

**よく使用される**: `onClick`。

**使用可能だが通常は不要**（コンポーネントが内部で処理）: `$model`/`$disabled` による値/disabled。

**必要に応じて使用可能**: `onFocus`、`onBlur`、`onKeyDown`、`onKeyUp`、`onMouseEnter`、`onMouseLeave`、`onMouseDown`、`onMouseUp`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

**除外されるネイティブ属性**: `disabled`（`$disabled` を使用）、`type`（`"button"` にハードコード）、`value`、`color`、`children`、`defaultValue`、`defaultChecked`、`radioGroup`、`prefix`。

その他の標準 `<button>` 属性（`autoFocus`、`form`、`name` など）はすべて転送されます。

## グローバル設定

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## リアクティブ状態

## すべてのスタイル

すべての `color` × `variant` の組み合わせです。ボタンはデフォルトで大文字になります（`uppercase` props）。`link` は塗りを無視し、インラインテキストのように振る舞います。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
