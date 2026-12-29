# WithCheck

## 基本的な使い方

バリデーション用の HOC とスタンドアロンのメッセージコンポーネントです。リアクティブなフィールド監視をトリガーとして、カスタムの `handle` 関数を通じてモデルデータを検証します。

---

## HxWithCheck (HOC)

任意のリアクティブコンポーネントをバリデーション付きでラップします。内部的に `ERO.on()` を介してフィールドの変更を購読し、監視対象のフィールドが変化したときに `handle` 関数を呼び出し、その結果をラップされたコンポーネントの下にエラー/警告メッセージとして表示します。

エントリポイントは 2 つあります:

- `HxWithCheckWithSupplyOn(C, options)` は、必須の `options.$supplyOn` を通じて作成時に監視パスを供給します。
- `HxWithCheck(C)` はインスタンスごとに props を通じて `$supplyOn` を供給します。

両方が存在する場合、作成時の `options.$supplyOn` がインスタンスの prop より優先されます。

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

`HxWithCheck(C)` の場合、代わりに各インスタンスで `$supplyOn` を渡します:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$check` | `DynamicCheck` | — | バリデーションのチェック（単一のルール）。後述の DynamicCheck を参照 |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 監視するフィールドパスを返します。自身の `on` を省略したチェックの `on` として使用されます。`HxWithCheck` で利用可能で、作成時のオプションが優先されます |
| `alwaysKeepMessageDOM` | `boolean` | `false` | レイアウトシフトを防ぐために、メッセージの DOM 要素を常にレンダリングします |
| `$domCheckBox` | HTML attributes | — | ラッパー `<div>` への追加属性 |
| `$domCheckMsg` | HTML attributes | — | メッセージ `<span>` への追加属性 |

ラップされたコンポーネントのすべての props も受け付けられ、そのまま転送されます。HOC は `$visible`、`$disabled`、`$readonly` を自身で解決します — 他のコンポーネントと同じ真偽値 / 関数 / モニターの形式です（関数形式はマウント時 / 親の再レンダリング時に評価され、モデルの変更には追従しません。モデル駆動の変更にはモニター形式を使用してください）。そして解決された真偽値を下に渡すため、ラップされたコンポーネントとラッパー `<div>` の状態は常に一致します。レイアウト props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）はラップされたコンポーネントではなくラッパーが消費し、解決された `data-hx-visible`、`data-hx-disabled`、`data-hx-readonly` もそれらと一緒にレイアウトラッパー `<div data-hx-with-check-box="">` に書き込まれるため、ラッパーを外側からスタイリングできます。ラッパーは `data-hx-with-check=""` も持ちますが、これは `$check` ルールが宣言されている場合にのみ付与されます。

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` は単一のルールを受け取ります。同じフィールドに対する複数のチェックは 1 つの `handle` 内で実行し、最初の失敗を返してください。チェックが他のフィールドに依存する場合は、それらをすべて `on` に列挙します。

