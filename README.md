# YONGYONG Portfolio Website

> Nursing × AI × Software

CODYSSEY AI/SW Basic 1-1 개인 포트폴리오 웹사이트 프로젝트

<br><br>

## 1. 프로젝트 소개

**핵심 개념도**

```mermaid
flowchart LR
    A["HTML · 구조"] --> D["Portfolio"]
    B["CSS · 디자인"] --> D
    C["JavaScript · 동작"] --> D
    E["GitHub REST API"] --> C
    C <--> F["localStorage"]
```

간호학과 인공지능(AI), 소프트웨어 개발을 연결하는
개인 포트폴리오 웹사이트입니다.

HTML, CSS, JavaScript의 기본 개념을 학습하고,
이를 활용하여 반응형 웹사이트를 직접 설계하고 구현했습니다.

별도의 프레임워크나 JavaScript 라이브러리 없이
Vanilla JavaScript를 활용하여 웹사이트의 구조,
디자인 및 인터랙션 기능을 개발했습니다.

<br>

### 개발 목적

- HTML5 시맨틱 웹 구조 이해
- CSS 디자인 및 반응형 레이아웃 구현
- JavaScript DOM 조작 및 이벤트 처리 학습
- REST API 및 비동기 프로그래밍 이해
- Git과 GitHub를 활용한 버전 관리
- GitHub Pages를 활용한 정적 웹사이트 배포

<br><br>

## 2. 배포 주소

- Live Demo: https://yongstyongst.github.io/basic-1-1/
- Repository: https://github.com/yongstyongst/basic-1-1
- GitHub Profile: https://github.com/yongstyongst

GitHub Pages를 활용하여 배포하였으며,
별도의 프로그램 설치 없이 웹 브라우저에서 접속할 수 있습니다.

<br><br>

## 3. 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| Markup | HTML5 |
| Style | CSS3 |
| Programming | Vanilla JavaScript (ES6+) |
| API | GitHub REST API |
| Storage | localStorage |
| Version Control | Git, GitHub |
| Development Tool | Visual Studio Code |
| Development Server | Live Server |
| Deployment | GitHub Pages |

<br><br>

## 4. 주요 기능

<br><br>

### 4.1 반응형 네비게이션

- 모바일 햄버거 메뉴
- 메뉴 열기 및 닫기
- 메뉴 클릭 시 해당 섹션 이동
- ESC 키를 활용한 메뉴 닫기
- 화면 크기에 따른 네비게이션 변경

<br><br>

### 4.2 다크 모드

**핵심 개념도**

```mermaid
flowchart TD
    A["페이지 로드"] --> B{"저장된 테마?"}
    B -->|있음| C["사용자 설정 적용"]
    B -->|없음| D["시스템 테마 감지"]
    C --> E["STATE.isDarkMode"]
    D --> E
    E --> F["data-theme 변경"]
    F --> G["CSS 변수 적용"]
```

- 라이트 모드 및 다크 모드 전환
- CSS 변수를 활용한 테마 관리
- localStorage를 활용한 사용자 설정 저장
- 페이지 새로고침 이후에도 테마 유지

<br><br>

### 4.3 스크롤 인터랙션

- 부드러운 스크롤 이동
- 60px 이상 스크롤 시 헤더 스타일 변경
- 300px 이상 스크롤 시 상단 이동 버튼 표시
- IntersectionObserver를 활용한 등장 애니메이션
- IntersectionObserver threshold: 0.2
- 모션 감소 설정 지원

<br><br>

### 4.4 GitHub API 연동

**핵심 개념도**

```mermaid
flowchart TD
    A["fetch()"] --> B["GitHub REST API"]
    B --> C["JSON 응답"]
    C --> D["map() 데이터 가공"]
    D --> E["STATE.projects"]
    E --> F["renderProjects()"]
    F --> G["프로젝트 카드"]
```

GitHub REST API를 활용하여 공개 저장소 데이터를
가져오고 프로젝트 카드를 동적으로 생성합니다.

API Endpoint:

`https://api.github.com/users/yongstyongst/repos`

