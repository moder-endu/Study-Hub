const assert = require('node:assert/strict');
const { test } = require('node:test');
const { rememberRemoval, restoreTask } = require('../src/features/home/taskList.ts');

const tasks = [1, 2, 3].map(id => ({ id, title: 'Repasar', done: false }));
const added = [{ id: 4, title: 'Leer', done: true }, { id: 5, title: 'Escribir', done: false }];

test('deshacer conserva el orden tras añadir o importar tareas al principio', () => {
  for (const task of tasks) {
    const removed = rememberRemoval(tasks, task);
    const rest = tasks.filter(item => item.id !== task.id);
    for (const prefix of [[], added.slice(0, 1), added]) {
      assert.deepEqual(restoreTask([...prefix, ...rest], removed), [...prefix, ...tasks]);
    }
  }
});
