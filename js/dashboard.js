"use strict";

/* =========================================================
   FITAI COACH — DASHBOARD
   DOM + Events + Arrays + Objects + Functions + localStorage
========================================================= */


/* =========================================================
   STORAGE
========================================================= */

const STORAGE = {

    user: "fitai_user",

    dashboard: "fitai_dashboard",

    theme: "fitai_theme"

};


/* =========================================================
   DEFAULT DATA
========================================================= */

const DEFAULT_DATA = {

    caloriesConsumed: 0,

    water: 0,

    waterGoal: 8,

    workoutsCompleted: 0,

    workoutGoal: 5,

    weeklyWorkoutMinutes: 0,

    streak: 0,

    lastActiveDate: null,

    workoutCompleted: false,

    habits: {

        water: false,

        workout: false,

        protein: false,

        walk: false,

        sleep: false

    },

    meals: {

        breakfast: false,

        lunch: false,

        dinner: false,

        snack: false

    }

};


/* =========================================================
   HELPERS
========================================================= */

const $ = (selector) =>
    document.querySelector(selector);


const $$ = (selector) =>
    document.querySelectorAll(selector);


function cloneDefaultData() {

    return JSON.parse(
        JSON.stringify(DEFAULT_DATA)
    );

}


function getNumber(value, fallback = 0) {

    const number = Number(value);

    return Number.isFinite(number)
        ? number
        : fallback;

}


function formatNumber(value) {

    return getNumber(value).toLocaleString(
        "en-US"
    );

}


/* =========================================================
   LOAD DATA
========================================================= */

function loadDashboardData() {

    const saved =
        localStorage.getItem(
            STORAGE.dashboard
        );


    if (!saved) {

        return cloneDefaultData();

    }


    try {

        const parsed =
            JSON.parse(saved);


        return {

            ...cloneDefaultData(),

            ...parsed,

            habits: {

                ...DEFAULT_DATA.habits,

                ...(parsed.habits || {})

            },

            meals: {

                ...DEFAULT_DATA.meals,

                ...(parsed.meals || {})

            }

        };

    } catch (error) {

        console.error(
            "Dashboard data error:",
            error
        );

        return cloneDefaultData();

    }

}


function saveDashboardData() {

    localStorage.setItem(

        STORAGE.dashboard,

        JSON.stringify(
            dashboardData
        )

    );

}


/* =========================================================
   USER DATA
========================================================= */

function loadUserData() {

    const saved =
        localStorage.getItem(
            STORAGE.user
        );


    if (!saved) {
        return {};
    }


    try {

        return JSON.parse(saved);

    } catch {

        return {};

    }

}


function getUserName() {

    return (

        userData.name ||

        userData.fullName ||

        `${userData.firstName || ""} ${userData.lastName || ""}`.trim() ||

        "Fitness Explorer"

    );

}


function getInitial(name) {

    return name
        ? name.trim().charAt(0).toUpperCase()
        : "U";

}


function updateUserUI() {

    const name =
        getUserName();

    const initial =
        getInitial(name);


    const sidebarName =
        $("#sidebarUserName");

    const sidebarInitial =
        $("#sidebarUserInitial");

    const topbarInitial =
        $("#topbarUserInitial");


    if (sidebarName) {

        sidebarName.textContent =
            name;

    }


    if (sidebarInitial) {

        sidebarInitial.textContent =
            initial;

    }


    if (topbarInitial) {

        topbarInitial.textContent =
            initial;

    }

}


/* =========================================================
   GREETING
========================================================= */

function updateGreeting() {

    const greetingElement =
        $("#dashboardGreeting");


    if (!greetingElement) return;


    const hour =
        new Date().getHours();


    let greeting =
        "Good evening";


    if (hour < 12) {

        greeting =
            "Good morning";

    } else if (hour < 18) {

        greeting =
            "Good afternoon";

    }


    const firstName =
        getUserName()
            .split(" ")[0];


    greetingElement.textContent =
        `${greeting}, ${firstName}`;

}


