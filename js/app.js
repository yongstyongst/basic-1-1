
/* ========================================
   YONGYONG Portfolio
   JavaScript Main File

   HTML5 / CSS3 / JavaScript ES6
======================================== */

"use strict";


/* ========================================
   01. Configuration
======================================== */

const username = "YongYong";
const githubUsername = "yongstyongst";

const githubApiUrl =
    `https://api.github.com/users/${githubUsername}/repos`;

const portfolioTitle = "Nursing × AI × Software";


/* ========================================
   02. State Variables
======================================== */

/* ========================================
   Centralized State Management
   중앙 집중식 상태 관리
======================================== */

const STATE = {

    // 테마 상태
    isDarkMode: false,

    // 모바일 메뉴 상태
    isMenuOpen: false,

    // 스크롤 위치
    scrollPosition: 0,

    // GitHub API 원본 데이터
    repositories: [],

    // 가공된 프로젝트 데이터
    projects: [],

    // 프로젝트 언어 필터
    selectedLanguage: "All",

    // API 요청 상태
    projectState: "idle",

    // API 오류 메시지
    projectError: "",

    // API 재요청 가능 시간
    retryAvailableAt: 0

};

/* 웹사이트 인터랙션 상태 */


/* GitHub 프로젝트 상태 */


// 현재 선택된 프로젝트 언어



/* ========================================
   03. DOM Elements
======================================== */

/* HTML 최상위 요소 */
const htmlElement = document.documentElement;

/* Header 및 Navigation */
const header = document.querySelector("#header");
const navMenu = document.querySelector("#nav-menu");
const menuToggle = document.querySelector("#menu-toggle");
const themeToggle = document.querySelector("#theme-toggle");

const navLinks = document.querySelectorAll(".nav-menu a");

/* Hero */
const heroTitle = document.querySelector(".hero h1");

/* Skills */
const skillCards = document.querySelectorAll(".skill-card");

/* Projects */
const projectsGrid = document.querySelector("#projects-grid");

// 프로젝트 언어별 필터 영역
const projectFilters = document.querySelector("#project-filters");

const projectsStatus = document.querySelector("#projects-status");

/* Contact */
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

/* 스크롤 탑 버튼 */
const scrollTopButton = document.querySelector("#scroll-top");

/* 전체 섹션 */
const sections = document.querySelectorAll("main section");



/* ========================================
   05. Initialization
======================================== */

console.log("YONGYONG Portfolio initialized");

/* ========================================
   06. Mobile Navigation
======================================== */

/* 메뉴 상태를 화면에 반영 */
const renderMenu = () => {

    navMenu.classList.toggle(
        "active",
        STATE.isMenuOpen
    );

    menuToggle.textContent =
        STATE.isMenuOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(STATE.isMenuOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        STATE.isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};


/* 메뉴 열기 및 닫기 */
const toggleMenu = () => {

    STATE.isMenuOpen = !STATE.isMenuOpen;

    renderMenu();

};


/* 메뉴 닫기 */
const closeMenu = () => {

    STATE.isMenuOpen = false;

    renderMenu();

};


/* 햄버거 버튼 클릭 */
menuToggle.addEventListener("click", toggleMenu);


/* 네비게이션 링크 클릭 */
navLinks.forEach((link) => {

    link.addEventListener("click", closeMenu);

});


/* ESC 키 입력 */
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && STATE.isMenuOpen) {

        closeMenu();

        menuToggle.focus();

    }

});


/* 데스크톱 화면 전환 */
window.addEventListener("resize", () => {

    if (window.innerWidth >= 768) {

        closeMenu();

    }

});


/* 메뉴 초기 상태 적용 */
renderMenu();


/* ========================================
   07. Dark Mode
======================================== */

/* 테마 저장 키 */
const themeStorageKey = "theme";

// 시스템 다크 모드 설정 감지
const systemThemeQuery = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


