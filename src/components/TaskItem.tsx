import { useState } from 'react'
import type { Task, TaskStatus } from '../store/taskStore'

interface TaskItemProps {
  task: Task
  onUpdate: (id: string, patch: Partial<Task>) => void
}

// TODO: add keyboard handlers (Enter to save, Escape to cancel); TODO: delete button (ISSUES: Features)
// FIXME: focus not returned to input after add - bad for keyboard users (ISSUES: Bugs)
export function TaskItem({ task, onUpdate }: TaskItemProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const handleSave = () => {
    const trimmed = draft.trim()
    if (trimmed) onUpdate(task.id, { title: trimmed })
    setEditing(false)
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate(task.id, { status: e.target.value as TaskStatus })
    // FIXME: filter sometimes doesn't update when status changes (race?)
  }

  return (
    <li
      style={{
        padding: '12px 0',
        borderBottom: '1px solid #eee',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <select
        value={task.status}
        onChange={handleStatusChange}
        aria-label={`Status for ${task.title}`}
      >
        <option value="todo">Todo</option>
        <option value="in_progress">In progress</option>
        <option value="done">Done</option>
      </select>
      {editing ? (
        <>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
        </>
      ) : (
        <span
          onClick={() => setEditing(true)}
          style={{ flex: 1, cursor: 'pointer' }}
        >
          {task.title}
        </span>
      )}
    </li>
  )
}