function updateDate() {

    const dateElement =
        $("#currentDate");


    if (!dateElement) return;


    const today =
        new Date();


    dateElement.textContent =
        today.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );

}


/* =========================================================
   CALORIES
========================================================= */

function getCalorieGoal() {

    const possibleValues = [

        userData.dailyCalories,

        userData.calorieGoal,

        userData.caloriesGoal,

        userData.targetCalories

    ];


    const value =
        possibleValues.find(
            item => Number(item) > 0
        );


    return getNumber(
        value,
        2200
    );

}


function updateCalories() {

    const consumed =
        getNumber(
            dashboardData.caloriesConsumed
        );


    const goal =
        getCalorieGoal();


    const percentage =
        Math.min(
            (consumed / goal) * 100,
            100
        );


    const remaining =
        Math.max(
            goal - consumed,
            0
        );


    const calories =
        $("#caloriesValue");

    const goalElement =
        $("#calorieGoal");

    const progress =
        $("#calorieProgress");

    const remainingElement =
        $("#calorieRemaining");


    if (calories) {

        calories.textContent =
            formatNumber(consumed);

    }


    if (goalElement) {

        goalElement.textContent =
            formatNumber(goal);

    }


    if (progress) {

        progress.style.width =
            `${percentage}%`;

    }


    if (remainingElement) {

        remainingElement.textContent =
            `${formatNumber(remaining)} kcal remaining`;

    }


    const nutritionCalories =
        $("#nutritionCalories");

    const nutritionGoal =
        $("#nutritionCalorieGoal");

    const nutritionProgress =
        $("#nutritionProgress");

    const nutritionRemaining =
        $("#nutritionRemaining");


    if (nutritionCalories) {

        nutritionCalories.textContent =
            formatNumber(consumed);

    }


    if (nutritionGoal) {

        nutritionGoal.textContent =
            `${formatNumber(goal)} kcal`;

    }


    if (nutritionProgress) {

        nutritionProgress.style.width =
            `${percentage}%`;

    }


    if (nutritionRemaining) {

        nutritionRemaining.textContent =
            `${formatNumber(remaining)} kcal remaining`;

    }

}


/* =========================================================
   WATER
========================================================= */

function updateWater() {

    const water =
        getNumber(
            dashboardData.water
        );


    const goal =
        getNumber(
            dashboardData.waterGoal,
            8
        );


    const percentage =
        Math.min(
            (water / goal) * 100,
            100
        );


    const waterCount =
        $("#waterCount");

    const waterProgress =
        $("#waterProgress");

    const waterGoal =
        $("#waterGoalTop");


    if (waterCount) {

        waterCount.textContent =
            water;

    }


    if (waterProgress) {

        waterProgress.style.width =
            `${percentage}%`;

    }


    if (waterGoal) {

        waterGoal.textContent =
            goal;

    }


    const waterHabit =
        $(
            '[data-habit-value="water"]'
        );


    if (waterHabit) {

        waterHabit.textContent =
            `${water} / ${goal}`;

    }

}


function addWater() {

    const goal =
        dashboardData.waterGoal;


    if (dashboardData.water >= goal) {

        showToast(
            "Your water goal is already complete.",
            "info"
        );

        return;

    }


    dashboardData.water += 1;


    saveDashboardData();

    updateWater();

    updateHabits();

    updateStreak();


    showToast(
        "One glass of water added.",
        "success"
    );

}


/* =========================================================
   WORKOUT
========================================================= */

