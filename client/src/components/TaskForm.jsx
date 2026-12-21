import { useEffect, useState } from 'react';

const INITIAL_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
};

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [pulseTitle, setPulseTitle] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'Medium',
        status: editingTask.status || 'Pending',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
      });
    } else {
      setForm(INITIAL_FORM);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = form.title.trim();

    if (!trimmedTitle) {
      setPulseTitle(false);
      requestAnimationFrame(() => setPulseTitle(true));
      return;
    }

    const payload = {
      title: trimmedTitle,
      description: form.description.trim(),
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || null,
    };

    const ok = await onSubmit(payload);
    if (ok && !editingTask) {
      setForm(INITIAL_FORM);
    }
  };

  return (
    <form className="clay-card task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>{editingTask ? 'Edit Task' : '+ Add Task'}</h2>
        {editingTask && (
          <button
            type="button"
            className="clay-btn btn-lilac"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>

      <div className="form-grid">
        <div className="field field-full">
          <label htmlFor="task-title">Title *</label>
          <input
            id="task-title"
            name="title"
            type="text"
            maxLength={100}
            placeholder="What needs to get done?"
            value={form.title}
            onChange={handleChange}
            onAnimationEnd={() => setPulseTitle(false)}
            className={pulseTitle ? 'input-pulse' : ''}
          />
        </div>

        <div className="field field-full">
          <label htmlFor="task-desc">Description</label>
          <textarea
            id="task-desc"
            name="description"
            rows={2}
            maxLength={500}
            placeholder="Optional notes..."
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="task-status">Status</label>
          <select
            id="task-status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="task-due">Due Date</label>
          <input
            id="task-due"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="field field-submit">
          <button type="submit" className="clay-btn btn-primary">
            {editingTask ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </div>
    </form>
  );
}
