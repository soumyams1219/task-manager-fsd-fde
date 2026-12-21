export type TaskPriority = "Low" | "Medium" | "High";

export type TaskStatus =
  | "pending"
  | "in-progress"
  | "completed";

export type TaskFilterStatus = "All" | TaskStatus;

export type TaskSortOption =
  | "newest"
  | "priority-desc"
  | "priority-asc"
  | "due-date-asc";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
}

export type TaskFormData = Omit<Task, "id" | "status">;