// 시스템 테마 확인
const getSystemTheme = () => {

    return systemThemeQuery.matches
        ? "dark"
        : "light";

};

/* 테마 상태를 화면에 반영 */
const renderTheme = () => {

    htmlElement.setAttribute(
        "data-theme",
        STATE.isDarkMode ? "dark" : "light"
    );

    themeToggle.textContent =
        STATE.isDarkMode ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        STATE.isDarkMode
            ? "라이트 모드로 전환"
            : "다크 모드로 전환"
    );

};


/* 테마 설정 저장 */
const saveTheme = () => {

    try {

        localStorage.setItem(
            themeStorageKey,
            STATE.isDarkMode ? "dark" : "light"
        );

    } catch (error) {

        console.warn("테마 설정 저장 실패:", error);

    }

};


// 저장된 테마 또는 시스템 테마 불러오기
const loadTheme = () => {

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem(themeStorageKey);

    } catch (error) {

        console.warn("Failed to load saved theme.", error);

    }

    // 사용자가 저장한 테마 우선 적용
    if (savedTheme === "dark" || savedTheme === "light") {

        STATE.isDarkMode = savedTheme === "dark";

        console.log("Theme source: localStorage");

    } else {

        // 저장된 테마가 없다면 시스템 테마 적용
        STATE.isDarkMode = getSystemTheme() === "dark";

        console.log("Theme source: System");

    }

};


/* 테마 전환 */
const toggleTheme = () => {

    STATE.isDarkMode = !STATE.isDarkMode;

    renderTheme();

    saveTheme();

};


/* 다크 모드 버튼 클릭 이벤트 */
themeToggle.addEventListener("click", toggleTheme);


/* 저장된 테마 복원 및 초기 화면 적용 */
loadTheme();

renderTheme();

/* ========================================
   08. Smooth Scroll
======================================== */

/* 페이지 내부 이동 링크 선택 */
const anchorLinks =
    document.querySelectorAll('a[href^="#"]');


/* 해당 섹션으로 이동 */
const scrollToSection = (targetSection) => {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    targetSection.scrollIntoView({

        behavior: prefersReducedMotion
            ? "instant"
            : "smooth",

        block: "start"

    });

};


/* 내부 링크 클릭 이벤트 */
anchorLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        /* 링크의 이동 대상 확인 */
        const targetId = link.getAttribute("href");

        /* 유효하지 않은 링크 제외 */
        if (!targetId || targetId === "#") {

            return;

        }

        /* 이동할 HTML 요소 선택 */
        const targetSection =
            document.getElementById(targetId.slice(1));

        /* 대상 요소가 존재하지 않으면 종료 */
        if (!targetSection) {

            return;

        }

        /* 기본 링크 이동 동작 방지 */
        event.preventDefault();

        /* 모바일 메뉴 닫기 */
        closeMenu();

        /* 해당 섹션으로 이동 */
        scrollToSection(targetSection);

        /* 브라우저 주소에 이동 위치 반영 */
        if (window.location.hash !== targetId) {

            window.history.pushState(
                null,
                "",
                targetId
            );

        }

    });

});


/* ========================================
   09. Scroll Effects
======================================== */

/* 스크롤 기준값 */
const headerScrollThreshold = 60;

const scrollTopThreshold = 300;


/* Header 상태를 화면에 반영 */
const renderHeader = () => {

    header.classList.toggle(
        "scrolled",
        STATE.scrollPosition >= headerScrollThreshold
    );

};


/* 맨 위로 이동 버튼 표시 및 숨김 */
const renderScrollTop = () => {

    scrollTopButton.classList.toggle(
        "active",
        STATE.scrollPosition >= scrollTopThreshold
    );

};


/* 현재 스크롤 위치 확인 */
const handleScroll = () => {

    STATE.scrollPosition = window.scrollY;

    renderHeader();

    renderScrollTop();

};


/* 스크롤 이벤트 등록 */
window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);


