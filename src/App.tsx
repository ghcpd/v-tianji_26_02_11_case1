import { useState } from 'react'
import { TaskList } from './components/TaskList'
import { TaskForm } from './components/TaskForm'
import { FilterBar } from './components/FilterBar'
import { useTaskStore } from './store/taskStore'
// TODO: extract layout to a dedicated component for reuse
// FIXME: filter state lives here but FilterBar might need to own it for a11y
function App() {
  const { tasks, addTask, updateTask } = useTaskStore()
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredTasks =
    statusFilter === 'all'
      ? tasks
      : tasks.filter((t) => t.status === statusFilter)

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <h1 style={{ marginBottom: 16 }}>TaskBoard</h1>
      <TaskForm onSubmit={addTask} />
      <FilterBar value={statusFilter} onChange={setStatusFilter} />
      {/* TODO: add loading/empty states (ROADMAP: Better UX); FIXME: empty state copy not i18n-friendly */}
      <TaskList tasks={filteredTasks} onUpdate={updateTask} />
    </div>
  )
}

export default App
