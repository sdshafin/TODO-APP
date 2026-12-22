import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoStats from './components/TodoStats'
import TodoSection from './components/TodoSection'
import './App.css'

const STORAGE_KEY = 'todo-app-tasks-v1'
const VALID_STATUSES = ['ready', 'in_progress', 'completed']

const COLUMNS = [
  {
    id: 'ready',
    title: 'Ready for Development',
    variant: 'ready',
    emptyTitle: 'No tasks ready',
    emptyDescription: 'Add a task above or drag one here.',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    variant: 'in-progress',
    emptyTitle: 'Nothing in progress',
    emptyDescription: 'Drag a task here when you start working on it.',
  },
  {
    id: 'completed',
    title: 'Completed',
    variant: 'completed',
    emptyTitle: 'No completed tasks yet',
    emptyDescription: 'Drag or check off a task to move it here.',
  },
]

function normalizeTask(task) {
  const status = VALID_STATUSES.includes(task?.status)
    ? task.status
    : task?.completed
      ? 'completed'
      : 'ready'

  return {
    ...task,
    status,
    completed: status === 'completed',
  }
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.map(normalizeTask) : []
  } catch {
    return []
  }
}

function createTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function formatToday() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date())
}

function App() {
  // Lazy initializer ensures localStorage is read once before the first render.
  const [tasks, setTasks] = useState(loadTasks)
  const [draggingTaskId, setDraggingTaskId] = useState(null)
  const [dragOverStatus, setDragOverStatus] = useState(null)

  // Save tasks automatically whenever the task list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Ignore storage quota or privacy-mode errors so the UI remains usable.
    }
  }, [tasks])

  function handleAddTask(text) {
    const newTask = {
      id: createTaskId(),
      text,
      status: 'ready',
      completed: false,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  function handleMoveTask(id, nextStatus) {
    if (!VALID_STATUSES.includes(nextStatus)) return
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: nextStatus,
              completed: nextStatus === 'completed',
            }
          : task,
      ),
    )
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const nextStatus = task.status === 'completed' ? 'ready' : 'completed'
        return {
          ...task,
          status: nextStatus,
          completed: nextStatus === 'completed',
        }
      }),
    )
  }

  function handleEditTask(id, newText) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task)),
    )
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function handleClearCompleted() {
    setTasks((prev) => prev.filter((task) => task.status !== 'completed'))
  }

  function handleDragStart(taskId) {
    setDraggingTaskId(taskId)
  }

  function handleDragEnd() {
    setDraggingTaskId(null)
    setDragOverStatus(null)
  }

  function handleColumnDragEnter(status) {
    setDragOverStatus(status)
  }

  function handleColumnDragLeave(status) {
    setDragOverStatus((prev) => (prev === status ? null : prev))
  }

  function handleColumnDrop(droppedTaskId, targetStatus) {
    const taskId = droppedTaskId || draggingTaskId
    if (taskId) {
      handleMoveTask(taskId, targetStatus)
    }
    setDraggingTaskId(null)
    setDragOverStatus(null)
  }

  const tasksByStatus = {
    ready: tasks.filter((task) => task.status === 'ready'),
    in_progress: tasks.filter((task) => task.status === 'in_progress'),
    completed: tasks.filter((task) => task.status === 'completed'),
  }

  return (
    <div className="app-shell">
      <main className="app-container">
        <header className="app-header">
          <div className="brand">
            <div className="brand-icon" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <h1 className="app-title">Taskflow</h1>
              <p className="app-subtitle">Plan, track, and finish your day</p>
            </div>
          </div>
          <span className="date-pill">{formatToday()}</span>
        </header>

        <TodoStats
          total={tasks.length}
          ready={tasksByStatus.ready.length}
          inProgress={tasksByStatus.in_progress.length}
          completed={tasksByStatus.completed.length}
        />

        <TodoForm onAddTask={handleAddTask} />

        <div className="board-grid" aria-label="Task workflow board">
          {COLUMNS.map((column) => (
            <TodoSection
              key={column.id}
              status={column.id}
              title={column.title}
              variant={column.variant}
              tasks={tasksByStatus[column.id]}
              emptyTitle={column.emptyTitle}
              emptyDescription={column.emptyDescription}
              isDragOver={dragOverStatus === column.id}
              draggingTaskId={draggingTaskId}
              onToggle={handleToggleTask}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onColumnDragEnter={handleColumnDragEnter}
              onColumnDragLeave={handleColumnDragLeave}
              onColumnDrop={handleColumnDrop}
              headerAction={
                column.id === 'completed' &&
                tasksByStatus.completed.length > 0 && (
                  <button
                    type="button"
                    className="btn-text-danger"
                    onClick={handleClearCompleted}
                  >
                    Clear completed
                  </button>
                )
              }
            />
          ))}
        </div>

        <p className="app-footer">
          Drag tasks between columns to update status. Tasks are saved
          automatically to your browser&apos;s localStorage.
        </p>
      </main>
    </div>
  )
}

export default App
