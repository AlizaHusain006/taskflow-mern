export default function FilterBar({ filters, onChange, onClear }) {
  const hasFilters = Boolean(filters.search || filters.status || filters.priority);

  return (
    <div className="clay-card filter-bar" role="search" aria-label="Filter tasks">
      <input
        type="text"
        placeholder="Search title or description..."
        value={filters.search}
        onChange={(e) => onChange('search', e.target.value)}
        aria-label="Search tasks"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange('status', e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onChange('priority', e.target.value)}
        aria-label="Filter by priority"
      >
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {hasFilters && (
        <button type="button" className="clay-btn btn-butter" onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}
