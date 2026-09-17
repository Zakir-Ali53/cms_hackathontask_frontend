import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function ComplaintDetails() {
    const { token } = useContext(AuthContext);
    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const getComplaint = async () => {
            try {
                const response = await api.get(`/complaints/my/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setComplaint(response.data.complaint);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load complaint"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token && id) {
            getComplaint();
        }
    }, [token, id]);

    if (loading) {
        return (
            <div className="details-page">
                <p>Loading complaint...</p>
            </div>
        );
    }

    if (message) {
        return (
            <div className="details-page">
                <p>{message}</p>
                <Link to="/complaints">Back to Complaints</Link>
            </div>
        );
    }

    return (
        <div className="details-page">
            <div className="details-box">
                <div className="details-header">
                    <div>
                        <h1>Complaint Details</h1>
                        <p>Track your complaint status</p>
                    </div>

                    <Link to="/complaints">
                        Back to Complaints
                    </Link>
                </div>

                <div className="details-content">
                    <div className="detail-row">
                        <span>Title</span>
                        <strong>{complaint.title}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Category</span>
                        <strong>{complaint.category}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Status</span>
                        <strong className="complaint-status">
                            {complaint.status}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Submitted</span>
                        <strong>
                            {new Date(
                                complaint.createdAt
                            ).toLocaleDateString()}
                        </strong>
                    </div>

                    <div className="detail-description">
                        <span>Description</span>
                        <p>{complaint.description}</p>
                    </div>

                    <div className="detail-response">
                        <span>Admin Response</span>

                        {complaint.adminResponse ? (
                            <p>{complaint.adminResponse}</p>
                        ) : (
                            <p>No response from admin yet.</p>
                        )}
                    </div>
                </div>

                <div className="tracking">
                    <h2>Complaint Tracking</h2>

                    <div className="tracking-list">
                        <div
                            className={
                                complaint.status !== "REJECTED"
                                    ? "tracking-item active"
                                    : "tracking-item"
                            }
                        >
                            <span>1</span>
                            <div>
                                <h3>Complaint Submitted</h3>
                                <p>Your complaint has been received.</p>
                            </div>
                        </div>

                        <div
                            className={
                                complaint.status === "IN PROGRESS" ||
                                complaint.status === "RESOLVED"
                                    ? "tracking-item active"
                                    : "tracking-item"
                            }
                        >
                            <span>2</span>
                            <div>
                                <h3>In Progress</h3>
                                <p>Admin is reviewing your complaint.</p>
                            </div>
                        </div>

                        <div
                            className={
                                complaint.status === "RESOLVED"
                                    ? "tracking-item active"
                                    : "tracking-item"
                            }
                        >
                            <span>3</span>
                            <div>
                                <h3>Resolved</h3>
                                <p>Your complaint has been resolved.</p>
                            </div>
                        </div>

                        {complaint.status === "REJECTED" && (
                            <div className="tracking-item rejected">
                                <span>!</span>
                                <div>
                                    <h3>Rejected</h3>
                                    <p>
                                        Your complaint was rejected by admin.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ComplaintDetails;