/* 페이지 맨 위로 이동 */
const scrollToTop = () => {

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    window.scrollTo({

        top: 0,

        behavior: prefersReducedMotion
            ? "instant"
            : "smooth"

    });

};


/* 맨 위로 이동 버튼 클릭 이벤트 */
scrollTopButton.addEventListener(
    "click",
    scrollToTop
);


/* 초기 스크롤 상태 적용 */
handleScroll();



/* ========================================
   10. Scroll Reveal Animation
======================================== */

/* 화면 등장 효과를 적용할 요소 */
const revealElements = document.querySelectorAll(
    "#about .section-title, " +
    ".about-content, " +
    "#skills .section-title, " +
    ".skill-card, " +
    "#STATE.projects .section-title, " +
    "#contact .section-title, " +
    ".contact-form"
);


/* IntersectionObserver 초기화 */
const initScrollReveal = () => {

    /* 모션 감소 설정 확인 */
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* 미지원 브라우저 또는 모션 감소 설정 */
    if (
        !("IntersectionObserver" in window) ||
        prefersReducedMotion
    ) {

        return;

    }


    /* 요소의 화면 진입 감지 */
    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.2
                ) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            root: null,
            rootMargin: "0px",
            threshold: 0.2
        }
    );


    /* 관찰 대상 등록 */
    revealElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });

};


/* 등장 애니메이션 초기화 */
initScrollReveal();



/* ========================================
   11. Contact Form Validation
======================================== */

/* 이메일 정규표현식 */
const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* Contact 폼 입력값 가져오기 */
const getFormValues = () => {

    return {

        name: nameInput.value.trim(),

        email: emailInput.value.trim(),

        message: messageInput.value.trim()

    };

};


/* 이메일 형식 검사 */
const isValidEmail = (email) => {

    return emailPattern.test(email);

};


/* Contact 폼 유효성 검사 */
const validateForm = (formValues) => {

    const errors = {};


    /* 이름 검사 */
    if (!formValues.name) {

        errors.name = "이름을 입력해 주세요.";

    }


    /* 이메일 검사 */
    if (!formValues.email) {

        errors.email = "이메일을 입력해 주세요.";

    } else if (!isValidEmail(formValues.email)) {

        errors.email =
            "올바른 이메일 주소를 입력해 주세요.";

    }


    /* 문의 내용 검사 */
    if (!formValues.message) {

        errors.message = "문의 내용을 입력해 주세요.";

    }


    return errors;

};


/* 개별 입력창 오류 표시 */
const showFieldError = (
    inputElement,
    errorElement,
    errorMessage
) => {

    inputElement.classList.add("invalid");

    inputElement.setAttribute(
        "aria-invalid",
        "true"
    );

    errorElement.textContent = errorMessage;

};


/* 개별 입력창 오류 제거 */
const clearFieldError = (
    inputElement,
    errorElement
) => {

    inputElement.classList.remove("invalid");

    inputElement.removeAttribute("aria-invalid");

    errorElement.textContent = "";

};


/* 전체 오류 초기화 */
const clearFormErrors = () => {

    clearFieldError(nameInput, nameError);

    clearFieldError(emailInput, emailError);

    clearFieldError(messageInput, messageError);

    formStatus.textContent = "";

    formStatus.classList.remove(
        "success",
        "error"
    );

};


/* 전체 오류 화면 표시 */
const renderFormErrors = (errors) => {

    if (errors.name) {

        showFieldError(
            nameInput,
            nameError,
            errors.name
        );

    }


    if (errors.email) {

        showFieldError(
            emailInput,
            emailError,
            errors.email
        );

    }


    if (errors.message) {

        showFieldError(
            messageInput,
            messageError,
            errors.message
        );

    }

};


/* 첫 번째 오류 입력창으로 이동 */
const focusFirstError = (errors) => {

    if (errors.name) {

        nameInput.focus();

    } else if (errors.email) {

        emailInput.focus();

    } else if (errors.message) {

        messageInput.focus();

    }

};


