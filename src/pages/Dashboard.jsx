import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function Dashboard() {
    const { user, token, logoutUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const getComplaints = async () => {
            try {
                const response = await api.get("/complaints/my", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setComplaints(response.data.complaints);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load complaints"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            getComplaints();
        } else {
            setLoading(false);
        }
    }, [token]);

    const pending = complaints.filter(
        (complaint) => complaint.status === "PENDING"
    ).length;

    const inProgress = complaints.filter(
        (complaint) => complaint.status === "IN PROGRESS"
    ).length;

    const resolved = complaints.filter(
        (complaint) => complaint.status === "RESOLVED"
    ).length;

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome, {user?.name}</p>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <nav className="dashboard-nav">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/complaints/new">New Complaint</Link>
                <Link to="/complaints">My Complaints</Link>
                <Link to="/profile">Profile</Link>
            </nav>

            <main className="dashboard-content">
                <section className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>Total Complaints</h3>
                        <strong>{complaints.length}</strong>
                    </div>

                    <div className="dashboard-card">
                        <h3>Pending</h3>
                        <strong>{pending}</strong>
                    </div>

                    <div className="dashboard-card">
                        <h3>In Progress</h3>
                        <strong>{inProgress}</strong>
                    </div>

                    <div className="dashboard-card">
                        <h3>Resolved</h3>
                        <strong>{resolved}</strong>
                    </div>
                </section>

                <section className="dashboard-section">
                    <div className="section-header">
                        <h2>Recent Complaints</h2>
                        <Link to="/complaints">View All</Link>
                    </div>

                    {loading && <p>Loading complaints...</p>}

                    {message && <p>{message}</p>}

                    {!loading && !message && complaints.length === 0 && (
                        <div className="empty-box">
                            <h3>No Complaints Yet</h3>
                            <p>
                                You have not submitted any complaint yet.
                            </p>
                            <Link to="/complaints/new">
                                Submit Complaint
                            </Link>
                        </div>
                    )}

                    {!loading && complaints.length > 0 && (
                        <div className="complaint-list">
                            {complaints.slice(0, 5).map((complaint) => (
                                <div
                                    className="complaint-item"
                                    key={complaint._id}
                                >
                                    <div>
                                        <h3>{complaint.title}</h3>
                                        <p>{complaint.category}</p>
                                        <small>
                                            {new Date(
                                                complaint.createdAt
                                            ).toLocaleDateString()}
                                        </small>
                                    </div>

                                    <div>
                                        <span className="complaint-status">
                                            {complaint.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;