interface FilterBarProps {
  value: string
  onChange: (value: string) => void
}

const options: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'Todo' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

// TODO: add counts per status (e.g. "Todo (3)"); FIXME: ensure option value matches TaskStatus when not 'all' (ISSUES: Features - filter)
export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor="filter-status">Filter: </label>
      <select
        id="filter-status"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter tasks by status"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
