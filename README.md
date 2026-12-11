
# YONGYONG Portfolio Website

> Nursing × AI × Software

CODYSSEY AI/SW Basic 1-1 개인 포트폴리오 웹사이트 프로젝트

---

## 1. 프로젝트 소개

간호학과 인공지능(AI), 소프트웨어 개발을 연결하는
개인 포트폴리오 웹사이트입니다.

HTML, CSS, JavaScript의 기본 개념을 학습하고,
이를 활용하여 반응형 웹사이트를 직접 설계하고 구현했습니다.

별도의 프레임워크나 JavaScript 라이브러리 없이
Vanilla JavaScript를 활용하여 웹사이트의 구조,
디자인 및 인터랙션 기능을 개발했습니다.

### 개발 목적

- HTML5 시맨틱 웹 구조 이해
- CSS 디자인 및 반응형 레이아웃 구현
- JavaScript DOM 조작 및 이벤트 처리 학습
- REST API 및 비동기 프로그래밍 이해
- Git과 GitHub를 활용한 버전 관리
- GitHub Pages를 활용한 정적 웹사이트 배포

---

## 2. 배포 주소

- Live Demo: https://yongstyongst.github.io/basic-1-1/
- Repository: https://github.com/yongstyongst/basic-1-1
- GitHub Profile: https://github.com/yongstyongst

GitHub Pages를 활용하여 배포하였으며,
별도의 프로그램 설치 없이 웹 브라우저에서 접속할 수 있습니다.

---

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

---

## 4. 주요 기능

### 4.1 반응형 네비게이션

- 모바일 햄버거 메뉴
- 메뉴 열기 및 닫기
- 메뉴 클릭 시 해당 섹션 이동
- ESC 키를 활용한 메뉴 닫기
- 화면 크기에 따른 네비게이션 변경

### 4.2 다크 모드

- 라이트 모드 및 다크 모드 전환
- CSS 변수를 활용한 테마 관리
- localStorage를 활용한 사용자 설정 저장
- 페이지 새로고침 이후에도 테마 유지

### 4.3 스크롤 인터랙션

- 부드러운 스크롤 이동
- 60px 이상 스크롤 시 헤더 스타일 변경
- 300px 이상 스크롤 시 상단 이동 버튼 표시
- IntersectionObserver를 활용한 등장 애니메이션
- IntersectionObserver threshold: 0.2
- 모션 감소 설정 지원

### 4.4 GitHub API 연동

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

### 4.5 API 상태 관리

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

### 4.6 Contact 폼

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

### 4.7 웹 접근성

- HTML5 시맨틱 태그
- 이미지 alt 속성
- aria-label 및 aria-expanded
- aria-live를 활용한 상태 안내
- label과 input 연결
- 키보드 포커스 스타일
- prefers-reduced-motion 지원

### 4.8 보너스 기능 (Bonus Features)

#### 프로젝트 언어별 필터링

- GitHub API 데이터를 기반으로 언어 목록 자동 생성
- Set을 활용한 중복 언어 제거
- filter()를 활용한 프로젝트 필터링
- 선택된 필터 버튼 강조
- 필터링된 프로젝트 개수 실시간 표시
- 모바일 반응형 및 다크 모드 지원
- aria-pressed를 활용한 키보드 접근성 지원

#### Hero 타이핑 애니메이션

- 영문 소개 문구 타이핑 효과
- setTimeout()을 활용한 순차적 문자 출력
- 글자당 100ms 타이핑 간격
- CSS Keyframes를 활용한 커서 애니메이션
- 타이핑 완료 후 커서 자동 제거
- prefers-reduced-motion 접근성 설정 지원

#### 시스템 테마 자동 감지

- prefers-color-scheme을 활용한 시스템 테마 감지
- matchMedia()를 활용한 미디어 조건 확인
- 시스템 테마 변경 실시간 반영
- localStorage 사용자 설정 우선 적용
- 저장된 테마가 없는 경우 시스템 테마 적용

---

## 5. 반응형 디자인

Mobile First 방식으로 웹사이트를 구현했습니다.

| Device | Breakpoint | Skills Layout |
| --- | --- | --- |
| Mobile | 768px 미만 | 1 Column |
| Tablet | 768px 이상 ~ 1024px 미만 | 2 Columns |
| Desktop | 1024px 이상 | 4 Columns |

### 테스트 화면 크기

- Mobile: 375 × 812px
- Tablet: 768 × 1024px
- Desktop: 1440 × 900px

CSS Flexbox와 Grid를 활용하여 화면 크기에 따라
콘텐츠가 유연하게 배치되도록 설계했습니다.

---

## 6. 프로젝트 구조

```text
basic-1-1/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── images/
│   └── profile.png
│
└── README.md
```

| 파일 | 역할 |
| --- | --- |
| index.html | 웹사이트 구조 및 콘텐츠 |
| css/style.css | 디자인, 반응형 레이아웃 및 테마 |
| js/main.js | 인터랙션, 유효성 검사 및 API 연동 |
| images/profile.png | 프로필 이미지 및 파비콘 |
| README.md | 프로젝트 설명서 |

---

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

---

## 8. 실행 화면

### Desktop

1440 × 900px 데스크톱 화면

![Desktop Screenshot](screenshots/desktop.png)

### Mobile

375 × 812px 모바일 화면

<img src="screenshots/mobile.png" alt="Mobile Screenshot" width="375">

### Dark Mode

1440 × 900px 다크 모드 화면

![Dark Mode Screenshot](screenshots/dark-mode.png)

---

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


### 보너스 기능을 통한 추가 학습

- Set과 Spread Operator를 활용한 데이터 처리
- filter()를 활용한 배열 필터링
- 동적 버튼 생성 및 상태 관리
- setTimeout()을 활용한 타이핑 애니메이션
- CSS Keyframes 애니메이션
- matchMedia()를 활용한 시스템 설정 감지
- 사용자 설정과 시스템 설정의 우선순위 관리
- 기존 기능을 유지하면서 새로운 기능을 추가하는 방법


---


## 10. 향후 개선 방향

- 프로젝트 검색 및 정렬 기능
- GitHub API 페이지네이션
- 실제 문의 메시지 전송 기능
- 시스템 테마 설정 초기화 기능
- 웹사이트 다국어 지원
- 간호학 및 디지털 헬스케어 관련 프로젝트 추가


---

## 11. 개발자

**YongYong (용용)**

- Nursing
- Artificial Intelligence
- Software Development
- Mental Health
- Digital Healthcare

GitHub: https://github.com/yongstyongst

---

## 12. 프로젝트 정보

- Program: CODYSSEY AI/SW Basic
- Mission: Basic 1-1
- Project: Personal Portfolio Website
- Developer: YongYong
- Year: 2026

© 2026 YongYong. All rights reserved.

Built with HTML, CSS & JavaScript.
