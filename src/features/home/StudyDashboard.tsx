import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { exportTasks, MAX_BACKUP_LENGTH, MAX_TITLE_LENGTH, readTaskBackup, type Task } from './taskBackup';

type Filter = 'Todas' | 'Pendientes' | 'Hechas';

const filters: Filter[] = ['Todas', 'Pendientes', 'Hechas'];
const emptyMessages: Record<Filter, string> = {
  Todas: 'Añade tu primera tarea para empezar.',
  Pendientes: 'No tienes tareas pendientes.',
  Hechas: 'Las tareas completadas aparecerán aquí.',
};

export function StudyDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<Filter>('Todas');
  const [editing, setEditing] = useState<number | null>(null);
  const [removed, setRemoved] = useState<{ task: Task; index: number } | null>(null);
  const [showBackup, setShowBackup] = useState(false);
  const [backup, setBackup] = useState('');
  const [backupMessage, setBackupMessage] = useState('');
  const nextId = useRef(1);
  const taskInput = useRef<TextInput>(null);
  const hasTitle = draft.trim().length > 0;
  const completed = tasks.filter(task => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = tasks.filter(task => filter === 'Todas' || task.done === (filter === 'Hechas'));

  function resetEditor() {
    setEditing(null);
    setDraft('');
  }

  function saveTask() {
    const title = draft.trim();
    if (!title) return;

    if (editing === null) {
      const task = { id: nextId.current++, title, done: false };
      setTasks(current => [task, ...current]);
      setFilter('Todas');
    } else {
      setTasks(current => current.map(task => task.id === editing ? { ...task, title } : task));
    }
    resetEditor();
  }

  function editTask(task: Task) {
    setEditing(task.id);
    setDraft(task.title);
    taskInput.current?.focus();
  }

  function deleteTask(task: Task) {
    setRemoved({ task, index: tasks.findIndex(item => item.id === task.id) });
    setTasks(current => current.filter(item => item.id !== task.id));
    if (editing === task.id) resetEditor();
  }

  function undoDelete() {
    if (!removed) return;
    setTasks(current => [
      ...current.slice(0, removed.index),
      removed.task,
      ...current.slice(removed.index),
    ]);
    setRemoved(null);
    setFilter('Todas');
  }

  function importBackup() {
    try {
      const imported = readTaskBackup(backup).map(task => ({ ...task, id: nextId.current++ }));
      setTasks(current => [...imported, ...current]);
      setFilter('Todas');
      setBackupMessage(imported.length === 1 ? 'Se importó una tarea.' : `Se importaron ${imported.length} tareas.`);
      setBackup('');
    } catch {
      setBackupMessage('La copia no es válida. Pega el texto completo generado por Study Hub.');
    }
  }

  function toggleTask(id: number) {
    setTasks(current =>
      current.map(task => task.id === id ? { ...task, done: !task.done } : task),
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <View style={styles.content}>
        <Text style={styles.brand}>Study Hub</Text>
        <Text accessibilityRole="header" style={styles.heading}>Plan de estudio</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Progreso</Text>
          <Text style={styles.summaryValue}>{progress}%</Text>
          <Text style={styles.summaryLabel}>{completed} de {tasks.length} tareas completadas</Text>
        </View>

        <View style={styles.panel}>
          <Text accessibilityRole="header" style={styles.panelTitle}>Mis tareas</Text>
          <View style={styles.row}>
            <TextInput
              accessibilityLabel={editing === null ? 'Nueva tarea' : 'Editar tarea'}
              maxLength={MAX_TITLE_LENGTH}
              onChangeText={setDraft}
              onSubmitEditing={saveTask}
              placeholder="Escribe una tarea"
              placeholderTextColor="#596780"
              returnKeyType="done"
              ref={taskInput}
              style={styles.input}
              value={draft}
            />
            <Pressable
              accessibilityRole="button"
              disabled={!hasTitle}
              onPress={saveTask}
              style={[styles.add, !hasTitle && styles.disabled]}
            >
              <Text style={styles.addLabel}>{editing === null ? 'Añadir' : 'Guardar'}</Text>
            </Pressable>
            {editing !== null && (
              <Pressable accessibilityRole="button" onPress={resetEditor} style={styles.filter}>
                <Text style={styles.filterLabel}>Cancelar</Text>
              </Pressable>
            )}
          </View>

          <View style={styles.filters}>
            {filters.map(option => (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: filter === option }}
                key={option}
                onPress={() => setFilter(option)}
                style={[styles.filter, filter === option && styles.selected]}
              >
                <Text style={styles.filterLabel}>{option}</Text>
              </Pressable>
            ))}
          </View>

          {visibleTasks.length === 0 && <Text style={styles.empty}>{emptyMessages[filter]}</Text>}
          {visibleTasks.map(task => (
            <View key={task.id} style={styles.task}>
              <Pressable
                accessibilityLabel={task.title}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: task.done }}
                onPress={() => toggleTask(task.id)}
                style={styles.taskBody}
              >
                <View style={[styles.checkbox, task.done && styles.checked]}>
                  {task.done && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={[styles.taskTitle, task.done && styles.done]}>{task.title}</Text>
              </Pressable>
              <View style={styles.actions}>
                <Pressable accessibilityRole="button" accessibilityLabel={`Editar ${task.title}`} onPress={() => editTask(task)} style={styles.filter}>
                  <Text style={styles.filterLabel}>Editar</Text>
                </Pressable>
                <Pressable accessibilityRole="button" accessibilityLabel={`Borrar ${task.title}`} onPress={() => deleteTask(task)} style={styles.filter}>
                  <Text style={styles.dangerLabel}>Borrar</Text>
                </Pressable>
              </View>
            </View>
          ))}
          {removed && (
            <View style={styles.row}>
              <Text style={styles.empty}>Tarea borrada.</Text>
              <Pressable accessibilityRole="button" onPress={undoDelete} style={styles.filter}>
                <Text style={styles.filterLabel}>Deshacer</Text>
              </Pressable>
            </View>
          )}
        </View>

        <View style={styles.panel}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showBackup }}
            onPress={() => setShowBackup(open => !open)}
            style={styles.filter}
          >
            <Text style={styles.panelTitle}>Copia de tareas</Text>
          </Pressable>
          {showBackup && (
            <>
              <Text style={styles.empty}>Copia el texto y guárdalo antes de salir. Al importarlo, sus tareas se añaden a tu lista.</Text>
              <TextInput
                accessibilityLabel="Texto de la copia de tareas"
                maxLength={MAX_BACKUP_LENGTH}
                multiline
                onChangeText={setBackup}
                style={[styles.input, styles.backupInput]}
                value={backup}
              />
              <View style={styles.row}>
                <Pressable accessibilityRole="button" onPress={() => {
                  const text = exportTasks(tasks);
                  if (text.length > MAX_BACKUP_LENGTH) {
                    setBackupMessage('La lista es demasiado grande para generar una copia.');
                    return;
                  }
                  setBackup(text);
                  setBackupMessage('Selecciona el texto y cópialo para guardarlo.');
                }} style={styles.filter}>
                  <Text style={styles.filterLabel}>Generar copia</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={importBackup} style={styles.filter}>
                  <Text style={styles.filterLabel}>Importar copia</Text>
                </Pressable>
              </View>
              {backupMessage !== '' && <Text accessibilityLiveRegion="polite" style={styles.empty}>{backupMessage}</Text>}
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f1f3fa' },
  scroll: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 48, paddingBottom: 32 },
  content: { width: '100%', maxWidth: 720, gap: 16 },
  brand: { color: '#3e39a2', fontSize: 16, fontWeight: '700' },
  heading: { color: '#181830', fontSize: 36, fontWeight: '700' },
  summary: { backgroundColor: '#272367', borderRadius: 16, padding: 22, gap: 4 },
  summaryLabel: { color: '#e7e5ff', fontSize: 15 },
  summaryValue: { color: '#fff', fontSize: 36, fontWeight: '700' },
  panel: { backgroundColor: '#fff', borderRadius: 16, padding: 16, gap: 14 },
  panelTitle: { color: '#181830', fontSize: 22, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  input: { flex: 1, minWidth: 128, minHeight: 48, paddingHorizontal: 12, borderWidth: 1, borderColor: '#909ab0', borderRadius: 8, color: '#181830', fontSize: 16 },
  add: { minHeight: 48, justifyContent: 'center', backgroundColor: '#4138a6', borderRadius: 8, paddingHorizontal: 16 },
  disabled: { backgroundColor: '#53586d' },
  addLabel: { color: '#fff', fontWeight: '700' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filter: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 8 },
  selected: { backgroundColor: '#e6e3ff' },
  filterLabel: { color: '#272367', fontWeight: '600' },
  empty: { color: '#4e5971', paddingVertical: 12 },
  task: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', borderTopWidth: 1, borderColor: '#e3e5ee', paddingVertical: 4 },
  taskBody: { flex: 1, minWidth: 132, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12 },
  actions: { flexDirection: 'row' },
  dangerLabel: { color: '#a1283c', fontWeight: '600' },
  backupInput: { flex: 0, minHeight: 104, paddingVertical: 8, textAlignVertical: 'top' },
  checkbox: { width: 22, height: 22, borderWidth: 1, borderColor: '#596780', borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  checked: { backgroundColor: '#4138a6', borderColor: '#4138a6' },
  checkmark: { color: '#fff', fontWeight: '700' },
  taskTitle: { flex: 1, color: '#181830', fontSize: 16 },
  done: { color: '#4e5971', textDecorationLine: 'line-through' },
});
