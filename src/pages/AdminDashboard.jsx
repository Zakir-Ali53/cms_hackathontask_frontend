import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function AdminDashboard() {
    const { user, token, logoutUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const getStats = async () => {
            try {
                const response = await api.get("/admin/dashboard", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setStats(response.data.stats);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            getStats();
        }
    }, [token]);

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    return (
        <div className="admin-dashboard">
            <header className="admin-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Welcome, {user?.name}</p>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <nav className="admin-nav">
                <Link to="/admin">Dashboard</Link>
                <Link to="/admin/users">Manage Users</Link>
                <Link to="/admin/complaints">
                    Manage Complaints
                </Link>
                <Link to="/profile">Profile</Link>
            </nav>

            <main className="admin-content">
                {loading && <p>Loading dashboard...</p>}

                {message && <p>{message}</p>}

                {!loading && !message && stats && (
                    <section className="admin-cards">
                        <div className="admin-card">
                            <h3>Total Users</h3>
                            <strong>{stats.totalUsers}</strong>
                        </div>

                        <div className="admin-card">
                            <h3>Pending Users</h3>
                            <strong>{stats.pendingUsers}</strong>
                        </div>

                        <div className="admin-card">
                            <h3>Active Users</h3>
                            <strong>{stats.activeUsers}</strong>
                        </div>

                        <div className="admin-card">
                            <h3>Total Complaints</h3>
                            <strong>{stats.totalComplaints}</strong>
                        </div>

                        <div className="admin-card">
                            <h3>Pending Complaints</h3>
                            <strong>{stats.pendingComplaints}</strong>
                        </div>

                        <div className="admin-card">
                            <h3>Resolved Complaints</h3>
                            <strong>{stats.resolvedComplaints}</strong>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

export default AdminDashboard;