구현 내용:

- fetch()를 활용한 HTTP 요청
- async / await 기반 비동기 처리
- try / catch를 활용한 오류 처리
- JSON 데이터 변환
- map()을 활용한 데이터 가공
- 구조 분해 할당
- DOM 요소 동적 생성
- 프로젝트 이름 및 설명 표시
- 프로그래밍 언어 및 Star 개수 표시
- GitHub 저장소 링크 제공

<br><br>

### 4.5 API 상태 관리

**핵심 개념도**

```mermaid
flowchart TD
    A["idle"] --> B["loading"]
    B --> C{"요청 결과"}
    C -->|데이터 있음| D["success"]
    C -->|데이터 없음| E["empty"]
    C -->|실패| F["error"]
    F -->|재시도 가능| B
```

| 상태 | 설명 |
| --- | --- |
| Idle | API 요청 준비 |
| Loading | 데이터 요청 및 로딩 화면 |
| Success | 프로젝트 카드 표시 |
| Empty | 공개 저장소가 없는 경우 |
| Error | API 요청 실패 안내 |

추가 구현 내용:

- 로딩 스피너
- HTTP 응답 상태 검사
- HTTP 403 및 429 요청 제한 처리
- 네트워크 오류 처리
- 재시도 버튼
- 재요청 가능 시간 확인

<br><br>

### 4.6 Contact 폼

**핵심 개념도**

```mermaid
flowchart TD
    A["입력 또는 제출"] --> B["필수값 및 이메일 검사"]
    B --> C{"유효한 입력?"}
    C -->|아니오| D["인라인 오류 안내"]
    C -->|예| E{"제출 이벤트?"}
    E -->|아니오| F["오류 표시 갱신"]
    E -->|예| G["성공 안내 및 초기화"]
```

- 이름, 이메일, 문의 내용 입력
- 필수 입력값 검사
- 공백 입력 방지
- 이메일 형식 검사
- 입력창별 오류 메시지
- 실시간 유효성 검사
- 제출 성공 메시지
- 정상 제출 후 입력값 초기화

현재 Contact 폼은 프론트엔드 유효성 검사 데모이며,
실제 이메일 발송이나 서버 데이터 저장은 수행하지 않습니다.

<br><br>

### 4.7 웹 접근성

- HTML5 시맨틱 태그
- 이미지 alt 속성
- aria-label 및 aria-expanded
- aria-live를 활용한 상태 안내
- label과 input 연결
- 키보드 포커스 스타일
- prefers-reduced-motion 지원

<br><br>

### 4.8 보너스 기능 (Bonus Features)

<br>

#### 프로젝트 언어별 필터링

- GitHub API 데이터를 기반으로 언어 목록 자동 생성
- Set을 활용한 중복 언어 제거
- filter()를 활용한 프로젝트 필터링
- 선택된 필터 버튼 강조
- 필터링된 프로젝트 개수 실시간 표시
- 모바일 반응형 및 다크 모드 지원
- aria-pressed를 활용한 키보드 접근성 지원

<br>

#### Hero 타이핑 애니메이션

- 영문 소개 문구 타이핑 효과
- setTimeout()을 활용한 순차적 문자 출력
- 글자당 100ms 타이핑 간격
- CSS Keyframes를 활용한 커서 애니메이션
- 타이핑 완료 후 커서 자동 제거
- prefers-reduced-motion 접근성 설정 지원

<br>

#### 시스템 테마 자동 감지

- prefers-color-scheme을 활용한 시스템 테마 감지
- matchMedia()를 활용한 미디어 조건 확인
- 시스템 테마 변경 실시간 반영
- localStorage 사용자 설정 우선 적용
- 저장된 테마가 없는 경우 시스템 테마 적용

<br><br>

### 4.9 이벤트 위임 (Event Delegation)

**핵심 개념도**

