import { useState } from 'react'

function TodoItem({
  task,
  isDragging,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftText, setDraftText] = useState(task.text)
  const [editError, setEditError] = useState('')

  function startEditing() {
    setDraftText(task.text)
    setEditError('')
    setIsEditing(true)
  }

  function cancelEditing() {
    setDraftText(task.text)
    setEditError('')
    setIsEditing(false)
  }

  function saveEdit() {
    const trimmed = draftText.trim()
    if (!trimmed) {
      setEditError('Task title cannot be empty.')
      return
    }
    onEdit(task.id, trimmed)
    setEditError('')
    setIsEditing(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      saveEdit()
    } else if (event.key === 'Escape') {
      cancelEditing()
    }
  }

  function handleDragStart(event) {
    event.dataTransfer.setData('text/plain', task.id)
    event.dataTransfer.effectAllowed = 'move'
    onDragStart(task.id)
  }

  if (isEditing) {
    return (
      <li className="todo-item todo-item--editing" draggable={false}>
        <div className="todo-edit-controls">
          <label htmlFor={`edit-${task.id}`} className="sr-only">
            Edit task
          </label>
          <input
            id={`edit-${task.id}`}
            type="text"
            className={`todo-input todo-edit-input ${editError ? 'todo-input--error' : ''}`}
            value={draftText}
            onChange={(event) => {
              setDraftText(event.target.value)
              if (editError && event.target.value.trim()) {
                setEditError('')
              }
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-invalid={Boolean(editError)}
          />
          {editError && (
            <p className="form-error" role="alert">
              {editError}
            </p>
          )}
        </div>
        <div className="todo-edit-actions">
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={cancelEditing}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={saveEdit}
          >
            Save
          </button>
        </div>
      </li>
    )
  }

  return (
    <li
      className={`todo-item ${task.status === 'completed' ? 'todo-item--completed' : ''} ${isDragging ? 'todo-item--dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="todo-item-top">
        <label className="todo-check-label">
          <input
            type="checkbox"
            className="todo-checkbox"
            checked={task.status === 'completed'}
            onChange={() => onToggle(task.id)}
          />
          <span className="todo-text">{task.text}</span>
        </label>
        <span className="drag-handle" aria-hidden="true" title="Drag to move">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="9" cy="6" r="1.8" />
            <circle cx="15" cy="6" r="1.8" />
            <circle cx="9" cy="12" r="1.8" />
            <circle cx="15" cy="12" r="1.8" />
            <circle cx="9" cy="18" r="1.8" />
            <circle cx="15" cy="18" r="1.8" />
          </svg>
        </span>
      </div>

      <div className="todo-actions">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={startEditing}
          aria-label={`Edit task: ${task.text}`}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          Edit
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger-ghost"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task: ${task.text}`}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
