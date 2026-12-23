import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# 데이터가 상태이고, 페이지가 DSL이며, 전체 스택이 AI 지향이라면?

*useState 사본도, useEffect 동기화도, useRef 배선도 없습니다. 반응형 모델, 자동 바인딩, 페이지 DSL — 그리고 AI 에이전트가 읽을 수 있는 어휘가 전부입니다.*

*[Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad)에도 게시됨.*

React 컴포넌트 라이브러리는 이미 많습니다. 어떤 것은 디자인이 훌륭하고, 어떤 것은 컴포넌트가 수백 개이며, 어떤 것은 원하는 접근성 기본 요소를 모두 제공합니다. 하나를 더 추가하려면 "기존 것이 우리 취향에 맞지 않았다"보다 더 나은 이유가 필요합니다.

HX는 그 질문에 대한 우리의 답입니다. **데이터가 상태이고, 페이지는 DSL입니다.** HX가 존재하는 이유는 하나입니다. **대부분의 React 컴포넌트 라이브러리는 어려운 부분을 애플리케이션에 맡깁니다.**

그들은 버튼, 입력, 테이블, 대화상자를 줍니다. 그러면 애플리케이션은 데이터가 어디에 사는지, 폼 필드가 어떻게 그것에 도달하는지, 검증 메시지가 어떻게 필드에 도달하는지, 비활성 버튼이 어떻게 폼이 유효하지 않다는 것을 아는지, 테이블과 폼이 어떻게 동기화된 상태를 유지하는지, 그리고 전체가 \`useState\`, \`onChange\`, \`useEffect\` 훅의 더미로 변하지 않게 하려면 어떻게 해야 하는지 결정해야 합니다. 그 접착 코드가 대부분의 엔터프라이즈 React 애플리케이션이 시간을 쓰는 곳이며, 대부분의 버그가 사는 곳입니다.

HX는 그 질문을 열어 두는 대신 입장을 취합니다. 단순한 위젯 모음이 아니라 서로 연결된 네 가지 아이디어의 작은 스택입니다.

1. **반응형 모델** — 경로로 주소를 지정하는 변경 이벤트가 있는 프레임워크 무관 데이터 계층.
2. **자동 바인딩** — 컴포넌트가 \`$model\`과 \`$field\`를 통해 모델을 읽고 씁니다.
3. **상태 없는 React** — 비즈니스 상태는 컴포넌트가 아니라 모델에 있습니다.
4. **DSLilize** — 페이지 전체를 읽기 쉬운 데이터 트리로 설명할 수 있습니다.

네 가지 아이디어가 이 라이브러리가 존재하는 이유입니다. 나머지는 모두 여기서 따라옵니다. AI 지향 계층도 포함입니다. 페이지는 어휘가 함께 제공되고 테스트되는 데이터 트리이므로, 사람이나 에이전트가 같은 계약에 대해 생성하고 검증할 수 있습니다. 또한 엔터프라이즈 팀이 일을 나누는 방식도 바꿉니다. 디자이너나 비즈니스 분석가는 페이지를 트리로 설명하고, 프로그래머는 나중에 같은 트리를 그 자리에서 깊게 만들 수 있으며 다시 쓰지 않아도 됩니다.

## 접착 코드 문제

다음은 전형적인 React 폼입니다. 모든 React 개발자가 수백 번 작성해 본 패턴입니다.

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

작게 시작합니다. 그러다 검증을 위한 폼 라이브러리, 두 패널을 동기화할 공유 스토어, 필드가 비었을 때 버튼을 비활성화할 파생 상태나 \`useEffect\`, 테이블용 행 데이터 사본, 모든 필드를 기억해야 하는 초기화 액션을 추가합니다. 상태 사본마다 값이 어긋날 수 있는 또 다른 지점이 생깁니다.

이것은 React에 대한 비판이 아닙니다. React의 컨트롤드 컴포넌트 모델은 단순하고 예측 가능합니다. 하지만 그 위에 만들어진 모든 컴포넌트 라이브러리는 같은 배선 문제를 애플리케이션에 되돌려줘야 한다는 뜻입니다.

HX는 이 문제를 데이터 계층에서 해결합니다.

## 01 — 반응형 모델

\`@hxbl/data\`는 **경로로 주소를 지정하는 변경 이벤트**가 있는 프록시 기반 반응형 모델입니다. 일반 객체를 만들고 \`reactive()\`로 감싸면 평범한 JavaScript처럼 변경할 수 있습니다.

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

이벤트는 경로(\`customer.name\` 또는 \`items.[0].quantity\`), 이전 값, 새 값을 담습니다. 와일드카드도 동작합니다. \`customer.*\`는 전체 서브트리를, \`*\`는 모든 것을 감시합니다. 배열도 반응형이므로 \`push\`, \`splice\`, \`sort\` 등이 변경을 발생시킵니다.

이 수준에서는 React 상태가 관여하지 않습니다. 모델은 이벤트 핸들러, 검증 함수, 서비스, 테스트 등 어디서든 동기적으로 읽을 수 있는 변경 가능한 스토어이며, React에 현재 값을 물을 필요가 없습니다.

## 02 — 자동 바인딩

컴포넌트는 그 모델에 직접 바인딩됩니다.

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

작성할 \`value\` / \`onChange\` 쌍이 없습니다. 입력에 타이핑하면 프록시를 통해 쓰이고, 그 경로를 구독한 모든 컴포넌트가 갱신됩니다. 입력 옆에 있든, 다른 탭에 있든, 테이블 셀 안에 있든, 그것에 의존하는 툴바에 있든 마찬가지입니다. 공유 컨텍스트도, 이벤트 버스도, 부모 재렌더링도 필요 없습니다. 컴포넌트 간 동기화는 모델의 이벤트 시스템에서 자연스럽게 나옵니다.

\`$model\`은 **트리 아래로 상속**되기도 합니다. 컨테이너에 한 번 설정하면 자손은 \`$field\`만 필요합니다.

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

반응형 상태도 같은 바인딩 이야기의 일부입니다. \`$visible\`, \`$disabled\`, \`$readonly\`는 boolean, 함수, 또는 감시 경로가 바뀔 때 다시 평가되는 \`{on, handle}\` 모니터를 받습니다. 버튼은 \`customer.name\`이 비어 있지 않은지에 의존할 수 있고, 필드는 \`order.locked\`가 뒤집힐 때 읽기 전용이 될 수 있습니다. 검증은 \`$check\`로 선언하고 같은 반응형 모델을 통해 실행됩니다.

결과는 하나의 모델, 하나의 바인딩 스타일, 그리고 그 사이 배선 계층이 없습니다.

## 03 — 상태 없는 React

이것은 사람들이 흔히 오해하는 아이디어이므로 정확히 말할 가치가 있습니다. **데이터가 상태입니다.**

"상태 없는 React"는 React 앱에 상태가 전혀 없다는 뜻이 아닙니다. **비즈니스 상태가 컴포넌트 상태 안에 살지 않는다**는 뜻입니다. 모델이 그것을 소유합니다. 컴포넌트는 표시하는 경로를 구독하고 편집하는 경로에 쓰는 작은 렌더러입니다. React \`useState\`는 열린 팝업이나 호버된 행 같은 UI 전용 관심사를 위해 남겨 둡니다.

그것은 실질적인 결과를 낳습니다.

- 폼은 편집 중인 레코드의 사본을 들고 있지 않습니다.
- 테이블은 렌더링하는 행의 사본을 들고 있지 않습니다.
- 툴바는 폼이 유효한지 알기 위해 네 계층을 관통하는 prop 드릴링이 필요 없습니다.
- 초기화는 모든 컴포넌트의 로컬 상태를 돌아다니는 것이 아니라 모델의 변경입니다.

라이브러리는 여전히 React를 정상적으로 사용합니다. 평범한 React 18/19 컴포넌트이며 React가 렌더링하고, 구현이 필요로 하는 곳에서는 훅과 컨텍스트를 사용합니다. 차이는 진실 공급원이 어디에 있는지입니다. React의 렌더 모델은 변하지 않습니다. 컴포넌트는 경로를 명시적으로 구독하고 관심 있는 경로가 바뀔 때만 갱신됩니다.

이것은 모델을 테스트하기 쉽게 만들기도 합니다. 컴포넌트 트리를 마운트하지 않고 모델을 변경하고 검증기를 호출하고 결과를 단언할 수 있습니다.

## 04 — DSLilize

데이터가 상태라면 다음 질문은 자연스럽습니다. 페이지 자체가 왜 손으로 배선한 JSX여야 할까요?

HX는 두 번째 패키지 \`@hxbl/page\`를 제공하며, 페이지를 **평범한 데이터의 읽기 쉬운 트리**로 설명합니다. 페이지는 페이지처럼 보입니다.

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

컴포넌트 라이브러리에서 이미 아는 같은 이름 — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — 이 트리 수준에서 동작합니다. 생성자는 일반 객체를 반환하며 스스로 아무것도 렌더링하지 않습니다. 런타임은 트리를 검증하고 같은 실제 \`@hxbl/components\` 컴포넌트를 통해 렌더링합니다.

"DSLilize"는 이를 위해 쓰는 동사입니다. 페이지를 읽기 쉽고 직렬화 가능한 설명으로 바꾸는 일입니다. 여전히 TypeScript이고, 지금도 컴파일러가 검사하며, 내부는 여전히 React이지만 구성 계층은 데이터입니다.

왜 중요할까요?

- **페이지가 결과처럼 읽힙니다.** 레이아웃, 필드, 테이블, 액션이 컴포넌트 파일 곳곳에 흩어지지 않고 하나의 들여쓰기된 트리로 보입니다.
- **페이지 전체가 하나의 모델을 공유합니다.** 바인딩, 검증, 반응형 상태, 액션이 루트에서 상속됩니다.
- **데이터로 검사할 수 있습니다.** 트리가 일반 객체이므로 도구가 이를 순회하고, 검증하고, 생성할 수 있습니다.
- **도구가 읽도록 설계되었습니다.** 트리가 평범한 데이터이므로 AI 에이전트를 포함해 어떤 도구든 검사, 검증, 직렬화, 생성할 수 있습니다. 다음 섹션에서 그 방법을 설명합니다.

모든 애플리케이션이 페이지를 트리로 작성해야 한다고 주장하지는 않습니다. \`@hxbl/components\`는 계속 일반 React 컴포넌트 라이브러리이며, DSL에는 모든 React 컴포넌트나 네이티브 태그를 위한 탈출구(\`hxc\` / \`rc\`)가 있습니다. 하지만 폼과 테이블이 많은 엔터프라이즈 페이지에서는 페이지를 데이터로 설명하면 접착 코드 한 계층이 더 사라집니다.

## 디자이너나 BA에서 프로덕션까지, 다시 쓰지 않고

엔터프라이즈 소프트웨어 팀에서 가장 비용이 큰 인수인계 중 하나는 비즈니스 페이지를 이해하는 사람과 그것을 구현하는 사람 사이에서 일어납니다.

비즈니스 분석가나 디자이너는 주문 화면에 무엇이 들어가야 하는지 압니다. 어떤 필드가 함께 묶여야 하는지, 제출 후 어떤 필드가 읽기 전용인지, 테이블이 폼 아래에 어떻게 놓이는지, 어떤 액션이 확인 대화상자를 여는지, 고객 이름이 너무 짧을 때 어떤 검증 메시지가 나타나는지 말입니다. 그들은 이를 티켓, Figma 프레임, 스프레드시트, 또는 회의에서 표현합니다. 그러면 개발자가 이를 React로 번역합니다. 컴포넌트 트리, 상태, 핸들러, 검증, 오버레이로 말입니다. 요구 사항이 바뀌고, Figma 프레임이 바뀌고, 티켓이 갱신되면 React 구현은 다시 번역됩니다. 모든 번역 단계는 세부 사항을 잃고, 비즈니스 규칙을 신경 쓰는 사람들은 그 규칙이 사는 코드를 읽을 수 없습니다.

HX는 그 인수인계의 매체를 바꿉니다.

페이지는 문서화된 노드의 평범한 트리이므로 디자이너나 BA가 직접 설명할 수 있습니다. 손으로, 디자인 JSON 산출물을 편집하며, 또는 함께 제공되는 어휘를 읽는 AI 어시스턴트와 함께 말입니다. 그들은 구현이 사용하는 같은 개념으로 작업합니다. \`flex.vertical\`, \`grid.c12\`, \`$label\`이 있는 \`input\`, 컬럼 정의가 있는 \`table\`, \`$events\`가 대화상자를 여는 \`button\` 등입니다. 그 결과는 나중에 다시 써야 하는 목업이 아닙니다. 구조, 레이블, 레이아웃, 상호작용 의도를 이미 표현하는 읽기 쉬운 페이지 설명입니다.

그다음 프로그래머는 같은 트리를 가져와 그 자리에서 깊게 만듭니다.

- 루트 \`$model\`을 바인딩하고 \`$field\` 경로를 추가합니다.
- \`$check\` 검증, \`$visible\` / \`$disabled\` / \`$readonly\` 규칙, \`$change\` 모니터를 추가합니다.
- \`$events\`와 \`context\` API(\`overlay\`, \`checks\`, \`language\`, \`theme\`)를 통해 실제 이벤트 핸들러를 연결합니다.
- 자리 표시 옵션을 동적 소스로 바꾸고, 페이지네이션을 연결하고, 오버레이와 토스트를 연결합니다.
- 사용자 정의 React 컴포넌트가 필요한 곳에 \`hxc\` / \`rc\` 탈출구를 추가합니다.

두 단계 사이에 버려지는 것은 없습니다. "BA의 설명"과 "프로덕션 페이지" 사이의 diff는 비즈니스 로직 자체 — 바인딩, 검증, 핸들러, 데이터 — 이지 시각적 산출물에서 다른 프로그래밍 모델로의 재작성이 아닙니다. 프로그래머가 끝낸 뒤에도 디자이너는 트리를 읽을 수 있습니다. BA는 요청한 규칙이 의도한 곳에 실제로 있는지 검토할 수 있습니다. 요구 사항이 바뀌면 변경은 하나의 읽기 쉬운 곳에서 일어나며, 누군가 브라우저를 열기 전에 \`validatePage(tree)\`가 정확한 노드 경로와 함께 구조적 실수를 보고합니다.

이러한 역할 분담은 디자이너나 개발자를 대체하는 것이 아닙니다. 디자이너는 여전히 시각 디자인, 상호작용 디테일, 디자인 시스템을 소유하고, 개발자는 여전히 아키텍처, 데이터 흐름, 성능, 프로덕션 품질을 소유합니다. 사라지는 것은 "페이지가 무엇을 의미하는가"와 "페이지가 무엇인가" 사이의 손실성 번역 계층입니다. 페이지 트리는 둘 다입니다. 많은 엔터프라이즈 팀이 놓치고 있던 것이 바로 이것입니다. 비즈니스 언어에서 프로덕션 코드까지 인수인계를 넘어 살아남는, 화면에 대한 공유되고 실행 가능한 설명입니다.


## 설계부터 AI 지향

많은 라이브러리가 이제 "AI 지원"을 얇은 래퍼로 추가합니다. 프롬프트, 문서 페이지, 어쩌면 MCP 서버 정도입니다. HX는 AI 에이전트를 같은 아키텍처의 일급 소비자로 취급합니다. 위의 네 가지 아이디어가 이미 에이전트가 유난히 잘 다루는 것을 만들어 내기 때문입니다. **유한한 어휘와 렌더링 전에 검증할 수 있는 데이터 트리입니다.**

AI 대상 계층은 \`@hxbl/page\` 안에 단일 JSON 자산으로 포함되어 \`@hxbl/page/ai/vocabulary.json\`으로 export됩니다. 사후에 생성된 문서 산문이 아니라 테스트가 검사하는 계약입니다. 여기에는 다음이 있습니다.

- **\`nodes\`** — 모든 페이지 노드와 정확한 팩토리, 필드, 타입, 기본값, 검증 규칙, 콘텐츠 규칙.
- **\`guide\`** — 트리를 읽는 방법: 노드 형태, DOM 그룹, \`$model\` 전파, 오버레이 템플릿, 참조.
- **\`patterns\`** — 작업 형태의 레시피("X가 필요할 때는 노드를 이렇게 조합하세요"), 사용자 요청에서 검증된 페이지까지의 엔드 투 엔드 워크플로 포함: 대상 독자 보정, 기본값을 제시하며 명확화 질문, 구조화된 design JSON 먼저 작성, ERO 모델과 페이지 트리 도출, 로딩/빈/오류 상태와 접근성 다루기, 브라우저에서 렌더링 결과를 시각적으로 확인.
- **\`reference\`** — 정확한 조회 자료: 토큰, 간격 지표, grid 규칙, 필드 의미론, 데이터 모델 규칙, i18n, 테마, 런타임 동작, 네이티브 호스트 API.
- **\`page_examples\`** — 목록, 상세/편집, 생성 폼, 대시보드 페이지를 위해 구조화된 design JSON과 검증된 페이지 DSL을 쌍으로 만든 완전한 예제.
- **\`skill_materialization\`** — 패턴과 참조 항목을 호스트 프로젝트 스킬로 바꾸는 안내.

함께 패키지는 \`AGENTS.md\` 체크리스트를 제공합니다. 에이전트에게 어휘를 먼저 읽으라고 지시하고, 가장 틀리기 쉬운 함정(\`gridColumnSpan\`은 직접 grid 자식에만, 모델 기반 \`$visible\`/\`$disabled\`에는 모니터 객체, 날짜/시간 \`valueFormat\` 규칙, \`hxc\` 대 \`rc\` 등)을 나열하며, 페이지를 검증하는 방법을 문서화합니다.

왜 이것이 에이전트에게 큰 컴포넌트 라이브러리를 주고 잘 되길 바라는 것보다 나을까요?

1. **문법이 닫혀 있고 명시적입니다.** 에이전트는 prop이 \`paddingY\`인지 \`paddingT\`인지, 값이 토큰인지 픽셀 숫자인지, 어떤 \`data-hx-*\` 속성이 라이브러리 관리 대상인지 추측할 필요가 없습니다. 어휘는 모든 노드의 허용 필드와 유효 값을 나열합니다.
2. **페이지는 직렬화 가능합니다.** 페이지가 일반 객체의 트리이므로 에이전트는 구조화된 design JSON을 만들고, 페이지 트리로 바꾸고, 검증하고, 선택을 설명할 수 있습니다. 화면의 모양이 데이터의 모양과 같습니다.
3. **오류는 예외가 아니라 구조화되어 있습니다.** \`validatePage(tree)\`는 \`.result()\`가 \`{valid, errors}\`를 내는 수집기를 반환합니다. \`renderPage\` / \`renderRoot\`는 트리가 유효하지 않을 때 에이전트에게 빈 화면이나 스택 트레이스를 남기는 대신 번호가 매겨진 \`Path=..., Message=...\` 목록을 렌더링합니다. 검증은 프로덕션 밖에서 기본으로 켜지며 명시적으로 토글할 수 있습니다.
4. **런타임이 에이전트를 진실 공급원으로 되돌립니다.** 각 검증 또는 렌더링은 어휘와 에이전트 가이드를 가리키는 개발 전용 안내 메시지를 기록하므로(\`configHxPageAiGuidance\`로 구성 가능), 에이전트는 인터넷을 검색하는 대신 실패한 페이지에서 계약을 발견할 수 있습니다.
5. **어휘는 소망이 아니라 테스트됩니다.** \`test/ai-spec.test.ts\`는 필드 테이블, 공유 필드, DOM 그룹이 런타임 노드와 동기화된 상태를 유지하고 모든 패턴이 잘 구성되었음을 단언합니다. 수용 기준은 명시적입니다. 에이전트는 \`vocabulary.json\`만으로 모든 노드를 올바르게 사용하고, 네이티브 기능을 발견하고, 시행착오 없이 페이지를 배치하고, 전달 워크플로를 따를 수 있어야 합니다.

바인딩도 같은 방향으로 동작합니다. \`$model\`과 \`$field\`는 일반 객체 안의 경로를 담은 문자열(\`order.customer\`, \`items.[0].quantity\`)이므로, 에이전트는 일반 JSON 연산으로 같은 모델을 읽고 쓸 수 있으며, 경로에 바인딩된 모든 컴포넌트가 스스로 갱신됩니다. \`@hxbl/components\`, \`@hxbl/data\`, \`@hxbl/page\`가 공유하는 어휘 덕분에 에이전트는 규칙을 한 번 배우고 입력, 테이블, 피커, 레이아웃 컨테이너, 오버레이에 똑같이 적용합니다.

이것은 HX 페이지가 "AI가 생성한 것"이라거나 에이전트가 개발자를 대체한다는 뜻이 아닙니다. 라이브러리가 암묵적 컴포넌트 관례 뒤에 동작을 숨기는 대신 기계가 읽을 수 있는 계약, 결정적 검증, 작은 조합형 기본 요소 집합을 노출한다는 뜻입니다. 낯선 코드베이스를 읽는 사람에게도 유용합니다. 에이전트가 페이지를 올바르게 만들게 하는 같은 어휘가 새 팀원에게도 페이지 트리를 읽을 수 있게 해 줍니다.


## 싸우지 않는 스타일링

React 상태만 컴포넌트 라이브러리가 마찰을 만드는 곳은 아닙니다. 스타일링이 다른 하나입니다.

HX는 CSS-in-JS를 사용하지 않습니다. 컴포넌트는 평범한 DOM을 렌더링하고 스타일링 표면을 \`data-hx-*\` 속성으로 노출합니다.

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

hover, focus, active, disabled, checked 같은 상태도 속성이므로 CSS가 상태에 네이티브로 반응합니다. 마우스 포커스와 키보드 포커스에 같은 규칙이 적용됩니다.

재정의를 지루하게 만드는 결정이 두 가지 더 있습니다.

- **슬롯 사용자 정의 속성.** 모든 시각 값은 \`--hx-*\` 사용자 정의 속성입니다. 재스타일링은 보통 특이성 체인과 싸우는 대신 토큰이나 슬롯(\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`)을 재정의하는 일입니다.
- **하나의 캐스케이드 레이어.** 모든 HX 스타일시트는 \`@layer hx\`에 있습니다. 레이어 없는 애플리케이션 CSS는 특이성과 무관하게 항상 이깁니다. \`!important\`도, \`:where()\` 꼼수도, 코드 생성 시점의 무기 경쟁도 없습니다.

라이브러리는 자기가 소유한 것만 리셋하기도 합니다. \`box-sizing\`과 \`position: relative\`는 \`[data-hx-root]\` / \`[data-hx-portal-root]\`로 범위가 한정되고, \`html\` / \`body\` 리셋은 선택 사항입니다. 기존 앱에 HX를 넣어도 호스트 페이지의 박스 모델을 조용히 바꾸지 않습니다.

이러한 선택은 API의 일부입니다. \`sx\` prop과 런타임 스타일 객체를 선호한다면 HX는 의견이 강하고 저수준처럼 느껴질 것입니다. devtools에서 읽을 수 있는 예측 가능한 CSS를 선호한다면 안도감처럼 느껴질 것입니다.

## 상자 안에는 무엇이 있나

스택은 현재 세 패키지를 제공합니다.

- **\`@hxbl/data\`** — 런타임 의존성이 없는, 경로로 주소를 지정하는 변경 이벤트가 있는 반응형 모델.
- **\`@hxbl/components\`** — React 컴포넌트: 입력과 형식 입력, 체크박스와 라디오, 셀렉트, 다중 캘린더 날짜시간 피커, 버튼과 액션 바, 레이아웃 기본 요소, 패널, 탭, 테이블과 페이지네이션, 오버레이(대화상자, 드로어, 경고, 토스트, 팝업), 업로드, 툴팁, 훅, 유틸리티. 약 35개 컴포넌트 모두 같은 prop 어휘, \`data-hx-*\` 속성, 캐스케이드 레이어를 사용합니다.
- **\`@hxbl/page\`** — 페이지 DSL, 런타임 검증, 오버레이 및 레이아웃 생성자, AI 어휘.

몇 가지 기능은 특별히 언급할 가치가 있습니다.

- **다중 캘린더 날짜시간 피커.** 그레고리력 외에도 일본 연호, 불교, 중국, 히브리, 에티오피아, 이슬람, 페르시아 달력 같은 캘린더 provider를 지원하며, 달력별 헤더, 월 이름, 연호 처리가 있습니다. 각 provider는 명시적으로 활성화되며, 키보드와 포인터 탐색이 하나의 하이라이트 상태를 공유하여 마우스에 없는 상호작용 경로가 키보드에 생기지 않습니다.
- **모델에 바인딩되는 테이블.** 행 배열, 컬럼 정의, 셀은 입력과 같은 \`$field\` 메커니즘으로 바인딩됩니다. 폼에서 필드를 편집하고 다른 패널이나 테이블에 표시하는 데 동기화 코드가 필요 없습니다.
- **타입 지정 디자인 토큰.** Prop은 CSS 사용자 정의 속성에 1:1로 매핑되는 토큰 유니온(\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`)을 사용합니다. 임의의 픽셀 값은 토큰 API가 아니라 \`style\`을 통해 전달합니다.
- **provider 범위 이벤트 채널.** 팝업, 셀렉트, 피커, 업로드, 액션은 상태를 루트 provider로 끌어올리지 않고 범위가 지정된 이벤트 이미터를 통해 내부적으로 통신합니다.

## 트레이드오프

HX는 컨트롤드 컴포넌트 라이브러리를 그대로 대체하는 도구가 아니며 그렇게 되려 하지도 않습니다. 채택한다는 것은 그 의견을 채택한다는 뜻입니다.

- **모델은 의견이 강합니다.** HX는 자체 데이터 계층과 바인딩 스타일을 제공합니다. 애플리케이션에 이미 좋아하는 상태 컨테이너가 있다면 HX는 폼 라이브러리처럼 그것에 꽂히지 않습니다.
- **모델은 React 렌더 사이클 밖에 있습니다.** 모델을 변경해도 트리 자체가 다시 렌더링되지 않으며 컴포넌트는 경로를 명시적으로 구독합니다. 이것이 갱신을 표적화하고 로직을 테스트 가능하게 만들지만 \`useState\`와는 다른 멘탈 모델입니다.
- **CSS는 API의 일부입니다.** 재스타일링은 문서화된 속성과 사용자 정의 속성에 대해 CSS를 작성하는 일입니다. 기댈 JavaScript 스타일링 prop은 없습니다.
- **생태계는 어립니다.** HX는 버전 0.1.x입니다. 컴포넌트 표면은 상당하지만 커뮤니티와 서드파티 통합은 아직 형성 중입니다.
- **위젯 팩이 아니라 풀 스택입니다.** 네 가지 아이디어는 따로보다 함께일 때 더 유용합니다. 버튼만 필요하다면 더 큰 생태계가 나은 선택일 수 있습니다.

라이선스도 채택 전에 읽어 볼 가치가 있습니다. 비상업적 사용은 MIT 조건으로 라이선스되고, 상업적 사용은 프로젝트별 무료 등록과 인증이 필요합니다. 상업 등록은 무료이며 정확한 조건은 저장소 \`LICENSE\`를 참고하세요.

## 누구를 위한 것인가?

HX는 React로 데이터가 많은 내부 애플리케이션을 작성하는 팀을 위해 만들어졌습니다. 주문 관리, 백오피스 폼, 구성 가능한 테이블, 다단계 워크플로, 모델·검증·액션·오버레이를 결합한 페이지 등입니다. 데이터 계층, 바인딩 계약, 페이지 설명이 세 개의 별도 라이브러리에 덧붙여지는 대신 함께 설계될 때 컴포넌트 라이브러리가 어떤 모습인지에 대한 실험이기도 합니다.

디자이너, 비즈니스 분석가, 개발자가 같은 엔터프라이즈 페이지에서 작업해야 하는 팀을 위해서도 좋습니다. 페이지 트리는 세 직군 모두가 읽을 수 있고, 개발자는 스크린샷에서 새로 시작하는 대신 BA나 디자이너가 설명한 것을 그 자리에서 깊게 만들 수 있습니다.

폼이 레코드를 편집할 수 있도록 레코드를 React 상태에 복사한 적이 있거나, 필드에 따라 버튼을 비활성화하려고 \`useEffect\`를 쓴 적이 있거나, 서드파티 컴포넌트를 재스타일링하려고 \`!important\`와 싸운 적이 있다면 HX는 볼 가치가 있습니다.

## 링크

- **랜딩 페이지:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **문서:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (컴포넌트):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (페이지 DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`데이터가-상태이고-페이지가-dsl이며-전체-스택이-ai-지향이라면`,children:`데이터가 상태이고, 페이지가 DSL이며, 전체 스택이 AI 지향이라면?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`useState 사본도, useEffect 동기화도, useRef 배선도 없습니다. 반응형 모델, 자동 바인딩, 페이지 DSL — 그리고 AI 에이전트가 읽을 수 있는 어휘가 전부입니다.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`에도 게시됨.`]})}),`
`,(0,t.jsx)(n.p,{children:`React 컴포넌트 라이브러리는 이미 많습니다. 어떤 것은 디자인이 훌륭하고, 어떤 것은 컴포넌트가 수백 개이며, 어떤 것은 원하는 접근성 기본 요소를 모두 제공합니다. 하나를 더 추가하려면 "기존 것이 우리 취향에 맞지 않았다"보다 더 나은 이유가 필요합니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX는 그 질문에 대한 우리의 답입니다. `,(0,t.jsx)(n.strong,{children:`데이터가 상태이고, 페이지는 DSL입니다.`}),` HX가 존재하는 이유는 하나입니다. `,(0,t.jsx)(n.strong,{children:`대부분의 React 컴포넌트 라이브러리는 어려운 부분을 애플리케이션에 맡깁니다.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`그들은 버튼, 입력, 테이블, 대화상자를 줍니다. 그러면 애플리케이션은 데이터가 어디에 사는지, 폼 필드가 어떻게 그것에 도달하는지, 검증 메시지가 어떻게 필드에 도달하는지, 비활성 버튼이 어떻게 폼이 유효하지 않다는 것을 아는지, 테이블과 폼이 어떻게 동기화된 상태를 유지하는지, 그리고 전체가 `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),`, `,(0,t.jsx)(n.code,{children:`useEffect`}),` 훅의 더미로 변하지 않게 하려면 어떻게 해야 하는지 결정해야 합니다. 그 접착 코드가 대부분의 엔터프라이즈 React 애플리케이션이 시간을 쓰는 곳이며, 대부분의 버그가 사는 곳입니다.`]}),`
`,(0,t.jsx)(n.p,{children:`HX는 그 질문을 열어 두는 대신 입장을 취합니다. 단순한 위젯 모음이 아니라 서로 연결된 네 가지 아이디어의 작은 스택입니다.`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`반응형 모델`}),` — 경로로 주소를 지정하는 변경 이벤트가 있는 프레임워크 무관 데이터 계층.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`자동 바인딩`}),` — 컴포넌트가 `,(0,t.jsx)(n.code,{children:`$model`}),`과 `,(0,t.jsx)(n.code,{children:`$field`}),`를 통해 모델을 읽고 씁니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`상태 없는 React`}),` — 비즈니스 상태는 컴포넌트가 아니라 모델에 있습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — 페이지 전체를 읽기 쉬운 데이터 트리로 설명할 수 있습니다.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`네 가지 아이디어가 이 라이브러리가 존재하는 이유입니다. 나머지는 모두 여기서 따라옵니다. AI 지향 계층도 포함입니다. 페이지는 어휘가 함께 제공되고 테스트되는 데이터 트리이므로, 사람이나 에이전트가 같은 계약에 대해 생성하고 검증할 수 있습니다. 또한 엔터프라이즈 팀이 일을 나누는 방식도 바꿉니다. 디자이너나 비즈니스 분석가는 페이지를 트리로 설명하고, 프로그래머는 나중에 같은 트리를 그 자리에서 깊게 만들 수 있으며 다시 쓰지 않아도 됩니다.`}),`
`,(0,t.jsx)(n.h2,{id:`접착-코드-문제`,children:`접착 코드 문제`}),`
`,(0,t.jsx)(n.p,{children:`다음은 전형적인 React 폼입니다. 모든 React 개발자가 수백 번 작성해 본 패턴입니다.`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`작게 시작합니다. 그러다 검증을 위한 폼 라이브러리, 두 패널을 동기화할 공유 스토어, 필드가 비었을 때 버튼을 비활성화할 파생 상태나 `,(0,t.jsx)(n.code,{children:`useEffect`}),`, 테이블용 행 데이터 사본, 모든 필드를 기억해야 하는 초기화 액션을 추가합니다. 상태 사본마다 값이 어긋날 수 있는 또 다른 지점이 생깁니다.`]}),`
`,(0,t.jsx)(n.p,{children:`이것은 React에 대한 비판이 아닙니다. React의 컨트롤드 컴포넌트 모델은 단순하고 예측 가능합니다. 하지만 그 위에 만들어진 모든 컴포넌트 라이브러리는 같은 배선 문제를 애플리케이션에 되돌려줘야 한다는 뜻입니다.`}),`
`,(0,t.jsx)(n.p,{children:`HX는 이 문제를 데이터 계층에서 해결합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`01--반응형-모델`,children:`01 — 반응형 모델`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),`는 `,(0,t.jsx)(n.strong,{children:`경로로 주소를 지정하는 변경 이벤트`}),`가 있는 프록시 기반 반응형 모델입니다. 일반 객체를 만들고 `,(0,t.jsx)(n.code,{children:`reactive()`}),`로 감싸면 평범한 JavaScript처럼 변경할 수 있습니다.`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`이벤트는 경로(`,(0,t.jsx)(n.code,{children:`customer.name`}),` 또는 `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), 이전 값, 새 값을 담습니다. 와일드카드도 동작합니다. `,(0,t.jsx)(n.code,{children:`customer.*`}),`는 전체 서브트리를, `,(0,t.jsx)(n.code,{children:`*`}),`는 모든 것을 감시합니다. 배열도 반응형이므로 `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` 등이 변경을 발생시킵니다.`]}),`
`,(0,t.jsx)(n.p,{children:`이 수준에서는 React 상태가 관여하지 않습니다. 모델은 이벤트 핸들러, 검증 함수, 서비스, 테스트 등 어디서든 동기적으로 읽을 수 있는 변경 가능한 스토어이며, React에 현재 값을 물을 필요가 없습니다.`}),`
`,(0,t.jsx)(n.h2,{id:`02--자동-바인딩`,children:`02 — 자동 바인딩`}),`
`,(0,t.jsx)(n.p,{children:`컴포넌트는 그 모델에 직접 바인딩됩니다.`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`작성할 `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` 쌍이 없습니다. 입력에 타이핑하면 프록시를 통해 쓰이고, 그 경로를 구독한 모든 컴포넌트가 갱신됩니다. 입력 옆에 있든, 다른 탭에 있든, 테이블 셀 안에 있든, 그것에 의존하는 툴바에 있든 마찬가지입니다. 공유 컨텍스트도, 이벤트 버스도, 부모 재렌더링도 필요 없습니다. 컴포넌트 간 동기화는 모델의 이벤트 시스템에서 자연스럽게 나옵니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),`은 `,(0,t.jsx)(n.strong,{children:`트리 아래로 상속`}),`되기도 합니다. 컨테이너에 한 번 설정하면 자손은 `,(0,t.jsx)(n.code,{children:`$field`}),`만 필요합니다.`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`반응형 상태도 같은 바인딩 이야기의 일부입니다. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$readonly`}),`는 boolean, 함수, 또는 감시 경로가 바뀔 때 다시 평가되는 `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` 모니터를 받습니다. 버튼은 `,(0,t.jsx)(n.code,{children:`customer.name`}),`이 비어 있지 않은지에 의존할 수 있고, 필드는 `,(0,t.jsx)(n.code,{children:`order.locked`}),`가 뒤집힐 때 읽기 전용이 될 수 있습니다. 검증은 `,(0,t.jsx)(n.code,{children:`$check`}),`로 선언하고 같은 반응형 모델을 통해 실행됩니다.`]}),`
`,(0,t.jsx)(n.p,{children:`결과는 하나의 모델, 하나의 바인딩 스타일, 그리고 그 사이 배선 계층이 없습니다.`}),`
`,(0,t.jsx)(n.h2,{id:`03--상태-없는-react`,children:`03 — 상태 없는 React`}),`
`,(0,t.jsxs)(n.p,{children:[`이것은 사람들이 흔히 오해하는 아이디어이므로 정확히 말할 가치가 있습니다. `,(0,t.jsx)(n.strong,{children:`데이터가 상태입니다.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`"상태 없는 React"는 React 앱에 상태가 전혀 없다는 뜻이 아닙니다. `,(0,t.jsx)(n.strong,{children:`비즈니스 상태가 컴포넌트 상태 안에 살지 않는다`}),`는 뜻입니다. 모델이 그것을 소유합니다. 컴포넌트는 표시하는 경로를 구독하고 편집하는 경로에 쓰는 작은 렌더러입니다. React `,(0,t.jsx)(n.code,{children:`useState`}),`는 열린 팝업이나 호버된 행 같은 UI 전용 관심사를 위해 남겨 둡니다.`]}),`
`,(0,t.jsx)(n.p,{children:`그것은 실질적인 결과를 낳습니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`폼은 편집 중인 레코드의 사본을 들고 있지 않습니다.`}),`
`,(0,t.jsx)(n.li,{children:`테이블은 렌더링하는 행의 사본을 들고 있지 않습니다.`}),`
`,(0,t.jsx)(n.li,{children:`툴바는 폼이 유효한지 알기 위해 네 계층을 관통하는 prop 드릴링이 필요 없습니다.`}),`
`,(0,t.jsx)(n.li,{children:`초기화는 모든 컴포넌트의 로컬 상태를 돌아다니는 것이 아니라 모델의 변경입니다.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`라이브러리는 여전히 React를 정상적으로 사용합니다. 평범한 React 18/19 컴포넌트이며 React가 렌더링하고, 구현이 필요로 하는 곳에서는 훅과 컨텍스트를 사용합니다. 차이는 진실 공급원이 어디에 있는지입니다. React의 렌더 모델은 변하지 않습니다. 컴포넌트는 경로를 명시적으로 구독하고 관심 있는 경로가 바뀔 때만 갱신됩니다.`}),`
`,(0,t.jsx)(n.p,{children:`이것은 모델을 테스트하기 쉽게 만들기도 합니다. 컴포넌트 트리를 마운트하지 않고 모델을 변경하고 검증기를 호출하고 결과를 단언할 수 있습니다.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`데이터가 상태라면 다음 질문은 자연스럽습니다. 페이지 자체가 왜 손으로 배선한 JSX여야 할까요?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX는 두 번째 패키지 `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`를 제공하며, 페이지를 `,(0,t.jsx)(n.strong,{children:`평범한 데이터의 읽기 쉬운 트리`}),`로 설명합니다. 페이지는 페이지처럼 보입니다.`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`컴포넌트 라이브러리에서 이미 아는 같은 이름 — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — 이 트리 수준에서 동작합니다. 생성자는 일반 객체를 반환하며 스스로 아무것도 렌더링하지 않습니다. 런타임은 트리를 검증하고 같은 실제 `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` 컴포넌트를 통해 렌더링합니다.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize"는 이를 위해 쓰는 동사입니다. 페이지를 읽기 쉽고 직렬화 가능한 설명으로 바꾸는 일입니다. 여전히 TypeScript이고, 지금도 컴파일러가 검사하며, 내부는 여전히 React이지만 구성 계층은 데이터입니다.`}),`
`,(0,t.jsx)(n.p,{children:`왜 중요할까요?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`페이지가 결과처럼 읽힙니다.`}),` 레이아웃, 필드, 테이블, 액션이 컴포넌트 파일 곳곳에 흩어지지 않고 하나의 들여쓰기된 트리로 보입니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`페이지 전체가 하나의 모델을 공유합니다.`}),` 바인딩, 검증, 반응형 상태, 액션이 루트에서 상속됩니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`데이터로 검사할 수 있습니다.`}),` 트리가 일반 객체이므로 도구가 이를 순회하고, 검증하고, 생성할 수 있습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`도구가 읽도록 설계되었습니다.`}),` 트리가 평범한 데이터이므로 AI 에이전트를 포함해 어떤 도구든 검사, 검증, 직렬화, 생성할 수 있습니다. 다음 섹션에서 그 방법을 설명합니다.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`모든 애플리케이션이 페이지를 트리로 작성해야 한다고 주장하지는 않습니다. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`는 계속 일반 React 컴포넌트 라이브러리이며, DSL에는 모든 React 컴포넌트나 네이티브 태그를 위한 탈출구(`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`)가 있습니다. 하지만 폼과 테이블이 많은 엔터프라이즈 페이지에서는 페이지를 데이터로 설명하면 접착 코드 한 계층이 더 사라집니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`디자이너나-ba에서-프로덕션까지-다시-쓰지-않고`,children:`디자이너나 BA에서 프로덕션까지, 다시 쓰지 않고`}),`
`,(0,t.jsx)(n.p,{children:`엔터프라이즈 소프트웨어 팀에서 가장 비용이 큰 인수인계 중 하나는 비즈니스 페이지를 이해하는 사람과 그것을 구현하는 사람 사이에서 일어납니다.`}),`
`,(0,t.jsx)(n.p,{children:`비즈니스 분석가나 디자이너는 주문 화면에 무엇이 들어가야 하는지 압니다. 어떤 필드가 함께 묶여야 하는지, 제출 후 어떤 필드가 읽기 전용인지, 테이블이 폼 아래에 어떻게 놓이는지, 어떤 액션이 확인 대화상자를 여는지, 고객 이름이 너무 짧을 때 어떤 검증 메시지가 나타나는지 말입니다. 그들은 이를 티켓, Figma 프레임, 스프레드시트, 또는 회의에서 표현합니다. 그러면 개발자가 이를 React로 번역합니다. 컴포넌트 트리, 상태, 핸들러, 검증, 오버레이로 말입니다. 요구 사항이 바뀌고, Figma 프레임이 바뀌고, 티켓이 갱신되면 React 구현은 다시 번역됩니다. 모든 번역 단계는 세부 사항을 잃고, 비즈니스 규칙을 신경 쓰는 사람들은 그 규칙이 사는 코드를 읽을 수 없습니다.`}),`
`,(0,t.jsx)(n.p,{children:`HX는 그 인수인계의 매체를 바꿉니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`페이지는 문서화된 노드의 평범한 트리이므로 디자이너나 BA가 직접 설명할 수 있습니다. 손으로, 디자인 JSON 산출물을 편집하며, 또는 함께 제공되는 어휘를 읽는 AI 어시스턴트와 함께 말입니다. 그들은 구현이 사용하는 같은 개념으로 작업합니다. `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`$label`}),`이 있는 `,(0,t.jsx)(n.code,{children:`input`}),`, 컬럼 정의가 있는 `,(0,t.jsx)(n.code,{children:`table`}),`, `,(0,t.jsx)(n.code,{children:`$events`}),`가 대화상자를 여는 `,(0,t.jsx)(n.code,{children:`button`}),` 등입니다. 그 결과는 나중에 다시 써야 하는 목업이 아닙니다. 구조, 레이블, 레이아웃, 상호작용 의도를 이미 표현하는 읽기 쉬운 페이지 설명입니다.`]}),`
`,(0,t.jsx)(n.p,{children:`그다음 프로그래머는 같은 트리를 가져와 그 자리에서 깊게 만듭니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`루트 `,(0,t.jsx)(n.code,{children:`$model`}),`을 바인딩하고 `,(0,t.jsx)(n.code,{children:`$field`}),` 경로를 추가합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`$check`}),` 검증, `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` 규칙, `,(0,t.jsx)(n.code,{children:`$change`}),` 모니터를 추가합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`$events`}),`와 `,(0,t.jsx)(n.code,{children:`context`}),` API(`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`)를 통해 실제 이벤트 핸들러를 연결합니다.`]}),`
`,(0,t.jsx)(n.li,{children:`자리 표시 옵션을 동적 소스로 바꾸고, 페이지네이션을 연결하고, 오버레이와 토스트를 연결합니다.`}),`
`,(0,t.jsxs)(n.li,{children:[`사용자 정의 React 컴포넌트가 필요한 곳에 `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` 탈출구를 추가합니다.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`두 단계 사이에 버려지는 것은 없습니다. "BA의 설명"과 "프로덕션 페이지" 사이의 diff는 비즈니스 로직 자체 — 바인딩, 검증, 핸들러, 데이터 — 이지 시각적 산출물에서 다른 프로그래밍 모델로의 재작성이 아닙니다. 프로그래머가 끝낸 뒤에도 디자이너는 트리를 읽을 수 있습니다. BA는 요청한 규칙이 의도한 곳에 실제로 있는지 검토할 수 있습니다. 요구 사항이 바뀌면 변경은 하나의 읽기 쉬운 곳에서 일어나며, 누군가 브라우저를 열기 전에 `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),`가 정확한 노드 경로와 함께 구조적 실수를 보고합니다.`]}),`
`,(0,t.jsx)(n.p,{children:`이러한 역할 분담은 디자이너나 개발자를 대체하는 것이 아닙니다. 디자이너는 여전히 시각 디자인, 상호작용 디테일, 디자인 시스템을 소유하고, 개발자는 여전히 아키텍처, 데이터 흐름, 성능, 프로덕션 품질을 소유합니다. 사라지는 것은 "페이지가 무엇을 의미하는가"와 "페이지가 무엇인가" 사이의 손실성 번역 계층입니다. 페이지 트리는 둘 다입니다. 많은 엔터프라이즈 팀이 놓치고 있던 것이 바로 이것입니다. 비즈니스 언어에서 프로덕션 코드까지 인수인계를 넘어 살아남는, 화면에 대한 공유되고 실행 가능한 설명입니다.`}),`
`,(0,t.jsx)(n.h2,{id:`설계부터-ai-지향`,children:`설계부터 AI 지향`}),`
`,(0,t.jsxs)(n.p,{children:[`많은 라이브러리가 이제 "AI 지원"을 얇은 래퍼로 추가합니다. 프롬프트, 문서 페이지, 어쩌면 MCP 서버 정도입니다. HX는 AI 에이전트를 같은 아키텍처의 일급 소비자로 취급합니다. 위의 네 가지 아이디어가 이미 에이전트가 유난히 잘 다루는 것을 만들어 내기 때문입니다. `,(0,t.jsx)(n.strong,{children:`유한한 어휘와 렌더링 전에 검증할 수 있는 데이터 트리입니다.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`AI 대상 계층은 `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` 안에 단일 JSON 자산으로 포함되어 `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`으로 export됩니다. 사후에 생성된 문서 산문이 아니라 테스트가 검사하는 계약입니다. 여기에는 다음이 있습니다.`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — 모든 페이지 노드와 정확한 팩토리, 필드, 타입, 기본값, 검증 규칙, 콘텐츠 규칙.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — 트리를 읽는 방법: 노드 형태, DOM 그룹, `,(0,t.jsx)(n.code,{children:`$model`}),` 전파, 오버레이 템플릿, 참조.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — 작업 형태의 레시피("X가 필요할 때는 노드를 이렇게 조합하세요"), 사용자 요청에서 검증된 페이지까지의 엔드 투 엔드 워크플로 포함: 대상 독자 보정, 기본값을 제시하며 명확화 질문, 구조화된 design JSON 먼저 작성, ERO 모델과 페이지 트리 도출, 로딩/빈/오류 상태와 접근성 다루기, 브라우저에서 렌더링 결과를 시각적으로 확인.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — 정확한 조회 자료: 토큰, 간격 지표, grid 규칙, 필드 의미론, 데이터 모델 규칙, i18n, 테마, 런타임 동작, 네이티브 호스트 API.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — 목록, 상세/편집, 생성 폼, 대시보드 페이지를 위해 구조화된 design JSON과 검증된 페이지 DSL을 쌍으로 만든 완전한 예제.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — 패턴과 참조 항목을 호스트 프로젝트 스킬로 바꾸는 안내.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`함께 패키지는 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` 체크리스트를 제공합니다. 에이전트에게 어휘를 먼저 읽으라고 지시하고, 가장 틀리기 쉬운 함정(`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),`은 직접 grid 자식에만, 모델 기반 `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),`에는 모니터 객체, 날짜/시간 `,(0,t.jsx)(n.code,{children:`valueFormat`}),` 규칙, `,(0,t.jsx)(n.code,{children:`hxc`}),` 대 `,(0,t.jsx)(n.code,{children:`rc`}),` 등)을 나열하며, 페이지를 검증하는 방법을 문서화합니다.`]}),`
`,(0,t.jsx)(n.p,{children:`왜 이것이 에이전트에게 큰 컴포넌트 라이브러리를 주고 잘 되길 바라는 것보다 나을까요?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`문법이 닫혀 있고 명시적입니다.`}),` 에이전트는 prop이 `,(0,t.jsx)(n.code,{children:`paddingY`}),`인지 `,(0,t.jsx)(n.code,{children:`paddingT`}),`인지, 값이 토큰인지 픽셀 숫자인지, 어떤 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 속성이 라이브러리 관리 대상인지 추측할 필요가 없습니다. 어휘는 모든 노드의 허용 필드와 유효 값을 나열합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`페이지는 직렬화 가능합니다.`}),` 페이지가 일반 객체의 트리이므로 에이전트는 구조화된 design JSON을 만들고, 페이지 트리로 바꾸고, 검증하고, 선택을 설명할 수 있습니다. 화면의 모양이 데이터의 모양과 같습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`오류는 예외가 아니라 구조화되어 있습니다.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),`는 `,(0,t.jsx)(n.code,{children:`.result()`}),`가 `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`를 내는 수집기를 반환합니다. `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),`는 트리가 유효하지 않을 때 에이전트에게 빈 화면이나 스택 트레이스를 남기는 대신 번호가 매겨진 `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` 목록을 렌더링합니다. 검증은 프로덕션 밖에서 기본으로 켜지며 명시적으로 토글할 수 있습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`런타임이 에이전트를 진실 공급원으로 되돌립니다.`}),` 각 검증 또는 렌더링은 어휘와 에이전트 가이드를 가리키는 개발 전용 안내 메시지를 기록하므로(`,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`로 구성 가능), 에이전트는 인터넷을 검색하는 대신 실패한 페이지에서 계약을 발견할 수 있습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`어휘는 소망이 아니라 테스트됩니다.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),`는 필드 테이블, 공유 필드, DOM 그룹이 런타임 노드와 동기화된 상태를 유지하고 모든 패턴이 잘 구성되었음을 단언합니다. 수용 기준은 명시적입니다. 에이전트는 `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),`만으로 모든 노드를 올바르게 사용하고, 네이티브 기능을 발견하고, 시행착오 없이 페이지를 배치하고, 전달 워크플로를 따를 수 있어야 합니다.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`바인딩도 같은 방향으로 동작합니다. `,(0,t.jsx)(n.code,{children:`$model`}),`과 `,(0,t.jsx)(n.code,{children:`$field`}),`는 일반 객체 안의 경로를 담은 문자열(`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`)이므로, 에이전트는 일반 JSON 연산으로 같은 모델을 읽고 쓸 수 있으며, 경로에 바인딩된 모든 컴포넌트가 스스로 갱신됩니다. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`가 공유하는 어휘 덕분에 에이전트는 규칙을 한 번 배우고 입력, 테이블, 피커, 레이아웃 컨테이너, 오버레이에 똑같이 적용합니다.`]}),`
`,(0,t.jsx)(n.p,{children:`이것은 HX 페이지가 "AI가 생성한 것"이라거나 에이전트가 개발자를 대체한다는 뜻이 아닙니다. 라이브러리가 암묵적 컴포넌트 관례 뒤에 동작을 숨기는 대신 기계가 읽을 수 있는 계약, 결정적 검증, 작은 조합형 기본 요소 집합을 노출한다는 뜻입니다. 낯선 코드베이스를 읽는 사람에게도 유용합니다. 에이전트가 페이지를 올바르게 만들게 하는 같은 어휘가 새 팀원에게도 페이지 트리를 읽을 수 있게 해 줍니다.`}),`
`,(0,t.jsx)(n.h2,{id:`싸우지-않는-스타일링`,children:`싸우지 않는 스타일링`}),`
`,(0,t.jsx)(n.p,{children:`React 상태만 컴포넌트 라이브러리가 마찰을 만드는 곳은 아닙니다. 스타일링이 다른 하나입니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX는 CSS-in-JS를 사용하지 않습니다. 컴포넌트는 평범한 DOM을 렌더링하고 스타일링 표면을 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 속성으로 노출합니다.`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`hover, focus, active, disabled, checked 같은 상태도 속성이므로 CSS가 상태에 네이티브로 반응합니다. 마우스 포커스와 키보드 포커스에 같은 규칙이 적용됩니다.`}),`
`,(0,t.jsx)(n.p,{children:`재정의를 지루하게 만드는 결정이 두 가지 더 있습니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`슬롯 사용자 정의 속성.`}),` 모든 시각 값은 `,(0,t.jsx)(n.code,{children:`--hx-*`}),` 사용자 정의 속성입니다. 재스타일링은 보통 특이성 체인과 싸우는 대신 토큰이나 슬롯(`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`)을 재정의하는 일입니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`하나의 캐스케이드 레이어.`}),` 모든 HX 스타일시트는 `,(0,t.jsx)(n.code,{children:`@layer hx`}),`에 있습니다. 레이어 없는 애플리케이션 CSS는 특이성과 무관하게 항상 이깁니다. `,(0,t.jsx)(n.code,{children:`!important`}),`도, `,(0,t.jsx)(n.code,{children:`:where()`}),` 꼼수도, 코드 생성 시점의 무기 경쟁도 없습니다.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`라이브러리는 자기가 소유한 것만 리셋하기도 합니다. `,(0,t.jsx)(n.code,{children:`box-sizing`}),`과 `,(0,t.jsx)(n.code,{children:`position: relative`}),`는 `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`로 범위가 한정되고, `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` 리셋은 선택 사항입니다. 기존 앱에 HX를 넣어도 호스트 페이지의 박스 모델을 조용히 바꾸지 않습니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[`이러한 선택은 API의 일부입니다. `,(0,t.jsx)(n.code,{children:`sx`}),` prop과 런타임 스타일 객체를 선호한다면 HX는 의견이 강하고 저수준처럼 느껴질 것입니다. devtools에서 읽을 수 있는 예측 가능한 CSS를 선호한다면 안도감처럼 느껴질 것입니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`상자-안에는-무엇이-있나`,children:`상자 안에는 무엇이 있나`}),`
`,(0,t.jsx)(n.p,{children:`스택은 현재 세 패키지를 제공합니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — 런타임 의존성이 없는, 경로로 주소를 지정하는 변경 이벤트가 있는 반응형 모델.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — React 컴포넌트: 입력과 형식 입력, 체크박스와 라디오, 셀렉트, 다중 캘린더 날짜시간 피커, 버튼과 액션 바, 레이아웃 기본 요소, 패널, 탭, 테이블과 페이지네이션, 오버레이(대화상자, 드로어, 경고, 토스트, 팝업), 업로드, 툴팁, 훅, 유틸리티. 약 35개 컴포넌트 모두 같은 prop 어휘, `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 속성, 캐스케이드 레이어를 사용합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — 페이지 DSL, 런타임 검증, 오버레이 및 레이아웃 생성자, AI 어휘.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`몇 가지 기능은 특별히 언급할 가치가 있습니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`다중 캘린더 날짜시간 피커.`}),` 그레고리력 외에도 일본 연호, 불교, 중국, 히브리, 에티오피아, 이슬람, 페르시아 달력 같은 캘린더 provider를 지원하며, 달력별 헤더, 월 이름, 연호 처리가 있습니다. 각 provider는 명시적으로 활성화되며, 키보드와 포인터 탐색이 하나의 하이라이트 상태를 공유하여 마우스에 없는 상호작용 경로가 키보드에 생기지 않습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`모델에 바인딩되는 테이블.`}),` 행 배열, 컬럼 정의, 셀은 입력과 같은 `,(0,t.jsx)(n.code,{children:`$field`}),` 메커니즘으로 바인딩됩니다. 폼에서 필드를 편집하고 다른 패널이나 테이블에 표시하는 데 동기화 코드가 필요 없습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`타입 지정 디자인 토큰.`}),` Prop은 CSS 사용자 정의 속성에 1:1로 매핑되는 토큰 유니온(`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`)을 사용합니다. 임의의 픽셀 값은 토큰 API가 아니라 `,(0,t.jsx)(n.code,{children:`style`}),`을 통해 전달합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`provider 범위 이벤트 채널.`}),` 팝업, 셀렉트, 피커, 업로드, 액션은 상태를 루트 provider로 끌어올리지 않고 범위가 지정된 이벤트 이미터를 통해 내부적으로 통신합니다.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`트레이드오프`,children:`트레이드오프`}),`
`,(0,t.jsx)(n.p,{children:`HX는 컨트롤드 컴포넌트 라이브러리를 그대로 대체하는 도구가 아니며 그렇게 되려 하지도 않습니다. 채택한다는 것은 그 의견을 채택한다는 뜻입니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`모델은 의견이 강합니다.`}),` HX는 자체 데이터 계층과 바인딩 스타일을 제공합니다. 애플리케이션에 이미 좋아하는 상태 컨테이너가 있다면 HX는 폼 라이브러리처럼 그것에 꽂히지 않습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`모델은 React 렌더 사이클 밖에 있습니다.`}),` 모델을 변경해도 트리 자체가 다시 렌더링되지 않으며 컴포넌트는 경로를 명시적으로 구독합니다. 이것이 갱신을 표적화하고 로직을 테스트 가능하게 만들지만 `,(0,t.jsx)(n.code,{children:`useState`}),`와는 다른 멘탈 모델입니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS는 API의 일부입니다.`}),` 재스타일링은 문서화된 속성과 사용자 정의 속성에 대해 CSS를 작성하는 일입니다. 기댈 JavaScript 스타일링 prop은 없습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`생태계는 어립니다.`}),` HX는 버전 0.1.x입니다. 컴포넌트 표면은 상당하지만 커뮤니티와 서드파티 통합은 아직 형성 중입니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`위젯 팩이 아니라 풀 스택입니다.`}),` 네 가지 아이디어는 따로보다 함께일 때 더 유용합니다. 버튼만 필요하다면 더 큰 생태계가 나은 선택일 수 있습니다.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`라이선스도 채택 전에 읽어 볼 가치가 있습니다. 비상업적 사용은 MIT 조건으로 라이선스되고, 상업적 사용은 프로젝트별 무료 등록과 인증이 필요합니다. 상업 등록은 무료이며 정확한 조건은 저장소 `,(0,t.jsx)(n.code,{children:`LICENSE`}),`를 참고하세요.`]}),`
`,(0,t.jsx)(n.h2,{id:`누구를-위한-것인가`,children:`누구를 위한 것인가?`}),`
`,(0,t.jsx)(n.p,{children:`HX는 React로 데이터가 많은 내부 애플리케이션을 작성하는 팀을 위해 만들어졌습니다. 주문 관리, 백오피스 폼, 구성 가능한 테이블, 다단계 워크플로, 모델·검증·액션·오버레이를 결합한 페이지 등입니다. 데이터 계층, 바인딩 계약, 페이지 설명이 세 개의 별도 라이브러리에 덧붙여지는 대신 함께 설계될 때 컴포넌트 라이브러리가 어떤 모습인지에 대한 실험이기도 합니다.`}),`
`,(0,t.jsx)(n.p,{children:`디자이너, 비즈니스 분석가, 개발자가 같은 엔터프라이즈 페이지에서 작업해야 하는 팀을 위해서도 좋습니다. 페이지 트리는 세 직군 모두가 읽을 수 있고, 개발자는 스크린샷에서 새로 시작하는 대신 BA나 디자이너가 설명한 것을 그 자리에서 깊게 만들 수 있습니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`폼이 레코드를 편집할 수 있도록 레코드를 React 상태에 복사한 적이 있거나, 필드에 따라 버튼을 비활성화하려고 `,(0,t.jsx)(n.code,{children:`useEffect`}),`를 쓴 적이 있거나, 서드파티 컴포넌트를 재스타일링하려고 `,(0,t.jsx)(n.code,{children:`!important`}),`와 싸운 적이 있다면 HX는 볼 가치가 있습니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`링크`,children:`링크`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`랜딩 페이지:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`문서:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (컴포넌트):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (페이지 DSL):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};