```mermaid
flowchart TD
    A["Python / HTML / All 버튼 클릭"] --> B["이벤트 버블링"]
    B --> C["부모 projectFilters"]
    C --> D["closest() · dataset.language"]
    D --> E{"유효하고 새로운 선택?"}
    E -->|예| F["STATE.selectedLanguage 변경"]
    F --> G["renderProjects()"]
    E -->|아니오| H["처리 생략"]
```

<br>

#### 이벤트 위임의 개념

이벤트 위임은 각각의 자식 요소에 이벤트 리스너를 등록하는 대신,
부모 요소에 하나의 이벤트 리스너를 등록하여
자식 요소에서 발생하는 이벤트를 처리하는 방식입니다.

JavaScript의 이벤트 버블링(Event Bubbling)을 활용하여
동적으로 생성되는 HTML 요소의 이벤트를 효율적으로 처리합니다.

<br>

#### 이벤트 위임 적용 영역

본 프로젝트에서는 GitHub API 데이터를 기반으로
동적으로 생성되는 프로젝트 언어별 필터 버튼에
이벤트 위임을 적용하였습니다.

- 부모 요소: projectFilters
- 자식 요소: filter-button
- 이벤트 유형: click
- 이벤트 처리 함수: handleProjectFilterClick()
- 대상 요소 확인: event.target.closest()
- 언어 정보 확인: dataset.language

<br>

#### 이벤트 처리 흐름

1. 사용자가 언어별 필터 버튼을 클릭합니다.
2. 클릭 이벤트가 부모 요소로 버블링됩니다.
3. closest()를 활용하여 클릭된 필터 버튼을 확인합니다.
4. dataset.language를 통해 선택된 언어를 확인합니다.
5. 선택된 언어 상태를 변경합니다.
6. renderProjects()를 호출하여 화면을 갱신합니다.
7. 선택된 버튼에 키보드 포커스를 복원합니다.

<br>

#### 이벤트 위임 선택 이유

- 여러 자식 요소의 이벤트를 하나의 리스너로 처리할 수 있습니다.
- 동적으로 생성되는 버튼에도 별도의 이벤트 등록이 필요하지 않습니다.
- 반복적인 렌더링 과정에서 이벤트 리스너를 재등록하지 않아도 됩니다.
- 이벤트 처리 로직을 한 곳에서 관리할 수 있습니다.
- 코드의 유지보수성과 확장성을 높일 수 있습니다.

<br>

#### 이벤트 중복 등록 방지 전략

필터 버튼을 생성하는 renderProjectFilters() 함수 내부에는
개별 클릭 이벤트 리스너를 등록하지 않습니다.

부모 요소인 projectFilters에 이벤트 리스너를
초기화 과정에서 한 번만 등록하도록 구현하였습니다.

또한 다음과 같은 방어 로직을 적용하였습니다.

- 필터 버튼이 아닌 요소의 클릭은 무시
- 부모 요소에 포함되지 않은 버튼은 무시
- 유효하지 않은 프로그래밍 언어는 무시
- 이미 선택된 언어를 다시 클릭하면 상태 변경 생략
- 동일한 상태에서 불필요한 재렌더링 방지

이러한 방식을 통해 동적 DOM 요소의 이벤트를 효율적으로
관리하고 이벤트 중복 등록을 방지하였습니다.

<br>

#### 직접 등록 방식과 이벤트 위임 비교

| 비교 항목 | 직접 이벤트 등록 | 이벤트 위임 |
| --- | --- | --- |
| 등록 위치 | 개별 자식 요소 | 부모 요소 |
| 리스너 개수 | 요소 개수에 따라 증가 | 부모 요소당 하나 |
| 동적 요소 | 별도 등록 필요 | 기존 리스너 활용 |
| 재렌더링 | 재등록이 필요할 수 있음 | 부모 리스너 유지 |
| 본 프로젝트 적용 | 테마 버튼, 상단 이동 버튼 | 프로젝트 언어별 필터 |

독립적인 기능을 수행하는 단일 버튼에는 직접 이벤트 등록을 사용하고,
동적으로 생성되는 여러 필터 버튼에는 이벤트 위임을 적용하였습니다.

<br><br>

### 4.10 중앙 집중식 상태 관리 (Centralized State Management)