function updateWorkout() {

    const completed =
        getNumber(
            dashboardData.workoutsCompleted
        );


    const goal =
        getNumber(
            dashboardData.workoutGoal,
            5
        );


    const percentage =
        Math.min(
            (completed / goal) * 100,
            100
        );


    const value =
        $("#workoutValue");

    const goalElement =
        $("#workoutGoal");

    const progress =
        $("#workoutProgress");

    const remaining =
        $("#workoutRemaining");


    if (value) {

        value.textContent =
            completed;

    }


    if (goalElement) {

        goalElement.textContent =
            goal;

    }


    if (progress) {

        progress.style.width =
            `${percentage}%`;

    }


    if (remaining) {

        const left =
            Math.max(
                goal - completed,
                0
            );


        remaining.textContent =
            left === 0
                ? "Weekly goal completed!"
                : `${left} workout${left === 1 ? "" : "s"} remaining`;

    }


    const weeklyMinutes =
        $("#weeklyWorkoutTime");


    if (weeklyMinutes) {

        weeklyMinutes.textContent =
            `${dashboardData.weeklyWorkoutMinutes} min`;

    }


    const progressWorkout =
        $("#progressWorkout");


    if (progressWorkout) {

        progressWorkout.textContent =
            completed;

    }


    const progressWorkoutCard =
        $("#progressWorkoutCard");


    if (progressWorkoutCard) {

        progressWorkoutCard.textContent =
            completed;

    }

}


function completeWorkout() {

    if (
        dashboardData.workoutCompleted
    ) {

        showToast(
            "Today's workout is already completed.",
            "info"
        );

        return;

    }


    dashboardData.workoutCompleted =
        true;


    dashboardData.workoutsCompleted +=
        1;


    dashboardData.weeklyWorkoutMinutes +=
        45;


    dashboardData.habits.workout =
        true;


    saveDashboardData();

    updateWorkout();

    updateHabits();

    updateStreak();

    updateWorkoutButton();


    showToast(
        "Workout completed. Great work!",
        "success"
    );

}


function updateWorkoutButton() {

    const button =
        $("#startWorkoutBtn");


    if (!button) return;


    if (
        dashboardData.workoutCompleted
    ) {

        button.disabled =
            true;


        button.innerHTML = `

            <i class="bi bi-check-circle-fill"></i>

            Workout completed

        `;

    }

}


/* =========================================================
   HABITS
========================================================= */

function getHabitCount() {

    return Object.values(
        dashboardData.habits
    ).filter(Boolean).length;

}


function updateHabits() {

    const completed =
        getHabitCount();


    const total =
        Object.keys(
            dashboardData.habits
        ).length;


    const percentage =
        total
            ? Math.round(
                (completed / total) * 100
            )
            : 0;


    const counter =
        $("#habitProgress");


    if (counter) {

        counter.textContent =
            `${completed}/${total}`;

    }


    const progressHabits =
        $("#progressHabits");


    if (progressHabits) {

        progressHabits.textContent =
            `${percentage}%`;

    }


    const progressHabitsCard =
        $("#progressHabitsCard");


    if (progressHabitsCard) {

        progressHabitsCard.textContent =
            `${percentage}%`;

    }


    $$(".habit-checkbox")
        .forEach(
            checkbox => {

                const habit =
                    checkbox.dataset.habit;


                checkbox.checked =
                    Boolean(
                        dashboardData.habits[habit]
                    );


                const item =
                    checkbox.closest(
                        ".habit-item"
                    );


                if (item) {

                    item.classList.toggle(

                        "completed",

                        checkbox.checked

                    );

                }

            }
        );


    const waterHabit =
        $(
            '[data-habit-value="water"]'
        );


    if (waterHabit) {

        waterHabit.textContent =
            `${dashboardData.water}/${dashboardData.waterGoal}`;

    }


    [
        "workout",
        "protein",
        "walk",
        "sleep"
    ].forEach(
        habit => {

            const element =
                $(
                    `[data-habit-value="${habit}"]`
                );


            if (!element) return;


            element.textContent =
                dashboardData.habits[habit]
                    ? "Completed"
                    : "Pending";

        }
    );

}


