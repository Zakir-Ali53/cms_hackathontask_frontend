import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function Profile() {
    const { token, user } = useContext(AuthContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const getProfile = async () => {
            try {
                const response = await api.get("/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setName(response.data.user.name);
                setEmail(response.data.user.email);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            getProfile();
        }
    }, [token]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");

            const response = await api.put(
                "/profile",
                {
                    name,
                    email
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Profile update failed"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-page">
                <p>Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-box">
                <div className="profile-header">
                    <div>
                        <h1>My Profile</h1>
                        <p>Manage your account information</p>
                    </div>

                    <Link to="/dashboard">
                        Dashboard
                    </Link>
                </div>

                <div className="profile-info">
                    <p>
                        <span>Role</span>
                        <strong>{user?.role}</strong>
                    </p>

                    <p>
                        <span>Status</span>
                        <strong>{user?.status}</strong>
                    </p>
                </div>

                <form onSubmit={handleUpdate}>
                    <label>Full Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={saving}>
                        {saving ? "Updating..." : "Update Profile"}
                    </button>
                </form>

                {message && (
                    <p className="form-message">
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}

export default Profile;