**핵심 개념도**

```mermaid
flowchart TD
    A["사용자 이벤트"] --> C["중앙 STATE"]
    B["API 응답"] --> C
    C --> D["테마 · 메뉴 · 스크롤 상태"]
    C --> E["프로젝트 · 필터 · 요청 상태"]
    D --> F["관련 렌더링 함수 호출"]
    E --> F
    F --> G["DOM 및 화면 업데이트"]
```

<br>

#### STATE 객체 설계

기존에는 각각의 상태를 독립적인 변수로 관리하였으나,
상태 관리의 일관성과 유지보수성을 개선하기 위해
중앙 STATE 객체를 활용하는 구조로 리팩토링하였습니다.

```javascript
const STATE = {
    isDarkMode: false,
    isMenuOpen: false,
    scrollPosition: 0,
    repositories: [],
    projects: [],
    selectedLanguage: "All",
    projectState: "idle",
    projectError: "",
    retryAvailableAt: 0
};
```

<br>

#### 상태 변수의 역할

| 상태 | 역할 |
| --- | --- |
| isDarkMode | 라이트 및 다크 모드 상태 |
| isMenuOpen | 모바일 메뉴 열림 및 닫힘 상태 |
| scrollPosition | 현재 스크롤 위치 |
| repositories | GitHub API 원본 데이터 |
| projects | 가공된 프로젝트 데이터 |
| selectedLanguage | 선택된 프로젝트 언어 |
| projectState | API 요청 및 화면 표시 상태 |
| projectError | API 오류 메시지 |
| retryAvailableAt | API 재요청 가능 시간 |

<br>

#### 상태 관리 및 렌더링 흐름

사용자 이벤트 또는 API 응답
→ STATE 객체의 상태 변경
→ 관련 렌더링 함수 호출
→ 화면 업데이트

상태 변경과 화면 렌더링을 구분하여
데이터와 UI 사이의 관계를 명확하게 구성하였습니다.

<br>

#### 중앙 STATE 객체 선택 이유

1. 단일 상태 관리 지점

   주요 애플리케이션 상태를 하나의 객체에서 관리하여
   상태가 여러 독립 변수로 분산되는 문제를 개선하였습니다.

2. 상태 추적 및 디버깅

   개발자 도구에서 STATE 객체를 확인하면
   주요 애플리케이션 상태를 한 번에 파악할 수 있습니다.

3. 코드 일관성

   모든 주요 상태를 STATE.속성명 형태로 접근하여
   상태 조회 및 변경 방식을 통일하였습니다.

4. 유지보수 및 확장성

   새로운 기능이나 상태가 추가되더라도
   중앙 객체를 확장하여 관리할 수 있습니다.

5. 불필요한 재렌더링 방지

   프로젝트 필터링에서는 기존 선택 상태와
   새로운 선택 상태를 비교하고,
   동일한 상태라면 렌더링을 생략합니다.

<br>

#### 기존 상태 관리 방식과 비교

| 비교 항목 | 분산 상태 변수 | 중앙 STATE 객체 |
| --- | --- | --- |
| 상태 저장 | 개별 변수 | 하나의 객체 |
| 상태 접근 | 변수별 접근 | STATE.속성명 |
| 디버깅 | 개별 상태 확인 | 객체 단위 확인 |
| 유지보수 | 여러 선언부 관리 | 중앙 관리 |
| 렌더링 | 개별 상태 기반 | 중앙 상태 기반 |

<br>

#### 상태 관리 리팩토링 과정

1. 중앙 STATE 객체 선언
2. 다크 모드 상태 통합
3. 모바일 메뉴 및 스크롤 상태 통합
4. GitHub API 데이터 및 요청 상태 통합
5. 프로젝트 필터링 상태 통합
6. 기존 분산 상태 변수 제거
7. 기존 기능의 정상 작동 여부 확인

외부 상태 관리 라이브러리를 사용하지 않고
Vanilla JavaScript 객체를 활용하여 구현하였습니다.

<br><br>

## 5. 반응형 디자인