- **`on`**: 監視するモデルフィールドパス。省略された場合、HOC は `$supplyOn` — `HxWithCheckWithSupplyOn` の作成オプション、または `HxWithCheck` の `$supplyOn` prop（通常はラップされたコンポーネントの `$field`）を使用します。どちらもない場合、ルールは値の変更では実行されません（警告がログに記録され、ルールは[手動でディスパッチ](#manual-check)されたときにのみ実行されます）。`$field` を自動的に供給するのは、構築済みのコンポーネント（`HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)` で作成）のみです。
- **`handle`**: 監視対象のフィールドが変化したとき、およびルールが手動でディスパッチされたときに呼び出されます。合格には `undefined` を返し、エラーメッセージには `string` を、警告/エラーレベルのメッセージには `{ level, message }` を返します（warn=黄色、error=赤）。
- **`scopes`**: ルールを、これらのスコープのいずれかを指定した手動ディスパッチに限定します。値の変更では無視されます。[手動チェック](#manual-check)を参照してください。

### 一般的なパターン

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

`true` の場合、メッセージの DOM 要素は常に存在します（エラーがないときは空のテキスト）。これにより、バリデーションメッセージの表示/非表示でレイアウトシフトが発生するのを防ぎます。

これは `$check` ルールが宣言されている場合にのみ適用されます。null でない `handle` がなければこのフラグは効果がなく、メッセージ DOM もまったくレンダリングされません。

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### 手動チェック

検証対象のすべてのコンポーネントは自身のルールをプロバイダーに登録するため、たとえば送信時に 1 回の呼び出しですべてのルールを実行できます。`useHxContext().checks.check(callback, options?)` は登録されたルールを実行し、そのメッセージを更新します。コールバックは 1 つのオブジェクトを受け取り、非同期に呼び出されます。ルールがメッセージを返した場合は、すべてのルールが実行されメッセージがレンダリングされた後に `callback({ hasError: true, errors })` を呼び出します。ルールがメッセージを返さなかった場合は、ルールの実行が完了すると `callback({ hasError: false })` を呼び出します。`options` は `scopes`（`$check.scopes` と同じ形式）に加えて、`autofocus` と `ignoreWarn` を受け付け、これらのデフォルトは `configHxWithCheckContext` から取得されます。

- 少なくとも 1 つのルールがメッセージを返した場合、`hasError` は `true` です。`warn` レベルもカウントされます。
- `errors` はルールが実行された順に結果を列挙します。各要素は `{ error, context, el }` で、`HxCheckResultWithLevel`、それを発生させたコンポーネントのコンテキスト、およびそのメッセージの要素です。
- `el` はメッセージへのスクロールやフォーカスを補助するだけです。その要素がレンダリングされた後はメッセージ要素になり、ルールがメッセージをレンダリングしない場合は存在しません。
- `scopes` は実行するルールを選択します。`scopes` を持つルールは、そのいずれかを指定したディスパッチに対してのみ実行されます。`scopes` に `HxAnyCheckScope` を含むルール、または `scopes` を持たないルールは、すべてのディスパッチで実行されます。`scopes` を持たないディスパッチ、または配列に `HxAnyCheckScope` を含むディスパッチは、すべてのルールを実行します。

各ルールには `invokeTimeout` の呼び出し予算があります（デフォルト 100 ms、最小 100）。同期的にスローするルール、または予算内に応答を返さないルールが存在すると、ディスパッチはフェイルクローズします。コールバックは `{ hasError: true, errors: [] }` を受け取ります。`errors` は部分的なリストではなく意図的に空にされるため、エラーがなく `hasError: true` の場合は「ルールを評価できなかった」と扱ってください。

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

値は変更されていないため、ルールは `pathToParent` が `HxManualCheckField` である変更イベントを受け取ります。

---

## HxCheckMessage

スタンドアロンのバリデーションメッセージ — メッセージを入力欄とは別に表示したい場合や、単一の入力欄に紐付かないクロスフィールドのバリデーションに便利です。

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$check` | `DynamicCheck` | — | バリデーションのチェック（単一のルール） |
| `$checkProps` | `P` | — | `$supplyOn` に転送される props |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 監視するフィールドパスを返します。自身の `on` を指定しないチェックの `on` として使用されます |
| `alwaysKeepMessageDOM` | `boolean` | `false` | メッセージ DOM を常にレンダリング |

メッセージが表示されている間、要素は `data-hx-checked="warn"` または `data-hx-checked="error"` を持ちます。

---

## 構築済みの検証コンポーネント

それぞれ `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` で作成されています（textarea と upload のバリアントは手書きのラッパーです）。ベースコンポーネントのすべての props に加えて、`$check`、`alwaysKeepMessageDOM`、`$domCheckBox`、`$domCheckMsg` を受け付けます:

| コンポーネント | ベース |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## カスタムの検証コンポーネントを作成する

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

`$supplyOn` が提供されている場合 — `HxWithCheckWithSupplyOn` の作成オプションとして、または `HxWithCheck` のインスタンス prop として — `on` を省略した任意の `DynamicCheck` はそれを監視パスとして使用します。両方が提供された場合は作成オプションが優先されます。これが `HxWithCheckInput` の仕組みです — `on` は `$field` から推論されます。

## グローバル設定

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
