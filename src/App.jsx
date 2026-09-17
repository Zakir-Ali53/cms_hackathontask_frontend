
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ComplaintForm from "./pages/ComplaintForm";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminComplaints from "./pages/AdminComplaints";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import MainLayout from "./layouts/MainLayout";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Dashboard />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/complaints/new"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ComplaintForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/complaints"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Complaints />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/complaints/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ComplaintDetails />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Profile />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminRoute>
                                <MainLayout>
                                    <AdminDashboard />
                                </MainLayout>
                            </AdminRoute>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute>
                            <AdminRoute>
                                <MainLayout>
                                    <AdminUsers />
                                </MainLayout>
                            </AdminRoute>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/complaints"
                    element={
                        <ProtectedRoute>
                            <AdminRoute>
                                <MainLayout>
                                    <AdminComplaints />
                                </MainLayout>
                            </AdminRoute>
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;

