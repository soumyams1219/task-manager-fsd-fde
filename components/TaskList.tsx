"use client";

import TaskCard from "@/components/TaskCard";
import type {
  Task,
  TaskFilterStatus,
  TaskFormData,
  TaskStatus,
} from "@/types/task";

interface TaskListProps {
  tasks: Task[];
  activeFilter: TaskFilterStatus;
  searchQuery: string;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onUpdateTask: (id: string, updates: TaskFormData) => void;
  onDeleteTask: (id: string) => void;
}

const EMPTY_STATES: Record<
  TaskFilterStatus,
  { heading: string; description: string }
> = {
  All: {
    heading: "No tasks yet",
    description:
      "Add your first task using the form above to start tracking daily activities.",
  },
  pending: {
    heading: "No pending tasks",
    description: "There are no pending tasks at the moment.",
  },
  "in-progress": {
    heading: "No tasks in progress",
    description: "Tasks you start working on will appear here.",
  },
  completed: {
    heading: "No completed tasks yet",
    description: "Completed tasks will appear here.",
  },
};

export default function TaskList({
  tasks,
  activeFilter,
  searchQuery,
  onStatusChange,
  onUpdateTask,
  onDeleteTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    const trimmedSearch = searchQuery.trim();
    const emptyState = trimmedSearch
      ? {
        heading: "No matching tasks found",
        description: `No tasks matched "${trimmedSearch}" under the ${activeFilter} filter.`,
      }
      : EMPTY_STATES[activeFilter];

    return (
      <section className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-xs dark:border-zinc-700 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
          {emptyState.heading}
        </h3>
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-600 dark:text-zinc-400">
          {emptyState.description}
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Task list" className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
          {activeFilter === "All"
            ? "All Tasks"
            : `${activeFilter === "in-progress"
              ? "In Progress"
              : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Tasks`}
        </h2>
        <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </span>
      </div>

      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskCard
              task={task}
              onStatusChange={onStatusChange}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
