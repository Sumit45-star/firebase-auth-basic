// ============================================
// ProtectedRoute
// ============================================
// Wraps pages that only logged-in users may see.
// While Firebase is still checking the session, show a loading message
// so a refresh does not send the user to Login by mistake.
// If there is no user, send them to /login.

import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "40px" }}>Checking login...</p>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
