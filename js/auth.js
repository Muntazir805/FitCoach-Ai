/* =========================================================
   FITCOACH AI
   AUTHENTICATION MODULE
   ========================================================= */

"use strict";


/* =========================================================
   01. CONFIGURATION
   ========================================================= */

const AUTH_CONFIG = {

    storageKeys: {

        users: "fitcoach_users",

        currentUser:
            "fitcoach_current_user",

        theme:
            "fitcoach_theme"
    },

    demoAccount: {

        name: "Demo User",

        email: "demo@fitcoach.ai",

        password: "FitCoach123"
    }
};


/* =========================================================
   02. DOM ELEMENTS
   ========================================================= */

const elements = {

    themeToggle:
        document.querySelector("#themeToggle"),

    registerTab:
        document.querySelector("#registerTab"),

    loginTab:
        document.querySelector("#loginTab"),

    registerForm:
        document.querySelector("#registerForm"),

    loginForm:
        document.querySelector("#loginForm"),

    authTitle:
        document.querySelector("#authTitle"),

    authSubtitle:
        document.querySelector("#authSubtitle"),

    authMessage:
        document.querySelector("#authMessage"),

    registerName:
        document.querySelector("#registerName"),

    registerEmail:
        document.querySelector("#registerEmail"),

    registerPassword:
        document.querySelector("#registerPassword"),

    termsCheckbox:
        document.querySelector("#termsCheckbox"),

    loginEmail:
        document.querySelector("#loginEmail"),

    loginPassword:
        document.querySelector("#loginPassword"),

    rememberMe:
        document.querySelector("#rememberMe"),

    demoLoginButton:
        document.querySelector("#demoLoginButton"),

    forgotPassword:
        document.querySelector("#forgotPassword"),

    termsLink:
        document.querySelector("#termsLink"),

    passwordStrength:
        document.querySelector("#passwordStrength")
};


/* =========================================================
   03. STORAGE
   ========================================================= */

const AuthStorage = {

    getUsers() {

        try {

            const users =
                localStorage.getItem(
                    AUTH_CONFIG.storageKeys.users
                );

            if (!users) {
                return [];
            }

            const parsedUsers =
                JSON.parse(users);

            return Array.isArray(parsedUsers)
                ? parsedUsers
                : [];

        } catch (error) {

            console.error(
                "Unable to read users:",
                error
            );

            return [];
        }
    },


    saveUsers(users) {

        try {

            localStorage.setItem(
                AUTH_CONFIG.storageKeys.users,
                JSON.stringify(users)
            );

            return true;

        } catch (error) {

            console.error(
                "Unable to save users:",
                error
            );

            return false;
        }
    },


    getCurrentUser() {

        try {

            const user =
                localStorage.getItem(
                    AUTH_CONFIG.storageKeys.currentUser
                );

            return user
                ? JSON.parse(user)
                : null;

        } catch (error) {

            return null;
        }
    },


    setCurrentUser(user) {

        try {

            localStorage.setItem(
                AUTH_CONFIG.storageKeys.currentUser,
                JSON.stringify(user)
            );

            return true;

        } catch (error) {

            console.error(
                "Unable to save current user:",
                error
            );

            return false;
        }
    },


    clearCurrentUser() {

        localStorage.removeItem(
            AUTH_CONFIG.storageKeys.currentUser
        );
    }
};


/* =========================================================
   04. THEME
   ========================================================= */

const ThemeManager = {

    init() {

        const savedTheme =
            localStorage.getItem(
                AUTH_CONFIG.storageKeys.theme
            );

        let theme = savedTheme;

        if (
            theme !== "light" &&
            theme !== "dark"
        ) {

            theme =
                window.matchMedia &&
                window.matchMedia(
                    "(prefers-color-scheme: dark)"
                ).matches
                    ? "dark"
                    : "light";
        }

        this.apply(theme);


        if (elements.themeToggle) {

            elements.themeToggle.addEventListener(
                "click",
                () => {

                    const current =
                        document.documentElement
                            .getAttribute(
                                "data-theme"
                            ) || "light";

                    const next =
                        current === "dark"
                            ? "light"
                            : "dark";

                    this.apply(next);

                    localStorage.setItem(
                        AUTH_CONFIG.storageKeys.theme,
                        next
                    );
                }
            );
        }
    },


    apply(theme) {

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        this.updateIcon(theme);
    },


    updateIcon(theme) {

        if (!elements.themeToggle) {
            return;
        }

        const icon =
            elements.themeToggle.querySelector("i");

        if (!icon) {
            return;
        }

        if (theme === "dark") {

            icon.className =
                "bi bi-sun-fill";

            elements.themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            elements.themeToggle.setAttribute(
                "title",
                "Switch to light mode"
            );

        } else {

            icon.className =
                "bi bi-moon-stars-fill";

            elements.themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            elements.themeToggle.setAttribute(
                "title",
                "Switch to dark mode"
            );
        }
    }
};


