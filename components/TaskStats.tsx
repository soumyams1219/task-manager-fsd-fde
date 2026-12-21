
"use client";

interface TaskStatsProps {
  total: number;
  completed: number;
  pending: number;
  inProgress: number;
}

export default function TaskStats({
  total,
  completed,
  pending,
  inProgress,
}: TaskStatsProps) {
  const completionRate =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  const statItems = [
    {
      label: "Total Tasks",
      value: total,
      caption: "All tracked tasks",
      valueColor: "text-slate-900 dark:text-zinc-50",
      topAccent: "border-t-blue-600",
      badgeBg:
        "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
      iconPath:
        "M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z",
    },
    {
      label: "Pending",
      value: pending,
      caption: "Waiting to start",
      valueColor: "text-amber-700 dark:text-amber-400",
      topAccent: "border-t-amber-500",
      badgeBg:
        "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
      iconPath:
        "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    },
    {
      label: "In Progress",
      value: inProgress,
      caption: "Currently working on",
      valueColor: "text-blue-700 dark:text-blue-400",
      topAccent: "border-t-blue-500",
      badgeBg:
        "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
      iconPath:
        "M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    },
    {
      label: "Completed",
      value: completed,
      caption: `${completionRate}% of total`,
      valueColor: "text-green-700 dark:text-green-400",
      topAccent: "border-t-green-600",
      badgeBg:
        "bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-300",
      iconPath:
        "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    },
  ];

  return (
    <section aria-label="Task statistics" className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {statItems.map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border border-slate-200 border-t-4 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${item.topAccent}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                {item.label}
              </p>
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.badgeBg}`}
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={item.iconPath}
                  />
                </svg>
              </span>
            </div>

            <p
              className={`mt-2 text-4xl font-bold tracking-tight tabular-nums ${item.valueColor}`}
            >
              {item.value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
              {item.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
            Overall Progress
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold tabular-nums ${total > 0 && completionRate === 100
                ? "bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-300"
                : "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
              }`}
          >
            {completed} of {total} completed ({completionRate}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"
        >
          <div
            className={`h-full rounded-full transition-all duration-200 ${total > 0 && completionRate === 100
                ? "bg-green-600 dark:bg-green-500"
                : "bg-blue-600 dark:bg-blue-500"
              }`}
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
