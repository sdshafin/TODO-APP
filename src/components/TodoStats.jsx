function TodoStats({ total, ready, inProgress, completed }) {
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <section className="card stats-card" aria-label="Task summary">
      <div className="stats-grid">
        <div className="stat-tile">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value" data-testid="total-count">
            {total}
          </span>
        </div>
        <div className="stat-tile stat-tile--ready">
          <span className="stat-label">Ready</span>
          <span className="stat-value" data-testid="ready-count">
            {ready}
          </span>
        </div>
        <div className="stat-tile stat-tile--in-progress">
          <span className="stat-label">In Progress</span>
          <span className="stat-value" data-testid="in-progress-count">
            {inProgress}
          </span>
        </div>
        <div className="stat-tile stat-tile--completed">
          <span className="stat-label">Completed</span>
          <span className="stat-value" data-testid="completed-count">
            {completed}
          </span>
        </div>
      </div>

      <div className="progress-wrapper">
        <div className="progress-meta">
          <span>Completion progress</span>
          <span>{completionRate}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  )
}

export default TodoStats
