/* =========================================================
   FITCOACH AI
   ONBOARDING MODULE
   ========================================================= */

"use strict";


/* =========================================================
   01. CONFIG
   ========================================================= */

const ONBOARDING_CONFIG = {

    storageKeys: {

        users:
            "fitcoach_users",

        currentUser:
            "fitcoach_current_user",

        theme:
            "fitcoach_theme"
    },

    bmiCategories: {

        underweight: {
            max: 18.5,
            label: "Underweight"
        },

        normal: {
            max: 25,
            label: "Healthy"
        },

        overweight: {
            max: 30,
            label: "Overweight"
        },

        obesity: {
            max: Infinity,
            label: "Obesity"
        }
    },

    activityLabels: {

        sedentary:
            "Sedentary",

        light:
            "Lightly Active",

        moderate:
            "Moderately Active",

        "very-active":
            "Very Active",

        athlete:
            "Athlete"
    },

    goalLabels: {

        "lose-weight":
            "Lose Weight",

        "build-muscle":
            "Build Muscle",

        "stay-fit":
            "Stay Fit",

        "improve-endurance":
            "Improve Endurance"
    }
};


/* =========================================================
   02. DOM
   ========================================================= */

const elements = {

    themeToggle:
        document.querySelector("#themeToggle"),

    stepOne:
        document.querySelector("#stepOne"),

    stepTwo:
        document.querySelector("#stepTwo"),

    setupSuccess:
        document.querySelector("#setupSuccess"),

    nextStepButton:
        document.querySelector("#nextStepButton"),

    previousStepButton:
        document.querySelector("#previousStepButton"),

    completeSetupButton:
        document.querySelector("#completeSetupButton"),

    dashboardButton:
        document.querySelector("#dashboardButton"),

    age:
        document.querySelector("#age"),

    height:
        document.querySelector("#height"),

    weight:
        document.querySelector("#weight"),

    stepLabel:
        document.querySelector("#stepLabel"),

    progressPercentage:
        document.querySelector(
            "#progressPercentage"
        ),

    progressFill:
        document.querySelector("#progressFill"),

    progressStep1:
        document.querySelector(
            "#progressStep1"
        ),

    progressStep2:
        document.querySelector(
            "#progressStep2"
        ),

    summaryBMI:
        document.querySelector("#summaryBMI"),

    summaryGoal:
        document.querySelector("#summaryGoal"),

    summaryActivity:
        document.querySelector(
            "#summaryActivity"
        ),

    successMessage:
        document.querySelector(
            "#successMessage"
        )
};


/* =========================================================
   03. CURRENT USER
   ========================================================= */

let currentUser = null;


/* =========================================================
   04. STORAGE
   ========================================================= */

const Storage = {

    getUsers() {

        try {

            const data =
                localStorage.getItem(
                    ONBOARDING_CONFIG
                        .storageKeys.users
                );

            if (!data) {
                return [];
            }

            const users =
                JSON.parse(data);

            return Array.isArray(users)
                ? users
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
                ONBOARDING_CONFIG
                    .storageKeys.users,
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

            const data =
                localStorage.getItem(
                    ONBOARDING_CONFIG
                        .storageKeys.currentUser
                );

            return data
                ? JSON.parse(data)
                : null;

        } catch (error) {

            return null;
        }
    },


    getTheme() {

        return localStorage.getItem(
            ONBOARDING_CONFIG
                .storageKeys.theme
        );
    },


    saveTheme(theme) {

        localStorage.setItem(
            ONBOARDING_CONFIG
                .storageKeys.theme,
            theme
        );
    }
};


/* =========================================================
   05. THEME
   ========================================================= */

