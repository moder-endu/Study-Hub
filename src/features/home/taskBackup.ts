export type Task = { id: number; title: string; done: boolean };
type BackupTask = Pick<Task, 'title' | 'done'>;

export const MAX_TITLE_LENGTH = 120;
export const MAX_BACKUP_LENGTH = 500_000;

export function exportTasks(tasks: Task[]): string {
  return JSON.stringify({
    version: 1,
    tasks: tasks.map(({ title, done }) => ({ title, done })),
  });
}

export function readTaskBackup(text: string): BackupTask[] {
  if (text.length > MAX_BACKUP_LENGTH) {
    throw new Error('La copia supera el tamaño permitido.');
  }

  const backup: unknown = JSON.parse(text);
  if (!backup || typeof backup !== 'object' ||
      !('version' in backup) || backup.version !== 1 ||
      !('tasks' in backup) || !Array.isArray(backup.tasks)) {
    throw new Error('Formato de copia desconocido.');
  }

  return backup.tasks.map((task: unknown) => {
    if (!task || typeof task !== 'object' ||
        !('title' in task) || typeof task.title !== 'string' ||
        !('done' in task) || typeof task.done !== 'boolean') {
      throw new Error('La copia contiene una tarea no válida.');
    }

    const title = task.title.trim();
    if (!title || title.length > MAX_TITLE_LENGTH) {
      throw new Error('La copia contiene un título no válido.');
    }
    return { title, done: task.done };
  });
}
