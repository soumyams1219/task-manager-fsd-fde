"use client";

import { useState, useSyncExternalStore } from "react";
import TaskFilter from "@/components/TaskFilter";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskStats from "@/components/TaskStats";
import {
  getServerTasksSnapshot,
  getTasksSnapshot,
  subscribeToTasks,
  updateStoredTasks,
} from "@/lib/task-storage";
import type {
  Task,
  TaskFilterStatus,
  TaskFormData,
  TaskPriority,
  TaskSortOption,
} from "@/types/task";

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
};

function createTaskId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function sortTasks(tasks: Task[], sortBy: TaskSortOption): Task[] {
  if (sortBy === "newest") {
    return tasks;
  }

  return [...tasks].sort((a, b) => {
    if (sortBy === "priority-desc") {
      return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    }
    if (sortBy === "priority-asc") {
      return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    }
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });
}

export default function TaskManager() {
  const tasks = useSyncExternalStore(
    subscribeToTasks,
    getTasksSnapshot,
    getServerTasksSnapshot,
  );
  const [filter, setFilter] = useState<TaskFilterStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<TaskSortOption>("newest");

  const totalCount = tasks.length;
  const completedCount = tasks.filter(
    (task) => task.status === "Completed",
  ).length;
  const pendingCount = tasks.filter((task) => task.status === "Pending").length;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleTasks = sortTasks(
    tasks.filter((task) => {
      const matchesStatus = filter === "All" || task.status === filter;
      if (!matchesStatus) return false;
      if (!normalizedQuery) return true;
      return (
        task.title.toLowerCase().includes(normalizedQuery) ||
        task.description.toLowerCase().includes(normalizedQuery)
      );
    }),
    sortBy,
  );

  function handleAddTask(formData: TaskFormData) {
    const newTask: Task = {
      id: createTaskId(),
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      status: "Pending",
      dueDate: formData.dueDate,
    };

    updateStoredTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleToggleStatus(id: string) {
    updateStoredTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Pending" ? "Completed" : "Pending",
            }
          : task,
      ),
    );
  }

  function handleUpdateTask(id: string, updates: TaskFormData) {
    updateStoredTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task,
      ),
    );
  }

  function handleDeleteTask(id: string) {
    updateStoredTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id),
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <TaskStats
        total={totalCount}
        completed={completedCount}
        pending={pendingCount}
      />
      <TaskForm onAddTask={handleAddTask} />
      <TaskFilter
        activeFilter={filter}
        onFilterChange={setFilter}
        counts={{
          All: totalCount,
          Pending: pendingCount,
          Completed: completedCount,
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <TaskList
        tasks={visibleTasks}
        activeFilter={filter}
        searchQuery={searchQuery}
        onToggleStatus={handleToggleStatus}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}
