/* =========================================================
   FITCOACH AI
   Main JavaScript
   ========================================================= */

/*
    Main responsibilities:

    1. Theme Management
    2. Navigation
    3. Active Navigation State
    4. Scroll Reveal
    5. Counter Animation
    6. Image Fallback
    7. Current Date
    8. Application Initialization

    Future modules will be added here:
    - Authentication
    - Fitness Goals
    - BMI Calculator
    - Calorie Calculator
    - Workout Plans
    - Diet Plans
    - Habit Tracker
    - Water Tracking
    - Meal Tracking
    - Streak System
    - Progress Dashboard
    - AI Coach
    - LocalStorage Data Management
*/


"use strict";


/* =========================================================
   01. APPLICATION CONFIGURATION
   ========================================================= */

const APP_CONFIG = {
    storageKeys: {
        theme: "fitcoach_theme",
        user: "fitcoach_user",
        fitnessData: "fitcoach_fitness_data"
    },

    selectors: {
        themeToggle: [
            "#themeToggle",
            "#theme-toggle",
            "[data-theme-toggle]"
        ],

        navbar: ".site-header",

        navLinks: ".nav-link",

        sections: "section[id]",

        revealElements: [
            ".feature-card",
            ".step-item",
            ".dashboard-stat",
            ".today-plan",
            ".coach-preview",
            ".about-point"
        ],

        counters: "[data-counter]",

        images: "img"
    }
};


/* =========================================================
   02. DOM HELPERS
   ========================================================= */

/**
 * Get the first matching element from multiple selectors.
 */
function getElement(selectors) {
    if (!Array.isArray(selectors)) {
        return document.querySelector(selectors);
    }

    for (const selector of selectors) {
        const element = document.querySelector(selector);

        if (element) {
            return element;
        }
    }

    return null;
}


/**
 * Get all matching elements from multiple selectors.
 */
function getAllElements(selectors) {
    if (!Array.isArray(selectors)) {
        return [...document.querySelectorAll(selectors)];
    }

    const elements = [];

    selectors.forEach((selector) => {
        document
            .querySelectorAll(selector)
            .forEach((element) => {
                if (!elements.includes(element)) {
                    elements.push(element);
                }
            });
    });

    return elements;
}


/* =========================================================
   03. THEME MANAGEMENT
   ========================================================= */

const ThemeManager = {

    /**
     * Get saved theme from localStorage.
     */
    getSavedTheme() {
        try {
            return localStorage.getItem(
                APP_CONFIG.storageKeys.theme
            );
        } catch (error) {
            console.warn(
                "Unable to access localStorage:",
                error
            );

            return null;
        }
    },


    /**
     * Detect user's system preference.
     */
    getSystemTheme() {
        if (
            window.matchMedia &&
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches
        ) {
            return "dark";
        }

        return "light";
    },


    /**
     * Get initial theme.
     */
    getInitialTheme() {
        const savedTheme = this.getSavedTheme();

        if (
            savedTheme === "dark" ||
            savedTheme === "light"
        ) {
            return savedTheme;
        }

        return this.getSystemTheme();
    },


    /**
     * Apply theme to document.
     */
    applyTheme(theme) {

        const validTheme =
            theme === "dark"
                ? "dark"
                : "light";

        document.documentElement.setAttribute(
            "data-theme",
            validTheme
        );

        this.updateToggleIcon(validTheme);

        this.updateMetaTheme(validTheme);
    },


    /**
     * Save selected theme.
     */
    saveTheme(theme) {
        try {
            localStorage.setItem(
                APP_CONFIG.storageKeys.theme,
                theme
            );
        } catch (error) {
            console.warn(
                "Unable to save theme:",
                error
            );
        }
    },


    /**
     * Toggle between light and dark mode.
     */
    toggleTheme() {

        const currentTheme =
            document.documentElement.getAttribute(
                "data-theme"
            ) || "light";

        const newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        this.applyTheme(newTheme);
        this.saveTheme(newTheme);
    },


    /**
     * Update theme button icon.
     */
    updateToggleIcon(theme) {

        const toggle = getElement(
            APP_CONFIG.selectors.themeToggle
        );

        if (!toggle) {
            return;
        }

        const icon =
            toggle.querySelector("i");

        if (!icon) {
            return;
        }

        if (theme === "dark") {

            icon.className =
                "bi bi-sun-fill";

            toggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            toggle.setAttribute(
                "title",
                "Switch to light mode"
            );

        } else {

            icon.className =
                "bi bi-moon-stars-fill";

            toggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            toggle.setAttribute(
                "title",
                "Switch to dark mode"
            );
        }
    },


    /**
     * Update browser theme color.
     */
    updateMetaTheme(theme) {

        let meta =
            document.querySelector(
                'meta[name="theme-color"]'
            );

        if (!meta) {
            meta =
                document.createElement("meta");

            meta.name = "theme-color";

            document.head.appendChild(meta);
        }

        meta.content =
            theme === "dark"
                ? "#0a0f14"
                : "#ffffff";
    },


    /**
     * Initialize theme system.
     */
    init() {

        const initialTheme =
            this.getInitialTheme();

        this.applyTheme(initialTheme);

        const toggle =
            getElement(
                APP_CONFIG.selectors.themeToggle
            );

        if (toggle) {

            toggle.addEventListener(
                "click",
                () => {
                    this.toggleTheme();
                }
            );
        }
    }
};