/* =========================================================
   05. MESSAGE SYSTEM
   ========================================================= */

const Message = {

    show(message, type = "info") {

        if (!elements.authMessage) {
            return;
        }

        elements.authMessage.textContent =
            message;

        elements.authMessage.className =
            `auth-message show ${type}`;
    },


    hide() {

        if (!elements.authMessage) {
            return;
        }

        elements.authMessage.textContent = "";

        elements.authMessage.className =
            "auth-message";
    }
};


/* =========================================================
   06. FORM HELPERS
   ========================================================= */

const FormHelper = {

    clearErrors(form) {

        if (!form) {
            return;
        }

        form.querySelectorAll(
            ".field-error"
        ).forEach(
            (element) => {
                element.textContent = "";
            }
        );

        form.querySelectorAll(
            "input"
        ).forEach(
            (input) => {

                input.classList.remove(
                    "input-error",
                    "input-success"
                );
            }
        );
    },


    setError(
        input,
        errorElement,
        message
    ) {

        if (input) {

            input.classList.add(
                "input-error"
            );

            input.classList.remove(
                "input-success"
            );
        }

        if (errorElement) {
            errorElement.textContent =
                message;
        }
    },


    setSuccess(input) {

        if (!input) {
            return;
        }

        input.classList.remove(
            "input-error"
        );

        input.classList.add(
            "input-success"
        );
    },


    setLoading(button, loading) {

        if (!button) {
            return;
        }

        if (loading) {

            button.disabled = true;

            button.dataset.originalText =
                button.innerHTML;

            button.innerHTML = `
                <span
                    class="spinner-border spinner-border-sm"
                    aria-hidden="true"
                ></span>

                <span>Processing...</span>
            `;

        } else {

            button.disabled = false;

            button.innerHTML =
                button.dataset.originalText || "";
        }
    }
};


/* =========================================================
   07. VALIDATION
   ========================================================= */

const Validator = {

    name(name) {

        const trimmed =
            name.trim();

        if (!trimmed) {

            return {
                valid: false,
                message:
                    "Please enter your full name."
            };
        }

        if (trimmed.length < 2) {

            return {
                valid: false,
                message:
                    "Name must contain at least 2 characters."
            };
        }

        if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(trimmed)) {

            return {
                valid: false,
                message:
                    "Please enter a valid name."
            };
        }

        return {
            valid: true,
            value: trimmed
        };
    },


    email(email) {

        const trimmed =
            email.trim().toLowerCase();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmed) {

            return {
                valid: false,
                message:
                    "Please enter your email address."
            };
        }

        if (!emailPattern.test(trimmed)) {

            return {
                valid: false,
                message:
                    "Please enter a valid email address."
            };
        }

        return {
            valid: true,
            value: trimmed
        };
    },


    password(password) {

        if (!password) {

            return {
                valid: false,
                message:
                    "Please enter a password."
            };
        }

        if (password.length < 8) {

            return {
                valid: false,
                message:
                    "Password must contain at least 8 characters."
            };
        }

        if (!/[A-Za-z]/.test(password)) {

            return {
                valid: false,
                message:
                    "Password must contain at least one letter."
            };
        }

        if (!/[0-9]/.test(password)) {

            return {
                valid: false,
                message:
                    "Password must contain at least one number."
            };
        }

        return {
            valid: true
        };
    }
};


/* =========================================================
   08. PASSWORD STRENGTH
   ========================================================= */

