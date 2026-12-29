# @hxbl/components

HX는 엔터프라이즈 애플리케이션을 위한 경량의 디자인 시스템 기반 React 컴포넌트 라이브러리이며, 그 기반이 되는 반응형 데이터 레이어와 함께 제공됩니다. 이 영역은 `@hxbl/components`를 문서화합니다. 데이터 레이어는 [`@hxbl/data`](/data/overview) 아래에 있습니다.

## 패키지

| 패키지 | 설명 |
|---|---|
| [`@hxbl/data`](/data/overview) | 경로 주소 기반 변경 이벤트와 런타임 의존성이 없는 프록시 기반 반응형 데이터 모델 |
| [`@hxbl/components`](/components/overview) | React 컴포넌트 라이브러리: 폼 컨트롤, 레이아웃, 오버레이, 테이블, 탭, 업로드, 다중 달력 날짜-시간 피커 |
| [`@hxbl/page`](/page/overview) | 일반 데이터로 HX 페이지를 구성하는 읽기 쉬운 트리 모양 페이지 DSL |

## 빠른 시작

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

기본 제공 레이블(대화상자 버튼, 업로드 메시지, 자리 표시자)은 i18n 키입니다. 라이브러리는 기본 언어 팩을 설치하지 않으므로 렌더링 전에 설치하세요. 예: `StdHxLanguages.install('en', HxI18NDefaults)`. [I18n](/components/i18n) 참고.

## 컴포넌트 색인

| 컴포넌트 | 페이지 | 설명 |
|-----------|------|-------------|
| **폼** | | |
| Button | [→](/components/button) | 색상/변형 시스템이 있는 액션 트리거 |
| Input | [→](/components/input) | 접두사/접미사가 있는 텍스트/비밀번호 입력 |
| FormatInput | [→](/components/format-input) | 포맷된 숫자/날짜/시간 입력 |
| Textarea | [→](/components/textarea) | 자동 확장이 있는 여러 줄 텍스트 |
| Checkbox | [→](/components/checkbox) | 값 쌍이 있는 단일 체크박스 |
| Radio | [→](/components/radio) | 선택 해제 지원이 있는 단일 라디오 |
| MCheckbox | [→](/components/mcheckbox) | 다중 체크박스 그룹 |
| MRadio | [→](/components/mradio) | 라디오 버튼 그룹 |
| Select | [→](/components/select) | 필터/정렬/지우기가 있는 드롭다운 |
| MSelect | [→](/components/mselect) | 제거 가능한 배지가 있는 다중 선택 드롭다운 |
| DateTimePicker | [→](/components/date-time-picker) | 달력 팝업 및 다중 달력 지원이 있는 날짜/시간 피커 |
| Upload | [→](/components/upload) | 진행 상황 추적이 있는 파일 업로드 |
| Table | [→](/components/table) | 정렬, 필터링, 선택이 있는 데이터 그리드 |
| WithLabel | [→](/components/with-label) | 모든 컴포넌트를 위한 레이블 행 HOC |
| **레이아웃** | | |
| Box | [→](/components/box) | 테두리/패딩이 있는 컨테이너 |
| Flex | [→](/components/flex) | 방향/정렬/간격이 있는 Flexbox |
| Grid | [→](/components/grid) | 12/15/16 컬럼의 CSS Grid |
| Separator | [→](/components/separator) | 가로/세로 구분선 |
| PenetrableBasic | [→](/components/penetrable-basic) | 시맨틱 HTML 래퍼(HxDiv, HxH1, ...) |
| **표시** | | |
| Badge | [→](/components/badge) | 상태 필/태그 |
| Label | [→](/components/label) | 호버/활성 상태가 있는 스타일 지정 텍스트 |
| Options Label | [→](/components/options-label) | 바인딩된 값을 옵션 레이블로 해석 |
| Callout | [→](/components/callout) | 인라인 알림 메시지 |
| Icons | [→](/components/icons) | 62개 SVG 아이콘 컴포넌트 |
| **오버레이** | | |
| Overlay | [→](/components/overlay) | 포털 기반 모달/드로어/토스트 시스템 |
| Alert | [→](/components/alert) | 모달 알림 대화상자 |
| Toast | [→](/components/toast) | 비차단 알림 |
| Popup | [→](/components/popup) | 앵커 팝업 오버레이 |
| Actions | [→](/components/actions) | 드롭다운 액션 메뉴 |
| **구조** | | |
| Tabs | [→](/components/tabs) | 헤더 탐색이 있는 탭 콘텐츠 |
| Panel | [→](/components/panel) | 헤더가 있는 접을 수 있는 패널 |
| Pagination | [→](/components/pagination) | 크기 선택기가 있는 페이지 탐색 |
| ButtonBar | [→](/components/button-bar) | 가로 버튼 그룹화 |
| **검증** | | |
| WithCheck | [→](/components/with-check) | 검증 HOC + 사전 구성된 변형 |
| **공유** | | |
| Common | [→](/components/common) | 전역 설정, 스타일링 관례, 이벤트 전달 |
| Design | [→](/components/design) | 컴포넌트 코드 설계 철학과 그 이점 |
| Styling | [→](/components/styling) | 토큰, 슬롯, 데이터 속성 기반 CSS |
| Theming | [→](/components/theming) | 테마 전환과 사용자 지정 팔레트 |
| I18n | [→](/components/i18n) | 국제화 시스템 및 기본 키 |
| Data Attributes | [→](/components/data-attributes) | 컴포넌트별 모든 `data-hx-*` 속성 |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, 공유 내부 훅 |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, 날짜 로컬라이제이션, ... |
| Tooltip | [→](/components/tooltip) | 공유 `tooltip` prop과 툴팁 컨텍스트 |

## 아키텍처

- **반응형 바인딩** — `ERO.getValue()`/`ERO.setValue()`를 통한 `$model` + `$field` 패턴. `$model`은 자식에게 자동 전파됩니다.
- **디자인 토큰** — `data-*` 속성(`data-hx-button`, `data-hx-color`)을 통한 스타일링. CSS-in-JS 없음.
- **전역 설정** — 각 컴포넌트 그룹은 렌더 시점에 읽히는 기본값용 `configHx*()`를 노출합니다.
- **이벤트 기반** — 팝업, 오버레이, 탭, 업로드는 컴포넌트 간 통신을 위해 내부 `EventEmitter`를 사용합니다.

## 라이선스

비상업적 사용은 MIT 조건에 따라 라이선스됩니다. 상업적 사용에는 무료 등록 및 인증이 필요합니다. 각 상업 프로젝트는 별도로 등록해야 합니다. [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE) 참고.

등록하려면 다음 중 하나를 이용하세요:

- **WeChat(더 빠름)**: 계정 `bradwoo8621`을 검색하고 친구 요청에 "request for HXBL"을 적으세요.
- **GitHub 이슈**: [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues)에서 이슈를 여세요. 이슈는 수시로 확인하므로 보통 WeChat 경로가 더 빠릅니다.

상업 라이선스 연락처: [bradwoo8621](https://github.com/bradwoo8621).