Mobile First 방식으로 웹사이트를 구현했습니다.

| Device | Breakpoint | Skills Layout |
| --- | --- | --- |
| Mobile | 768px 미만 | 1 Column |
| Tablet | 768px 이상 ~ 1024px 미만 | 2 Columns |
| Desktop | 1024px 이상 | 4 Columns |

<br>

### 테스트 화면 크기

- Mobile: 375 × 812px
- Tablet: 768 × 1024px
- Desktop: 1440 × 900px

CSS Flexbox와 Grid를 활용하여 화면 크기에 따라
콘텐츠가 유연하게 배치되도록 설계했습니다.

<br>

### Mobile First 설계 방식 및 선택 근거

**핵심 개념도**

```mermaid
flowchart LR
    A["Mobile<br/>기본 CSS · 1열"] --> B["Tablet<br/>768px 이상 · 2열"]
    B --> C["Desktop<br/>1024px 이상 · 4열"]
```

<br>

#### Mobile First의 개념

Mobile First는 모바일 환경을 기준으로 기본 스타일을 설계한 후,
화면 크기가 증가함에 따라 필요한 레이아웃과 스타일을
점진적으로 확장하는 반응형 웹 디자인 방식입니다.

본 프로젝트에서는 모바일 화면에 필요한 기본 CSS를 먼저 정의하고,
min-width 미디어쿼리를 활용하여 태블릿과 데스크톱 환경으로
레이아웃을 확장하였습니다.

<br>

#### Mobile First 선택 이유

1. 모바일 사용자 경험 우선

   스마트폰과 같이 화면이 작은 기기에서도 핵심 콘텐츠와 기능을
   불편함 없이 이용할 수 있도록 설계하기 위해 선택하였습니다.

2. 성능 최적화에 유리한 설계

   모바일 환경에 필요한 핵심 콘텐츠와 스타일을 우선 설계하여
   불필요하게 복잡한 레이아웃을 줄일 수 있습니다.

   다만 Mobile First 자체가 다운로드 용량이나 로딩 속도의
   자동 개선을 보장하는 것은 아닙니다.

3. CSS 구조의 단순화

   모바일 기본 스타일을 정의하고 화면 크기에 따라
   필요한 스타일만 추가하는 방식으로 CSS의 중복과
   불필요한 스타일 재정의를 줄일 수 있습니다.

4. 점진적 향상(Progressive Enhancement)

   작은 화면에서 핵심 기능을 먼저 확보한 후,
   넓은 화면에서 추가적인 공간과 레이아웃을 활용할 수 있습니다.

5. 유지보수 및 확장성

   기본 스타일과 화면별 확장 스타일이 구분되므로
   새로운 화면 크기에 대응하거나 디자인을 수정하기 쉽습니다.

<br>

#### Breakpoint 설정 근거

| 구분 | 화면 너비 | 설계 근거 |
| --- | --- | --- |
| Mobile | 768px 미만 | 제한된 화면 공간에서 세로 배치와 핵심 기능 우선 제공 |
| Tablet | 768px 이상 | 넓어진 화면을 활용하여 2열 배치 및 가로 메뉴 적용 |
| Desktop | 1024px 이상 | 충분한 화면 공간을 활용하여 4열 기술 카드 및 넓은 레이아웃 제공 |

768px과 1024px은 특정 기기 모델에 종속되지 않고,
콘텐츠 배치에 필요한 공간을 확보하기 위한 기준으로 설정하였습니다.

<br>

#### Mobile First와 Desktop First 비교

| 비교 항목 | Mobile First | Desktop First |
| --- | --- | --- |
| 기본 설계 대상 | 모바일 | 데스크톱 |
| 주요 미디어쿼리 | min-width | max-width |
| 설계 방향 | 작은 화면에서 큰 화면으로 확장 | 큰 화면에서 작은 화면으로 축소 |
| 콘텐츠 구성 | 핵심 콘텐츠 우선 | 전체 콘텐츠 구성 후 조정 |
| 본 프로젝트 적용 | 채택 | 주된 설계 방식으로 채택하지 않음 |

