import TodoItem from './TodoItem'

function TodoSection({
  status,
  title,
  variant,
  tasks,
  emptyTitle,
  emptyDescription,
  isDragOver,
  draggingTaskId,
  onToggle,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
  onColumnDragEnter,
  onColumnDragLeave,
  onColumnDrop,
  headerAction,
}) {
  function handleDragOver(event) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDragEnter(event) {
    event.preventDefault()
    onColumnDragEnter(status)
  }

  function handleDragLeave(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      onColumnDragLeave(status)
    }
  }

  function handleDrop(event) {
    event.preventDefault()
    const droppedTaskId = event.dataTransfer.getData('text/plain')
    onColumnDrop(droppedTaskId, status)
  }

  return (
    <section
      className={`card board-column board-column--${variant} ${isDragOver ? 'board-column--drag-over' : ''}`}
      aria-label={title}
      data-status={status}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="section-header">
        <div className="section-title-group">
          <span
            className={`section-dot section-dot--${variant}`}
            aria-hidden="true"
          />
          <h2 className="section-title">{title}</h2>
          <span className={`count-badge count-badge--${variant}`}>
            {tasks.length}
          </span>
        </div>
        {headerAction}
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">{emptyTitle}</p>
          <p className="empty-state-desc">{emptyDescription}</p>
        </div>
      ) : (
        <ul className="todo-list">
          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              isDragging={draggingTaskId === task.id}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default TodoSection
