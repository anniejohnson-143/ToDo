import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../api/api';
import Loader from '../components/Loader';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, tasksResponse] = await Promise.all([
        tasksAPI.getStats(),
        tasksAPI.getTasks({ limit: 5 })
      ]);
      
      setStats(statsResponse.data);
      setRecentTasks(tasksResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Here's an overview of your tasks</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Tasks</h3>
            <p className="stat-number">{stats?.total || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-number">{stats?.completed || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{stats?.pending || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Completion Rate</h3>
            <p className="stat-number">{stats?.completionRate || 0}%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-tasks">
          <h2>Recent Tasks</h2>
          {recentTasks.length > 0 ? (
            <div className="tasks-list">
              {recentTasks.map((task) => (
                <div key={task._id} className="task-item">
                  <div className="task-info">
                    <h3 className={task.status === 'completed' ? 'completed' : ''}>
                      {task.title}
                    </h3>
                    <p>{task.description}</p>
                    <div className="task-meta">
                      <span className={`priority priority-${task.priority}`}>
                        {task.priority}
                      </span>
                      {task.dueDate && (
                        <span className="due-date">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="task-status">
                    <span className={`status status-${task.status}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No tasks yet. Start by creating your first task!</p>
            </div>
          )}
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn primary">
              <span>➕</span>
              Create New Task
            </button>
            <button className="action-btn secondary">
              <span>📋</span>
              View All Tasks
            </button>
            <button className="action-btn secondary">
              <span>📊</span>
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
