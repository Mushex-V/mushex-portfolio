const translations = {
    en: {
        "nav.projects": "Projects",
        "nav.skills": "Skills",
        "nav.about": "About",
        "nav.contacts": "Contacts",
        "hero.role": "Junior Frontend Developer & UI",
        "hero.name": "Mushex Vardanyan",
        "hero.desc":
            "I build fast, responsive, and structured web interfaces using HTML5, SCSS, and JavaScript. I translate design mockups into clean code with strong attention to grid, typography and logic.",
        "hero.ctaProjects": "View Projects",
        "hero.ctaContact": "Message on Telegram",
        "projects.title": "Projects",
        "projects.p1.desc":
            "Interactive task management web app featuring task creation, editing, status filtering, and deletion. Application state persists in the browser via localStorage without page reloads.",
        "projects.p2.desc":
            "Interactive calculator for instant service budget estimation based on selected parameters and options. Built with input validation, real-time recalculation, and modular SCSS architecture.",
        "projects.p3.title": "UI/UX Concepts: Ninebot S & WM",
        "projects.p3.desc":
            "Minimalist responsive interface and visual identity concepts crafted in Figma. Solid understanding of layout grids enables accurate mockup-to-code implementation.",
        "skills.title": "Skills & Stack",
        "skills.responsive": "Responsive & cross-browser layout",
        "skills.toolsTitle": "Tools",
        "skills.designTitle": "Design",
        "skills.designDetail": "Pixel-accurate mockup implementation",
        "about.title": "About",
        "about.p1":
            "Focused on Frontend development and UI engineering. My physics and mathematics background helps structure application logic and write clean, predictable, maintainable code.",
        "about.p2":
            "Open to responsive layout tasks, interactive web components, internships, and remote Junior Frontend developer roles. Reliable with deadlines and focused on delivery.",
        "contacts.title": "Contacts",
        "contacts.copy": "Copy",
        "contacts.phoneLabel": "Phone",
        "footer.location": "Yerevan, Armenia",
    },
    ru: {
        "nav.projects": "Проекты",
        "nav.skills": "Навыки",
        "nav.about": "Обо мне",
        "nav.contacts": "Контакты",
        "hero.role": "Junior Frontend Developer и UI",
        "hero.name": "Мушех Варданян",
        "hero.desc":
            "Собираю быстрые, адаптивные и аккуратные веб-интерфейсы на HTML5, SCSS и JavaScript. Перевожу макеты в чистый код с вниманием к сетке, типографике и логике.",
        "hero.ctaProjects": "Смотреть проекты",
        "hero.ctaContact": "Написать в Telegram",
        "projects.title": "Проекты",
        "projects.p1.desc":
            "Веб-приложение для управления задачами: создание, редактирование, фильтрация по статусу и удаление. Состояние сохраняется в браузере через localStorage без перезагрузки.",
        "projects.p2.desc":
            "Интерактивный калькулятор для быстрой оценки стоимости услуг по параметрам. Реализованы валидация ввода, пересчёт в реальном времени и модульный SCSS.",
        "projects.p3.title": "UI/UX концепты: Ninebot S и WM",
        "projects.p3.desc":
            "Минималистичные адаптивные интерфейсы и визуальные концепты в Figma. Понимание сеток помогает точно переносить макеты в код.",
        "skills.title": "Навыки и стек",
        "skills.responsive": "Адаптивная и кроссбраузерная вёрстка",
        "skills.toolsTitle": "Инструменты",
        "skills.designTitle": "Дизайн",
        "skills.designDetail": "Точный перенос макетов в код",
        "about.title": "Обо мне",
        "about.p1":
            "Фокус на фронтенде и UI-инженерии. Физико-математическая база помогает структурировать логику и писать предсказуемый, поддерживаемый код.",
        "about.p2":
            "Открыт к задачам по адаптивной вёрстке, интерактивным компонентам, стажировкам и удалённой позиции Junior Frontend Developer. Соблюдаю сроки и довожу задачи до результата.",
        "contacts.title": "Контакты",
        "contacts.copy": "Копировать",
        "contacts.phoneLabel": "Телефон",
        "footer.location": "Ереван, Армения",
    },
};

const htmlEl = document.documentElement;
const langBtn = document.getElementById("lang-toggle");
const themeBtn = document.getElementById("theme-toggle");
const burgerBtn = document.getElementById("burger-toggle");
const navMenu = document.getElementById("nav-menu");
const copyEmailBtn = document.getElementById("copy-email");

const savedLang = localStorage.getItem("lang") || "en";
const savedTheme = localStorage.getItem("theme") || "dark";

function applyLang(lang) {
    const dict = translations[lang] || translations.en;
    htmlEl.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === "en" ? "RU" : "EN";
    localStorage.setItem("lang", lang);
}

function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeBtn) themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
    localStorage.setItem("theme", theme);
}

function setMenuOpen(isOpen) {
    if(!navMenu || !burgerBtn) return;
    navMenu.classList.toggle("is-open", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
}

applyLang(savedLang);
applyTheme(savedTheme);

langBtn?.addEventListener("click", () => {
    applyLang(htmlEl.lang === "en" ? "ru" : "en");
});

themeBtn?.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
});

burgerBtn?.addEventListener("click", () => {
    if (!navMenu) return;
    const isOpen = navMenu.classList.contains("is-open");
    setMenuOpen(!isOpen);
});

navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (e) => {
    if (!(navMenu instanceof HTMLElement) || !(burgerBtn instanceof HTMLElement)) return;
    if (!navMenu.classList.contains("is-open")) return;
    const target = e.target;
    if (target instanceof Node && !navMenu.contains(target) && !burgerBtn.contains(target)) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
})

copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email") || "mushexv0@gmail.com";
    const isRu = htmlEl.lang === "ru";
    try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = isRu ? "Скопировано" : "Copied";
    } catch {
        copyEmailBtn.textContent = isRu ? "Ошибка" : "Error";
    }
    setTimeout(() => {
        const dict = translations[htmlEl.lang] || translations.en;
        copyEmailBtn.textContent = dict["contacts.copy"];
    }, 2000);
});