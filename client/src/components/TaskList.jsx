import { useState } from 'react';

export default function TaskList({
  tasks,
  onStatusChange,
  onEdit,
  onDelete,
  celebratingId,
}) {
  const [deletingIds, setDeletingIds] = useState({});

  if (tasks.length === 0) {
    return (
      <div className="clay-card empty-state">
        <span className="empty-nudge" aria-hidden="true">
          ↑
        </span>
        <p>No tasks yet. Use the + Add Task form above to create one!</p>
      </div>
    );
  }

  const handleDeleteClick = (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setDeletingIds((prev) => ({ ...prev, [task._id]: true }));
    setTimeout(() => {
      onDelete(task._id);
    }, 220);
  };

  return (
    <ul className="task-list">
      {tasks.map((task) => {
        const isDeleting = Boolean(deletingIds[task._id]);
        const isCelebrating = celebratingId === task._id;
        const priorityClass = `badge-priority-${task.priority.toLowerCase()}`;

        return (
          <li
            key={task._id}
            className={`clay-card task-card ${
              task.status === 'Completed' ? 'is-completed' : ''
            } ${isDeleting ? 'is-deleting' : ''} ${
              isCelebrating ? 'is-celebrating' : ''
            }`}
          >
            <div className="task-card-top">
              <div className="task-title-wrap">
                <span className={`y2k-pill ${priorityClass}`}>
                  {task.priority}
                </span>
                <h3 className="task-title">{task.title}</h3>
              </div>

              <select
                className="status-select"
                value={task.status}
                onChange={(e) => onStatusChange(task._id, e.target.value)}
                aria-label={`Status for ${task.title}`}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {task.description && (
              <p className="task-desc">{task.description}</p>
            )}

            <div className="task-card-footer">
              <span className="task-meta mono">
                {task.dueDate
                  ? `Due ${new Date(task.dueDate).toLocaleDateString()}`
                  : 'No due date'}
              </span>

              <div className="task-actions">
                <button
                  type="button"
                  className="clay-btn btn-lilac"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="clay-btn btn-danger"
                  onClick={() => handleDeleteClick(task)}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