/* Contact 폼 제출 처리 */
const handleContactSubmit = (event) => {

    /* 브라우저 기본 제출 동작 방지 */
    event.preventDefault();


    /* 기존 오류 초기화 */
    clearFormErrors();


    /* 현재 입력값 가져오기 */
    const formValues = getFormValues();


    /* 폼 유효성 검사 */
    const errors = validateForm(formValues);


    /* 오류 존재 여부 확인 */
    if (Object.keys(errors).length > 0) {

        renderFormErrors(errors);

        formStatus.textContent =
            "입력 내용을 다시 확인해 주세요.";

        formStatus.classList.add("error");

        focusFirstError(errors);

        return;

}

       

/* 검사 통과 */
contactForm.reset();

/* 입력창 오류 초기화 */
clearFormErrors();

/* 성공 메시지 표시 */
formStatus.textContent =
    "입력값 검사가 완료되었습니다. " +
    "현재 데모에서는 실제 메시지가 전송되지 않습니다.";

formStatus.classList.add("success");


};


/* Contact 폼 제출 이벤트 등록 */
contactForm.addEventListener(
    "submit",
    handleContactSubmit
);

/* ========================================
   12. Real-time Form Validation
======================================== */

/* 개별 입력창 실시간 검사 */
const validateField = (
    fieldName,
    inputElement,
    errorElement
) => {

/* 새로운 입력이 시작되면 이전 성공 메시지 제거 */
if (formStatus.classList.contains("success")) {

    formStatus.textContent = "";

    formStatus.classList.remove("success");

}

    /* 현재 입력값 가져오기 */
    const formValues = getFormValues();


    /* 전체 입력값 검사 */
    const errors = validateForm(formValues);


    /* 현재 입력창의 오류 확인 */
    if (errors[fieldName]) {

        showFieldError(
            inputElement,
            errorElement,
            errors[fieldName]
        );

    } else {

        clearFieldError(
            inputElement,
            errorElement
        );

    }


    /* 모든 입력값이 정상이라면
       기존 폼 오류 메시지 제거 */
    if (Object.keys(errors).length === 0) {

        formStatus.textContent = "";

        formStatus.classList.remove("error");

    }

};


/* 이름 실시간 검사 */
nameInput.addEventListener("input", () => {

    validateField(
        "name",
        nameInput,
        nameError
    );

});


/* 이메일 실시간 검사 */
emailInput.addEventListener("input", () => {

    validateField(
        "email",
        emailInput,
        emailError
    );

});


/* 문의 내용 실시간 검사 */
messageInput.addEventListener("input", () => {

    validateField(
        "message",
        messageInput,
        messageError
    );

});





/* ========================================
   13. GitHub Repository API
======================================== */

/* 프로젝트 데이터 가공 */
const transformRepositories = (repositoryList) => {

    return repositoryList.map((repository) => {

        /* 구조 분해 할당 */
        const {

            id,
            name,
            description,
            language,
            stargazers_count: stars,
            html_url: url

        } = repository;


        /* 새로운 프로젝트 객체 반환 */
        return {

            id,

            name,

            description:
                description || "프로젝트 설명이 없습니다.",

            language:
                language || "언어 미지정",

            stars,

            url

        };

    });

};


/* GitHub API 오류 메시지 처리 */
const getApiErrorMessage = (response) => {

    const status = response.status;


    /* 접근 제한 및 요청 제한 */
    if (status === 403 || status === 429) {

        const remaining =
            response.headers.get("x-ratelimit-remaining");

        const reset =
            Number(response.headers.get("x-ratelimit-reset"));

        const retryAfter =
            Number(response.headers.get("retry-after"));


        /* 최소 60초 동안 재요청 제한 */
        STATE.retryAvailableAt = Math.max(
            Date.now() + 60000,
            remaining === "0" ? reset * 1000 : 0,
            Date.now() + retryAfter * 1000
        );


        return "GitHub API 접근 또는 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.";

    }


    /* 사용자 또는 주소 오류 */
    if (status === 404) {

        return "GitHub 사용자 또는 요청 주소를 확인해 주세요.";

    }


    /* 서버 오류 */
    if (status >= 500) {

        return "GitHub 서버에 일시적인 오류가 발생했습니다.";

    }


    /* 기타 HTTP 오류 */
    return `GitHub API 요청 실패 (HTTP ${status})`;

};

