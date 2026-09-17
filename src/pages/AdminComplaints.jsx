
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function AdminComplaints() {
    const { token } = useContext(AuthContext);

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    const [category, setCategory] = useState("");
    const [search, setSearch] = useState("");
    const [responses, setResponses] = useState({});

    const getComplaints = async () => {
        try {
            setLoading(true);
            setMessage("");

            const response = await api.get("/complaints/all", {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    search,
                    status,
                    category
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

    useEffect(() => {
        if (token) {
            getComplaints();
        }
    }, [token, status, category]);

    const updateComplaint = async (id, newStatus, adminResponse) => {
        try {
            setMessage("");

            const response = await api.put(
                `/complaints/${id}`,
                {
                    status: newStatus,
                    adminResponse
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);

            await getComplaints();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to update complaint"
            );
        }
    };

    const saveResponse = async (complaint) => {
        const responseText =
            responses[complaint._id] ?? complaint.adminResponse ?? "";

        if (!responseText.trim()) {
            setMessage("Please enter an admin response");
            return;
        }

        try {
            setMessage("");

            const response = await api.put(
                `/complaints/${complaint._id}`,
                {
                    adminResponse: responseText
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);

            await getComplaints();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to save response"
            );
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        getComplaints();
    };

    const handleResponseChange = (id, value) => {
        setResponses((prev) => ({
            ...prev,
            [id]: value
        }));
    };

    return (
        <div className="admin-complaints">
            <div className="admin-page-header">
                <div>
                    <h1>Manage Complaints</h1>
                    <p>View and manage all complaints</p>
                </div>

                <Link to="/admin">
                    Dashboard
                </Link>
            </div>

            <form
                className="complaint-filters"
                onSubmit={handleSearch}
            >
                <input
                    type="text"
                    placeholder="Search complaints..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Status</option>
                    <option value="PENDING">Pending</option>
                    <option value="IN PROGRESS">
                        In Progress
                    </option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="REJECTED">Rejected</option>
                </select>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All Categories</option>
                    <option value="ACADEMIC">Academic</option>
                    <option value="ADMINISTRATION">
                        Administration
                    </option>
                    <option value="FACILITY">Facility</option>
                    <option value="STAFF">Staff</option>
                    <option value="FEES">Fees</option>
                    <option value="OTHER">Other</option>
                </select>

                <button type="submit">
                    Search
                </button>
            </form>

            {message && (
                <p className="form-message">
                    {message}
                </p>
            )}

            {loading && (
                <p>Loading complaints...</p>
            )}

            {!loading && complaints.length === 0 && (
                <div className="empty-box">
                    <h2>No Complaints Found</h2>
                    <p>There are no complaints to display.</p>
                </div>
            )}

            {!loading && complaints.length > 0 && (
                <div className="complaint-list">
                    {complaints.map((complaint) => (
                        <div
                            className="complaint-card"
                            key={complaint._id}
                        >
                            <div className="complaint-top">
                                <div>
                                    <h2>{complaint.title}</h2>

                                    <p>
                                        By:{" "}
                                        {complaint.user?.name ||
                                            "Unknown User"}
                                    </p>

                                    <p>
                                        {complaint.user?.email || ""}
                                    </p>
                                </div>

                                <span>
                                    {complaint.status}
                                </span>
                            </div>

                            <p>
                                {complaint.description}
                            </p>

                            <p>
                                Category: {complaint.category}
                            </p>

                            {complaint.adminResponse && (
                                <p>
                                    Current Admin Response:{" "}
                                    {complaint.adminResponse}
                                </p>
                            )}

                            <div className="complaint-response">
                                <textarea
                                    placeholder="Write admin response..."
                                    value={
                                        responses[complaint._id] ??
                                        complaint.adminResponse ??
                                        ""
                                    }
                                    onChange={(e) =>
                                        handleResponseChange(
                                            complaint._id,
                                            e.target.value
                                        )
                                    }
                                />

                                <button
                                    onClick={() =>
                                        saveResponse(complaint)
                                    }
                                >
                                    Save Response
                                </button>
                            </div>

                            <div className="complaint-actions">
                                {complaint.status !== "IN PROGRESS" && (
                                    <button
                                        onClick={() =>
                                            updateComplaint(
                                                complaint._id,
                                                "IN PROGRESS",
                                                responses[
                                                    complaint._id
                                                ] ??
                                                    complaint.adminResponse ??
                                                    ""
                                            )
                                        }
                                    >
                                        In Progress
                                    </button>
                                )}

                                {complaint.status !== "RESOLVED" && (
                                    <button
                                        onClick={() =>
                                            updateComplaint(
                                                complaint._id,
                                                "RESOLVED",
                                                responses[
                                                    complaint._id
                                                ] ??
                                                    complaint.adminResponse ??
                                                    ""
                                            )
                                        }
                                    >
                                        Resolve
                                    </button>
                                )}

                                {complaint.status !== "REJECTED" && (
                                    <button
                                        onClick={() =>
                                            updateComplaint(
                                                complaint._id,
                                                "REJECTED",
                                                responses[
                                                    complaint._id
                                                ] ??
                                                    complaint.adminResponse ??
                                                    ""
                                            )
                                        }
                                    >
                                        Reject
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminComplaints;

