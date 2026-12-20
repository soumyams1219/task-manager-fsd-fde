import type { Task, TaskPriority, TaskStatus } from "@/types/task";

const STORAGE_KEY = "smart-task-manager.tasks.v1";
const EMPTY_TASKS: Task[] = [];

const VALID_PRIORITIES = new Set<TaskPriority>(["Low", "Medium", "High"]);
const VALID_STATUSES = new Set<TaskStatus>(["Pending", "Completed"]);

let cachedRaw: string | null = null;
let cachedTasks: Task[] = EMPTY_TASKS;
const listeners = new Set<() => void>();

function isValidTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.description === "string" &&
    typeof candidate.priority === "string" &&
    VALID_PRIORITIES.has(candidate.priority as TaskPriority) &&
    typeof candidate.status === "string" &&
    VALID_STATUSES.has(candidate.status as TaskStatus) &&
    typeof candidate.dueDate === "string"
  );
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
    return parsed.filter(isValidTask);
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

export function updateStoredTasks(updater: (prevTasks: Task[]) => Task[]): void {
  const currentTasks = getTasksSnapshot();
  const nextTasks = updater(currentTasks);
  const serialized = JSON.stringify(nextTasks);

  cachedRaw = serialized;
  cachedTasks = nextTasks;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Keep in-memory state updated if storage quota is exceeded or blocked.
    }
  }

  notifyListeners();
}