/* GitHub 저장소 데이터 가져오기 */
const fetchRepositories = async () => {

    /* API 요청 초기 상태 */
    STATE.projectstate = "loading";

    STATE.projectError = "";

    STATE.repositories = [];

    STATE.projects = [];


    try {

        console.log("GitHub API 요청 시작");


        /* GitHub API 요청 */
        const response = await fetch(githubApiUrl);


        /* HTTP 상태 코드 확인 */
        console.log(
            "HTTP Status:",
            response.status
        );


        /* HTTP 오류 검사 */
        if (!response.ok) {

            throw new Error(
                getApiErrorMessage(response)
            );

        }


        /* JSON 데이터 변환 */
        const data = await response.json();


        /* 배열 데이터 확인 */
        if (!Array.isArray(data)) {

            throw new Error(
                "올바른 저장소 데이터가 아닙니다."
            );

        }


        /* 원본 저장소 데이터 저장 */
        STATE.repositories = data;


        /* 프로젝트 데이터 가공 */
        STATE.projects = transformRepositories(STATE.repositories);


        /* 프로젝트 존재 여부 확인 */
        if (getFilteredProjects().length === 0) {

            STATE.projectstate = "empty";

        } else {

            STATE.projectstate = "success";

        }


        /* 원본 데이터 확인 */
        console.log(
            "GitHub 원본 데이터:",
            STATE.repositories
        );


        /* 가공된 데이터 확인 */
        console.log(
            "가공된 프로젝트 데이터:",
            STATE.projects
        );


        /* 프로젝트 개수 확인 */
        console.log(
            "프로젝트 개수:",
            STATE.projects.length
        );


        /* 표 형태로 출력 */
        console.table(STATE.projects);


    } catch (error) {

        STATE.projectstate = "error";

        STATE.projectError = error.message;

        STATE.repositories = [];

        STATE.projects = [];


        console.error(
            "GitHub API 요청 실패:",
            STATE.projectError
        );


    } finally {

        console.log(
            "Project State:",
            STATE.projectstate
        );

        console.log(
            "Project Error:",
            STATE.projectError
        );

        console.log(
            "GitHub API 요청 처리 종료"
        );

    }

};



/* ========================================
   14. Dynamic Project Rendering
======================================== */

/* 개별 프로젝트 카드 생성 */
const createProjectCard = (project) => {

    /* 구조 분해 할당 */
    const {
        name,
        description,
        language,
        stars,
        url
    } = project;


    /* 프로젝트 카드 생성 */
    const card = document.createElement("article");

    card.classList.add("project-card");


    /* 프로젝트 제목 */
    const title = document.createElement("h3");

    title.textContent = name;


    /* 프로젝트 설명 */
    const descriptionElement =
        document.createElement("p");

    descriptionElement.classList.add(
        "project-description"
    );

    descriptionElement.textContent = description;


    /* 프로젝트 메타 정보 */
    const meta = document.createElement("div");

    meta.classList.add("project-meta");


    /* 프로그래밍 언어 */
    const languageElement =
        document.createElement("span");

    languageElement.classList.add(
        "project-language"
    );

    languageElement.textContent = language;


    /* GitHub Star 개수 */
    const starsElement =
        document.createElement("span");

    starsElement.classList.add("project-stars");

    starsElement.textContent = `★ ${stars}`;


    /* GitHub 저장소 링크 */
    const link = document.createElement("a");

    link.classList.add("project-link");

    link.href = url;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.textContent = "View on GitHub ↗";


    /* 메타 정보 조립 */
    meta.appendChild(languageElement);

    meta.appendChild(starsElement);


    /* 프로젝트 카드 조립 */
    card.appendChild(title);

    card.appendChild(descriptionElement);

    card.appendChild(meta);

    card.appendChild(link);


    /* 완성된 프로젝트 카드 반환 */
    return card;

};