/* =========================================================
   04. NAVIGATION
   ========================================================= */

const Navigation = {

    init() {

        this.setupSmoothScrolling();

        this.setupMobileNavigation();

        this.setupActiveNavigation();

        this.setupNavbarScroll();
    },


    /**
     * Smooth scrolling for internal links.
     */
   setupSmoothScrolling() {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            /*
                Respect users who prefer
                reduced motion.
            */
            const reducedMotion =
                window.matchMedia &&
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

            /*
                Account for the fixed/sticky
                navbar height.
            */
            const header =
                document.querySelector(".site-header");

            const headerHeight =
                header
                    ? header.offsetHeight
                    : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight -
                12;

            if (reducedMotion) {

                window.scrollTo(
                    0,
                    targetPosition
                );

            } else {

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }

            /*
                Update URL without causing
                another browser jump.
            */
            history.replaceState(
                null,
                "",
                targetId
            );

            this.closeMobileMenu();
        });
    });
},


    /**
     * Bootstrap mobile navigation.
     */
    setupMobileNavigation() {

        const navbarCollapse =
            document.querySelector(
                ".navbar-collapse"
            );

        const navLinks =
            document.querySelectorAll(
                ".navbar-collapse .nav-link"
            );

        if (
            !navbarCollapse ||
            !navLinks.length
        ) {
            return;
        }

        navLinks.forEach((link) => {

            link.addEventListener(
                "click",
                () => {
                    this.closeMobileMenu();
                }
            );
        });
    },


    /**
     * Close Bootstrap navbar.
     */
    closeMobileMenu() {

        const navbarCollapse =
            document.querySelector(
                ".navbar-collapse.show"
            );

        if (!navbarCollapse) {
            return;
        }

        /*
            Bootstrap's Collapse API is used
            when Bootstrap is available.
        */

        if (
            typeof bootstrap !== "undefined" &&
            bootstrap.Collapse
        ) {

            const collapseInstance =
                bootstrap.Collapse.getInstance(
                    navbarCollapse
                );

            if (collapseInstance) {
                collapseInstance.hide();
            }
        }
    },


    /**
     * Highlight navigation item
     * according to current section.
     */
    setupActiveNavigation() {

        const sections =
            document.querySelectorAll(
                APP_CONFIG.selectors.sections
            );

        const navLinks =
            document.querySelectorAll(
                APP_CONFIG.selectors.navLinks
            );

        if (
            !sections.length ||
            !navLinks.length
        ) {
            return;
        }

        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (!entry.isIntersecting) {
                                return;
                            }

                            const sectionId =
                                entry.target.id;

                            navLinks.forEach(
                                (link) => {

                                    const href =
                                        link.getAttribute(
                                            "href"
                                        );

                                    link.classList.toggle(
                                        "active",
                                        href ===
                                            `#${sectionId}`
                                    );
                                }
                            );
                        }
                    );

                },
                {
                    threshold: 0.35,
                    rootMargin:
                        "-80px 0px -35% 0px"
                }
            );

        sections.forEach(
            (section) => {
                observer.observe(section);
            }
        );
    },


    /**
     * Add subtle navbar shadow when scrolling.
     */
    setupNavbarScroll() {

        const header =
            document.querySelector(
                APP_CONFIG.selectors.navbar
            );

        if (!header) {
            return;
        }

        const updateNavbar =
            () => {

                if (window.scrollY > 20) {

                    header.classList.add(
                        "scrolled"
                    );

                } else {

                    header.classList.remove(
                        "scrolled"
                    );
                }
            };

        window.addEventListener(
            "scroll",
            updateNavbar,
            {
                passive: true
            }
        );

        updateNavbar();
    }
};


