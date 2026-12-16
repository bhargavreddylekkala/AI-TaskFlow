
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completionRate: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/tasks/stats");

        setStats(response.data.statistics);
        setError("");
      } catch (err) {
        console.error("Dashboard statistics error:", err);
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [refreshTrigger]);

  const handleTaskChanged = () => {
    setRefreshTrigger((previous) => previous + 1);
  };

  const statCards = [
    {
      title: "Total Tasks",
      value: stats.totalTasks
    },
    {
      title: "Completed",
      value: stats.completedTasks
    },
    {
      title: "Pending",
      value: stats.pendingTasks
    },
    {
      title: "In Progress",
      value: stats.inProgressTasks
    }
  ];

  return (
    <div className="dashboard-container">

      <header className="dashboard-header">

        <div>
          <h1>AI TaskFlow</h1>
          <p>Your personal productivity dashboard</p>
        </div>

        <div className="user-section">
          <span>
            Welcome, {user?.name || "User"}
          </span>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </header>

      <main className="dashboard-content">

        <h2>Dashboard Overview</h2>
        <p>Track your productivity and manage your tasks.</p>

        {loading ? (
          <p>Loading statistics...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (

          <>

            <div className="stats-grid">

              {statCards.map((card) => (
                <div className="stat-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.value}</p>
                </div>
              ))}

            </div>

            <div className="completion-card">
              <h3>Task Completion Rate</h3>
              <p>{stats.completionRate}%</p>
            </div>

          </>
        )}

        <TaskForm
          onTaskCreated={handleTaskChanged}
        />

        <TaskList
          refreshTrigger={refreshTrigger}
          onTaskChanged={handleTaskChanged}
        />

      </main>

    </div>
  );
};

export default Dashboard;
