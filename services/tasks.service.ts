import { TASKS } from "@/lib/mock/tasks";
import { sleep } from "@/lib/utils";
import type { Task } from "@/types/domain";

export async function fetchTasks(): Promise<Task[]> {
  await sleep(220);
  return [...TASKS].sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());
}

export async function completeTask(id: string): Promise<Task> {
  await sleep(180);
  const task = TASKS.find((t) => t.id === id);
  if (!task) throw new Error("Task not found");
  task.status = "completed";
  task.completedAt = new Date().toISOString();
  return task;
}

export async function createTask(input: Omit<Task, "id" | "status">): Promise<Task> {
  await sleep(200);
  const task: Task = { ...input, id: `T-${Date.now()}`, status: "open" };
  TASKS.push(task);
  return task;
}
