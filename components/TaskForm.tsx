"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { validateTaskTitle } from "@/lib/task-validation";
import type { TaskFormData, TaskPriority } from "@/types/task";

interface TaskFormProps {
  onAddTask: (data: TaskFormData) => void;
}

const DEFAULT_PRIORITY: TaskPriority = "Medium";

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateTaskTitle(title);
    if (validationError) {
      setError(validationError);
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    });

    setTitle("");
    setDescription("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
    setError("");
  }

  function handleTitleChange(value: string) {
    setTitle(value);
    if (error) {
      setError("");
    }
  }

  return (
    <section
      aria-labelledby="create-task-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-1 border-b border-slate-100 pb-3.5 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="create-task-heading"
          className="text-lg font-semibold text-slate-900 dark:text-zinc-100"
        >
          Add New Task
        </h2>
        <span className="text-xs text-slate-500 dark:text-zinc-400">
          Fields marked <span className="font-semibold text-red-600">*</span>{" "}
          are required
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="task-title"
            className="text-sm font-medium text-slate-700 dark:text-zinc-300"
          >
            Title <span className="text-red-600">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              handleTitleChange(event.target.value)
            }
            placeholder="e.g., Prepare sprint review notes"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "task-title-error" : undefined}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20 dark:border-red-600"
                : "border-slate-300 hover:border-slate-400 focus:border-blue-600 focus:ring-blue-600/20 dark:border-zinc-700 dark:hover:border-zinc-600"
              }`}
          />
          {error && (
            <p
              id="task-title-error"
              role="alert"
              className="text-sm font-medium text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="task-description"
            className="text-sm font-medium text-slate-700 dark:text-zinc-300"
          >
            Description{" "}
            <span className="text-xs font-normal text-slate-500">
              (optional)
            </span>
          </label>
          <textarea
            id="task-description"
            rows={2}
            value={description}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
              setDescription(event.target.value)
            }
            placeholder="Add context or acceptance details..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="task-priority"
              className="text-sm font-medium text-slate-700 dark:text-zinc-300"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                setPriority(event.target.value as TaskPriority)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="task-due-date"
              className="text-sm font-medium text-slate-700 dark:text-zinc-300"
            >
              Due Date{" "}
              <span className="text-xs font-normal text-slate-500">
                (optional)
              </span>
            </label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setDueDate(event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-zinc-800">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none active:bg-blue-800 dark:focus-visible:ring-offset-zinc-900 sm:w-auto"
          >
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
}
