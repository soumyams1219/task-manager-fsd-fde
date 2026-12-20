# AI Usage Documentation

## Project: Smart Task Manager

### 1. AI Tool Used

- **AI Tool:** Google Antigravity
- **Purpose:** AI-assisted planning, development, UI improvement, code review, and debugging.
- **Technology Stack:** Next.js, React, TypeScript, and Tailwind CSS.

### 2. How AI Was Used

AI assistance was used during different stages of the project to understand the requirements, plan the application structure, implement features, improve the user interface, and review the code.

AI-generated suggestions were reviewed and tested before being included in the project.

### 3. Prompts Used

**Prompt 1 – Project Planning**

> Act as a senior Next.js developer and beginner-friendly mentor. Plan a local CRUD task manager using Next.js App Router, React, TypeScript, and Tailwind CSS. Explain components, data flow, and implementation steps. Do not generate the full application at once.

**Prompt 2 – Application Implementation**

> Inspect my existing project. Implement typed local CRUD operations using React useState, controlled inputs, validation, and immutable state updates. Explain each changed file. Do not add a backend, database, or unnecessary dependencies.

**Prompt 3 – Persistence and State Management**

> Inspect my existing project. Implement localStorage persistence, search, sorting, delete confirmation, progress bar.

**Prompt 4 – UI Design Improvement**

> Improve the visual design of the Smart Task Manager. Improve the  task manager with a clean, modern, and professional design. Add subtle shadows, rounded corners, improved typography, hover effects, and responsive styling. Preserve all existing functionality. Make more visible task summary counts, filter tabs.Use a modern layout with balanced spacing.Add a subtle background gradient or decorative design using CSS.Display tasks in attractive, consistent cards.

**Prompt 5 – Code Review and Testing**

> Review my Smart Task Manager code for TypeScript errors, validation issues, incorrect state updates, missing React keys, and CRUD functionality problems. Explain any issues and suggest appropriate test cases. Do not rewrite the entire application.

### 4. Files Created or Updated

The following files form the main application structure:

| File | Purpose |
|---|---|
| `app/page.tsx` | Main application page |
| `app/layout.tsx` | Root layout |
| `app/globals.css` | Global styling |
| `components/TaskManager.tsx` | Main task management logic and state |
| `components/TaskForm.tsx` | Controlled form for adding tasks |
| `components/TaskCard.tsx` | Displays individual task information and actions |
| `components/TaskList.tsx` | Displays the task collection |
| `components/TaskFilter.tsx` | Task filtering, search, and sorting controls |
| `components/TaskStats.tsx` | Displays total, completed, and pending counts |
| `lib/task-storage.ts` | LocalStorage persistence and task storage updates |
| `lib/task-validation.ts` | Task title validation |
| `types/task.ts` | TypeScript task-related definitions |
| `README.md` | Project documentation |
| `AI_USAGE.md` | AI collaboration documentation |

### 5. AI-Assisted Implementation

The following concepts and features were developed with AI assistance:

- **React State Management:** Used React state and `useSyncExternalStore` to manage and subscribe to task data.
- **Controlled Inputs:** Managed form fields using React state.
- **CRUD Operations:** Implemented task creation, reading, updating, and deletion.
- **Validation:** Used a separate validation function to reject empty, whitespace-only, and titles shorter than three characters.
- **Immutable Updates:** Used `map()` to update tasks and `filter()` to delete or filter tasks without directly mutating the existing array.
- **Unique IDs:** Used `crypto.randomUUID()` with a fallback to identify tasks.
- **LocalStorage:** Implemented browser-based persistence so tasks remain available after refreshing the page.
- **Statistics:** Derived total, completed, and pending task counts from the task collection.
- **Search and Sorting:** Added task searching and sorting options.
- **Responsive UI:** Improved the layout and styling for different screen sizes.

### 6. Errors and Improvements

During development, AI assistance was used to review and improve:

- Task title validation.
- Safe LocalStorage data handling.
- Immutable task updates.
- TypeScript type definitions.
- React component organisation.
- Responsive layout and visual consistency.
- Task filtering, searching, and sorting logic.

Suggestions were reviewed against the project requirements before implementation.

### 7. Testing and Verification

The following areas should be verified before submission:

| Test Case | Expected Result |
|---|---|
| Add a valid task | Task should be added successfully |
| Submit an empty title | Validation error should appear |
| Submit a whitespace-only title | Validation error should appear |
| Enter a title shorter than 3 characters | Validation error should appear |
| Complete a task | Status should change to Completed |
| Edit a task | Updated details should appear |
| Delete a task | Selected task should be removed |
| Select Pending filter | Only pending tasks should appear |
| Select Completed filter | Only completed tasks should appear |
| Refresh the browser | Previously saved tasks should remain available |
| Check task statistics | Counts should update when tasks change |

**Additional verification commands:**

```bash
npx tsc --noEmit
npm run lint
```

Record the actual results after running the checks.

### 8. What I Learned

Through this project, I learned and practised:

- Building a React application using Next.js App Router.
- Using TypeScript interfaces and typed component props.
- Managing application data with React state.
- Handling form inputs and user events.
- Performing CRUD operations.
- Updating arrays immutably using `map()` and `filter()`.
- Validating user input.
- Using LocalStorage for browser-based persistence.
- Creating reusable React components.
- Implementing search, filters, sorting, and dynamic statistics.
- Using AI tools to support development, review code, and improve UI design.

