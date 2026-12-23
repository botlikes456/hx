# Callout

## 基本的な使い方

アイコンとテキストを備えたインラインアラートメッセージ。

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`、`'success'`、`'question'`、`'warn'`、`'error'`、またはカスタムアイコン要素 |
| `message` | `ReactNode` | — | メッセージ内容 |

`HxCalloutProps` は `HxFlexProps`（`direction`、`wrap`、`children` を除く）を継承しているため、`$model`、`$field`、`justifyContent`、`alignItems`、`alignContent`、`gapX`、`gapY`、`border`、`borderRadius`、`paddingX/T/B`、flex/grid セル props、data 属性パススルーをすべて受け付けます。`configHxCallout` は `border`、`borderRadius`、padding のデフォルトを提供します。

## 種類のマッピング

| `kind` | アイコン | 色 |
|--------|------|-------|
| `'info'` | `Info` | 青 |
| `'success'` | `Success` | 緑 |
| `'question'` | `Question` | primary（青） |
| `'warn'` | `Exclamation` | 黄 |
| `'error'` | `Error` | 赤 |

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが転送されます。Callout は表示専用の要素であり、実際にイベントリスナーが必要になることはほとんどありません。

## グローバル設定

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## 質問の種類

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
