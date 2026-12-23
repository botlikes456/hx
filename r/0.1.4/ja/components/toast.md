# Toast

## 基本的な使い方

オプションの自動非表示を備えた非ブロッキング通知。`HxOverlay` 上に構築され、toast ロールのポジショニングを使用します。

トーストは**テンプレート**です。`id` を指定して一度レンダリングし、`useHxOverlay().show(id, $model)` で開きます。

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## 組み込みバリアント

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `id` | `string` | — | **必須。** `show()` が使用するテンプレート id |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | トーストの種類またはカスタムアイコン |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | トーストが表示される画面の隅 |
| `message` | `ReactNode` | — | トーストのメッセージ内容 |
| `dismissDelay` | `boolean \| number` | — | `true` = グローバルデフォルト（5000 ms）; `number` = その遅延、最小 2000 ms; `false` または省略 = 自動非表示なし |
| `leadingFooter` | `ReactNode` | — | フッター左側の内容 |
| `tailingFooter` | `ReactNode` | — | フッター右側の内容 |
| `onDismissed` | `($model, context) => void` | — | トーストが非表示になったとき（Dismiss ボタンまたは dismiss 遅延による）に発火（イベントオブジェクトなし、したがって `ev` 引数なし）。非表示の受け入れチェックを通じて配線されるため、トーストインスタンスごとに最大 1 回発火します |

`HxToastProps` は `role`、`width`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape`、`tabTrap`、`autoGrabFocus`、`children` を省略します。幅は `"md"` に固定され、背景クリック / Escape はトーストを閉じません。

## 組み込みの動作

| コンポーネント | 自動非表示 | デフォルトのボタン |
|-----------|-------------|----------------|
| `HxInfoToast` | はい（5000 ms） | 閉じる |
| `HxSuccessToast` | はい（5000 ms） | 閉じる |
| `HxWarnToast` | はい（5000 ms） | 閉じる |
| `HxErrorToast` | いいえ | 閉じる |

組み込みバリアントは `type`、`leadingFooter`、`tailingFooter` を省略します: それらの Dismiss ボタンは上書きできません。

## 非表示遅延

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
