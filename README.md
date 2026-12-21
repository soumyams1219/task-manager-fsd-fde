# Smart Task Manager

A modern, responsive task management application built using **Next.js, React, TypeScript and Tailwind CSS**. This project was upgraded as part of the TypeScript Essentials assignment to practise strong typing, reusable components, React state management, event handling and form validation.

## Project Overview

The Smart Task Manager allows users to create, view, update, delete and organise tasks through a responsive dashboard.

It uses React state for task management and browser LocalStorage for data persistence. No backend or external database is required.

## Technologies Used

- **Next.js** – App Router
- **React** – Component-based UI and state management
- **TypeScript** – Static typing and type safety
- **Tailwind CSS** – Responsive styling
- **Browser LocalStorage** – Persistent task storage

## Features

### Task Management (CRUD)

- Create tasks with a title, description, priority and optional due date.
- View tasks displayed in individual cards.
- Edit existing task details.
- Delete tasks.
- Change task status between Pending, In Progress and Completed.

### Dashboard Statistics

- Total Tasks
- Completed Tasks
- Pending Tasks
- In Progress Tasks

Statistics update automatically when tasks are added, edited or their status changes.

### Search, Filters and Sorting

- Search tasks by title and description.
- Filter tasks by All, Pending, In Progress and Completed.
- Sort tasks by newest, priority and due date.
- Display appropriate empty states when no tasks match the selection.

### Form Validation

- Task title is mandatory.
- Empty and whitespace-only titles are rejected.
- Titles must contain at least three characters.
- Validation errors are displayed to the user.
- Form fields reset after successful submission.

### Data Persistence

- Tasks are saved in browser LocalStorage.
- Existing tasks are restored after refreshing the page.
- Stored task data is validated before being used.
- Older saved status values are converted to the updated status format.

### Responsive Design

- Responsive dashboard layout.
- Modern task cards and priority indicators.
- Supports desktop and mobile screen sizes.
- Includes a dark-mode-compatible interface.

## TypeScript Concepts Implemented

### 1. Interfaces

A `Task` interface defines the structure of every task in `types/task.ts`.

```ts
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
}
```

An interface ensures that every task follows the same structure and contains the required properties with their correct types.

### 2. Union Types

Union types restrict variables to a predefined set of allowed values.

```ts
export type TaskPriority = "Low" | "Medium" | "High";

export type TaskStatus =
  | "pending"
  | "in-progress"
  | "completed";
```

Other types include:

- `TaskFilterStatus` – defines the available task filters.
- `TaskSortOption` – defines the supported sorting options.
- `TaskFormData` – defines the task form data without the ID and status fields.

This prevents unsupported values from being used accidentally.

### 3. Typed React State

The task array uses a typed React state declaration in `TaskManager.tsx`.

```tsx
const [tasks, setTasks] = useState<Task[]>([]);
```

This ensures that the state contains an array of valid Task objects.

Other state variables manage the active filter, search query and sorting option.

### 4. Typed Component Props and Callbacks

Reusable components receive explicitly typed props.

For example, the task status callback is defined as:

```ts
onStatusChange: (id: string, status: TaskStatus) => void;
```

This ensures that the callback receives a task ID and a valid task status.

### 5. Typed Event Handlers

React form and input events use TypeScript event types.

Examples include:

```tsx
FormEvent<HTMLFormElement>
ChangeEvent<HTMLInputElement>
ChangeEvent<HTMLTextAreaElement>
ChangeEvent<HTMLSelectElement>
```

These types provide access to the correct event properties and help detect incorrect event usage during development.

### 6. Validation and Type Guards

Task titles are validated using the `validateTaskTitle()` function in `lib/task-validation.ts`.

A type guard in `lib/task-storage.ts` checks whether a stored status belongs to the allowed `TaskStatus` values.

```ts
function isTaskStatus(value: unknown): value is TaskStatus {
  return (
    typeof value === "string" &&
    VALID_STATUSES.has(value as TaskStatus)
  );
}
```

This helps ensure that invalid stored status values are not treated as valid task data.

### 7. Immutable State Updates

Task operations use array methods such as `map()` and `filter()` to update state without directly modifying the original array.

Examples:

- `map()` – updates an existing task.
- `filter()` – removes a selected task.
- Spread operator (`...`) – copies existing task properties when updating an object.

This follows React's recommended state update approach.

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
├── types/
│   └── task.ts
│
├── public/
├── README.md
├── AI_USAGE.md
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd task-manager-fsd-fde
```

Install dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### TypeScript Validation

```bash
npx tsc --noEmit
```

### Production Build

```bash
npm run build
```

## Testing and Verification

The application was checked for TypeScript compilation, production build and functional behaviour.

| Test | Expected Result |
|---|---|
| Add a valid task | Task appears in the list |
| Submit an empty title | Validation error; no task added |
| Submit a whitespace-only title | Validation error; no task added |
| Edit a task | Updated details appear |
| Change task status | Status and statistics update |
| Delete a task | Selected task disappears |
| Apply status filters | Only matching tasks appear |
| Search for a task | Matching tasks are displayed |
| Refresh the browser | Previously saved tasks are restored |

**Technical verification:**

- `npx tsc --noEmit` – Passed.
- `npm run build` – Passed.
- Manual application testing – Completed.

## Screenshots and Demo

Add your application screenshots to a `screenshots/` folder and update the links below.

```text
screenshots/
├── dashboard.png
├── task-status.png
└── mobile-view.png
```

- **Dashboard:** `screenshots/dashboard.png`
- **Task Status:** `screenshots/task-status.png`
- **Mobile View:** `screenshots/mobile-view.png`
- **Live Demo:** Add your Vercel deployment URL.
- **GitHub Repository:** https://github.com/soumyams1219/task-manager-fsd-fde

## Learning Outcomes

Through this assignment, I practised:

- Defining TypeScript interfaces and type aliases.
- Using union types to restrict allowed values.
- Managing typed React state with `useState<Task[]>`.
- Defining reusable components with typed props.
- Handling typed form and input events.
- Implementing form validation and type guards.
- Updating React state immutably.
- Preserving application data using LocalStorage.
- Running TypeScript checks and production builds.
- Reviewing and testing AI-assisted code changes.

## AI-Assisted Development

AI assistance was used during development to understand TypeScript concepts, review existing code, improve type safety and troubleshoot implementation issues.

The existing application was upgraded incrementally rather than rebuilt from scratch. Generated suggestions were reviewed, manually applied and tested.

Refer to `AI_USAGE.md` for details about AI-assisted development, prompts, code changes, fixes and verification.

## Known Limitations

- Tasks are stored locally in the browser and are not synchronised between devices.
- Clearing browser site data may remove saved tasks.
- The application does not currently use a backend or user authentication.

---

**Project:** Smart Task Manager  
**Assignment:** TypeScript Essentials – FSD + FDE  
**Stack:** Next.js | React | TypeScript | Tailwind CSS