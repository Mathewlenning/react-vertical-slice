import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { readTask } from "../data/model";
import type { Task } from "../types/task";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export function TaskDetailsPage() {
  const { task_id } = useParams<{ task_id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [is_loading, setIsLoading] = useState(true);
  const [error_message, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let is_active = true;
    setIsLoading(true);
    setTask(null);
    setErrorMessage(null);

    async function loadTask() {
      if (!task_id) {
        if (is_active) {
          setErrorMessage("The task identifier is missing.");
          setIsLoading(false);
        }
        return;
      }

      try {
        const found_task = await readTask(task_id);
        if (!is_active) {
          return;
        }
        setTask(found_task);
        if (!found_task) {
          setErrorMessage("The task was not found.");
        }
      } catch (error) {
        if (is_active) {
          setErrorMessage(getErrorMessage(error));
        }
      } finally {
        if (is_active) {
          setIsLoading(false);
        }
      }
    }

    void loadTask();
    return () => {
      is_active = false;
    };
  }, [task_id]);

  if (is_loading) {
    return <p className="p-8" data-testid="task-detail-loading">Loading task</p>;
  }

  if (error_message || !task) {
    return (
      <main className="mx-auto max-w-2xl space-y-4 px-6 py-12" data-testid="task-not-found">
        <p role="alert">{error_message ?? "The task was not found."}</p>
        <Link className="text-blue-700 underline" data-testid="task-list-link" to="/tasks">
          Return to tasks
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl space-y-4 px-6 py-12" data-testid="task-detail">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Task details</p>
      <h1 className="text-3xl font-bold text-slate-950" data-testid="task-name">
        {task.task_name}
      </h1>
      <p data-status={task.is_complete ? "complete" : "open"} data-testid="task-status">
        {task.is_complete ? "Complete" : "Open"}
      </p>
      <Link className="text-blue-700 underline" data-testid="task-list-link" to="/tasks">
        Return to tasks
      </Link>
    </main>
  );
}
