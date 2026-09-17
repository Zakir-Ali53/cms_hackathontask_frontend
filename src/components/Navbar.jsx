import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
    const { user, logoutUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    if (!user) {
        return null;
    }

    return (
        <nav className="nav">
            <div className="nav-logo">
                <Link to={user.role === "ADMIN" ? "/admin" : "/dashboard"}>
                    Complaint System
                </Link>
            </div>

            <div className="nav-links">
                {user.role === "ADMIN" ? (
                    <>
                        <Link to="/admin">Dashboard</Link>
                        <Link to="/admin/users">Users</Link>
                        <Link to="/admin/complaints">
                            Complaints
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/complaints">My Complaints</Link>
                        <Link to="/complaints/new">
                            New Complaint
                        </Link>
                    </>
                )}

                <Link to="/profile">Profile</Link>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;