<br>

#### 최종 설계 판단

본 프로젝트는 다양한 화면 크기에서 접근할 수 있는
개인 포트폴리오 웹사이트이므로 Mobile First 방식을 선택하였습니다.

모바일 환경에서 핵심 콘텐츠와 기능을 우선 확보하고,
태블릿과 데스크톱에서는 화면 공간에 따라 레이아웃을 확장하여
사용자 경험과 코드 유지보수성을 함께 고려하였습니다.

<br>

### Flexbox와 CSS Grid의 비교 및 선택 근거

**핵심 개념도**

```mermaid
flowchart TB
    subgraph F["Flexbox · 한 축 중심"]
        direction LR
        F1["로고"] --- F2["메뉴"] --- F3["버튼"]
    end
    subgraph G["CSS Grid · 행과 열"]
        direction TB
        G1["카드 1"] --- G2["카드 2"]
        G3["카드 3"] --- G4["카드 4"]
        G1 --- G3
        G2 --- G4
    end
```

Flexbox와 CSS Grid는 모두 CSS 레이아웃을 구성하는 기술이지만,
배치 방식과 적용 목적에 차이가 있습니다.

| 비교 항목 | Flexbox | CSS Grid |
| --- | --- | --- |
| 레이아웃 차원 | 1차원 | 2차원 |
| 배치 기준 | 주축과 교차축 | 행과 열 |
| 설계 방식 | 콘텐츠 중심 | 레이아웃 중심 |
| 주요 장점 | 유연한 정렬과 간격 조절 | 일관된 행과 열 구성 |
| 프로젝트 적용 | Navigation, Hero, About | Skills, Projects |

<br>

#### Flexbox 선택 이유

Flexbox는 행 또는 열의 한 방향을 중심으로 요소를 배치하는
1차원 레이아웃 방식입니다.

콘텐츠의 크기와 사용 가능한 공간에 따라 요소의 크기,
정렬 및 간격을 유연하게 조절할 수 있습니다.

본 프로젝트에서는 다음 영역에 Flexbox를 적용하였습니다.

- Navigation: 로고와 메뉴의 수평 정렬
- Hero: 소개 문구와 버튼의 중앙 정렬
- About: 프로필 이미지와 소개글의 배치
- Project Filters: 언어별 필터 버튼의 정렬 및 줄바꿈
- Footer: 하단 콘텐츠 및 외부 링크 정렬

이러한 영역은 요소 간 정렬과 한 방향의 배치가 중요하므로
CSS Grid보다 Flexbox가 적합하다고 판단하였습니다.

<br>

#### CSS Grid 선택 이유

CSS Grid는 행과 열을 동시에 제어할 수 있는
2차원 레이아웃 방식입니다.

여러 카드의 크기와 간격을 일관되게 유지하고,
화면 크기에 따라 열의 개수를 효율적으로 변경할 수 있습니다.

본 프로젝트에서는 다음 영역에 CSS Grid를 적용하였습니다.

- Skills: 모바일 1열, 태블릿 2열, 데스크톱 4열 구성
- Projects: 화면 너비에 따른 프로젝트 카드 자동 배치

Projects 영역에서는 auto-fit과 minmax()를 활용하여
사용 가능한 화면 공간에 따라 카드 개수와 너비가
자동으로 조절되도록 구현하였습니다.

<br>

#### 최종 설계 판단

단일 방향의 정렬과 콘텐츠 중심의 유연한 배치에는
Flexbox를 선택하였습니다.

반면 행과 열의 일관성이 중요하고 여러 카드가 반복되는
영역에는 CSS Grid를 선택하였습니다.

두 레이아웃 기술을 목적에 맞게 조합하여 반응형 디자인,
코드 가독성 및 유지보수성을 확보하였습니다.

<br><br>

## 6. 프로젝트 구조

```text
basic-1-1/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
│   └── profile.png
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
└── README.md
```

