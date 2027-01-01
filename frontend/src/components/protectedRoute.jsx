import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authContext";

export function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return <p>Loading...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}