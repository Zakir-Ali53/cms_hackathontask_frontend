import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function AdminUsers() {
    const { token } = useContext(AuthContext);

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const getUsers = async () => {
        try {
            setLoading(true);

            const response = await api.get("/admin/users", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsers(response.data.users);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to load users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            getUsers();
        }
    }, [token]);

    const updateUser = async (url, id) => {
        try {
            setMessage("");

            const response = await api.put(
                `${url}/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);

            await getUsers();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Action failed"
            );
        }
    };

    const deleteUser = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            setMessage("");

            const response = await api.delete(
                `/admin/users/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);

            setUsers((prevUsers) =>
                prevUsers.filter((item) => item._id !== id)
            );
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    return (
        <div className="admin-users">
            <div className="admin-page-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>Manage registered users and administrators</p>
                </div>

                <Link to="/admin">
                    Dashboard
                </Link>
            </div>

            {message && (
                <p className="form-message">
                    {message}
                </p>
            )}

            {loading && <p>Loading users...</p>}

            {!loading && !message && users.length === 0 && (
                <div className="empty-box">
                    <h2>No Users Found</h2>
                    <p>There are no registered users.</p>
                </div>
            )}

            {!loading && users.length > 0 && (
                <div className="users-table">
                    <div className="users-row users-head">
                        <span>Name</span>
                        <span>Email</span>
                        <span>Role</span>
                        <span>Status</span>
                        <span>Protected</span>
                        <span>Actions</span>
                    </div>

                    {users.map((item) => (
                        <div
                            className="users-row"
                            key={item._id}
                        >
                            <span>{item.name}</span>
                            <span>{item.email}</span>
                            <span>{item.role}</span>
                            <span>{item.status}</span>

                            <span>
                                {item.isProtected ? "Yes" : "No"}
                            </span>

                            <div className="user-actions">
                                {item.status === "PENDING" && (
                                    <>
                                        <button
                                            onClick={() =>
                                                updateUser(
                                                    "/admin/approve",
                                                    item._id
                                                )
                                            }
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() =>
                                                updateUser(
                                                    "/admin/reject",
                                                    item._id
                                                )
                                            }
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}

                                {item.status !== "ACTIVE" &&
                                    !item.isProtected && (
                                        <button
                                            onClick={() =>
                                                updateUser(
                                                    "/admin/activate",
                                                    item._id
                                                )
                                            }
                                        >
                                            Activate
                                        </button>
                                    )}

                                {item.status === "ACTIVE" &&
                                    !item.isProtected && (
                                        <button
                                            onClick={() =>
                                                updateUser(
                                                    "/admin/deactivate",
                                                    item._id
                                                )
                                            }
                                        >
                                            Deactivate
                                        </button>
                                    )}

                                {item.role === "USER" && (
                                    <button
                                        onClick={() =>
                                            updateUser(
                                                "/admin/make-admin",
                                                item._id
                                            )
                                        }
                                    >
                                        Make Admin
                                    </button>
                                )}

                                {item.role === "ADMIN" &&
                                    !item.isProtected && (
                                        <button
                                            onClick={() => {
                                                const confirmRemove =
                                                    window.confirm(
                                                        "Remove admin role from this user?"
                                                    );

                                                if (confirmRemove) {
                                                    updateUser(
                                                        "/admin/remove-admin",
                                                        item._id
                                                    );
                                                }
                                            }}
                                        >
                                            Remove Admin
                                        </button>
                                    )}

                                {!item.isProtected && (
                                    <button
                                        onClick={() =>
                                            deleteUser(item._id)
                                        }
                                    >
                                        Delete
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

export default AdminUsers;

