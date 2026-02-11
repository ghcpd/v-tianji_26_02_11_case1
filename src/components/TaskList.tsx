import type { Task } from '../store/taskStore'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onUpdate: (id: string, patch: Partial<Task>) => void
}

// TODO: split into TaskList + TaskListEmpty + virtualize for large lists (ISSUES: Tech / Refactor)
// FIXME: long titles overflow on small screens - need truncation or wrap (ISSUES: Bugs)
export function TaskList({ tasks, onUpdate }: TaskListProps) {
  if (tasks.length === 0) {
    return <p style={{ color: '#666' }}>No tasks match the current filter.</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onUpdate={onUpdate} />
      ))}
    </ul>
  )
}
