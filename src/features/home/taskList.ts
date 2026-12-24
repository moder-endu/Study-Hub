import type { Task } from './taskBackup';

export type RemovedTask = { task: Task; nextId?: number };

export function rememberRemoval(tasks: readonly Task[], task: Task): RemovedTask {
  const index = tasks.findIndex(item => item.id === task.id);
  return { task, nextId: tasks[index + 1]?.id };
}

export function restoreTask(tasks: readonly Task[], removed: RemovedTask): Task[] {
  const index = tasks.findIndex(item => item.id === removed.nextId);
  if (index < 0) return [...tasks, removed.task];
  return [...tasks.slice(0, index), removed.task, ...tasks.slice(index)];
}
