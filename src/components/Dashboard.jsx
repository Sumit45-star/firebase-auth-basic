// ============================================
// Dashboard (Protected)
// ============================================
// Shows a welcome message and the logged-in user's email.

import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h2>Welcome to Dashboard</h2>
      <p style={{ marginTop: "15px" }}>
        <strong>Email:</strong> {user?.email}
      </p>
    </div>
  );
};

export default Dashboard;
