# AI Usage Documentation

## Project: Smart Task Manager

### 1. AI Tools Used

- **Google Antigravity:** AI-assisted project development, implementation, UI improvements and code review.
- **Technology Stack:** Next.js, React, TypeScript and Tailwind CSS.

AI tools were used to support development and learning. All suggested changes were reviewed, manually applied where appropriate and tested before being retained.

### 2. How AI Was Used

AI assistance was used throughout the project to:

- Understand assignment requirements.
- Plan the application structure and component responsibilities.
- Implement task management functionality.
- Improve the user interface and responsive layout.
- Introduce TypeScript interfaces and union types.
- Implement typed React state, component props and event handlers.
- Improve form validation and LocalStorage data handling.
- Review code and resolve implementation issues.
- Verify the application using TypeScript checks and a production build.

The existing Smart Task Manager was upgraded incrementally rather than rebuilt from scratch.

### 3. Prompts Used

**Prompt 1 – Project Planning**

> Act as a senior Next.js developer and beginner-friendly mentor. Plan a local CRUD task manager using Next.js App Router, React, TypeScript, and Tailwind CSS. Explain components, data flow, and implementation steps. Do not generate the full application at once.

**Prompt 2 – Application Implementation**

> Inspect my existing project. Implement typed local CRUD operations using React useState, controlled inputs, validation, and immutable state updates. Explain each changed file. Do not add a backend, database, or unnecessary dependencies.

**Prompt 3 – Persistence and State Management**

> Inspect my existing project. Implement LocalStorage persistence, search, sorting, delete confirmation and progress indicators. Preserve existing functionality.

**Prompt 4 – UI Design Improvement**

> Improve the visual design of the Smart Task Manager with a clean, modern and professional design. Add subtle shadows, rounded corners, improved typography, hover effects and responsive styling. Preserve all existing functionality. Make task summary counts and filter tabs more visible. Use balanced spacing, a subtle background gradient and attractive, consistent task cards.

**Prompt 5 – Code Review and Testing**

> Review my Smart Task Manager code for TypeScript errors, validation issues, incorrect state updates, missing React keys and CRUD functionality problems. Explain any issues and suggest appropriate test cases. Do not rewrite the entire application.

**Prompt 6 – TypeScript Essentials Upgrade**

> Inspect my existing Next.js App Router task manager and improve its TypeScript type safety. Define a Task interface and TaskStatus union type with pending, in-progress and completed values. Use typed React state with useState<Task[]>, typed component props, typed callbacks, typed input and form events, and validation. Preserve existing functionality, styling and LocalStorage persistence. Explain the changes step by step.

### 4. Files Created or Updated

| File | Purpose |
|---|---|
| `app/page.tsx` | Main application page |
| `app/layout.tsx` | Root layout |
| `app/globals.css` | Global styling |
| `components/TaskManager.tsx` | Main task management logic and typed React state |
| `components/TaskForm.tsx` | Controlled form and typed form events |
| `components/TaskCard.tsx` | Individual task details, editing and status changes |
| `components/TaskList.tsx` | Displays the task collection and empty states |
| `components/TaskFilter.tsx` | Filtering, search and sorting controls |
| `components/TaskStats.tsx` | Displays task statistics |
| `lib/task-storage.ts` | LocalStorage persistence, data validation and status migration |
| `lib/task-validation.ts` | Task title validation |
| `types/task.ts` | TypeScript interfaces, union types and task-related definitions |
| `README.md` | Project documentation |
| `AI_USAGE.md` | AI collaboration documentation |

### 5. AI-Assisted Implementation

The following concepts and features were implemented or improved with AI assistance.

#### React State Management

- Used `useState<Task[]>` to manage the task collection.
- Used `useEffect` to load saved tasks and persist changes.
- Added a loading flag to prevent the initial empty state from overwriting saved tasks.

#### TypeScript Interfaces and Union Types

- Created a `Task` interface to define the structure of task objects.
- Created `TaskStatus` with three allowed values: `pending`, `in-progress` and `completed`.
- Defined types for task priority, filtering, sorting and form data.

#### Typed Component Props and Callbacks

- Added explicit types for reusable component props.
- Defined typed callback functions for adding, editing, deleting and changing task status.

#### Typed Event Handlers

- Used React event types such as `ChangeEvent` and `FormEvent`.
- Applied appropriate event types to form submission and input changes.

#### Validation and Type Guards

- Created a separate task title validation function.
- Prevented empty and whitespace-only task submissions.
- Enforced a minimum title length of three characters.
- Added a type guard to validate stored task status values.

#### CRUD Operations and Immutable Updates

- Implemented task creation, reading, updating and deletion.
- Used `map()` to update existing tasks.
- Used `filter()` to remove tasks.
- Used immutable object and array updates instead of directly mutating React state.

#### LocalStorage Persistence

- Implemented browser-based task persistence.
- Restored saved tasks after refreshing the browser.
- Validated stored task data before using it.
- Added conversion of older saved status values to the new status format.

#### Other Features

- Generated unique task IDs using `crypto.randomUUID()` with a fallback.
- Implemented task statistics for Total, Completed, Pending and In Progress.
- Added search, filtering and sorting.
- Improved responsive styling and task card presentation.

### 6. Errors and Improvements

During development, AI assistance was used to review and improve:

- TypeScript type definitions and component props.
- Task status handling and filtering.
- Safe LocalStorage data handling.
- React state updates and persistence.
- Form validation.
- Component organisation and code readability.
- Responsive layout and visual consistency.

One important architectural improvement was replacing the previous `useSyncExternalStore` task management approach with typed React state using `useState<Task[]>`, while retaining LocalStorage persistence.

The updated implementation was checked to ensure that existing task management features continued to work.

### 7. Testing and Verification

The application was tested after implementing the TypeScript improvements.

| Test Case | Expected Result | Result |
|---|---|---|
| Add a valid task | Task appears in the list | Passed |
| Submit an empty or whitespace-only title | Validation prevents submission | Passed |
| Enter a title shorter than 3 characters | Validation error appears | Passed |
| Edit a task | Updated details appear | Passed |
| Change task status | Selected status and statistics update | Passed |
| Delete a task | Selected task is removed | Passed |
| Apply status filters | Matching tasks are displayed | Passed |
| Search and sort tasks | Results update correctly | Passed |
| Refresh the browser | Saved tasks are restored | Passed |

**Technical verification:**

| Command | Result |
|---|---|
| `npx tsc --noEmit` | Passed – No TypeScript errors |
| `npm run build` | Passed – Production build successful |
| Manual application testing | Passed – Application functionality verified |

### 8. What I Learned

Through this project, I learned and practised:

- Defining TypeScript interfaces and type aliases.
- Using union types to restrict allowed values.
- Managing typed React state with `useState<Task[]>`.
- Defining reusable components with typed props.
- Handling typed form and input events.
- Implementing validation and type guards.
- Updating React state immutably.
- Using `map()` and `filter()` for task operations.
- Preserving application data with LocalStorage.
- Building reusable components in Next.js.
- Implementing search, filters, sorting and dynamic statistics.
- Reviewing and testing AI-generated suggestions.
- Understanding code changes rather than relying only on AI-generated implementation.

### 9. Conclusion

The Smart Task Manager was successfully upgraded as part of the TypeScript Essentials assignment.

The application uses TypeScript for safer data structures, React state, component props, callbacks and event handling. Existing task management features and LocalStorage persistence were preserved.

TypeScript validation, production build and manual application testing were completed successfully.