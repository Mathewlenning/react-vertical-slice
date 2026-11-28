import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { createTask, deleteTask, listTasks, updateTask } from "../data/model";
import type { Task } from "../types/task";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export function TasksPage() {
  const [task_list, setTaskList] = useState<Task[]>([]);
  const [task_name, setTaskName] = useState("");
  const [is_loading, setIsLoading] = useState(true);
  const [error_message, setErrorMessage] = useState<string | null>(null);

  async function refreshTasks() {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      setTaskList(await listTasks());
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void refreshTasks();
  }, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed_task_name = task_name.trim();
    if (!trimmed_task_name) {
      return;
    }

    setErrorMessage(null);
    try {
      await createTask(trimmed_task_name);
      setTaskName("");
      await refreshTasks();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  async function handleToggle(task: Task) {
    setErrorMessage(null);
    try {
      await updateTask(task.task_id, { is_complete: !task.is_complete });
      await refreshTasks();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  async function handleDelete(task_id: string) {
    setErrorMessage(null);
    try {
      await deleteTask(task_id);
      await refreshTasks();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-6 py-12" data-testid="tasks-page">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          Vertical slice example
        </p>
        <h1 className="text-3xl font-bold text-slate-950">Task tracker</h1>
      </header>

      <form
        className="flex flex-col gap-3 sm:flex-row"
        data-testid="task-create-form"
        onSubmit={handleCreate}
      >
        <label className="sr-only" htmlFor="task_name">
          Task name
        </label>
        <input
          className="min-w-0 flex-1 rounded border border-slate-400 px-3 py-2"
          data-testid="task-name-input"
          id="task_name"
          name="task_name"
          onChange={(event) => setTaskName(event.target.value)}
          value={task_name}
        />
        <button
          className="rounded bg-blue-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
          data-testid="task-create-button"
          disabled={!task_name.trim()}
          type="submit"
        >
          Add task
        </button>
      </form>

      {error_message && (
        <p className="rounded bg-red-50 p-3 text-red-800" data-testid="task-error" role="alert">
          {error_message}
        </p>
      )}

      {is_loading ? (
        <p data-testid="task-loading">Loading tasks</p>
      ) : task_list.length === 0 ? (
        <p data-testid="task-empty">No tasks yet</p>
      ) : (
        <ul className="divide-y divide-slate-200" data-state="loaded" data-testid="task-list">
          {task_list.map((task) => (
            <li
              className="flex items-center gap-3 py-4"
              data-testid="task-row"
              key={task.task_id}
            >
              <span
                className="min-w-0 flex-1"
                data-status={task.is_complete ? "complete" : "open"}
                data-testid="task-status"
              >
                {task.task_name}
              </span>
              <Link
                className="text-blue-700 underline"
                data-testid="task-detail-link"
                to={`/tasks/${task.task_id}`}
              >
                Details
              </Link>
              <button
                className="rounded border border-slate-400 px-3 py-1"
                data-testid="task-toggle"
                onClick={() => void handleToggle(task)}
                type="button"
              >
                Toggle
              </button>
              <button
                className="rounded border border-slate-400 px-3 py-1"
                data-testid="task-delete"
                onClick={() => void handleDelete(task.task_id)}
                type="button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
