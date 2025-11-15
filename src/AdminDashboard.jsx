// AdminDashboard.jsx - Protected Admin Dashboard
import { useState, useEffect } from 'react';
import './AdminDashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    avgRating: 0,
    positive: 0,
    negative: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');

  // Check if already logged in
  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      fetchData();
    }
  }, [token]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [feedbackRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/feedback`, {
          headers: { 'Authorization': token }
        }),
        fetch(`${API_URL}/api/admin/stats`, {
          headers: { 'Authorization': token }
        })
      ]);

      if (!feedbackRes.ok || !statsRes.ok) {
        throw new Error('Unauthorized');
      }

      const feedbackData = await feedbackRes.json();
      const statsData = await statsRes.json();

      setFeedbacks(feedbackData);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error.message === 'Unauthorized') {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });

      const data = await response.json();

      if (response.ok) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        setIsAuthenticated(true);
        setLoginForm({ username: '', password: '' });
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (error) {
      setError('Connection error. Please try again.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken('');
    setIsAuthenticated(false);
    localStorage.removeItem('adminToken');
    setFeedbacks([]);
    setStats({ total: 0, avgRating: 0, positive: 0, negative: 0 });
  };

  const handleLoginChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    });
  };

  // Login Page
  if (!isAuthenticated) {
    return (
      <div className="admin-page">
        <div className="background-animation">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>

        <div className="login-container">
          <div className="login-header">
            <h1>🔐 Admin Login</h1>
            <p>Access the feedback dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={loginForm.username}
                onChange={handleLoginChange}
                placeholder="Enter username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                placeholder="Enter password"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Logging in...' : '🚀 Login'}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}

          <div className="login-hint">
            <p>💡 Demo credentials: admin / admin123</p>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="admin-page">
      <div className="background-animation">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>📊 Admin Dashboard</h1>
            <p>Feedback Management & Analytics</p>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <h3>Total Feedbacks</h3>
            <p className="stat-number">{stats.total}</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <h3>Average Rating</h3>
            <p className="stat-number">{stats.avgRating}</p>
          </div>

          <div className="stat-card positive">
            <div className="stat-icon">👍</div>
            <h3>Positive (4+)</h3>
            <p className="stat-number">{stats.positive}</p>
          </div>

          <div className="stat-card negative">
            <div className="stat-icon">👎</div>
            <h3>Negative (&lt;3)</h3>
            <p className="stat-number">{stats.negative}</p>
          </div>
        </div>

        {/* Feedback Table */}
        <div className="table-section">
          <div className="table-header">
            <h2>All Feedbacks ({feedbacks.length})</h2>
            <button onClick={fetchData} className="refresh-btn">
              🔄 Refresh
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : feedbacks.length === 0 ? (
            <div className="no-data">No feedbacks yet</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Rating</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbacks.map((feedback) => (
                    <tr key={feedback.id}>
                      <td>#{feedback.id}</td>
                      <td>{feedback.name}</td>
                      <td>{feedback.email}</td>
                      <td>{feedback.mobile}</td>
                      <td>
                        <span className={`rating-badge rating-${feedback.rating}`}>
                          {'⭐'.repeat(feedback.rating)}
                        </span>
                      </td>
                      <td className="message-cell">{feedback.message}</td>
                      <td>{new Date(feedback.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;