function toggleHabit(
    habit,
    checked
) {

    if (
        !Object.prototype.hasOwnProperty.call(
            dashboardData.habits,
            habit
        )
    ) {

        return;

    }


    dashboardData.habits[habit] =
        checked;


    saveDashboardData();

    updateHabits();

    updateStreak();


    showToast(

        checked
            ? "Habit completed."
            : "Habit marked as pending.",

        checked
            ? "success"
            : "info"

    );

}


/* =========================================================
   STREAK
========================================================= */

function getTodayKey() {

    const today =
        new Date();


    return today
        .toISOString()
        .split("T")[0];

}


function getYesterdayKey() {

    const yesterday =
        new Date();


    yesterday.setDate(
        yesterday.getDate() - 1
    );


    return yesterday
        .toISOString()
        .split("T")[0];

}


function updateStreak() {

    const today =
        getTodayKey();


    const completedToday =
        getHabitCount() > 0;


    if (
        completedToday &&
        dashboardData.lastActiveDate !== today
    ) {

        if (
            dashboardData.lastActiveDate ===
            getYesterdayKey()
        ) {

            dashboardData.streak += 1;

        } else {

            dashboardData.streak = 1;

        }


        dashboardData.lastActiveDate =
            today;


        saveDashboardData();

    }


    const streak =
        dashboardData.streak;


    const streakValue =
        $("#streakValue");


    const largeStreak =
        $("#largeStreakValue");


    const message =
        $("#streakMessage");


    if (streakValue) {

        streakValue.textContent =
            streak;

    }


    if (largeStreak) {

        largeStreak.textContent =
            streak;

    }


    if (message) {

        if (streak === 0) {

            message.textContent =
                "Complete today's habits to start your streak.";

        } else if (streak === 1) {

            message.textContent =
                "Great start. Come back tomorrow.";

        } else {

            message.textContent =
                `${streak}-day streak. Keep going!`;

        }

    }

}


/* =========================================================
   BMI
========================================================= */

function getHeightMeters() {

    const height =
        getNumber(
            userData.height ||
            userData.heightCm ||
            userData.userHeight
        );


    if (!height) return 0;


    return height > 3
        ? height / 100
        : height;

}


function getWeight() {

    return getNumber(
        userData.weight ||
        userData.weightKg ||
        userData.userWeight
    );

}


function calculateBMI() {

    const height =
        getHeightMeters();


    const weight =
        getWeight();


    if (!height || !weight) {

        return null;

    }


    return weight /
        (height * height);

}


function updateBMI() {

    const bmi =
        calculateBMI();


    const bmiValue =
        $("#bmiValue");

    const bmiStatus =
        $("#bmiStatus");


    if (!bmi) {

        if (bmiValue) {

            bmiValue.textContent =
                "—";

        }


        if (bmiStatus) {

            bmiStatus.textContent =
                "Complete your profile";

        }


        return;

    }


    const rounded =
        bmi.toFixed(1);


    let status =
        "Normal";


    if (bmi < 18.5) {

        status =
            "Underweight";

    } else if (bmi < 25) {

        status =
            "Healthy";

    } else if (bmi < 30) {

        status =
            "Overweight";

    } else {

        status =
            "High";

    }


    if (bmiValue) {

        bmiValue.textContent =
            rounded;

    }


    if (bmiStatus) {

        bmiStatus.textContent =
            status;

    }


    const height =
        getHeightMeters() * 100;


    const weight =
        getWeight();


    const heightElement =
        $("#userHeight");

    const weightElement =
        $("#userWeight");

    const goalElement =
        $("#userGoal");


    if (heightElement) {

        heightElement.textContent =
            `${Math.round(height)} cm`;

    }


    if (weightElement) {

        weightElement.textContent =
            `${weight} kg`;

    }


    if (goalElement) {

        goalElement.textContent =
            userData.goal ||
            userData.fitnessGoal ||
            "Stay Fit";

    }


    const marker =
        $("#bmiMarker");


    if (marker) {

        const min =
            15;

        const max =
            35;


        const percentage =
            Math.min(
                Math.max(
                    ((bmi - min) /
                    (max - min)) * 100,
                    0
                ),
                100
            );


        marker.style.left =
            `${percentage}%`;

    }

}


