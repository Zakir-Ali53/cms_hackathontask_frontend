import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function ComplaintForm() {
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("OTHER");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await api.post(
                "/complaints",
                {
                    title,
                    description,
                    category
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);

            setTitle("");
            setDescription("");
            setCategory("OTHER");

            setTimeout(() => {
                navigate("/complaints");
            }, 1000);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Complaint submission failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="complaint-form-page">
            <div className="complaint-form-box">
                <div className="page-header">
                    <h1>Submit Complaint</h1>
                    <Link to="/dashboard">Back to Dashboard</Link>
                </div>

                <p>
                    Submit your complaint and track its progress.
                </p>

                <form onSubmit={handleSubmit}>
                    <label>Complaint Title</label>

                    <input
                        type="text"
                        placeholder="Enter complaint title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <label>Category</label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="ACADEMIC">Academic</option>
                        <option value="ADMINISTRATION">
                            Administration
                        </option>
                        <option value="FACILITY">Facility</option>
                        <option value="STAFF">Staff</option>
                        <option value="FEES">Fees</option>
                        <option value="OTHER">Other</option>
                    </select>

                    <label>Description</label>

                    <textarea
                        placeholder="Describe your complaint"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="6"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Complaint"}
                    </button>
                </form>

                {message && (
                    <p className="form-message">{message}</p>
                )}
            </div>
        </div>
    );
}

export default ComplaintForm;