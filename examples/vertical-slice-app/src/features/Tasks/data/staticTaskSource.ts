import type { Task } from "../types/task";

const initial_task_records: Task[] = [
  {
    task_id: "task-1",
    task_name: "Review the architecture",
    is_complete: false,
  },
  {
    task_id: "task-2",
    task_name: "Check the data boundary",
    is_complete: true,
  },
];

let task_records = [...initial_task_records];
let next_task_number = task_records.length + 1;

export function listStoredTasks(): Task[] {
  return task_records.map((task) => ({ ...task }));
}

export function readStoredTask(task_id: string): Task | null {
  const task = task_records.find((record) => record.task_id === task_id);
  return task ? { ...task } : null;
}

export function createStoredTask(task_name: string): Task {
  const task: Task = {
    task_id: `task-${next_task_number}`,
    task_name,
    is_complete: false,
  };
  next_task_number += 1;
  task_records = [...task_records, task];
  return { ...task };
}

export function updateStoredTask(
  task_id: string,
  changes: Partial<Pick<Task, "task_name" | "is_complete">>,
): Task {
  const task_index = task_records.findIndex((task) => task.task_id === task_id);
  if (task_index === -1) {
    throw new Error(`Task ${task_id} was not found.`);
  }

  const updated_task = { ...task_records[task_index], ...changes };
  task_records = task_records.map((task, index) => (index === task_index ? updated_task : task));
  return { ...updated_task };
}

export function deleteStoredTask(task_id: string): void {
  const task_exists = task_records.some((task) => task.task_id === task_id);
  if (!task_exists) {
    throw new Error(`Task ${task_id} was not found.`);
  }
  task_records = task_records.filter((task) => task.task_id !== task_id);
}