const ThemeManager = {

    init() {

        let theme =
            Storage.getTheme();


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
                            );

                    const next =
                        current === "dark"
                            ? "light"
                            : "dark";

                    this.apply(next);

                    Storage.saveTheme(next);
                }
            );
        }
    },


    apply(theme) {

        document.documentElement
            .setAttribute(
                "data-theme",
                theme
            );


        const icon =
            elements.themeToggle
                ?.querySelector("i");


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
   06. VALIDATION
   ========================================================= */

const Validation = {

    clearErrors() {

        document.querySelectorAll(
            ".field-error"
        ).forEach(
            (element) => {
                element.textContent = "";
            }
        );


        document.querySelectorAll(
            ".input-error"
        ).forEach(
            (element) => {
                element.classList.remove(
                    "input-error"
                );
            }
        );
    },


    setError(input, errorId, message) {

        if (input) {

            input.classList.add(
                "input-error"
            );
        }


        const error =
            document.querySelector(
                `#${errorId}`
            );


        if (error) {
            error.textContent = message;
        }
    },


    validateStepOne() {

        this.clearErrors();

        let valid = true;


        /* AGE */

        const age =
            Number(
                elements.age.value
            );


        if (
            !elements.age.value ||
            !Number.isFinite(age) ||
            age < 13 ||
            age > 100
        ) {

            this.setError(
                elements.age,
                "ageError",
                "Enter an age between 13 and 100."
            );

            valid = false;
        }


        /* GENDER */

        const gender =
            document.querySelector(
                'input[name="gender"]:checked'
            );


        if (!gender) {

            const error =
                document.querySelector(
                    "#genderError"
                );

            error.textContent =
                "Please select your gender.";

            valid = false;
        }


        /* HEIGHT */

        const height =
            Number(
                elements.height.value
            );


        if (
            !elements.height.value ||
            !Number.isFinite(height) ||
            height < 100 ||
            height > 250
        ) {

            this.setError(
                elements.height,
                "heightError",
                "Enter a height between 100 and 250 cm."
            );

            valid = false;
        }


        /* WEIGHT */

        const weight =
            Number(
                elements.weight.value
            );


        if (
            !elements.weight.value ||
            !Number.isFinite(weight) ||
            weight < 25 ||
            weight > 300
        ) {

            this.setError(
                elements.weight,
                "weightError",
                "Enter a weight between 25 and 300 kg."
            );

            valid = false;
        }


        return valid;
    },


    validateStepTwo() {

        this.clearErrors();

        let valid = true;


        const activity =
            document.querySelector(
                'input[name="activityLevel"]:checked'
            );


        if (!activity) {

            document.querySelector(
                "#activityError"
            ).textContent =
                "Please select your activity level.";

            valid = false;
        }


        const goal =
            document.querySelector(
                'input[name="fitnessGoal"]:checked'
            );


        if (!goal) {

            document.querySelector(
                "#goalError"
            ).textContent =
                "Please select your primary fitness goal.";

            valid = false;
        }


        return valid;
    }
};


/* =========================================================
   07. BMI CALCULATOR
   ========================================================= */

const BMICalculator = {

    calculate(weightKg, heightCm) {

        const heightMeters =
            heightCm / 100;


        if (
            heightMeters <= 0 ||
            weightKg <= 0
        ) {

            return null;
        }


        const bmi =
            weightKg /
            (heightMeters * heightMeters);


        return Number(
            bmi.toFixed(1)
        );
    },


    getCategory(bmi) {

        if (bmi < 18.5) {

            return ONBOARDING_CONFIG
                .bmiCategories
                .underweight
                .label;
        }


        if (bmi < 25) {

            return ONBOARDING_CONFIG
                .bmiCategories
                .normal
                .label;
        }


        if (bmi < 30) {

            return ONBOARDING_CONFIG
                .bmiCategories
                .overweight
                .label;
        }


        return ONBOARDING_CONFIG
            .bmiCategories
            .obesity
            .label;
    }
};


/* =========================================================
   08. PROGRESS
   ========================================================= */

const ProgressManager = {

    currentStep: 1,


    update(step) {

        this.currentStep = step;


        if (step === 1) {

            elements.stepLabel.textContent =
                "Step 1 of 2";

            elements.progressPercentage.textContent =
                "50%";

            elements.progressFill.style.width =
                "50%";


            elements.progressStep1
                .classList.add(
                    "active"
                );

            elements.progressStep1
                .classList.remove(
                    "completed"
                );


            elements.progressStep2
                .classList.remove(
                    "active",
                    "completed"
                );

        } else {

            elements.stepLabel.textContent =
                "Step 2 of 2";

            elements.progressPercentage.textContent =
                "100%";

            elements.progressFill.style.width =
                "100%";


            elements.progressStep1
                .classList.remove(
                    "active"
                );

            elements.progressStep1
                .classList.add(
                    "completed"
                );


            elements.progressStep2
                .classList.add(
                    "active"
                );
        }
    }
};


/* =========================================================
   09. STEP NAVIGATION
   ========================================================= */

const StepManager = {

    showStepOne() {

        elements.stepTwo.hidden = true;

        elements.stepTwo.classList.remove(
            "active"
        );


        elements.stepOne.hidden = false;

        /*
            Force animation restart.
        */

        void elements.stepOne.offsetWidth;


        elements.stepOne.classList.add(
            "active"
        );


        ProgressManager.update(1);


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    },


    showStepTwo() {

        elements.stepOne.hidden = true;

        elements.stepOne.classList.remove(
            "active"
        );


        elements.stepTwo.hidden = false;

        void elements.stepTwo.offsetWidth;


        elements.stepTwo.classList.add(
            "active"
        );


        ProgressManager.update(2);


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
};


/* =========================================================
   10. DATA COLLECTION
   ========================================================= */

const ProfileData = {

    collect() {

        const gender =
            document.querySelector(
                'input[name="gender"]:checked'
            );


        const activity =
            document.querySelector(
                'input[name="activityLevel"]:checked'
            );


        const goal =
            document.querySelector(
                'input[name="fitnessGoal"]:checked'
            );


        return {

            age:
                Number(
                    elements.age.value
                ),

            gender:
                gender
                    ? gender.value
                    : "",

            height:
                Number(
                    elements.height.value
                ),

            weight:
                Number(
                    elements.weight.value
                ),

            activityLevel:
                activity
                    ? activity.value
                    : "",

            fitnessGoal:
                goal
                    ? goal.value
                    : ""
        };
    }
};


/* =========================================================
   11. RESTORE SAVED PROFILE
   ========================================================= */

const ProfileRestore = {

    init() {

        if (!currentUser) {
            return;
        }


        const users =
            Storage.getUsers();


        const user =
            users.find(
                (account) =>
                    account.id ===
                    currentUser.id
            );


        if (!user) {
            return;
        }


        const profile =
            user.profile || {};


        const fitness =
            user.fitness || {};


        /* AGE */

        if (profile.age) {

            elements.age.value =
                profile.age;
        }


        /* HEIGHT */

        if (profile.height) {

            elements.height.value =
                profile.height;
        }


        /* WEIGHT */

        if (profile.weight) {

            elements.weight.value =
                profile.weight;
        }


        /* GENDER */

        if (profile.gender) {

            const gender =
                document.querySelector(
                    `input[name="gender"][value="${profile.gender}"]`
                );

            if (gender) {
                gender.checked = true;
            }
        }


        /* ACTIVITY */

        if (profile.activityLevel) {

            const activity =
                document.querySelector(
                    `input[name="activityLevel"][value="${profile.activityLevel}"]`
                );

            if (activity) {
                activity.checked = true;
            }
        }


        /* GOAL */

        if (profile.fitnessGoal) {

            const goal =
                document.querySelector(
                    `input[name="fitnessGoal"][value="${profile.fitnessGoal}"]`
                );

            if (goal) {
                goal.checked = true;
            }
        }
    }
};


/* =========================================================
   12. SAVE PROFILE
   ========================================================= */

const ProfileSave = {

    save(data) {

        const users =
            Storage.getUsers();


        const userIndex =
            users.findIndex(
                (user) =>
                    user.id ===
                    currentUser.id
            );


        if (userIndex === -1) {

            console.error(
                "Current user not found."
            );

            return false;
        }


        const bmi =
            BMICalculator.calculate(
                data.weight,
                data.height
            );


        /*
            Preserve existing user data.

            Only update the profile and fitness
            information.
        */

        users[userIndex].profile = {

            ...(users[userIndex].profile || {}),

            age:
                data.age,

            gender:
                data.gender,

            height:
                data.height,

            weight:
                data.weight,

            activityLevel:
                data.activityLevel,

            fitnessGoal:
                data.fitnessGoal
        };


        users[userIndex].fitness = {

            ...(users[userIndex].fitness || {}),

            bmi:
                bmi,

            bmiCategory:
                BMICalculator.getCategory(
                    bmi
                )
        };


        users[userIndex].onboarding = {

            completed: true,

            completedAt:
                new Date().toISOString()
        };


        return Storage.saveUsers(users);
    }
};


/* =========================================================
   13. SUCCESS SCREEN
   ========================================================= */

const SuccessScreen = {

    show(data) {

        const bmi =
            BMICalculator.calculate(
                data.weight,
                data.height
            );


        const bmiCategory =
            BMICalculator.getCategory(
                bmi
            );


        elements.summaryBMI.textContent =
            `${bmi} · ${bmiCategory}`;


        elements.summaryGoal.textContent =
            ONBOARDING_CONFIG
                .goalLabels[
                    data.fitnessGoal
                ] || data.fitnessGoal;


        elements.summaryActivity.textContent =
            ONBOARDING_CONFIG
                .activityLabels[
                    data.activityLevel
                ] ||
            data.activityLevel;


        const userName =
            currentUser?.name ||
            "there";


        elements.successMessage.textContent =
            `Great work, ${userName}. Your profile is ready. We'll use your information to personalize your fitness plan.`;


        elements.stepOne.hidden = true;

        elements.stepTwo.hidden = true;


        elements.setupSuccess.hidden =
            false;


        elements.setupSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
};


/* =========================================================
   14. NEXT STEP
   ========================================================= */

const NextStep = {

    init() {

        elements.nextStepButton
            .addEventListener(
                "click",
                () => {

                    const valid =
                        Validation
                            .validateStepOne();


                    if (!valid) {

                        const firstError =
                            document.querySelector(
                                ".input-error"
                            );

                        firstError?.focus();

                        return;
                    }


                    StepManager.showStepTwo();
                }
            );
    }
};


/* =========================================================
   15. PREVIOUS STEP
   ========================================================= */

const PreviousStep = {

    init() {

        elements.previousStepButton
            .addEventListener(
                "click",
                () => {

                    StepManager.showStepOne();
                }
            );
    }
};


/* =========================================================
   16. COMPLETE SETUP
   ========================================================= */

const CompleteSetup = {

    async submit() {

        const valid =
            Validation.validateStepTwo();


        if (!valid) {
            return;
        }


        const data =
            ProfileData.collect();


        const originalText =
            elements.completeSetupButton
                .innerHTML;


        elements.completeSetupButton.disabled =
            true;


        elements.completeSetupButton.innerHTML = `
            <span
                class="spinner-border spinner-border-sm"
                aria-hidden="true"
            ></span>

            Saving Profile...
        `;


        /*
            Small delay makes the success transition
            feel intentional during the hackathon demo.
        */

        await new Promise(
            (resolve) =>
                setTimeout(
                    resolve,
                    600
                )
        );


        const saved =
            ProfileSave.save(data);


        if (!saved) {

            elements.completeSetupButton.disabled =
                false;

            elements.completeSetupButton.innerHTML =
                originalText;


            alert(
                "We couldn't save your profile. Please try again."
            );

            return;
        }


        elements.completeSetupButton.disabled =
            false;


        elements.completeSetupButton.innerHTML =
            originalText;


        SuccessScreen.show(data);
    },


    init() {

        elements.completeSetupButton
            .addEventListener(
                "click",
                () => {
                    this.submit();
                }
            );
    }
};


/* =========================================================
   17. DASHBOARD REDIRECT
   ========================================================= */

const Dashboard = {

    init() {

        elements.dashboardButton
            .addEventListener(
                "click",
                () => {

                    /*
                        Dashboard will be built later.

                        For now, return to the homepage.
                    */

                    window.location.href =
                        "dashboard.html";
                }
            );
    }
};


/* =========================================================
   18. INPUT VALIDATION UX
   ========================================================= */

const InputUX = {

    init() {

        const inputs =
            document.querySelectorAll(
                ".input-wrapper input"
            );


        inputs.forEach(
            (input) => {

                input.addEventListener(
                    "input",
                    () => {

                        input.classList.remove(
                            "input-error"
                        );


                        const error =
                            document.querySelector(
                                `#${input.id}Error`
                            );


                        if (error) {

                            error.textContent =
                                "";
                        }
                    }
                );
            }
        );
    }
};


/* =========================================================
   19. SESSION CHECK
   ========================================================= */

const Session = {

    init() {

        currentUser =
            Storage.getCurrentUser();


        /*
            Onboarding requires a logged-in user.

            This prevents an anonymous visitor from
            creating a profile that isn't connected
            to an account.
        */

        if (!currentUser) {

            window.location.href =
                "auth.html";

            return false;
        }


        return true;
    }
};


/* =========================================================
   20. APP INITIALIZATION
   ========================================================= */

const OnboardingApp = {

    init() {

        console.log(
            "FitCoach AI Onboarding initialized."
        );


        if (!Session.init()) {
            return;
        }


        ThemeManager.init();

        ProfileRestore.init();

        NextStep.init();

        PreviousStep.init();

        CompleteSetup.init();

        Dashboard.init();

        InputUX.init();

        ProgressManager.update(1);
    }
};


/* =========================================================
   21. START
   ========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        () => {
            OnboardingApp.init();
        }
    );

} else {

    OnboardingApp.init();
}