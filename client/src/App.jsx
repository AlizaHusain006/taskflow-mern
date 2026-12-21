import { useCallback, useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import FileMascot from './components/FileMascot';
import ReferencesPage from './components/ReferencesPage';

const INITIAL_FILTERS = {
  search: '',
  status: '',
  priority: '',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [editingTask, setEditingTask] = useState(null);
  const [view, setView] = useState('tasks');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [celebratingId, setCelebratingId] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('taskflow-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('taskflow-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const loadTasks = useCallback(async (activeFilters) => {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks(activeFilters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks(filters);
  }, [filters, loadTasks]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleFormSubmit = async (payload) => {
    try {
      setError('');
      if (editingTask) {
        const updated = await updateTask(editingTask._id, payload);
        setTasks((prev) =>
          prev.map((t) => (t._id === editingTask._id ? updated : t))
        );
        setEditingTask(null);
      } else {
        const created = await createTask(payload);
        setTasks((prev) => [created, ...prev]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setError('');
      const updated = await updateTask(id, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      if (status === 'Completed') {
        setCelebratingId(id);
        setTimeout(() => setCelebratingId(null), 600);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      if (editingTask?._id === id) {
        setEditingTask(null);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const counts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'Pending').length,
    inProgress: tasks.filter((t) => t.status === 'In Progress').length,
    completed: tasks.filter((t) => t.status === 'Completed').length,
  };

  return (
    <div className="page-shell">
      <main className="app-container">
        <header className="app-header">
          <div>
            <span className="y2k-pill badge-baby-blue mono">✦ TASKFLOW v1.0</span>
            <h1>TaskFlow</h1>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="clay-btn btn-butter"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button
              type="button"
              className="clay-btn btn-lilac"
              onClick={() =>
                setView((prev) => (prev === 'tasks' ? 'references' : 'tasks'))
              }
            >
              {view === 'tasks' ? 'References' : 'Back to Tasks'}
            </button>
          </div>
        </header>

        <section className="summary-grid" aria-label="Task summary">
          <div className="clay-card summary-card summary-total">
            <span className="summary-label">Total</span>
            <strong className="summary-value mono">{counts.total}</strong>
          </div>
          <div className="clay-card summary-card summary-pending">
            <span className="summary-label">Pending</span>
            <strong className="summary-value mono">{counts.pending}</strong>
          </div>
          <div className="clay-card summary-card summary-progress">
            <span className="summary-label">In Progress</span>
            <strong className="summary-value mono">{counts.inProgress}</strong>
          </div>
          <div className="clay-card summary-card summary-completed">
            <span className="summary-label">Completed</span>
            <strong className="summary-value mono">{counts.completed}</strong>
          </div>
        </section>

        {error && (
          <div className="clay-card error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="clay-btn btn-butter"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              Dismiss
            </button>
          </div>
        )}

        <TaskForm
          onSubmit={handleFormSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />

        {loading ? (
          <div className="clay-card empty-state">
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onEdit={(task) => {
              setEditingTask(task);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDelete={handleDelete}
            celebratingId={celebratingId}
          />
        )}
      </main>

      <FileMascot
        isActive={view === 'references'}
        onClick={() => setView('references')}
      />

      {view === 'references' && (
        <ReferencesPage onClose={() => setView('tasks')} />
      )}
    </div>
  );
}