/* =========================================================
   05. SCROLL REVEAL
   ========================================================= */

const ScrollReveal = {

    init() {

        const elements =
            getAllElements(
                APP_CONFIG.selectors.revealElements
            );

        if (!elements.length) {
            return;
        }

        /*
            Respect users who prefer
            reduced motion.
        */

        const reducedMotion =
            window.matchMedia &&
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        if (reducedMotion) {
            return;
        }

        elements.forEach(
            (element, index) => {

                element.style.opacity = "0";

               element.style.transform =
                "translateY(30px) scale(0.98)";

               element.style.transition =
                "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), " +
                "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";

                element.style.transitionDelay =
                    `${Math.min(index * 0.04, 0.3)}s`;
            }
        );


        const observer =
            new IntersectionObserver(
                (entries, observerInstance) => {

                    entries.forEach(
                        (entry) => {

                            if (!entry.isIntersecting) {
                                return;
                            }

                           entry.target.style.opacity = "1";

                           entry.target.style.transform =
                            "translateY(0) scale(1)";  

                            observerInstance.unobserve(
                                entry.target
                            );
                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        elements.forEach(
            (element) => {
                observer.observe(element);
            }
        );
    }
};


/* =========================================================
   06. NUMBER COUNTER ANIMATION
   ========================================================= */

const CounterAnimation = {

    init() {

        const counters =
            document.querySelectorAll(
                APP_CONFIG.selectors.counters
            );

        if (!counters.length) {
            return;
        }

        const reducedMotion =
            window.matchMedia &&
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        counters.forEach(
            (counter) => {

                const target =
                    Number(
                        counter.dataset.counter
                    );

                if (Number.isNaN(target)) {
                    return;
                }

                if (reducedMotion) {

                    counter.textContent =
                        target;

                    return;
                }

                counter.textContent = "0";

                const observer =
                    new IntersectionObserver(
                        (entries, observerInstance) => {

                            entries.forEach(
                                (entry) => {

                                    if (
                                        !entry.isIntersecting
                                    ) {
                                        return;
                                    }

                                    this.animate(
                                        counter,
                                        target
                                    );

                                    observerInstance.unobserve(
                                        counter
                                    );
                                }
                            );

                        },
                        {
                            threshold: 0.6
                        }
                    );

                observer.observe(counter);
            }
        );
    },


    animate(element, target) {

        const duration = 1200;

        const startTime =
            performance.now();

        const update =
            (currentTime) => {

                const elapsed =
                    currentTime - startTime;

                const progress =
                    Math.min(
                        elapsed / duration,
                        1
                    );

                /*
                    Ease-out animation.
                */

                const easedProgress =
                    1 -
                    Math.pow(
                        1 - progress,
                        3
                    );

                const currentValue =
                    Math.floor(
                        easedProgress * target
                    );

                element.textContent =
                    currentValue.toLocaleString();

                if (progress < 1) {

                    requestAnimationFrame(
                        update
                    );

                } else {

                    element.textContent =
                        target.toLocaleString();
                }
            };

        requestAnimationFrame(update);
    }
};


/* =========================================================
   07. IMAGE FALLBACK
   ========================================================= */

const ImageHandler = {

    init() {

        const images =
            document.querySelectorAll(
                APP_CONFIG.selectors.images
            );

        if (!images.length) {
            return;
        }

        images.forEach(
            (image) => {

                image.addEventListener(
                    "error",
                    () => {

                        /*
                            Don't repeatedly trigger
                            the same error.
                        */

                        if (
                            image.dataset.fallbackApplied
                        ) {
                            return;
                        }

                        image.dataset.fallbackApplied =
                            "true";

                        image.style.background =
                            "linear-gradient(135deg, #dcfce7, #f0fdf4)";

                        image.style.objectFit =
                            "cover";

                        console.warn(
                            "Image failed to load:",
                            image.src
                        );
                    }
                );
            }
        );
    }
};


/* =========================================================
   08. CURRENT DATE
   ========================================================= */

const DateManager = {

    init() {

        const dateElements =
            document.querySelectorAll(
                "[data-current-date]"
            );

        if (!dateElements.length) {
            return;
        }

        const now =
            new Date();

        const formattedDate =
            new Intl.DateTimeFormat(
                "en-US",
                {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }
            ).format(now);

        dateElements.forEach(
            (element) => {

                element.textContent =
                    formattedDate;
            }
        );
    }
};


/* =========================================================
   09. BUTTON INTERACTIONS
   ========================================================= */

const ButtonManager = {

    init() {

        this.setupGetStartedButtons();

        this.setupLoginButtons();
    },


    /**
     * Temporary Get Started behavior.
     *
     * Later this will open the real
     * registration/onboarding flow.
     */
    setupGetStartedButtons() {

        const buttons =
            document.querySelectorAll(
                '[data-action="get-started"]'
            );

        buttons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        const target =
                            document.querySelector(
                                "#features"
                            );

                        if (target) {

                            target.scrollIntoView({
                                behavior: "smooth"
                            });

                        }
                    }
                );
            }
        );
    },


    /**
     * Temporary Login behavior.
     *
     * Later this will open the real
     * authentication modal/page.
     */
    setupLoginButtons() {

        const buttons =
            document.querySelectorAll(
                '[data-action="login"]'
            );

        buttons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        console.info(
                            "Login system will be implemented in the authentication module."
                        );
                    }
                );
            }
        );
    }
};