/* =========================================================
   MEALS
========================================================= */

function updateMeals() {

    $$("[data-meal]")
        .forEach(
            meal => {

                const name =
                    meal.dataset.meal;


                const completed =
                    Boolean(
                        dashboardData.meals[name]
                    );


                meal.classList.toggle(
                    "completed",
                    completed
                );


                const icon =
                    meal.querySelector(
                        "[data-meal-icon]"
                    );


                if (icon) {

                    icon.innerHTML =
                        completed
                            ? `<i class="bi bi-check-circle-fill"></i>`
                            : `<i class="bi bi-circle"></i>`;

                }

            }
        );

}


function toggleMeal(meal) {

    if (
        !Object.prototype.hasOwnProperty.call(
            dashboardData.meals,
            meal
        )
    ) {

        return;

    }


    dashboardData.meals[meal] =
        !dashboardData.meals[meal];


    saveDashboardData();

    updateMeals();


    const mealName =
        meal.charAt(0).toUpperCase() +
        meal.slice(1);


    showToast(

        dashboardData.meals[meal]
            ? `${mealName} completed.`
            : `${mealName} marked as pending.`,

        dashboardData.meals[meal]
            ? "success"
            : "info"

    );

}


/* =========================================================
   THEME
========================================================= */

function applyTheme(theme) {

    document.documentElement
        .setAttribute(
            "data-theme",
            theme
        );


    localStorage.setItem(
        STORAGE.theme,
        theme
    );


    updateThemeIcons(
        theme
    );

}


function updateThemeIcons(theme) {

    $$("[data-theme-icon]")
        .forEach(
            icon => {

                icon.className =
                    theme === "dark"
                        ? "bi bi-sun-fill"
                        : "bi bi-moon-stars-fill";

                icon.setAttribute(
                    "data-theme-icon",
                    ""
                );

            }
        );


    const sidebarButton =
        $("#sidebarThemeToggle");


    if (!sidebarButton) return;


    const text =
        sidebarButton.querySelector(
            "span:last-child"
        );


    if (text) {

        text.textContent =
            theme === "dark"
                ? "Light Mode"
                : "Dark Mode";

    }

}


function toggleTheme() {

    const current =
        document.documentElement
            .getAttribute(
                "data-theme"
            ) || "light";


    applyTheme(

        current === "dark"
            ? "light"
            : "dark"

    );

}


/* =========================================================
   SIDEBAR
========================================================= */

function openSidebar() {

    $("#sidebar")
        ?.classList.add(
            "open"
        );


    $("#sidebarOverlay")
        ?.classList.add(
            "show"
        );

}


function closeSidebar() {

    $("#sidebar")
        ?.classList.remove(
            "open"
        );


    $("#sidebarOverlay")
        ?.classList.remove(
            "show"
        );

}


/* =========================================================
   NAVIGATION
========================================================= */

function setupNavigation() {

    $$(".sidebar-link[data-section]")
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    event => {

                        const id =
                            link.dataset.section;


                        const section =
                            document.getElementById(
                                id
                            );


                        if (!section) return;


                        event.preventDefault();


                        section.scrollIntoView({

                            behavior:
                                "smooth",

                            block:
                                "start"

                        });


                        $$(".sidebar-link")
                            .forEach(
                                item =>
                                    item.classList
                                        .remove(
                                            "active"
                                        )
                            );


                        link.classList.add(
                            "active"
                        );


                        closeSidebar();

                    }
                );

            }
        );

}


