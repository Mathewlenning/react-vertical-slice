import {
  createStoredTask,
  deleteStoredTask,
  listStoredTasks,
  readStoredTask,
  updateStoredTask,
} from "./staticTaskSource";
import type { Task } from "../types/task";

export async function listTasks(): Promise<Task[]> {
  return listStoredTasks();
}

export async function readTask(task_id: string): Promise<Task | null> {
  return readStoredTask(task_id);
}

export async function createTask(task_name: string): Promise<Task> {
  return createStoredTask(task_name);
}

export async function updateTask(
  task_id: string,
  changes: Partial<Pick<Task, "task_name" | "is_complete">>,
): Promise<Task> {
  return updateStoredTask(task_id, changes);
}

export async function deleteTask(task_id: string): Promise<void> {
  deleteStoredTask(task_id);
}
