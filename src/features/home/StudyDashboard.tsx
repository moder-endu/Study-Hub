import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type Task = { id: number; title: string; done: boolean };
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
  const completed = tasks.filter(task => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = tasks.filter(task => filter === 'Todas' || task.done === (filter === 'Hechas'));

  function addTask() {
    const title = draft.trim();
    if (!title) return;

    setTasks(current => [{ id: (current[0]?.id ?? 0) + 1, title, done: false }, ...current]);
    setDraft('');
    setFilter('Todas');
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
              accessibilityLabel="Nueva tarea"
              maxLength={120}
              onChangeText={setDraft}
              onSubmitEditing={addTask}
              placeholder="Escribe una tarea"
              placeholderTextColor="#596780"
              returnKeyType="done"
              style={styles.input}
              value={draft}
            />
            <Pressable
              accessibilityRole="button"
              disabled={!draft.trim()}
              onPress={addTask}
              style={[styles.add, !draft.trim() && styles.disabled]}
            >
              <Text style={styles.addLabel}>Añadir</Text>
            </Pressable>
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
            <Pressable
              accessibilityLabel={task.title}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: task.done }}
              key={task.id}
              onPress={() => toggleTask(task.id)}
              style={styles.task}
            >
              <View style={[styles.checkbox, task.done && styles.checked]}>
                {task.done && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={[styles.taskTitle, task.done && styles.done]}>{task.title}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1836a4' },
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
  task: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderColor: '#e3e5ee', paddingVertical: 8 },
  checkbox: { width: 22, height: 22, borderWidth: 1, borderColor: '#596780', borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  checked: { backgroundColor: '#4138a6', borderColor: '#4138a6' },
  checkmark: { color: '#fff', fontWeight: '700' },
  taskTitle: { flex: 1, color: '#181830', fontSize: 16 },
  done: { color: '#4e5971', textDecorationLine: 'line-through' },
});
