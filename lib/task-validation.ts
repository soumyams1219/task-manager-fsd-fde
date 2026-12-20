/** Validates a task title and returns an error message, or an empty string if valid. */
export function validateTaskTitle(title: string): string {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    return "Task title is required and cannot be empty or whitespace.";
  }
  if (trimmedTitle.length < 3) {
    return "Task title must be at least 3 characters long.";
  }
  return "";
}
