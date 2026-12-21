
import type { Task, TaskPriority, TaskStatus } from "@/types/task";

const STORAGE_KEY = "smart-task-manager.tasks.v1";
const EMPTY_TASKS: Task[] = [];

const VALID_PRIORITIES = new Set<TaskPriority>(["Low", "Medium", "High"]);

const VALID_STATUSES = new Set<TaskStatus>([
  "pending",
  "in-progress",
  "completed",
]);
// Checks whether a value is a valid TaskStatus.
function isTaskStatus(value: unknown): value is TaskStatus {
  return (
    typeof value === "string" &&
    VALID_STATUSES.has(value as TaskStatus)
  );
}
let cachedRaw: string | null = null;
let cachedTasks: Task[] = EMPTY_TASKS;
const listeners = new Set<() => void>();

// Converts old saved status values into the new format.
// Converts old saved status values into the new format.
function normalizeStatus(value: unknown): TaskStatus | null {
  if (value === "Pending") return "pending";
  if (value === "Completed") return "completed";

  if (isTaskStatus(value)) {
    return value;
  }

  return null;
}

// Checks and converts stored task data.
function normalizeTask(value: unknown): Task | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const candidate = value as Record<string, unknown>;
  const status = normalizeStatus(candidate.status);

  if (
    typeof candidate.id !== "string" ||
    typeof candidate.title !== "string" ||
    typeof candidate.description !== "string" ||
    typeof candidate.priority !== "string" ||
    !VALID_PRIORITIES.has(candidate.priority as TaskPriority) ||
    status === null ||
    typeof candidate.dueDate !== "string"
  ) {
    return null;
  }

  return {
    id: candidate.id,
    title: candidate.title,
    description: candidate.description,
    priority: candidate.priority as TaskPriority,
    status,
    dueDate: candidate.dueDate,
  };
}

function parseStoredTasks(raw: string | null): Task[] {
  if (!raw) {
    return EMPTY_TASKS;
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return EMPTY_TASKS;
    }

    return parsed
      .map(normalizeTask)
      .filter((task): task is Task => task !== null);
  } catch {
    return EMPTY_TASKS;
  }
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeToTasks(listener: () => void): () => void {
  listeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
      cachedRaw = null;
      listener();
    }
  }

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);

    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function getTasksSnapshot(): Task[] {
  if (typeof window === "undefined") {
    return EMPTY_TASKS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (raw === cachedRaw) {
      return cachedTasks;
    }

    cachedRaw = raw;
    cachedTasks = parseStoredTasks(raw);

    return cachedTasks;
  } catch {
    return cachedTasks;
  }
}

export function getServerTasksSnapshot(): Task[] {
  return EMPTY_TASKS;
}

export function updateStoredTasks(
  updater: (prevTasks: Task[]) => Task[],
): void {
  const currentTasks = getTasksSnapshot();
  const nextTasks = updater(currentTasks);
  const serialized = JSON.stringify(nextTasks);

  cachedRaw = serialized;
  cachedTasks = nextTasks;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Keep in-memory state updated if storage is unavailable.
    }
  }

  notifyListeners();
}
// Saves the latest React task state to LocalStorage.
export function saveTasks(tasks: Task[]): void {
  const serialized = JSON.stringify(tasks);

  cachedRaw = serialized;
  cachedTasks = tasks;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Keep the in-memory cache updated if storage is unavailable.
    }
  }
}