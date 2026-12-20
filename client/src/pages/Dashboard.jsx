import { useState, useEffect, useCallback } from "react";
import Header from "../components/Header.jsx";
import FilterBar from "../components/FilterBar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import StatsCards from "../components/StatsCards.jsx";
import BugTable from "../components/BugTable.jsx";
import BugForm from "../components/BugForm.jsx";
import {
  fetchBugs,
  fetchBugStats,
  createBug,
  updateBug,
  deleteBug,
} from "../services/bugService.js";

const fetchDashboardData = () => Promise.all([fetchBugs(), fetchBugStats()]);

export default function Dashboard() {
  /* ---------- Shared application state ---------- */
  const [bugs, setBugs] = useState([]);
  const [stats, setStats] = useState({
    totalBugs: 0,
    statusCounts: {},
    priorityCounts: {},
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* Search and filter state (controlled) */
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  /* Form state – used by BugForm to decide Create vs Edit */
  const [editingBug, setEditingBug] = useState(null); // null = create mode
  const [showForm, setShowForm] = useState(false);

  /* ---------- Fetch bugs + stats ---------- */
  const applyDashboardData = useCallback(([bugsData, statsData]) => {
    setBugs(bugsData || []);
    setStats(statsData || {
      totalBugs: 0,
      statusCounts: {},
      priorityCounts: {},
    });
    setError(null);
  }, []);

  const applyDashboardError = useCallback((err) => {
    setError(err.message || "Failed to load bugs. Please try again.");
    setBugs([]);
    setStats({ totalBugs: 0, statusCounts: {}, priorityCounts: {} });
  }, []);

  const loadDashboard = useCallback(async () => {
    try {
      applyDashboardData(await fetchDashboardData());
    } catch (err) {
      applyDashboardError(err);
    } finally {
      setLoading(false);
    }
  }, [applyDashboardData, applyDashboardError]);

  useEffect(() => {
    let active = true;

    fetchDashboardData()
      .then((data) => {
        if (active) applyDashboardData(data);
      })
      .catch((err) => {
        if (active) applyDashboardError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [applyDashboardData, applyDashboardError]);

  /* Search handling – client side only (backend has no search endpoint) */
  const filteredBugs = bugs.filter((bug) =>
    !searchTerm ||
    bug.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bug.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    void loadDashboard();
  };

  /* CRUD handlers */
  const handleCreateBug = async (bugData) => {
    try {
      const newBug = await createBug(bugData);
      setBugs((prev) => [...prev, newBug]);
      const newStats = await fetchBugStats();
      setStats(newStats);
      setShowForm(false);
      setEditingBug(null);
    } catch (err) {
      setError(err.message || "Failed to create bug.");
      throw err;
    }
  };

  const handleUpdateBug = async (id, bugData) => {
    try {
      const updatedBug = await updateBug(id, bugData);
      setBugs((prev) =>
        prev.map((b) => (b._id === id ? updatedBug : b))
      );
      const newStats = await fetchBugStats();
      setStats(newStats);
      setShowForm(false);
      setEditingBug(null);
    } catch (err) {
      setError(err.message || "Failed to update bug.");
      throw err;
    }
  };

  const handleDeleteBug = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bug?")) return;
    try {
      await deleteBug(id);
      setBugs((prev) => prev.filter((b) => b._id !== id));
      const newStats = await fetchBugStats();
      setStats(newStats);
    } catch (err) {
      setError(err.message || "Failed to delete bug.");
    }
  };

  const handleFilterChange = (status, priority) => {
    setFilterStatus(status);
    setFilterPriority(priority);
  };

  /* ---------- Layout ---------- */
  return (
    <div className="dashboard">
      <header className="workspace__header">
        <Header />
        <nav className="sidebar" aria-label="Main navigation">
          <ul className="sidebar__nav">
            <li className="nav-item nav-item--active">
              <span className="nav-item__icon">📋</span>
              <span className="nav-item__text">Dashboard</span>
            </li>
            <li className="nav-item">
              <span className="nav-item__icon">🔍</span>
              <span className="nav-item__text">All Issues</span>
            </li>
            <li className="nav-item">
              <span className="nav-item__icon">✅</span>
              <span className="nav-item__text">Completed</span>
            </li>
          </ul>
        </nav>

        <div className="filters-row">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <FilterBar
            status={filterStatus}
            priority={filterPriority}
            onChange={handleFilterChange}
          />
        </div>

        <button type="button" className="btn btn--primary" onClick={() => setEditingBug(null) || setShowForm(true)}>
          + Add Bug
        </button>
      </header>

      <main className="workspace__body">
        {/* Loading */}
        {loading && (
          <div className="loading-state">Loading bugs…</div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-state">
            {error}
            <button type="button" className="btn btn--primary" onClick={handleRetry}>
              Retry
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredBugs.length === 0 && (
          <div className="empty-state">
            <p className="empty-state__title">No bugs found.</p>
            <button type="button" className="btn btn--primary" onClick={() => setEditingBug(null) || setShowForm(true)}>
              Add your first bug
            </button>
          </div>
        )}

        {/* Content */}
        {!loading && !error && filteredBugs.length > 0 && (
          <>
            <StatsCards stats={stats} />
            <BugTable
              bugs={filteredBugs}
              onEdit={(bug) => setEditingBug(bug) || setShowForm(true)}
              onDelete={handleDeleteBug}
            />
          </>
        )}

        {/* Form overlay for create/edit */}
        {showForm && (
          <BugForm
            mode={editingBug ? "edit" : "create"}
            initialBug={editingBug}
            onSave={editingBug
              ? (data) => handleUpdateBug(editingBug._id, data)
              : handleCreateBug}
            onCancel={() => setShowForm(false)}
          />
        )}
      </main>
    </div>
  );
}