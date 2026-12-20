"use client";

import { useState, type FormEvent } from "react";
import { validateTaskTitle } from "@/lib/task-validation";
import type {
  Task,
  TaskFormData,
  TaskPriority,
  TaskStatus,
} from "@/types/task";

interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onUpdateTask: (id: string, updates: TaskFormData) => void;
  onDeleteTask: (id: string) => void;
}

const PRIORITY_STYLES: Record<
  TaskPriority,
  { badge: string; dot: string; borderAccent: string }
> = {
  Low: {
    badge:
      "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-950/60 dark:text-green-300 dark:ring-green-500/30",
    dot: "bg-green-500",
    borderAccent: "border-l-green-500",
  },
  Medium: {
    badge:
      "bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30",
    dot: "bg-amber-500",
    borderAccent: "border-l-amber-500",
  },
  High: {
    badge:
      "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-500/30",
    dot: "bg-red-500",
    borderAccent: "border-l-red-500",
  },
};

const STATUS_STYLES: Record<TaskStatus, string> = {
  Pending:
    "bg-slate-100 text-slate-700 ring-slate-500/20 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-600/40",
  Completed:
    "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-500/30",
};

function formatDueDate(dueDate: string): string {
  const parsed = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return dueDate;
  }
  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TaskCard({
  task,
  onToggleStatus,
  onUpdateTask,
  onDeleteTask,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editPriority, setEditPriority] = useState<TaskPriority>(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate);
  const [editError, setEditError] = useState("");

  const isCompleted = task.status === "Completed";
  const priorityStyle = PRIORITY_STYLES[task.priority];

  function handleStartEdit() {
    setIsConfirmingDelete(false);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate);
    setEditError("");
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setEditError("");
    setIsEditing(false);
  }

  function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateTaskTitle(editTitle);
    if (validationError) {
      setEditError(validationError);
      return;
    }

    onUpdateTask(task.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      dueDate: editDueDate,
    });
    setEditError("");
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <article className="rounded-xl border border-blue-300 bg-white p-5 shadow-sm dark:border-blue-800 dark:bg-zinc-900 sm:p-6">
        <div className="mb-3.5 flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-zinc-800">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Editing Task
          </span>
        </div>

        <form onSubmit={handleSaveEdit} noValidate className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`edit-title-${task.id}`}
              className="text-xs font-medium text-slate-700 dark:text-zinc-300"
            >
              Title <span className="text-red-600">*</span>
            </label>
            <input
              id={`edit-title-${task.id}`}
              type="text"
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                if (editError) setEditError("");
              }}
              aria-invalid={Boolean(editError)}
              aria-describedby={editError ? `edit-error-${task.id}` : undefined}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {editError && (
              <p
                id={`edit-error-${task.id}`}
                role="alert"
                className="text-xs font-medium text-red-600 dark:text-red-400"
              >
                {editError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`edit-description-${task.id}`}
              className="text-xs font-medium text-slate-700 dark:text-zinc-300"
            >
              Description
            </label>
            <textarea
              id={`edit-description-${task.id}`}
              rows={2}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`edit-priority-${task.id}`}
                className="text-xs font-medium text-slate-700 dark:text-zinc-300"
              >
                Priority
              </label>
              <select
                id={`edit-priority-${task.id}`}
                value={editPriority}
                onChange={(e) =>
                  setEditPriority(e.target.value as TaskPriority)
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`edit-due-date-${task.id}`}
                className="text-xs font-medium text-slate-700 dark:text-zinc-300"
              >
                Due Date
              </label>
              <input
                id={`edit-due-date-${task.id}`}
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-3 dark:border-zinc-800 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleCancelEdit}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-zinc-900"
            >
              Save Changes
            </button>
          </div>
        </form>
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col justify-between gap-4 rounded-xl border p-5 shadow-xs transition-shadow sm:flex-row sm:items-start sm:p-6 ${
        isCompleted
          ? "border-slate-200 bg-slate-50 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80"
          : "border-slate-200 bg-white hover:border-y-slate-300 hover:border-r-slate-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-y-zinc-700 dark:hover:border-r-zinc-700"
      } border-l-4 ${priorityStyle.borderAccent}`}
    >
      <div className="flex items-start gap-3.5">
        <input
          id={`toggle-${task.id}`}
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleStatus(task.id)}
          aria-label={`Mark "${task.title}" as ${isCompleted ? "Pending" : "Completed"}`}
          className="mt-1 h-4.5 w-4.5 shrink-0 cursor-pointer rounded border-slate-300 text-blue-600 accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-zinc-600 dark:bg-zinc-950 dark:focus-visible:ring-offset-zinc-900"
        />

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={`toggle-${task.id}`}
              className={`cursor-pointer text-base font-semibold tracking-tight break-words ${
                isCompleted
                  ? "text-slate-600 line-through decoration-slate-400 dark:text-zinc-300 dark:decoration-zinc-500"
                  : "text-slate-900 dark:text-zinc-100"
              }`}
            >
              {task.title}
            </label>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priorityStyle.badge}`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`}
              />
              {task.priority}
            </span>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[task.status]}`}
            >
              {task.status}
            </span>
          </div>

          {task.description && (
            <p
              className={`text-sm leading-relaxed break-words ${
                isCompleted
                  ? "text-slate-600 dark:text-zinc-300"
                  : "text-slate-600 dark:text-zinc-400"
              }`}
            >
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <div className="flex items-center gap-1.5 pt-0.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.75}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                  />
                </svg>
                Due: {formatDueDate(task.dueDate)}
              </span>
            </div>
          )}
        </div>
      </div>

      {isConfirmingDelete ? (
        <div
          role="alertdialog"
          aria-label={`Confirm deletion of ${task.title}`}
          className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-red-100 pt-3 dark:border-red-950/60 sm:border-t-0 sm:pt-0"
        >
          <span className="text-xs font-semibold text-red-600 dark:text-red-400">
            Delete task?
          </span>
          <button
            type="button"
            onClick={() => onDeleteTask(task.id)}
            className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-zinc-900"
          >
            Confirm
          </button>
          <button
            type="button"
            onClick={() => setIsConfirmingDelete(false)}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-900"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-slate-100 pt-3 dark:border-zinc-800 sm:flex sm:items-center sm:border-t-0 sm:pt-0">
          <button
            type="button"
            onClick={() => onToggleStatus(task.id)}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-center text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:focus-visible:ring-offset-zinc-900"
          >
            {isCompleted ? "Pending" : "Complete"}
          </button>
          <button
            type="button"
            onClick={handleStartEdit}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-center text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:focus-visible:ring-offset-zinc-900"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setIsConfirmingDelete(true)}
            className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-center text-xs font-medium text-red-700 transition-colors hover:border-red-300 hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/70 dark:focus-visible:ring-offset-zinc-900"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