/* ========================================
   BONUS 01. Project Language Filters
======================================== */

// 프로젝트 언어 목록 추출
const getProjectLanguages = () => {

    const languages = STATE.projects.map(
        (project) => project.language
    );

    return ["All", ...new Set(languages)];

};


// 필터 버튼 동적 생성
// 필터 버튼 동적 생성
const renderProjectFilters = () => {

    projectFilters.innerHTML = "";

    if (STATE.projectstate !== "success") {
        return;
    }

    const languages = getProjectLanguages();

    if (!languages.includes(STATE.selectedLanguage)) {
        STATE.selectedLanguage = "All";
    }

    languages.forEach((language) => {

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("filter-button");

        button.textContent = language;

        // 이벤트 위임에 사용할 언어 정보
        button.dataset.language = language;

        const isActive = STATE.selectedLanguage === language;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

        projectFilters.appendChild(button);

    });

};

// 선택된 언어에 따라 프로젝트 필터링
const getFilteredProjects = () => {

    if (STATE.selectedLanguage === "All") {

        return STATE.projects;

    }

    return STATE.projects.filter(
        (project) => project.language === STATE.selectedLanguage
    );

};

/* 전체 프로젝트 화면 표시 */
const renderProjects = () => {

        renderProjectFilters();

    /* 기존 화면 초기화 */
    projectsGrid.innerHTML = "";

    projectsStatus.innerHTML = "";

    projectsStatus.classList.remove(
        "loading",
        "success",
        "empty",
        "error"
    );


    /* 현재 로딩 상태를 접근성 속성에 반영 */
    projectsGrid.setAttribute(
        "aria-busy",
        String(STATE.projectstate === "loading")
    );


    /* 상태별 화면 렌더링 */
    switch (STATE.projectstate) {

        case "idle":

            projectsStatus.textContent =
                "프로젝트 목록을 준비하고 있습니다.";

            break;


        case "loading":

            projectsStatus.classList.add("loading");

            projectsStatus.innerHTML = `
                <div class="loading-spinner"
                     aria-hidden="true"></div>
                <p>GitHub 프로젝트를 불러오는 중입니다.</p>
            `;

            break;


        case "success":

            projectsStatus.classList.add("success");

            projectsStatus.textContent =
                `총 ${STATE.projects.length}개의 프로젝트를 불러왔습니다.`;

            getFilteredProjects().forEach((project) => {

                const card = createProjectCard(project);

                projectsGrid.appendChild(card);

            });

            break;


        case "empty":

            projectsStatus.classList.add("empty");

            projectsStatus.textContent =
                "등록된 공개 프로젝트가 없습니다.";

            break;


        
case "error": {

    projectsStatus.classList.add("error");


    /* 오류 메시지 생성 */
    const errorTitle = document.createElement("p");

    errorTitle.textContent =
        "프로젝트를 불러오지 못했습니다.";


    /* 상세 오류 메시지 */
    const errorDetail = document.createElement("p");

    errorDetail.textContent =
        STATE.projectError || "네트워크 연결을 확인해 주세요.";


    /* 재시도 버튼 생성 */
    const retryButton = document.createElement("button");

    retryButton.type = "button";

    retryButton.classList.add(
        "btn",
        "btn-primary",
        "retry-button"
    );

    retryButton.textContent = "다시 시도";


    /* 재시도 이벤트 등록 */
    retryButton.addEventListener("click", () => {

        /* 요청 제한 시간 확인 */
        if (Date.now() < STATE.retryAvailableAt) {

            const remainingSeconds = Math.ceil(
                (STATE.retryAvailableAt - Date.now()) / 1000
            );

            errorDetail.textContent =
                `${remainingSeconds}초 후 다시 시도해 주세요.`;

            return;

        }


        /* 중복 요청 방지 */
        if (STATE.projectstate === "loading") {

            return;

        }


        /* GitHub API 재요청 */
        initProjects();

    });


    /* 오류 화면 조립 */
    projectsStatus.appendChild(errorTitle);

    projectsStatus.appendChild(errorDetail);

    projectsStatus.appendChild(retryButton);


    break;

}


    }

};


