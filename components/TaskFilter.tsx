"use client";

import type { ChangeEvent } from "react";
import type { TaskFilterStatus, TaskSortOption } from "@/types/task";

interface TaskFilterProps {
  activeFilter: TaskFilterStatus;
  onFilterChange: (filter: TaskFilterStatus) => void;
  counts: Record<TaskFilterStatus, number>;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: TaskSortOption;
  onSortChange: (sortBy: TaskSortOption) => void;
}

const FILTER_OPTIONS: TaskFilterStatus[] = ["All", "pending", "in-progress", "completed"];
const FILTER_LABELS: Record<TaskFilterStatus, string> = {
  All: "All",
  pending: "Pending",
  "in-progress": "In Progress",
  completed: "Completed",
};
export default function TaskFilter({
  activeFilter,
  onFilterChange,
  counts,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: TaskFilterProps) {
  return (
    <section
      aria-label="Search, sort, and filter tasks"
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:p-6"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
          Filter Tasks
        </span>

        <div
          role="group"
          aria-label="Task status filter"
          className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onFilterChange(option)}
                aria-pressed={isActive}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-zinc-900 sm:text-sm ${isActive
                  ? "bg-blue-600 text-white shadow-xs hover:bg-blue-700"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                  }`}
              >
                <span>{FILTER_LABELS[option]}</span>
                <span
                  className={`inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${isActive
                    ? "bg-white/20 text-white"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700"
                    }`}
                >
                  {counts[option]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 border-t border-slate-100 pt-4 dark:border-zinc-800 sm:grid-cols-[1fr_230px]">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="task-search"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400"
          >
            Search
          </label>
          <div className="relative flex items-center">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            <input
              id="task-search"
              type="search"
              value={searchQuery}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search by title or description..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-10 text-sm text-slate-900 transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:hover:border-zinc-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2 cursor-pointer rounded-md px-1.5 py-0.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="task-sort"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400"
          >
            Sort By
          </label>
          <select
            id="task-sort"
            value={sortBy}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              onSortChange(event.target.value as TaskSortOption)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-600"
          >
            <option value="newest">Default (Newest First)</option>
            <option value="priority-desc">Priority (High to Low)</option>
            <option value="priority-asc">Priority (Low to High)</option>
            <option value="due-date-asc">Due Date (Earliest First)</option>
          </select>
        </div>
      </div>
    </section>
  );
}
