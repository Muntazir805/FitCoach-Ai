# FitAI --- AI Fitness Coach

A modern **frontend fitness coaching prototype** built for the SMIT Mini
Hackathon using **HTML5, CSS3, Bootstrap 5, and vanilla JavaScript**.

FitAI helps users create a fitness profile, calculate BMI and daily
calorie targets, track daily habits, monitor water and workout progress,
and interact with a simple predefined AI Coach interface.

> **Note:** FitAI is a frontend prototype for fitness planning and
> learning purposes. BMI and calorie calculations are estimates and are
> not medical advice.

## Features

-   User registration and login UI
-   Fitness onboarding and goal selection
-   BMI calculation and BMI category
-   Personalized daily calorie target
-   Mifflin--St Jeor BMR calculation
-   Activity-level calorie adjustment
-   Quick live BMI calculator
-   Workout tracking
-   Water tracking
-   Daily habit tracker
-   Streak counter
-   Progress dashboard
-   Nutrition tracking
-   Predefined AI Coach chatbot UI
-   Dark/light mode with saved preference
-   LocalStorage persistence
-   Responsive desktop, tablet and mobile UI
-   Smooth navigation and polished dashboard interface

## Technology Stack

  Technology        Purpose
  ----------------- ---------------------------------------------------
  HTML5             Semantic page structure
  CSS3              Custom styling, responsive layouts and animations
  Bootstrap 5       Responsive grid and UI utilities
  JavaScript        Application logic and interactivity
  Bootstrap Icons   Interface icons
  LocalStorage      Client-side persistence
  Unsplash          Fitness imagery

## Project Structure

``` text
FitAI/
│
├── index.html
├── auth.html
├── onboarding.html
├── dashboard.html
│
├── css/
│   ├── style.css
│   ├── auth.css
│   ├── onboarding.css
│   └── dashboard.css
│
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── onboarding.js
│   └── dashboard.js
│
└── README.md
```

## Application Flow

``` text
Landing Page
     ↓
Register / Login
     ↓
Fitness Onboarding
     ↓
BMI + Calorie Calculation
     ↓
Personalized Dashboard
     ↓
Track Water / Workouts / Habits
     ↓
Monitor Progress
     ↓
AI Coach
```

## Data Flow

The pages communicate through browser LocalStorage:

``` text
auth.js
   ↓
fitcoach_users
fitcoach_current_user
   ↓
onboarding.js
   ↓
fitai-profile
   ↓
dashboard.js
   ↓
Personalized Dashboard
```

Dashboard activity is stored separately in:

``` text
fitai-dashboard
```

The theme preference is stored in:

``` text
fitai-theme
```

## BMI Calculator

BMI is calculated using:

``` text
BMI = weight (kg) / height² (m)
```

The prototype uses these categories:

             BMI Category
  -------------- -------------
      Below 18.5 Underweight
    18.5 -- 24.9 Healthy
      25 -- 29.9 Overweight
             30+ Obesity

BMI is a general screening measure and does not account for every factor
affecting health or body composition.

## Calorie Calculator

FitAI estimates BMR using the **Mifflin--St Jeor equation** and then
applies an activity multiplier.

Goal adjustments used by the prototype:

  Goal                  Adjustment
  ------------------- ------------
  Lose Weight            -400 kcal
  Stay Fit                  0 kcal
  Improve Endurance      +150 kcal
  Build Muscle           +300 kcal

These are prototype estimates, not individualized medical or nutritional
advice.

## Running the Project

No backend or build process is required.

### Using VS Code Live Server

1.  Open the project folder in VS Code.
2.  Install the **Live Server** extension.
3.  Right-click `index.html`.
4.  Select **Open with Live Server**.

You can also open `index.html` directly in a modern browser.

## Browser Support

Use a modern browser such as:

-   Google Chrome
-   Microsoft Edge
-   Mozilla Firefox
-   Safari

JavaScript must be enabled because the application relies on DOM
manipulation, browser events and LocalStorage.

## UI / UX

The project focuses on:

-   Clear visual hierarchy
-   Consistent spacing and typography
-   Responsive layouts
-   Dark/light theme consistency
-   Smooth navigation
-   Clear call-to-action buttons
-   Form validation and feedback
-   Card-based dashboard organization
-   Mobile-friendly interaction
-   Minimal visual clutter

## Limitations

FitAI is a **frontend prototype**, not a production fitness platform.

It currently has:

-   No backend server
-   No real database
-   No secure authentication
-   No real AI API
-   No cloud synchronization
-   No medical assessment

Authentication and fitness data are stored in browser LocalStorage and
therefore should not be treated as secure production authentication.

## Future Improvements

-   Real backend authentication
-   Database integration
-   Node.js/Express backend
-   MongoDB or Firebase
-   Real AI fitness assistant
-   Personalized workout generation
-   Personalized meal planning
-   Historical progress charts
-   Weight tracking
-   Sleep tracking
-   Exercise library
-   Notifications and reminders
-   Cloud synchronization
-   Secure user accounts
-   PWA/mobile application

## Hackathon Focus

This project was created as an **SMIT Mini Hackathon frontend
prototype**.

The purpose is to demonstrate practical JavaScript fundamentals through
a working application:

``` text
HTML
  +
CSS
  +
Bootstrap
  +
JavaScript
  +
DOM
  +
Events
  +
Functions
  +
Arrays & Objects
  +
LocalStorage
  =
Interactive Fitness Coach
```

## Author

**Muntazir Hussain Panhwar**

Computer Science Graduate\
MERN Stack Trainee\
Frontend Developer Intern

## License

This project was created for educational and hackathon purposes.
