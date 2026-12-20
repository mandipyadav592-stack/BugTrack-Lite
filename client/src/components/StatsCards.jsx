export default function StatsCards({ stats }) {
  const total = stats?.totalBugs ?? 0;
  const open = stats?.statusCounts?.Open ?? 0;
  const inProgress = stats?.statusCounts?.["In Progress"] ?? 0;
  const resolved = stats?.statusCounts?.Resolved ?? 0;

  return (
    <div className="stats-cards">
      <div className="stat-card">
        <h3>Total Bugs</h3>
        <p>{total}</p>
      </div>
      <div className="stat-card">
        <h3>Open</h3>
        <p>{open}</p>
      </div>
      <div className="stat-card">
        <h3>In Progress</h3>
        <p>{inProgress}</p>
      </div>
      <div className="stat-card">
        <h3>Resolved</h3>
        <p>{resolved}</p>
      </div>
    </div>
  );
}