# 왜 반응형 데이터인가

HX 컴포넌트는 컨트롤드 컴포넌트 패턴을 따르지 않습니다. 폼 컨트롤은 `value` prop과 `onChange` 콜백으로 구동되지 않습니다. 대신 [`@hxbl/data`](/data/overview)의 변경 가능한 프록시 기반 모델에 직접 바인딩됩니다. 모델은 이를 가리키는 모든 컴포넌트가 공유하는 유일한 진실 공급원입니다.

이것이 HX와 대부분의 React 컴포넌트 라이브러리를 가르는 주요 아키텍처 차이이며, HX를 사용하는 애플리케이션이 작성되는 방식을 결정합니다.

## 컨트롤드 컴포넌트 기준선

컨트롤드 컴포넌트 라이브러리에서는 애플리케이션이 폼 상태를 React 상태로 소유합니다. 모든 필드에 값과 변경 핸들러가 필요하고, 관련된 필드끼리 서로 읽고 갱신하는 핸들러도 필요합니다.

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

같은 데이터를 종종 부모로 끌어올린 뒤 다시 내려 보내고, 폼 라이브러리에 복사하고, 서버 캐시와 동기화된 상태로 유지해야 합니다. 사본마다 값이 어긋날 수 있는 또 다른 지점이 됩니다.

## 반응형 대안

HX에서는 애플리케이션이 반응형 객체를 소유합니다. 컴포넌트는 경로로 그것을 읽고 씁니다.

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

작성할 변경 핸들러도, 키 입력마다 객체 스프레드도, 필드 값의 두 번째 사본도 없습니다. 어느 입력에서든 타이핑하면 모델이 갱신되고, 같은 경로에 바인딩된 다른 모든 것은 새 값을 봅니다. 비즈니스 로직은 React에 현재 상태를 물을 필요 없이 언제든 `user.name`을 직접 읽을 수 있습니다.

이 트레이드오프는 의도적인 것입니다. 모델은 React의 렌더 사이클 밖에 있습니다. 모델을 변경해도 트리 자체가 다시 렌더링되지는 않으며, 컴포넌트는 [모델 바인딩](/concepts/model-binding)에 설명된 대로 자신이 관심 있는 경로를 구독합니다.
