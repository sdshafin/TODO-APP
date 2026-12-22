import { useState } from 'react'

function TodoForm({ onAddTask }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()

    if (!trimmed) {
      setError('Please enter a task before adding.')
      return
    }

    onAddTask(trimmed)
    setText('')
    setError('')
  }

  function handleChange(event) {
    setText(event.target.value)
    if (error && event.target.value.trim()) {
      setError('')
    }
  }

  return (
    <section className="card" aria-label="Add a new task">
      <form className="todo-form" onSubmit={handleSubmit} noValidate>
        <div className="todo-form-row">
          <label htmlFor="new-task-input" className="sr-only">
            New task
          </label>
          <input
            id="new-task-input"
            type="text"
            className={`todo-input ${error ? 'todo-input--error' : ''}`}
            placeholder="What needs to be done?"
            value={text}
            onChange={handleChange}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'task-form-error' : undefined}
          />
          <button type="submit" className="btn btn-primary">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Task
          </button>
        </div>
        {error && (
          <p id="task-form-error" className="form-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  )
}

export default TodoForm