function setupScrollSpy() {

    const sections =
        $$(".dashboard-section");


    const links =
        $$(".sidebar-link[data-section]");


    if (!sections.length) return;


    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {
                            return;
                        }


                        const id =
                            entry.target.id;


                        links.forEach(
                            link => {

                                link.classList.toggle(

                                    "active",

                                    link.dataset.section === id

                                );

                            }
                        );

                    }
                );

            },

            {
                threshold: 0.25
            }

        );


    sections.forEach(
        section =>
            observer.observe(
                section
            )
    );

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    message,
    type = "info"
) {

    const container =
        $("#toastContainer");


    if (!container) {

        console.log(message);

        return;

    }


    const iconMap = {

        success:
            "bi-check-circle-fill",

        info:
            "bi-info-circle-fill",

        error:
            "bi-x-circle-fill"

    };


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `fitai-toast ${type}`;


    toast.innerHTML = `

        <div class="toast-body">

            <i class="bi ${
                iconMap[type] ||
                iconMap.info
            }"></i>

            <span>
                ${message}
            </span>

        </div>

    `;


    container.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        3200
    );

}


/* =========================================================
   EVENTS
========================================================= */

function setupEvents() {


    /* Theme */

    $("#themeToggle")
        ?.addEventListener(
            "click",
            toggleTheme
        );


    $("#sidebarThemeToggle")
        ?.addEventListener(
            "click",
            toggleTheme
        );


    /* Sidebar */

    $("#menuToggle")
        ?.addEventListener(
            "click",
            openSidebar
        );


    $("#sidebarClose")
        ?.addEventListener(
            "click",
            closeSidebar
        );


    $("#sidebarOverlay")
        ?.addEventListener(
            "click",
            closeSidebar
        );


    /* Water */

    $("#addWaterBtn")
        ?.addEventListener(
            "click",
            addWater
        );


    /* Workout */

    $("#startWorkoutBtn")
        ?.addEventListener(
            "click",
            completeWorkout
        );


    /* View workout */

    $("#viewWorkoutBtn")
        ?.addEventListener(
            "click",
            () => {

                $("#workouts")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );


    /* View diet */

    $("#viewDietBtn")
        ?.addEventListener(
            "click",
            () => {

                $("#nutrition")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );


    /* AI Coach */

    $("#openChatBtn")
        ?.addEventListener(
            "click",
            () => {

                showToast(
                    "AI Coach is ready. Chat functionality is coming next.",
                    "info"
                );

            }
        );


    /* Add meal */

    $("#addMealBtn")
        ?.addEventListener(
            "click",
            () => {

                showToast(
                    "Meal logging will be connected next.",
                    "info"
                );

            }
        );


    /* Habits */

    $$(".habit-checkbox")
        .forEach(
            checkbox => {

                checkbox.addEventListener(
                    "change",
                    () => {

                        toggleHabit(

                            checkbox.dataset.habit,

                            checkbox.checked

                        );

                    }
                );

            }
        );


    /* Meals */

    $$("[data-meal]")
        .forEach(
            meal => {

                meal.addEventListener(
                    "click",
                    () => {

                        toggleMeal(
                            meal.dataset.meal
                        );

                    }
                );

            }
        );


    /* Logout */

    $("#logoutBtn")
        ?.addEventListener(
            "click",
            logout
        );


    /* Escape */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeSidebar();

            }

        }
    );

}


/* =========================================================
   LOGOUT
========================================================= */

function logout() {

    const confirmed =
        window.confirm(
            "Are you sure you want to log out?"
        );


    if (!confirmed) return;


    window.location.href =
        "auth.html";

}


/* =========================================================
   INITIALIZE
========================================================= */

const dashboardData =
    loadDashboardData();


const userData =
    loadUserData();


function initializeDashboard() {

    const savedTheme =
        localStorage.getItem(
            STORAGE.theme
        ) || "light";


    applyTheme(
        savedTheme
    );


    updateUserUI();

    updateGreeting();

    updateDate();

    updateCalories();

    updateWater();

    updateWorkout();

    updateHabits();

    updateStreak();

    updateBMI();

    updateMeals();

    setupNavigation();

    setupScrollSpy();

    setupEvents();

}


document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
);