/* 프로젝트 초기화 */
const initProjects = async () => {

    /* 로딩 상태 설정 */
    STATE.projectstate = "loading";

    renderProjects();


    /* GitHub 데이터 가져오기 */
    await fetchRepositories();


    /* 최종 결과 화면 표시 */
    renderProjects();

};


/* 프로젝트 기능 초기 실행 */
initProjects();

/* ========================================
   BONUS 02. Hero Typing Animation
======================================== */

// 타이핑 대상 요소
const typingText = document.querySelector("#typing-text");

const typingTitle = document.querySelector(".typing-title");


// 타이핑 애니메이션 실행
const initTypingAnimation = () => {

    if (!typingText || !typingTitle) {
        return;
    }

    const originalText = typingText.textContent;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        return;
    }

    const characters = Array.from(originalText);

    const typingSpeed = 100;

    let characterIndex = 0;

    typingTitle.setAttribute("aria-label", originalText);

    typingText.setAttribute("aria-hidden", "true");

    typingText.textContent = "";

    typingTitle.classList.add("is-typing");


    const typeCharacter = () => {

        if (characterIndex < characters.length) {

            typingText.textContent += characters[characterIndex];

            characterIndex++;

            setTimeout(typeCharacter, typingSpeed);

        } else {

            typingTitle.classList.remove("is-typing");

            console.log("Typing animation completed.");

        }

    };

    typeCharacter();

};


// 타이핑 애니메이션 초기화
initTypingAnimation();
/* ========================================
   BONUS 03. System Theme Detection
======================================== */

// 시스템 테마 변경 감지
const handleSystemThemeChange = (event) => {

    let savedTheme = null;

    try {

        savedTheme = localStorage.getItem(themeStorageKey);

    } catch (error) {

        console.warn("Failed to read saved theme.", error);

    }

    // 사용자 설정이 있으면 시스템 테마 변경 무시
    if (savedTheme === "dark" || savedTheme === "light") {

        return;

    }

    // 시스템 테마 적용
    STATE.isDarkMode = event.matches;

    // 화면 테마 변경
    renderTheme();

    console.log(
        "System theme changed:",
        STATE.isDarkMode ? "dark" : "light"
    );

};


// 시스템 테마 변경 이벤트 등록
systemThemeQuery.addEventListener(
    "change",
    handleSystemThemeChange
);
/* ========================================
   Event Delegation
   프로젝트 필터 이벤트 위임
======================================== */

// 부모 요소에서 필터 버튼 클릭 처리
const handleProjectFilterClick = (event) => {

    const button = event.target.closest(
        ".filter-button[data-language]"
    );

    // 필터 버튼 이외의 클릭은 무시
    if (!button || !projectFilters.contains(button)) {
        return;
    }

    // 선택된 언어 정보 확인
    const language = button.dataset.language;

    // 유효하지 않은 언어는 무시
    if (!getProjectLanguages().includes(language)) {
        return;
    }

    // 동일한 필터의 불필요한 재렌더링 방지
    if (STATE.selectedLanguage === language) {
        return;
    }

    // 상태 변경
    STATE.selectedLanguage = language;

    // 화면 재렌더링
    renderProjects();

    // 키보드 포커스 유지
    const activeButton =
        projectFilters.querySelector(".active");

    activeButton?.focus();

};


// Event Delegation: 부모 요소에 한 번만 등록
projectFilters.addEventListener(
    "click",
    handleProjectFilterClick
);