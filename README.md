# Capybara Task Tracker

A lightweight, interactive task management application that combines productivity tracking with a dynamic capybara-based feedback system.

The application allows users to create, complete, and remove tasks while providing real-time visual feedback based on their overall task completion progress.

## Overview

**Capybara Task Tracker** is a front-end web application designed to make everyday task management more engaging.

The application calculates the user's task completion percentage and dynamically updates:

* The progress bar
* The capybara's current mood
* A motivational status message
* A completion animation

The project is implemented entirely with vanilla JavaScript and does not require any external libraries or frameworks.

## Features

### Task Management

* Add new tasks
* Mark tasks as completed or incomplete
* Delete tasks
* Press `Enter` to add a task quickly
* Automatically update the task list after every change

### Progress Tracking

* Calculates completion percentage in real time
* Displays progress through a visual progress bar
* Handles empty task lists gracefully

### Dynamic Feedback

The capybara's state changes according to the user's progress.

| Completion | State                |
| ---------: | -------------------- |
|         0% | 🦫 Waiting for tasks |
|      1–29% | 🦫 Getting started   |
|     30–49% | 🛁 Relaxing          |
|     50–74% | 🌸 Making progress   |
|     75–99% | 🌺 Almost finished   |
|       100% | ✨ Fully completed    |

### Animation

Completing a task triggers a short capybara bounce animation, providing immediate visual feedback to the user.

## Technologies

* **HTML5** — Application structure
* **CSS3** — Layout, styling, transitions, and animations
* **JavaScript (ES6+)** — Application logic and DOM manipulation

No external dependencies are required.

## Project Structure

```text
capybara-task-tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### `index.html`

Contains the structure of the application, including:

* Task input
* Task list
* Progress indicator
* Capybara display
* Status message

### `style.css`

Responsible for the application's visual design, layout, responsive styling, and animations.

### `script.js`

Contains the core application logic, including task creation, completion tracking, deletion, rendering, and progress calculation.

## Application Logic

Tasks are maintained in an in-memory JavaScript array:

```javascript
const tasks = [];
```

Each task is represented as an object containing its text, completion state, and unique identifier:

```javascript
{
    text: "Complete assignment",
    done: false,
    id: 123456789
}
```

### Progress Calculation

The completion percentage is calculated using:

```text
Completion Percentage =
(Completed Tasks / Total Tasks) × 100
```

For example, if 3 out of 5 tasks are completed:

```text
(3 / 5) × 100 = 60%
```

The resulting percentage determines the current capybara mood and progress bar value.

## Core Functions

### `addTask()`

Validates the input and creates a new task object.

### `toggleTask(id)`

Finds a task using its unique ID and switches its completion status.

### `deleteTask(id)`

Removes a task from the task array using its unique ID.

### `render()`

Rebuilds the task list in the DOM based on the current task data.

### `updateMeter()`

Calculates the current completion percentage and updates the progress bar, capybara emoji, and status message.

### `bounceCapy()`

Triggers the capybara completion animation whenever a task is marked as completed.

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Open the Project

Navigate to the project directory:

```bash
cd capybara-task-tracker
```

### 3. Run the Application

Open `index.html` directly in a web browser.

Alternatively, use the **Live Server** extension in Visual Studio Code for development.

## Current Limitations

The current version stores tasks only in memory.

This means that refreshing or closing the browser will reset the task list.

The application also does not currently include:

* User accounts
* Persistent storage
* Task deadlines
* Task categories
* Task editing
* Backend functionality

## Future Improvements

Potential improvements include:

* **Local Storage** — Persist tasks between browser sessions
* **Task Editing** — Allow users to modify existing tasks
* **Deadlines** — Add due dates and reminders
* **Categories** — Organize tasks by subject or priority
* **Dark Mode** — Provide an alternative visual theme
* **Statistics** — Track productivity over time
* **Achievements** — Reward users for maintaining completion streaks
* **Responsive Improvements** — Further optimize the interface for mobile devices
* **Backend Integration** — Support accounts and cloud-based task synchronization

## Purpose

This project was developed as a simple demonstration of front-end web development concepts, including:

* DOM manipulation
* JavaScript arrays and objects
* Event handling
* Dynamic UI rendering
* Conditional logic
* Progress calculations
* CSS animations

## License

This project is intended for educational and personal use.