const PasswordStrength = {

    init() {

        if (!elements.registerPassword) {
            return;
        }

        elements.registerPassword.addEventListener(
            "input",
            (event) => {

                this.update(
                    event.target.value
                );
            }
        );
    },


    update(password) {

        if (!elements.passwordStrength) {
            return;
        }

        const bars =
            elements.passwordStrength
                .querySelectorAll(
                    ".strength-bar span"
                );

        const text =
            elements.passwordStrength
                .querySelector("small");

        let score = 0;


        if (password.length >= 8) {
            score++;
        }

        if (/[A-Z]/.test(password)) {
            score++;
        }

        if (/[0-9]/.test(password)) {
            score++;
        }

        if (
            /[^A-Za-z0-9]/.test(password)
        ) {
            score++;
        }


        bars.forEach(
            (bar, index) => {

                bar.style.background =
                    index < score
                        ? this.getColor(score)
                        : "";
            }
        );


        if (!password) {

            text.textContent =
                "Use 8+ characters with a mix of letters and numbers.";

        } else if (score <= 1) {

            text.textContent =
                "Weak password.";

        } else if (score === 2) {

            text.textContent =
                "Fair password. Add more variety.";

        } else if (score === 3) {

            text.textContent =
                "Good password.";

        } else {

            text.textContent =
                "Strong password.";
        }
    },


    getColor(score) {

        if (score <= 1) {
            return "#dc2626";
        }

        if (score === 2) {
            return "#d97706";
        }

        return "#16a34a";
    }
};


/* =========================================================
   09. PASSWORD VISIBILITY
   ========================================================= */

const PasswordToggle = {

    init() {

        const buttons =
            document.querySelectorAll(
                ".password-toggle"
            );

        buttons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        const targetId =
                            button.dataset.target;

                        const input =
                            document.getElementById(
                                targetId
                            );

                        if (!input) {
                            return;
                        }

                        const icon =
                            button.querySelector("i");

                        if (
                            input.type === "password"
                        ) {

                            input.type =
                                "text";

                            icon.className =
                                "bi bi-eye-slash";

                            button.setAttribute(
                                "aria-label",
                                "Hide password"
                            );

                        } else {

                            input.type =
                                "password";

                            icon.className =
                                "bi bi-eye";

                            button.setAttribute(
                                "aria-label",
                                "Show password"
                            );
                        }
                    }
                );
            }
        );
    }
};


/* =========================================================
   10. TAB SWITCHING
   ========================================================= */

const AuthTabs = {

    showRegister() {

        elements.registerTab.classList.add(
            "active"
        );

        elements.loginTab.classList.remove(
            "active"
        );

        elements.registerTab.setAttribute(
            "aria-selected",
            "true"
        );

        elements.loginTab.setAttribute(
            "aria-selected",
            "false"
        );

        elements.registerForm.hidden = false;

        elements.registerForm.classList.add(
            "active"
        );

        elements.loginForm.hidden = true;

        elements.loginForm.classList.remove(
            "active"
        );

        elements.authTitle.textContent =
            "Create your account";

        elements.authSubtitle.textContent =
            "Start your personalized fitness journey in less than a minute.";

        Message.hide();

        FormHelper.clearErrors(
            elements.registerForm
        );
    },


    showLogin() {

        elements.loginTab.classList.add(
            "active"
        );

        elements.registerTab.classList.remove(
            "active"
        );

        elements.loginTab.setAttribute(
            "aria-selected",
            "true"
        );

        elements.registerTab.setAttribute(
            "aria-selected",
            "false"
        );

        elements.loginForm.hidden = false;

        elements.loginForm.classList.add(
            "active"
        );

        elements.registerForm.hidden = true;

        elements.registerForm.classList.remove(
            "active"
        );

        elements.authTitle.textContent =
            "Welcome back";

        elements.authSubtitle.textContent =
            "Sign in to continue your fitness journey.";

        Message.hide();

        FormHelper.clearErrors(
            elements.loginForm
        );
    },


    init() {

        elements.registerTab.addEventListener(
            "click",
            () => {
                this.showRegister();
            }
        );


        elements.loginTab.addEventListener(
            "click",
            () => {
                this.showLogin();
            }
        );
    }
};


/* =========================================================
   11. REGISTRATION
   ========================================================= */

