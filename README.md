# Smart Task Manager

A modern, responsive task management application developed using **Next.js, React, TypeScript, and Tailwind CSS**.

This project was developed as part of the Full Stack Development + Forward Deployment Engineering assignment. It allows users to manage daily activities by creating, viewing, editing, completing, searching, sorting, filtering, and deleting tasks.

## Features

### Task Management (CRUD)
- **Create Tasks:** Add tasks with a title, description, priority, and optional due date.
- **Read Tasks:** Display tasks using organized task cards.
- **Update Tasks:** Edit existing task details.
- **Change Status:** Toggle tasks between Pending and Completed.
- **Delete Tasks:** Remove tasks from the list.

### Validation
- Prevent empty task titles.
- Reject whitespace-only titles.
- Require a minimum of three characters.
- Display clear validation messages.

### Search, Filter and Sort
- Filter tasks by All, Pending, and Completed.
- Search tasks by title and description.
- Sort tasks by newest, priority, and due date.

### Dashboard Statistics
- Display total task count.
- Display completed task count.
- Display pending task count.
- Automatically update statistics when tasks change.

### Data Persistence
- Save tasks in browser LocalStorage.
- Retain tasks after refreshing or reopening the browser.
- Validate stored task data before using it.
- Listen for storage changes across browser tabs.

### User Interface
- Modern and professional dashboard design.
- Responsive layout for desktop, tablet, and mobile.
- Consistent task cards and priority indicators.
- Subtle shadows, rounded corners, and hover effects.
- Light and dark theme styling.

## Technology Stack

- **Next.js:** App Router
- **React:** Component-based UI
- **TypeScript:** Static typing and type safety
- **Tailwind CSS:** Responsive styling
- **React useState:** UI state management
- **React useSyncExternalStore:** External task store subscription
- **Browser LocalStorage:** Client-side data persistence

## Project Structure

```text
task-manager-fsd-fde/
│
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── TaskCard.tsx
│   ├── TaskFilter.tsx
│   ├── TaskForm.tsx
│   ├── TaskList.tsx
│   ├── TaskManager.tsx
│   └── TaskStats.tsx
│
├── lib/
│   ├── task-storage.ts
│   └── task-validation.ts
│
├── public/
│
├── types/
│   └── task.ts
│
├── .gitignore
├── AGENTS.md
├── AI_USAGE.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

## Application Architecture

| File | Responsibility |
|---|---|
| `app/page.tsx` | Main application page |
| `app/layout.tsx` | Root application layout |
| `app/globals.css` | Global styles |
| `components/TaskManager.tsx` | Coordinates task operations, state subscription, search, filtering and sorting |
| `components/TaskForm.tsx` | Handles task creation and form validation |
| `components/TaskCard.tsx` | Displays individual task details and actions |
| `components/TaskList.tsx` | Renders the task list |
| `components/TaskFilter.tsx` | Provides filtering, search and sorting controls |
| `components/TaskStats.tsx` | Displays task statistics |
| `lib/task-storage.ts` | Handles LocalStorage persistence and subscriptions |
| `lib/task-validation.ts` | Handles task title validation |
| `types/task.ts` | Defines TypeScript task types |

## Task Data Model

Each task contains the following properties:

| Property | Description |
|---|---|
| `id` | Unique task identifier |
| `title` | Task title |
| `description` | Task description |
| `priority` | Low, Medium, or High |
| `status` | Pending or Completed |
| `dueDate` | Optional task due date |

## State Management and Implementation

### React State Management

The application uses React's `useSyncExternalStore` to subscribe to the external task storage module and retrieve the current task data.

React's `useState` manages:
- Selected task filter.
- Search query.
- Sorting option.

### CRUD Operations

- **Create:** `handleAddTask()` creates a task with a unique ID using `crypto.randomUUID()`.
- **Read:** Tasks are retrieved from browser LocalStorage.
- **Update:** `handleUpdateTask()` uses `map()` to update existing task details.
- **Status Update:** `handleToggleStatus()` changes the task between Pending and Completed.
- **Delete:** `handleDeleteTask()` uses `filter()` to remove the selected task.

### Immutable State Updates

The application avoids directly modifying existing task arrays.

- `map()` creates updated task arrays.
- `filter()` creates arrays containing only matching tasks.
- The spread operator creates updated task objects.

### Form Validation

The `validateTaskTitle()` function in `lib/task-validation.ts`:

- Removes leading and trailing whitespace using `trim()`.
- Rejects empty titles.
- Rejects whitespace-only titles.
- Rejects titles shorter than three characters.
- Returns an empty string when the title is valid.

### LocalStorage Persistence

The `lib/task-storage.ts` module manages browser LocalStorage.

Storage key:

```text
smart-task-manager.tasks.v1
```

The module handles:
- Retrieving saved tasks.
- Validating stored task data.
- Parsing stored JSON safely.
- Updating and saving task data.
- Notifying subscribers about task changes.
- Listening for storage changes across browser tabs.

Tasks remain available after a browser refresh as long as browser storage is retained.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code or another code editor

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd task-manager-fsd-fde
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:3000
```

## Testing and Verification

The following test cases should be verified before submission.

| Test Case | Expected Result |
|---|---|
| Add a valid task | Task appears in the task list |
| Submit an empty title | Validation error is displayed |
| Submit whitespace-only title | Validation error is displayed |
| Submit a title shorter than 3 characters | Validation error is displayed |
| Submit a title with 3 or more characters | Task is accepted |
| Edit an existing task | Updated details are displayed |
| Delete a task | Selected task is removed |
| Complete a task | Status and statistics update |
| Select Pending filter | Only pending tasks appear |
| Select Completed filter | Only completed tasks appear |
| Search by title | Matching tasks appear |
| Search by description | Matching tasks appear |
| Sort by priority | Tasks are sorted by priority |
| Sort by due date | Tasks are sorted by due date |
| Refresh the browser | Previously saved tasks remain available |
| Check responsive layout | Interface adapts to different screen sizes |

### TypeScript Verification

Run the following command:

```bash
npx tsc --noEmit
```

### Lint Verification

Run:

```bash
npm run lint
```

Record the actual results of both commands after running them.

## Screenshots

### Desktop Dashboard
![Desktop Dashboard](screenshots/desktop-dashboard.png)

### Mobile Dashboard
![Mobile Dashboard](screenshots/mobile-dashboard.png)

### Validation
![Validation Error](screenshots/validation-error.png)

### Task Cards
![Task Cards](screenshots/task-cards.png)
```

## Limitations

- Task data is stored in browser LocalStorage.
- Data is specific to the browser and device.
- Clearing browser storage may remove saved tasks.
- No backend, database, or external API is used.
- Tasks are not automatically synchronized across different devices.

## Learning Outcomes

Through this assignment, I practised:

- Building reusable React components.
- Understanding Next.js App Router structure.
- Using TypeScript interfaces and typed props.
- Managing UI state with `useState`.
- Understanding `useSyncExternalStore`.
- Working with controlled form inputs and event handlers.
- Implementing Create, Read, Update and Delete operations.
- Updating arrays immutably using `map()` and `filter()`.
- Implementing form validation.
- Working with browser LocalStorage.
- Implementing search, filtering and sorting.
- Building responsive interfaces using Tailwind CSS.
- Using AI assistance responsibly and reviewing generated code.

## AI Usage

AI tools were used for project planning, implementation guidance, UI improvements, code review and documentation.

Refer to [AI_USAGE.md](AI_USAGE.md) for the AI prompts, development assistance and learning outcomes.

## Repository

**GitHub Repository: https://github.com/soumyams1219/task-manager-fsd-fde


