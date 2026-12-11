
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

let isDarkMode = false;
let isMenuOpen = false;
let scrollPosition = 0;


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
        isMenuOpen
    );

    menuToggle.textContent =
        isMenuOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isMenuOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};


/* 메뉴 열기 및 닫기 */
const toggleMenu = () => {

    isMenuOpen = !isMenuOpen;

    renderMenu();

};


/* 메뉴 닫기 */
const closeMenu = () => {

    isMenuOpen = false;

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

    if (event.key === "Escape" && isMenuOpen) {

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


/* 테마 상태를 화면에 반영 */
const renderTheme = () => {

    htmlElement.setAttribute(
        "data-theme",
        isDarkMode ? "dark" : "light"
    );

    themeToggle.textContent =
        isDarkMode ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDarkMode
            ? "라이트 모드로 전환"
            : "다크 모드로 전환"
    );

};


/* 테마 설정 저장 */
const saveTheme = () => {

    try {

        localStorage.setItem(
            themeStorageKey,
            isDarkMode ? "dark" : "light"
        );

    } catch (error) {

        console.warn("테마 설정 저장 실패:", error);

    }

};


/* 저장된 테마 설정 불러오기 */
const loadTheme = () => {

    try {

        const savedTheme =
            localStorage.getItem(themeStorageKey);

        isDarkMode = savedTheme === "dark";

    } catch (error) {

        isDarkMode = false;

        console.warn("테마 설정 불러오기 실패:", error);

    }

};


/* 테마 전환 */
const toggleTheme = () => {

    isDarkMode = !isDarkMode;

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
   09. Header Scroll Effect
======================================== */

/* Header 스타일 변경 기준 */
const headerScrollThreshold = 60;


/* Header 상태를 화면에 반영 */
const renderHeader = () => {

    header.classList.toggle(
        "scrolled",
        scrollPosition >= headerScrollThreshold
    );

};


/* 현재 스크롤 위치 확인 */
const handleScroll = () => {

    scrollPosition = window.scrollY;

    renderHeader();

};


/* 스크롤 이벤트 등록 */
window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);


/* 초기 스크롤 상태 적용 */
handleScroll();

/* ========================================
   Scroll Reveal Animation
======================================== */

.reveal {

    opacity: 0;

    transform: translateY(30px);

    transition:
        opacity 0.6s ease,
        transform 0.6s ease;

}


.reveal.visible {

    opacity: 1;

    transform: translateY(0);

}


/* 모션 감소 설정 지원 */
@media (prefers-reduced-motion: reduce) {

    .reveal {

        opacity: 1;

        transform: none;

        transition: none;

    }

}

/* ========================================
   10. Scroll Reveal Animation
======================================== */

/* 화면 등장 효과를 적용할 요소 */
const revealElements = document.querySelectorAll(
    "#about .section-title, " +
    ".about-content, " +
    "#skills .section-title, " +
    ".skill-card, " +
    "#projects .section-title, " +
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
