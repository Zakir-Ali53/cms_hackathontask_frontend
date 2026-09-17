import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function Complaints() {
    const { token } = useContext(AuthContext);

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
        }
    }, [token]);

    return (
        <div className="complaints-page">
            <div className="complaints-header">
                <div>
                    <h1>My Complaints</h1>
                    <p>Track all your submitted complaints</p>
                </div>

                <div>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/complaints/new">New Complaint</Link>
                </div>
            </div>

            {loading && <p>Loading complaints...</p>}

            {message && <p>{message}</p>}

            {!loading && !message && complaints.length === 0 && (
                <div className="empty-box">
                    <h2>No Complaints Found</h2>
                    <p>You have not submitted any complaint yet.</p>

                    <Link to="/complaints/new">
                        Submit Your First Complaint
                    </Link>
                </div>
            )}

            {!loading && complaints.length > 0 && (
                <div className="complaints-list">
                    {complaints.map((complaint) => (
                        <div
                            className="complaint-card"
                            key={complaint._id}
                        >
                            <div className="complaint-card-top">
                                <div>
                                    <h2>{complaint.title}</h2>
                                    <p>{complaint.category}</p>
                                </div>

                                <span className="complaint-status">
                                    {complaint.status}
                                </span>
                            </div>

                            <p className="complaint-description">
                                {complaint.description}
                            </p>

                            <div className="complaint-card-bottom">
                                <small>
                                    Submitted:{" "}
                                    {new Date(
                                        complaint.createdAt
                                    ).toLocaleDateString()}
                                </small>

                                <Link
                                    to={`/complaints/${complaint._id}`}
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Complaints;