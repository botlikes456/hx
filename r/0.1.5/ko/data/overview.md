# @hxbl/data

TypeScript를 위한 프록시 기반 반응형 데이터 관리. 의존성 없음, 트리 셰이킹 지원, 완전한 타입 안전성.

## 핵심 기능

- **중첩 반응성** — 객체와 배열이 자동으로 프록시로 감싸짐
- **경로 기반 변경 추적** — 점 표기 경로로 모든 깊이의 변경을 구독
- **와일드카드 리스닝** — 모든 변경(`*`), 브랜치 서브트리(`user.*`), 단일 세그먼트(`items.*.name`) 매칭
- **계층 탐색** — 반응형 트리 상하 이동: 부모, 루트, 경로 해석
- **철회(Revocation)** — 반응형 객체를 일반 JavaScript로 풀기
- **타입 지정 경로 유틸리티** — 완전한 타입 추론을 갖춘 안전한 깊은 `get`/`set`

## 설치

```bash
pnpm add @hxbl/data
```

## 빠른 예제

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

## API 맵

| 범주 | API | 설명 |
|------|-----|------|
| 생성 | `reactive()` | 반응형 루트 객체 생성 (배열은 중첩되어야 하며 루트가 될 수 없음) |
| 리스닝 | `ERO.on()` | 변경 구독 |
| | `ERO.off()` | 구독 해제 |
| | `ERO.emit()` | 변경 이벤트 수동 발생 |
| | `ERO.changeEventOf()` | 발생시키지 않고 변경 이벤트 구성 |
| 검사 | `ERO.isReactiveRoot()` | 객체가 반응형 루트인지 확인 |
| | `ERO.isReactiveObject()` | 객체가 반응형인지 확인 |
| 탐색 | `ERO.rootOf()` | 중첩 객체에서 루트 가져오기 |
| | `ERO.parentOf()` | 부모 가져오기 |
| | `ERO.pathOf()` | 임의 노드와 경로 상호 해석 |
| | `ERO.pathToRoot()` | 루트로부터의 절대 경로 가져오기 |
| | `ERO.pathToParent()` | 부모로부터의 경로 세그먼트 가져오기 |
| | `ERO.loosePathOf()` | `pathOf`와 같지만 null 입력 시 `undefined` 반환 |
| 값 접근 | `ERO.getValue()` | 경로의 값 가져오기 (일반 또는 반응형) |
| | `ERO.setValue()` | 경로의 값 설정 (이벤트 발생) |
| | `ERO.setValueSilent()` | 이벤트 없이 값 설정 |
| 철회 | `ERO.revoke()` | 반응형 → 일반 객체로 풀기 |
| 유틸리티 | `ERO.fake()` | 스텁 반응형 객체 생성 |
| | `get()` / `set()` | 저수준 경로 순회 |
| | `parsePath()` | `"a.b.[0].c"`를 세그먼트로 파싱 |
| | `EventEmitter` | 독립형 pub/sub |