| 파일 | 역할 |
| --- | --- |
| index.html | 웹사이트 구조 및 콘텐츠 |
| css/styles.css | 디자인, 반응형 레이아웃 및 테마 |
| js/app.js | 인터랙션, 유효성 검사 및 API 연동 |
| images/profile.png | 프로필 이미지 및 파비콘 |
| README.md | 프로젝트 설명서 |

<br>

### 파일명 및 구조

과제 요구사항에 맞추어 CSS 파일은 `css/styles.css`,
JavaScript 파일은 `js/app.js`로 구성하였습니다.

HTML, CSS, JavaScript를 각각 분리하여
코드의 가독성과 유지보수성을 확보하였습니다.

<br><br>

## 7. 실행 방법

1. GitHub에서 프로젝트 저장소를 다운로드하거나 Clone합니다.
2. Visual Studio Code에서 프로젝트 폴더를 엽니다.
3. Live Server 확장 프로그램을 설치합니다.
4. index.html 파일을 Live Server로 실행합니다.
5. 브라우저에서 웹사이트를 확인합니다.

기본 Live Server 실행 주소:

`http://127.0.0.1:5500/index.html`

별도의 패키지 설치나 빌드 과정이 필요하지 않습니다.

GitHub 프로젝트 데이터를 조회하려면 인터넷 연결이 필요합니다.

<br><br>

## 8. 실행 화면

<br>

### Desktop

1440 × 900px 데스크톱 화면

![Desktop Screenshot](screenshots/desktop.png)

<br>

### Mobile

375 × 812px 모바일 화면

<img src="screenshots/mobile.png" alt="Mobile Screenshot" width="375">

<br>

### Dark Mode

1440 × 900px 다크 모드 화면

![Dark Mode Screenshot](screenshots/dark-mode.png)

<br><br>

## 9. 개발 과정 및 학습 내용

이번 프로젝트를 통해 HTML, CSS, JavaScript가
서로 연결되어 하나의 웹사이트를 구성하는 과정을 학습했습니다.

특히 다음과 같은 내용을 중점적으로 학습했습니다.

- 시맨틱 HTML 구조 설계
- CSS 변수 기반 디자인 시스템
- Mobile First 반응형 디자인
- Flexbox 및 Grid 레이아웃
- JavaScript DOM 조작
- 이벤트 처리 및 상태 관리
- Promise 및 async / await
- REST API 요청 및 응답 처리
- 예외 상황에 대한 오류 처리
- Git을 활용한 단계별 버전 관리

개발 과정에서 발생한 JavaScript 문법 오류를
브라우저 개발자 도구를 활용하여 확인하고 해결했습니다.

또한 오프라인 환경을 설정하여 API 오류 처리와
네트워크 복구 후 재시도 기능을 테스트했습니다.

<br>

### 보너스 기능을 통한 추가 학습

- Set과 Spread Operator를 활용한 데이터 처리
- filter()를 활용한 배열 필터링
- 동적 버튼 생성 및 상태 관리
- setTimeout()을 활용한 타이핑 애니메이션
- CSS Keyframes 애니메이션
- matchMedia()를 활용한 시스템 설정 감지
- 사용자 설정과 시스템 설정의 우선순위 관리
- 기존 기능을 유지하면서 새로운 기능을 추가하는 방법

<br><br>

## 10. 향후 개선 방향

- 프로젝트 검색 및 정렬 기능
- GitHub API 페이지네이션
- 실제 문의 메시지 전송 기능
- 시스템 테마 설정 초기화 기능
- 웹사이트 다국어 지원
- 간호학 및 디지털 헬스케어 관련 프로젝트 추가

<br><br>

## 11. 개발자

**YongYong (용용)**

- Nursing
- Artificial Intelligence
- Software Development
- Mental Health
- Digital Healthcare

GitHub: https://github.com/yongstyongst

<br><br>

## 12. 프로젝트 정보

- Program: CODYSSEY AI/SW Basic
- Mission: Basic 1-1
- Project: Personal Portfolio Website
- Developer: YongYong
- Year: 2026

© 2026 YongYong. All rights reserved.

Built with HTML, CSS & JavaScript.