const Registration = {

    async submit(event) {

        event.preventDefault();

        Message.hide();

        FormHelper.clearErrors(
            elements.registerForm
        );


        const nameResult =
            Validator.name(
                elements.registerName.value
            );


        const emailResult =
            Validator.email(
                elements.registerEmail.value
            );


        const passwordResult =
            Validator.password(
                elements.registerPassword.value
            );


        let hasError = false;


        if (!nameResult.valid) {

            FormHelper.setError(
                elements.registerName,
                document.querySelector(
                    "#registerNameError"
                ),
                nameResult.message
            );

            hasError = true;
        }


        if (!emailResult.valid) {

            FormHelper.setError(
                elements.registerEmail,
                document.querySelector(
                    "#registerEmailError"
                ),
                emailResult.message
            );

            hasError = true;
        }


        if (!passwordResult.valid) {

            FormHelper.setError(
                elements.registerPassword,
                document.querySelector(
                    "#registerPasswordError"
                ),
                passwordResult.message
            );

            hasError = true;
        }


        if (!elements.termsCheckbox.checked) {

            Message.show(
                "Please accept the terms before creating your account.",
                "error"
            );

            hasError = true;
        }


        if (hasError) {
            return;
        }


        const users =
            AuthStorage.getUsers();


        const existingUser =
            users.find(
                (user) =>
                    user.email ===
                    emailResult.value
            );


        if (existingUser) {

            FormHelper.setError(
                elements.registerEmail,
                document.querySelector(
                    "#registerEmailError"
                ),
                "An account with this email already exists."
            );

            Message.show(
                "This email is already registered. Try signing in instead.",
                "error"
            );

            return;
        }


        /*
            Create structured user object.

            Password is stored only because this is a
            frontend hackathon prototype.

            In a real production application,
            passwords must NEVER be stored this way.
        */

        const newUser = {

            id:
                `user_${Date.now()}_${Math.random()
                    .toString(36)
                    .slice(2, 8)}`,

            name:
                nameResult.value,

            email:
                emailResult.value,

            password:
                elements.registerPassword.value,

            profile: {

                age: null,

                gender: "",

                height: null,

                weight: null,

                activityLevel: "",

                fitnessGoal: ""
            },

            fitness: {

                bmi: null,

                calorieTarget: null,

                workoutPlan: "",

                dietPlan: ""
            },

            tracking: {

                water: 0,

                meals: 0,

                workouts: 0,

                habits: []
            },

            streak: 0,

            createdAt:
                new Date().toISOString()
        };


        FormHelper.setLoading(
            document.querySelector(
                "#registerButton"
            ),
            true
        );


        /*
            Small delay makes the interaction feel
            more realistic during the prototype demo.
        */

        await new Promise(
            (resolve) =>
                setTimeout(resolve, 500)
        );


        users.push(newUser);


        const saved =
            AuthStorage.saveUsers(users);


        FormHelper.setLoading(
            document.querySelector(
                "#registerButton"
            ),
            false
        );


        if (!saved) {

            Message.show(
                "We couldn't save your account. Please check your browser storage settings.",
                "error"
            );

            return;
        }


        /*
            Automatically log the user in.
        */

        AuthStorage.setCurrentUser(
            {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email
            }
        );


        Message.show(
            `Welcome, ${newUser.name}! Your account has been created successfully.`,
            "success"
        );


        /*
            Redirect to onboarding.

            We haven't created onboarding.html yet,
            so for now we use index.html.

            Later we'll change this to:
            onboarding.html
        */

        setTimeout(
            () => {

                window.location.href =
                    "index.html";

            },
            900
        );
    },


    init() {

        if (!elements.registerForm) {
            return;
        }

        elements.registerForm.addEventListener(
            "submit",
            (event) => {
                this.submit(event);
            }
        );
    }
};


/* =========================================================
   12. LOGIN
   ========================================================= */

