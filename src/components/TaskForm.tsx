import { useState, FormEvent } from 'react'

interface TaskFormProps {
  onSubmit: (title: string) => void
}

// TODO: add max length and validation message; FIXME: no duplicate check; FIXME: focus after add (ISSUES: Bugs)
export function TaskForm({ onSubmit }: TaskFormProps) {
  const [value, setValue] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onSubmit(trimmed)
    setValue('')
    // FIXME: focus should move to new task or stay in input for a11y
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a task..."
        aria-label="New task title"
        style={{ width: '100%', padding: '8px 12px', marginRight: 8 }}
      />
      <button type="submit" style={{ marginTop: 8 }}>
        Add
      </button>
    </form>
  )
}