/* =========================================================
   10. LOCAL STORAGE FOUNDATION
   ========================================================= */

const StorageManager = {

    /**
     * Save JSON data.
     */
    set(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {

            console.error(
                "Storage save failed:",
                error
            );

            return false;
        }
    },


    /**
     * Get JSON data.
     */
    get(key, defaultValue = null) {

        try {

            const value =
                localStorage.getItem(key);

            if (value === null) {
                return defaultValue;
            }

            return JSON.parse(value);

        } catch (error) {

            console.error(
                "Storage read failed:",
                error
            );

            return defaultValue;
        }
    },


    /**
     * Remove stored data.
     */
    remove(key) {

        try {

            localStorage.removeItem(key);

        } catch (error) {

            console.error(
                "Storage remove failed:",
                error
            );
        }
    }
};


/* =========================================================
   11. FITNESS DATA FOUNDATION
   ========================================================= */

const FitnessData = {

    /**
     * Default application state.
     *
     * This will become the central data structure
     * for the actual FitCoach application.
     */
    defaultData() {

        return {

            profile: {
                name: "",
                age: null,
                gender: "",
                height: null,
                weight: null
            },

            goals: [],

            bmi: {
                value: null,
                category: ""
            },

            calories: {
                maintenance: null,
                target: null
            },

            workout: {
                plan: "",
                completedToday: 0,
                totalToday: 0
            },

            diet: {
                plan: "",
                caloriesConsumed: 0
            },

            habits: {
                water: 0,
                meals: 0,
                workout: false,
                sleep: false
            },

            streak: 0,

            progress: {
                weight: [],
                workouts: [],
                calories: []
            },

            chatbot: {
                messages: []
            },

            lastUpdated: null
        };
    },


    /**
     * Load fitness data.
     */
    load() {

        const saved =
            StorageManager.get(
                APP_CONFIG.storageKeys.fitnessData
            );

        if (!saved) {
            return this.defaultData();
        }

        return {
            ...this.defaultData(),
            ...saved
        };
    },


    /**
     * Save fitness data.
     */
    save(data) {

        data.lastUpdated =
            new Date().toISOString();

        return StorageManager.set(
            APP_CONFIG.storageKeys.fitnessData,
            data
        );
    }
};


/* =========================================================
   12. GLOBAL APPLICATION STATE
   ========================================================= */

const FitCoachApp = {

    state: {
        fitnessData: null
    },


    init() {

        console.log(
            "FitCoach AI initializing..."
        );


        /*
            Load application data.
        */

        this.state.fitnessData =
            FitnessData.load();


        /*
            Initialize independent modules.
        */

        ThemeManager.init();

        Navigation.init();

        ScrollReveal.init();

        CounterAnimation.init();

        ImageHandler.init();

        DateManager.init();

        ButtonManager.init();


        /*
            Application is ready.
        */

        console.log(
            "FitCoach AI initialized successfully."
        );
    }
};


/* =========================================================
   13. APPLICATION START
   ========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        () => {
            FitCoachApp.init();
        }
    );

} else {

    FitCoachApp.init();
}


/* =========================================================
   14. DEVELOPMENT ACCESS
   ========================================================= */

/*
    These objects are intentionally exposed globally
    during development so we can inspect application
    state from Chrome DevTools.

    Example:

        FitCoachApp.state.fitnessData

        FitnessData.load()

        StorageManager.get("fitcoach_fitness_data")
*/

window.FitCoachApp = FitCoachApp;
window.FitnessData = FitnessData;
window.StorageManager = StorageManager;