const Login = {

    async submit(event) {

        event.preventDefault();

        Message.hide();

        FormHelper.clearErrors(
            elements.loginForm
        );


        const emailResult =
            Validator.email(
                elements.loginEmail.value
            );


        const password =
            elements.loginPassword.value;


        let hasError = false;


        if (!emailResult.valid) {

            FormHelper.setError(
                elements.loginEmail,
                document.querySelector(
                    "#loginEmailError"
                ),
                emailResult.message
            );

            hasError = true;
        }


        if (!password) {

            FormHelper.setError(
                elements.loginPassword,
                document.querySelector(
                    "#loginPasswordError"
                ),
                "Please enter your password."
            );

            hasError = true;
        }


        if (hasError) {
            return;
        }


        const users =
            AuthStorage.getUsers();


        const user =
            users.find(
                (account) =>
                    account.email ===
                        emailResult.value &&
                    account.password ===
                        password
            );


        if (!user) {

            Message.show(
                "Incorrect email or password. Please check your details and try again.",
                "error"
            );

            return;
        }


        FormHelper.setLoading(
            document.querySelector(
                "#loginButton"
            ),
            true
        );


        await new Promise(
            (resolve) =>
                setTimeout(resolve, 500)
        );


        AuthStorage.setCurrentUser(
            {
                id: user.id,
                name: user.name,
                email: user.email
            }
        );


        FormHelper.setLoading(
            document.querySelector(
                "#loginButton"
            ),
            false
        );


        Message.show(
            `Welcome back, ${user.name}!`,
            "success"
        );


        setTimeout(
            () => {

                window.location.href = "onboarding.html";

            },
            700
        );
    },


    init() {

        if (!elements.loginForm) {
            return;
        }

        elements.loginForm.addEventListener(
            "submit",
            (event) => {
                this.submit(event);
            }
        );
    }
};


/* =========================================================
   13. DEMO LOGIN
   ========================================================= */

const DemoLogin = {

    init() {

        if (!elements.demoLoginButton) {
            return;
        }


        elements.demoLoginButton.addEventListener(
            "click",
            () => {

                /*
                    Fill login form automatically.
                */

                elements.loginEmail.value =
                    AUTH_CONFIG.demoAccount.email;

                elements.loginPassword.value =
                    AUTH_CONFIG.demoAccount.password;


                Message.show(
                    "Demo credentials loaded. Click Sign In to continue.",
                    "success"
                );


                FormHelper.clearErrors(
                    elements.loginForm
                );


                elements.loginEmail.focus();
            }
        );
    }
};


/* =========================================================
   14. FORGOT PASSWORD
   ========================================================= */

const ForgotPassword = {

    init() {

        if (!elements.forgotPassword) {
            return;
        }


        elements.forgotPassword.addEventListener(
            "click",
            () => {

                Message.show(
                    "Password recovery will be connected to a backend in a production version.",
                    "info"
                );
            }
        );
    }
};


/* =========================================================
   15. TERMS
   ========================================================= */

const Terms = {

    init() {

        if (!elements.termsLink) {
            return;
        }


        elements.termsLink.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                Message.show(
                    "This hackathon prototype stores fitness data locally in your browser. No server-side account system is connected.",
                    "info"
                );
            }
        );
    }
};


/* =========================================================
   16. INPUT FEEDBACK
   ========================================================= */

const InputFeedback = {

    init() {

        const inputs =
            document.querySelectorAll(
                ".auth-form input"
            );


        inputs.forEach(
            (input) => {

                input.addEventListener(
                    "input",
                    () => {

                        input.classList.remove(
                            "input-error"
                        );

                        const errorElement =
                            document.getElementById(
                                `${input.id}Error`
                            );

                        if (errorElement) {
                            errorElement.textContent =
                                "";
                        }
                    }
                );
            }
        );
    }
};


/* =========================================================
   17. EXISTING SESSION CHECK
   ========================================================= */

const SessionManager = {

    init() {

        const currentUser =
            AuthStorage.getCurrentUser();


        if (!currentUser) {
            return;
        }


        /*
            Don't automatically redirect here.

            The user may intentionally want to switch
            between login/register during development.

            Dashboard protection will be handled later.
        */

        console.info(
            "Existing FitCoach session:",
            currentUser
        );
    }
};


/* =========================================================
   18. APPLICATION INITIALIZATION
   ========================================================= */

const AuthApp = {

    init() {

        console.log(
            "FitCoach AI Authentication initialized."
        );


        ThemeManager.init();

        AuthTabs.init();

        PasswordToggle.init();

        PasswordStrength.init();

        Registration.init();

        Login.init();

        DemoLogin.init();

        ForgotPassword.init();

        Terms.init();

        InputFeedback.init();

        SessionManager.init();
    }
};


/* =========================================================
   19. START APPLICATION
   ========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        () => {
            AuthApp.init();
        }
    );

} else {

    AuthApp.init();
}


/* =========================================================
   20. DEVELOPMENT ACCESS
   ========================================================= */

window.AuthStorage =
    AuthStorage;

window.AuthApp =
    AuthApp;