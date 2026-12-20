export default function Sidebar({ selectedNav, filterStatus, filterPriority, onFilterChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">BugTrack Lite</div>

      <nav className="sidebar__nav">
        <ul className="sidebar__nav">
          <li className={`nav-item ${selectedNav === "Dashboard" ? "nav-item--active" : ""}`}>
            <span className="nav-item__icon">📋</span>
            <span className="nav-item__text">Dashboard</span>
          </li>
          <li className={`nav-item ${selectedNav === "All Issues" ? "nav-item--active" : ""}`}>
            <span className="nav-item__icon">🔍</span>
            <span className="nav-item__text">All Issues</span>
          </li>
          <li className={`nav-item ${selectedNav === "Completed" ? "nav-item--active" : ""}`}>
            <span className="nav-item__icon">✅</span>
            <span className="nav-item__text">Completed</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar__divider" />

      <section className="sidebar__section-title">Filters & Search</section>

      <div className="filter-group">
        <label htmlFor="status-filter">Status</label>
        <select id="status-filter" value={filterStatus} onChange={(e) => onFilterChange(e.target.value, filterPriority)}>
          <option value="">All statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">Priority</label>
        <select id="priority-filter" value={filterPriority} onChange={(e) => onFilterChange(filterStatus, e.target.value)}>
          <option value="">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
    </aside>
  );
}