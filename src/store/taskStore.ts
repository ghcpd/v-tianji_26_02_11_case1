import { useState, useCallback } from 'react'

export type TaskStatus = 'todo' | 'in_progress' | 'done'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  createdAt: number
}

// TODO: replace with proper ID generation (nanoid or uuid); FIXME: date now can collide
function nextId(): string {
  return `task-${Date.now()}`
}

const defaultTasks: Task[] = [
  { id: 'task-default-1', title: 'Set up project', status: 'done', createdAt: Date.now() - 86400000 },
  { id: 'task-default-2', title: 'Add task list UI', status: 'done', createdAt: Date.now() - 43200000 },
  { id: 'task-default-3', title: 'Wire up filters', status: 'in_progress', createdAt: Date.now() },
]

export function useTaskStore() {
  const [tasks, setTasks] = useState<Task[]>(defaultTasks)

  const addTask = useCallback((title: string) => {
    setTasks((prev) => [
      ...prev,
      { id: nextId(), title, status: 'todo', createdAt: Date.now() },
    ])
    // TODO: persist to localStorage or API; FIXME: no optimistic rollback on failure
  }, [])

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
    )
    // FIXME: filter view can get out of sync if status changes and filter is active (ISSUES: Bugs)
  }, [])

  // TODO: add deleteTask(id) - see ISSUES.md Features "Delete task"
  return { tasks, addTask, updateTask }
}
